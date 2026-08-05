#!/bin/bash

# Rice Plant Disease Detection - Setup Script

echo "========================================="
echo "Rice Plant Disease Detection Setup"
echo "========================================="

# Check Python version
python_version=$(python3 --version 2>&1 | awk '{print $2}')
echo "Python version: $python_version"

# Setup Backend
echo ""
echo "Setting up Backend..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Go back to root
cd ..

# Setup Frontend
echo ""
echo "Setting up Frontend..."
cd frontend

# Install Node dependencies
echo "Installing Node.js dependencies..."
npm install

# Go back to root
cd ..

echo ""
echo "========================================="
echo "Setup Complete!"
echo "========================================="
echo ""
echo "To train the model:"
echo "  cd training && python train.py"
echo ""
echo "To run the backend:"
echo "  cd backend && source venv/bin/activate && python main.py"
echo ""
echo "To run the frontend:"
echo "  cd frontend && npm run dev"
echo ""
echo "To run with Docker:"
echo "  docker-compose up --build"
echo ""

