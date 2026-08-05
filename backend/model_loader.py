"""
Model Loader - Loads the trained TensorFlow model on startup
"""

import os
import logging
import numpy as np
from tensorflow import keras
from PIL import Image
import io

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Model configuration
MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'models', 'model.h5')
IMG_SIZE = 224
CONFIDENCE_THRESHOLD = 0.75

# Class names (must match training)
CLASS_NAMES = {
    0: "Bacterial Leaf Blight",
    1: "Brown Spot",
    2: "Healthy Rice Leaf",
    3: "Leaf Blast",
    4: "Leaf Scald",
    5: "Sheath Blight"
}

# Reverse mapping for predictions
CLASS_INDICES = {v: k for k, v in CLASS_NAMES.items()}


class ModelLoader:
    """
    Singleton class to load and manage the trained model
    """
    _instance = None
    _model = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(ModelLoader, cls).__new__(cls)
        return cls._instance
    
    def load_model(self) -> keras.Model:
        """
        Load the trained model from disk
        
        Returns:
            Loaded Keras model
        """
        if self._model is None:
            if not os.path.exists(MODEL_PATH):
                raise FileNotFoundError(
                    f"Model file not found at {MODEL_PATH}. "
                    "Please train the model first using training/train.py"
                )
            
            logger.info(f"Loading model from {MODEL_PATH}...")
            # Enable unsafe deserialization for models with Lambda layers
            self._model = keras.models.load_model(MODEL_PATH, safe_mode=False)
            logger.info("Model loaded successfully!")
            
            # Print model summary
            self._model.summary()
        
        return self._model
    
    def get_model(self) -> keras.Model:
        """
        Get the loaded model (loads if not already loaded)
        
        Returns:
            Loaded Keras model
        """
        if self._model is None:
            return self.load_model()
        return self._model
    
    def preprocess_image(self, image_data: bytes) -> np.ndarray:
        """
        Preprocess image for prediction
        
        Args:
            image_data: Raw image bytes
        
        Returns:
            Preprocessed image array
        """
        # Load image from bytes
        image = Image.open(io.BytesIO(image_data))
        
        # Convert to RGB if necessary
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Resize to model input size
        image = image.resize((IMG_SIZE, IMG_SIZE))
        
        # Convert to array and normalize
        img_array = np.array(image) / 255.0
        
        # Add batch dimension
        img_array = np.expand_dims(img_array, axis=0)
        
        return img_array
    
    def predict(self, image_data: bytes) -> dict:
        """
        Make prediction on image
        
        Args:
            image_data: Raw image bytes
        
        Returns:
            Dictionary with prediction results
        """
        # Load model if not already loaded
        model = self.get_model()
        
        # Preprocess image
        img_array = self.preprocess_image(image_data)
        
        # Get predictions
        predictions = model.predict(img_array, verbose=0)[0]
        
        # Get class with highest probability
        predicted_class_idx = np.argmax(predictions)
        confidence = float(predictions[predicted_class_idx])
        
        # Dynamic thresholding to reduce false positives (e.g. banana leaves)
        # Healthy class needs very high confidence because "other" things often look "healthy" (no spots) to the model
        is_healthy = (CLASS_NAMES[predicted_class_idx] == "Healthy Rice Leaf")
        threshold = 0.92 if is_healthy else 0.80
        
        # Check confidence threshold
        if confidence < threshold:
            logger.warning(f"Low confidence prediction: {confidence:.4f} < {threshold} (Class: {CLASS_NAMES[predicted_class_idx]})")
            return {
                "disease_name": "Uncertain / Not a Rice Leaf",
                "confidence": confidence,
                "all_probabilities": [
                    {"class": CLASS_NAMES[i], "probability": float(p)}
                    for i, p in enumerate(predictions)
                ],
                "error": "Low confidence. This may not be a rice leaf or the image is unclear."
            }
        
        return {
            "disease_name": CLASS_NAMES[predicted_class_idx],
            "confidence": confidence,
            "all_probabilities": [
                {"class": CLASS_NAMES[i], "probability": float(p)}
                for i, p in enumerate(predictions)
            ]
        }
    
    def get_class_names(self) -> dict:
        """
        Get all class names
        
        Returns:
            Dictionary mapping indices to class names
        """
        return CLASS_NAMES


# Create singleton instance
model_loader = ModelLoader()


def load_model_on_startup():
    """
    Function to be called on FastAPI startup to load the model
    """
    try:
        model = model_loader.load_model()
        logger.info(f"Model loaded on startup. Classes: {list(CLASS_NAMES.values())}")
        return model
    except Exception as e:
        logger.error(f"Failed to load model on startup: {e}")
        raise e


if __name__ == "__main__":
    # Test model loading
    print("Testing model loader...")
    loader = ModelLoader()
    
    try:
        model = loader.load_model()
        print(f"Model loaded successfully!")
        print(f"Classes: {loader.get_class_names()}")
    except FileNotFoundError as e:
        print(f"Error: {e}")
        print("Please train the model first.")

