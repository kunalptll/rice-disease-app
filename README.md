# Rice Plant Disease Detection Web Application

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python">
  <img src="https://img.shields.io/badge/TensorFlow-2.15-orange.svg" alt="TensorFlow">
  <img src="https://img.shields.io/badge/FastAPI-0.109-green.svg" alt="FastAPI">
  <img src="https://img.shields.io/badge/React-18-blue.svg" alt="React">
  <img src="https://img.shields.io/badge/Docker-Ready-blue.svg" alt="Docker">
</p>

An AI-powered web application for detecting and classifying rice plant diseases from leaf images using deep learning. The application uses a Convolutional Neural Network (CNN) with transfer learning from MobileNetV2 to identify 4 common rice leaf diseases.

## 🌟 Features

- **AI-Powered Detection**: Uses deep learning to detect rice plant diseases
- **Multi-class Classification**: Identifies 4 disease classes
  - Bacterial Leaf Blight
  - Brown Spot
  - Leaf Blast
  - Healthy Rice Leaf
- **Modern UI**: Beautiful, responsive React frontend with Tailwind CSS
- **REST API**: FastAPI backend with comprehensive endpoints
- **Confidence Threshold**: Returns "Uncertain" for low-confidence predictions
- **Visualizations**: Probability charts and confidence indicators
- **Docker Support**: Easy deployment with Docker and Docker Compose

## 📁 Project Structure

```
rice-disease-app/
├── backend/                 # FastAPI backend
│   ├── main.py             # Main FastAPI application
│   ├── model_loader.py     # Model loading utilities
│   ├── predict.py          # Prediction logic
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile          # Backend container
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.jsx        # Main application
│   │   └── ...
│   ├── package.json       # Node dependencies
│   └── Dockerfile         # Frontend container
├── training/               # Model training scripts
│   ├── train.py           # Training script
│   ├── dataset_loader.py  # Data loading utilities
│   └── plots.py          # Visualization utilities
├── models/                 # Trained model (generated)
├── docker-compose.yml     # Docker Compose configuration
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- Docker and Docker Compose (optional)

### Option 1: Using Docker (Recommended)

```bash
# Clone the repository
cd rice-disease-app

# Start all services
docker-compose up --build

# The application will be available at:
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Option 2: Manual Setup

#### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Train the model (if not already trained)
cd ../training
python train.py

# Run the backend
cd ../backend
python main.py
```

#### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at http://localhost:3000

## 🔧 Training the Model

The model is pre-configured to train on the rice leaf dataset. The training script expects images in the following structure:

```
dataset/
├── Bacterial Leaf Blight/
├── Brown Spot/
├── Healthy Rice Leaf/
└── Leaf Blast/
```

To train the model:

```bash
cd training
python train.py
```

This will:
1. Load and preprocess the dataset
2. Train a MobileNetV2-based model
3. Save the best model to `../models/model.h5`
4. Generate training history and classification reports

## 📡 API Endpoints

### Health Check

```bash
curl http://localhost:8000/api/health
```

Response:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "classes": ["Bacterial Leaf Blight", "Brown Spot", "Healthy Rice Leaf", "Leaf Blast"]
}
```

### Predict Disease

```bash
curl -X POST http://localhost:8000/api/predict \
  -F "file=@path_to_your_image.jpg"
```

Response:
```json
{
  "disease_name": "Bacterial Leaf Blight",
  "confidence": 0.92,
  "all_probabilities": [
    {"class": "Bacterial Leaf Blight", "probability": 0.92},
    {"class": "Brown Spot", "probability": 0.05},
    {"class": "Healthy Rice Leaf", "probability": 0.02},
    {"class": "Leaf Blast", "probability": 0.01}
  ]
}
```

### API Documentation

Full API documentation is available at http://localhost:8000/docs when the backend is running.

## 🧪 Testing Examples

### Using curl

```bash
# Test with a sample image
curl -X POST http://localhost:8000/api/predict \
  -F "file=@test_images/sample.jpg" \
  -H "Accept: application/json"
```

### Using Python

```python
import requests

url = "http://localhost:8000/api/predict"
files = {"file": open("test_image.jpg", "rb")}

response = requests.post(url, files=files)
result = response.json()

print(f"Disease: {result['disease_name']}")
print(f"Confidence: {result['confidence']:.2%}")
```

### Using JavaScript

```javascript
const formData = new FormData();
formData.append('file', imageFile);

fetch('http://localhost:8000/api/predict', {
  method: 'POST',
  body: formData
})
  .then(response => response.json())
  .then(data => {
    console.log('Disease:', data.disease_name);
    console.log('Confidence:', data.confidence);
  });
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
# Backend
PORT=8000
HOST=0.0.0.0

# Frontend
VITE_API_URL=http://localhost:8000
```

### Model Configuration

You can modify the model parameters in `backend/model_loader.py`:

```python
# Confidence threshold (default: 0.6)
CONFIDENCE_THRESHOLD = 0.6

# Image size (default: 224x224)
IMG_SIZE = 224
```

## 🔨 Development

### Running Tests

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

### Building for Production

```bash
# Build frontend
cd frontend
npm run build

# The build will be in frontend/dist/
```

## 📊 Model Performance

The model is trained using:
- **Architecture**: MobileNetV2 with custom dense layers
- **Optimizer**: Adam (learning rate: 0.0001)
- **Image Size**: 224x224
- **Batch Size**: 32
- **Epochs**: 15 (with early stopping)

Expected performance:
- Training Accuracy: ~95%+
- Validation Accuracy: ~90%+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Rice leaf dataset providers
- TensorFlow and Keras teams
- FastAPI and React communities

---

<p align="center">Made with ❤️ for Agriculture AI</p>

