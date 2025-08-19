package com.agentkn.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import java.util.*;

@Service
public class QueryService {
    
    @Value("${services.nlp.url}")
    private String nlpServiceUrl;
    
    @Value("${services.ollama.url}")
    private String ollamaServiceUrl;
    
    private final WebClient webClient = WebClient.builder().build();
    
    public Map<String, Object> processQuery(String question, String userId) {
        try {
            // 1. Search for relevant documents using NLP service
            Map<String, Object> searchRequest = Map.of("query", question, "limit", 5);
            
            Map<String, Object> searchResponse = webClient.post()
                .uri(nlpServiceUrl + "/search")
                .bodyValue(searchRequest)
                .retrieve()
                .bodyToMono(Map.class)
                .block();
            
            List<Map<String, Object>> results = (List<Map<String, Object>>) searchResponse.get("results");
            
            if (results.isEmpty()) {
                return Map.of("answer", "No relevant information found.", "sources", Collections.emptyList());
            }
            
            // 2. Prepare context for LLM
            StringBuilder context = new StringBuilder();
            List<String> sources = new ArrayList<>();
            
            for (Map<String, Object> result : results) {
                context.append(result.get("text")).append("\n\n");
                sources.add((String) result.get("doc_id"));
            }
            
            // 3. Generate answer using Ollama
            String prompt = String.format(
                "Based on the following context, answer the question: %s\n\nContext:\n%s\n\nAnswer:",
                question, context.toString()
            );
            
            Map<String, Object> ollamaRequest = Map.of(
                "model", "llama2",
                "prompt", prompt,
                "stream", false
            );
            
            Map<String, Object> ollamaResponse = webClient.post()
                .uri(ollamaServiceUrl + "/api/generate")
                .bodyValue(ollamaRequest)
                .retrieve()
                .bodyToMono(Map.class)
                .block();
            
            String answer = (String) ollamaResponse.get("response");
            
            return Map.of(
                "answer", answer,
                "sources", sources,
                "status", "success"
            );
            
        } catch (Exception e) {
            return Map.of(
                "answer", "Error processing query: " + e.getMessage(),
                "sources", Collections.emptyList(),
                "status", "error"
            );
        }
    }
    
    public Map<String, Object> addDocument(Map<String, Object> documentData) {
        try {
            // Store document chunks using NLP service
            String text = (String) documentData.get("content");
            String docId = (String) documentData.get("id");
            
            // Split text into chunks (simple implementation)
            String[] chunks = text.split("(?<=\\.)\\s+");
            List<String> chunkIds = new ArrayList<>();
            
            for (String chunk : chunks) {
                if (chunk.trim().length() > 50) { // Only process meaningful chunks
                    Map<String, Object> chunkRequest = Map.of(
                        "text", chunk.trim(),
                        "doc_id", docId,
                        "metadata", documentData.getOrDefault("metadata", Map.of())
                    );
                    
                    Map<String, Object> response = webClient.post()
                        .uri(nlpServiceUrl + "/store_chunk")
                        .bodyValue(chunkRequest)
                        .retrieve()
                        .bodyToMono(Map.class)
                        .block();
                    
                    chunkIds.add((String) response.get("chunk_id"));
                }
            }
            
            return Map.of(
                "status", "success",
                "chunks_created", chunkIds.size(),
                "chunk_ids", chunkIds
            );
            
        } catch (Exception e) {
            return Map.of(
                "status", "error",
                "message", e.getMessage()
            );
        }
    }
}