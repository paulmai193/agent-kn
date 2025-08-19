# AI Agent Knowledge Navigator

A complete AI-powered knowledge management system with semantic search and question-answering capabilities.

## Architecture

- **Frontend**: ReactJS with Bootstrap UI
- **Backend**: Spring Boot REST API
- **NLP Service**: Python microservice with spaCy and sentence-transformers
- **Vector Database**: Weaviate for semantic search
- **LLM**: Ollama with Llama2 model
- **Databases**: PostgreSQL (users/logs) + MongoDB (documents)

## Quick Start

1. **Prerequisites**:
   - Docker and Docker Compose
   - Java 17+ and Maven (for building)
   - 8GB+ RAM recommended

2. **Build and Start**:
   ```bash
   chmod +x build.sh start.sh
   ./build.sh
   ./start.sh
   ```

3. **Access**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - NLP Service: http://localhost:8001
   - Weaviate: http://localhost:8080

## Usage

1. **Upload Documents**: Use the "Upload Documents" tab to add content
2. **Ask Questions**: Use the "Ask Questions" tab for semantic search and AI-powered answers

## Services

- **Frontend (Port 3000)**: React UI for user interaction
- **Backend (Port 8000)**: Spring Boot API handling requests
- **NLP Service (Port 8001)**: Python service for embeddings and text processing
- **Weaviate (Port 8080)**: Vector database for semantic search
- **Ollama (Port 11434)**: LLM service for answer generation
- **MongoDB (Port 27017)**: Document storage
- **PostgreSQL (Port 5432)**: User management and activity logs

## Development

To modify individual services:
- Backend: Edit files in `backend/` and rebuild with `./gradlew clean build`
- NLP Service: Edit files in `nlp-service/` and rebuild container
- Frontend: Edit files in `frontend/` and rebuild container

## Stopping

```bash
docker-compose down
```