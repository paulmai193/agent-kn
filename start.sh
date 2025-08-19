#!/bin/bash

echo "Starting AI Agent Knowledge Navigator..."

# Start all services
docker-compose up -d

echo "Waiting for services to start..."
sleep 30

# Pull Ollama model
echo "Pulling Ollama model..."
docker-compose exec ollama ollama pull llama2

echo "Application started successfully!"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:8000"
echo "NLP Service: http://localhost:8001"
echo "Weaviate: http://localhost:8080"