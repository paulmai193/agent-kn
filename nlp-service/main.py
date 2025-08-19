from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import spacy
from sentence_transformers import SentenceTransformer
import weaviate
import os
from typing import List, Dict, Any
import uuid

app = FastAPI(title="NLP Microservice", version="1.0.0")

# Load models
nlp = spacy.load("en_core_web_sm")
embedding_model = SentenceTransformer('all-MiniLM-L6-v2')

# Weaviate client
weaviate_url = os.getenv("WEAVIATE_URL", "http://localhost:8080")
client = weaviate.Client(url=weaviate_url)

class TextInput(BaseModel):
    text: str

class ChunkInput(BaseModel):
    text: str
    doc_id: str
    metadata: Dict[str, Any] = {}

class QueryInput(BaseModel):
    query: str
    limit: int = 5

@app.on_event("startup")
async def startup_event():
    # Create Weaviate schema
    schema = {
        "classes": [{
            "class": "Document",
            "properties": [
                {"name": "text", "dataType": ["text"]},
                {"name": "doc_id", "dataType": ["string"]},
                {"name": "chunk_id", "dataType": ["string"]},
                {"name": "metadata", "dataType": ["object"]}
            ]
        }]
    }
    
    try:
        if not client.schema.exists("Document"):
            client.schema.create(schema)
    except Exception as e:
        print(f"Schema creation error: {e}")

@app.post("/embed")
async def create_embedding(input_data: TextInput):
    try:
        embedding = embedding_model.encode(input_data.text).tolist()
        return {"embedding": embedding}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/process")
async def process_text(input_data: TextInput):
    try:
        doc = nlp(input_data.text)
        entities = [{"text": ent.text, "label": ent.label_} for ent in doc.ents]
        tokens = [{"text": token.text, "pos": token.pos_, "lemma": token.lemma_} for token in doc]
        
        return {
            "entities": entities,
            "tokens": tokens,
            "sentences": [sent.text for sent in doc.sents]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/store_chunk")
async def store_chunk(chunk_data: ChunkInput):
    try:
        embedding = embedding_model.encode(chunk_data.text).tolist()
        chunk_id = str(uuid.uuid4())
        
        client.data_object.create(
            data_object={
                "text": chunk_data.text,
                "doc_id": chunk_data.doc_id,
                "chunk_id": chunk_id,
                "metadata": chunk_data.metadata
            },
            class_name="Document",
            vector=embedding
        )
        
        return {"chunk_id": chunk_id, "status": "stored"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/search")
async def semantic_search(query_data: QueryInput):
    try:
        query_embedding = embedding_model.encode(query_data.query).tolist()
        
        result = client.query.get("Document", ["text", "doc_id", "chunk_id", "metadata"]) \
            .with_near_vector({"vector": query_embedding}) \
            .with_limit(query_data.limit) \
            .do()
        
        documents = result.get("data", {}).get("Get", {}).get("Document", [])
        return {"results": documents}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)