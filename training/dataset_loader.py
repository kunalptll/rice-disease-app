"""
Dataset Loader for Rice Leaf Disease Classification
Loads and preprocesses images from the dataset folder
"""

import os
import numpy as np
from PIL import Image
from pathlib import Path
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Dataset paths
DATASET_PATH = "/Users/kunalpatil/Desktop/project/Rice_Leaf_AUG"

# Class mapping - all 6 classes from the dataset
CLASS_NAMES = {
    0: "Bacterial Leaf Blight",
    1: "Brown Spot",
    2: "Healthy Rice Leaf",
    3: "Leaf Blast",
    4: "Leaf Scald",
    5: "Sheath Blight"
}

# Folder name to class index mapping
FOLDER_TO_CLASS = {
    "Bacterial Leaf Blight": 0,
    "Brown Spot": 1,
    "Healthy Rice Leaf": 2,
    "Leaf Blast": 3,
    "Leaf scald": 4,
    "Sheath Blight": 5
}

# Image parameters
IMG_SIZE = 224
BATCH_SIZE = 32


def load_image(image_path: str, target_size: tuple = (IMG_SIZE, IMG_SIZE)) -> np.ndarray:
    """
    Load and preprocess a single image
    
    Args:
        image_path: Path to the image file
        target_size: Target size for resizing (width, height)
    
    Returns:
        Preprocessed image as numpy array
    """
    try:
        img = Image.open(image_path)
        # Convert to RGB if necessary (handle grayscale images)
        if img.mode != 'RGB':
            img = img.convert('RGB')
        # Resize image
        img = img.resize(target_size)
        # Convert to array and normalize
        img_array = np.array(img) / 255.0
        return img_array
    except Exception as e:
        logger.error(f"Error loading image {image_path}: {e}")
        return None


def load_dataset(data_dir: str, use_classes: list = None, split: float = 0.2) -> tuple:
    """
    Load dataset from directory structure
    
    Args:
        data_dir: Root directory containing class subdirectories
        use_classes: List of class folder names to use (None = all)
        split: Train/validation split ratio
    
    Returns:
        Tuple of (X_train, y_train, X_val, y_val)
    """
    X_train, y_train = [], []
    X_val, y_val = [], []
    
    classes = use_classes if use_classes else list(FOLDER_TO_CLASS.keys())
    
    for class_name in classes:
        class_dir = os.path.join(data_dir, class_name)
        
        if not os.path.exists(class_dir):
            logger.warning(f"Class directory not found: {class_dir}")
            continue
        
        # Get all images in class directory
        image_files = []
        for ext in ['*.jpg', '*.jpeg', '*.png', '*.JPG', '*.JPEG', '*.PNG']:
            image_files.extend(Path(class_dir).glob(ext))
        
        logger.info(f"Loading {len(image_files)} images from {class_name}")
        
        # Shuffle images
        np.random.seed(42)
        indices = np.random.permutation(len(image_files))
        
        # Split into train and validation
        split_idx = int(len(image_files) * (1 - split))
        
        for idx in indices[:split_idx]:
            img = load_image(str(image_files[idx]))
            if img is not None:
                X_train.append(img)
                y_train.append(FOLDER_TO_CLASS[class_name])
        
        for idx in indices[split_idx:]:
            img = load_image(str(image_files[idx]))
            if img is not None:
                X_val.append(img)
                y_val.append(FOLDER_TO_CLASS[class_name])
    
    X_train = np.array(X_train)
    y_train = np.array(y_train)
    X_val = np.array(X_val)
    y_val = np.array(y_val)
    
    logger.info(f"Dataset loaded: {len(X_train)} training, {len(X_val)} validation images")
    
    return X_train, y_train, X_val, y_val


def get_class_distribution(y: np.ndarray) -> dict:
    """
    Get distribution of classes in the dataset
    
    Args:
        y: Array of class labels
    
    Returns:
        Dictionary with class counts
    """
    unique, counts = np.unique(y, return_counts=True)
    return {CLASS_NAMES[u]: c for u, c in zip(unique, counts)}


def augment_image(image: np.ndarray) -> list:
    """
    Generate augmented versions of an image
    
    Args:
        image: Input image array
    
    Returns:
        List of augmented images
    """
    from tensorflow.keras.preprocessing.image import ImageDataGenerator
    
    datagen = ImageDataGenerator(
        rotation_range=20,
        width_shift_range=0.2,
        height_shift_range=0.2,
        horizontal_flip=True,
        zoom_range=0.2
    )
    
    # Reshape for ImageDataGenerator
    img = image.reshape(1, IMG_SIZE, IMG_SIZE, 3)
    
    augmented = []
    for _ in datagen.flow(img, batch_size=1):
        augmented.append(img[0])
        if len(augmented) >= 3:  # Generate 3 augmented versions
            break
    
    return augmented


if __name__ == "__main__":
    # Test dataset loading
    print("Loading dataset...")
    X_train, y_train, X_val, y_val = load_dataset(DATASET_PATH)
    
    print(f"\nTraining set shape: {X_train.shape}")
    print(f"Validation set shape: {X_val.shape}")
    
    print("\nClass distribution in training set:")
    for class_name, count in get_class_distribution(y_train).items():
        print(f"  {class_name}: {count}")

