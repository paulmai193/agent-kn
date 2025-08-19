package com.agentkn.controller;

import com.agentkn.service.QueryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/query")
@CrossOrigin(origins = "*")
public class QueryController {
    
    @Autowired
    private QueryService queryService;
    
    @PostMapping("/ask")
    public ResponseEntity<Map<String, Object>> askQuestion(@RequestBody Map<String, String> request) {
        String question = request.get("question");
        String userId = request.get("userId");
        
        Map<String, Object> response = queryService.processQuery(question, userId);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/document")
    public ResponseEntity<Map<String, Object>> addDocument(@RequestBody Map<String, Object> request) {
        Map<String, Object> response = queryService.addDocument(request);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "healthy"));
    }
}