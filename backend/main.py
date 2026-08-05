"""
FastAPI Main Application for Rice Plant Disease Detection
Provides REST API endpoints for image upload and prediction
"""

import os
import logging
from typing import Optional
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import uvicorn

# Import prediction modules
from model_loader import model_loader, load_model_on_startup, CLASS_NAMES
from predict import get_prediction_result, get_all_class_names

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Create FastAPI app
app = FastAPI(
    title="Rice Plant Disease Detection API",
    description="AI-powered detection of rice plant diseases from leaf images",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Pydantic models for request/response
class PredictionResponse(BaseModel):
    disease_name: str
    confidence: float
    all_probabilities: list
    error: Optional[str] = None


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    classes: list


class InfoResponse(BaseModel):
    name: str
    version: str
    description: str
    classes: list


# Global variable to track model loaded state
model_loaded = False


@app.on_event("startup")
async def startup_event():
    """
    Load model on application startup
    """
    global model_loaded
    try:
        logger.info("Application starting up...")
        load_model_on_startup()
        model_loaded = True
        logger.info("Model loaded successfully on startup!")
    except Exception as e:
        logger.error(f"Failed to load model on startup: {e}")
        model_loaded = False


@app.get("/", tags=["Root"])
async def root():
    """
    Root endpoint - returns API information
    """
    return {
        "message": "Welcome to Rice Plant Disease Detection API",
        "docs": "/docs",
        "redoc": "/redoc"
    }


@app.get("/api/info", tags=["Info"], response_model=InfoResponse)
async def get_info():
    """
    Get API information
    """
    return {
        "name": "Rice Plant Disease Detection API",
        "version": "1.0.0",
        "description": "AI-powered detection of rice plant diseases from leaf images",
        "classes": get_all_class_names()
    }


@app.get("/api/health", tags=["Health"], response_model=HealthResponse)
async def health_check():
    """
    Health check endpoint
    """
    return {
        "status": "healthy" if model_loaded else "model_not_loaded",
        "model_loaded": model_loaded,
        "classes": get_all_class_names()
    }


@app.post("/api/predict", tags=["Prediction"], response_model=PredictionResponse)
async def predict_disease(file: UploadFile = File(...)):
    """
    Predict disease from uploaded rice leaf image
    
    Args:
        file: Uploaded image file
    
    Returns:
        Prediction result with disease name, confidence, and probabilities
    """
    # Check if model is loaded
    if not model_loaded:
        raise HTTPException(
            status_code=503,
            detail="Model not loaded. Please train the model first."
        )
    
    # Validate file type
    allowed_types = {"image/jpeg", "image/jpg", "image/png", "image/JPEG", "image/JPG", "image/PNG"}
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed types: {allowed_types}"
        )
    
    try:
        # Read file content
        contents = await file.read()
        
        # Check file size (max 10MB)
        if len(contents) > 10 * 1024 * 1024:
            raise HTTPException(
                status_code=400,
                detail="File too large. Maximum size is 10MB."
            )
        
        # Get prediction
        result = get_prediction_result(contents)
        
        if "error" in result and result["error"]:
            # If it's a low confidence error, valid response but with error info
            if "Low confidence" in result["error"]:
                 raise HTTPException(
                    status_code=400,
                    detail=result["error"]
                )
            return JSONResponse(
                status_code=400,
                content=result
            )
        
        logger.info(f"Prediction completed for {file.filename}: {result['disease_name']}")
        
        return result
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )


@app.post("/api/predict/b64", tags=["Prediction"])
async def predict_disease_base64(file: UploadFile = File(...)):
    """
    Alternative prediction endpoint (same as /api/predict)
    Handles base64 encoded images if needed
    """
    return await predict_disease(file)


@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    """
    Global exception handler
    """
    logger.error(f"Global exception: {exc}")
    return JSONResponse(
        status_code=500,
        content={
            "disease_name": "Error",
            "confidence": 0.0,
            "all_probabilities": [],
            "error": str(exc)
        }
    )


def main():
    """
    Main function to run the application
    """
    # Get port from environment variable or use default
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    
    # Run the application
    uvicorn.run(
        "main:app",
        host=host,
        port=port,
        reload=False,
        log_level="info"
    )


if __name__ == "__main__":
    main()

