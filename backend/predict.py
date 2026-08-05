"""
Prediction Module - Handles image prediction logic
"""

import logging
from typing import Dict, List
from PIL import Image
import numpy as np
import io

from model_loader import model_loader, CLASS_NAMES

# Configure logging
logger = logging.getLogger(__name__)


def validate_image(image_data: bytes) -> bool:
    """
    Validate that the uploaded file is a valid image
    
    Args:
        image_data: Raw image bytes
    
    Returns:
        True if valid image, False otherwise
    """
    try:
        image = Image.open(io.BytesIO(image_data))
        # Verify image can be loaded
        image.verify()
        return True
    except Exception as e:
        logger.error(f"Invalid image: {e}")
        return False


def preprocess_for_prediction(image_data: bytes) -> np.ndarray:
    """
    Preprocess image data for model prediction
    
    Args:
        image_data: Raw image bytes
    
    Returns:
        Preprocessed image array
    """
    return model_loader.preprocess_image(image_data)


def get_prediction_result(image_data: bytes) -> Dict:
    """
    Get prediction result from image data
    
    Args:
        image_data: Raw image bytes
    
    Returns:
        Dictionary with prediction results
    """
    try:
        # Validate image
        if not validate_image(image_data):
            return {
                "disease_name": "Invalid Image",
                "confidence": 0.0,
                "all_probabilities": [],
                "error": "The uploaded file is not a valid image"
            }
        
        # Get prediction
        result = model_loader.predict(image_data)
        
        logger.info(f"Prediction: {result['disease_name']} (confidence: {result['confidence']:.2%})")
        
        return result
    
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        return {
            "disease_name": "Error",
            "confidence": 0.0,
            "all_probabilities": [],
            "error": str(e)
        }


def get_all_class_names() -> List[str]:
    """
    Get list of all class names
    
    Returns:
        List of class names
    """
    return list(CLASS_NAMES.values())


def format_probabilities(probabilities: List[Dict]) -> Dict:
    """
    Format probabilities for display
    
    Args:
        probabilities: List of probability dictionaries
    
    Returns:
        Formatted probability data
    """
    # Sort by probability (descending)
    sorted_probs = sorted(probabilities, key=lambda x: x['probability'], reverse=True)
    
    return {
        "predictions": sorted_probs,
        "top_prediction": sorted_probs[0] if sorted_probs else None
    }


if __name__ == "__main__":
    # Test prediction
    print("Testing prediction module...")
    print(f"Available classes: {get_all_class_names()}")

