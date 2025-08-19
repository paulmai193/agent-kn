#!/bin/bash

echo "Building AI Agent Knowledge Navigator..."

# Build Spring Boot backend
echo "Building Spring Boot backend..."
cd backend
./gradlew clean build -x test
cd ..

# Build Docker images
echo "Building Docker images..."
docker-compose build

echo "Build completed successfully!"
echo "To start the application, run: docker-compose up -d"