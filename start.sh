#!/bin/bash

echo "Starting Java backend..."
cd options-pricing-models
./mvnw spring-boot:run &
BACKEND_PID=$!
cd ..

echo "Starting Next.js frontend..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to stop both services."

trap "echo 'Stopping...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait