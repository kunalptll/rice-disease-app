"""
Plotting utilities for Rice Leaf Disease Classification
Generates visualizations for training history and predictions
"""

import os
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.metrics import classification_report, confusion_matrix
import logging

logger = logging.getLogger(__name__)

# Set style
plt.style.use('seaborn-v0_8-whitegrid')
sns.set_palette("husl")


def plot_training_history(history, save_path: str = None, show_plot: bool = False):
    """
    Plot training and validation accuracy/loss
    
    Args:
        history: Keras training history object
        save_path: Path to save the plot
        show_plot: Whether to display the plot
    """
    fig, axes = plt.subplots(1, 2, figsize=(14, 5))
    
    # Extract metrics
    acc = history.history.get('accuracy', [])
    val_acc = history.history.get('val_accuracy', [])
    loss = history.history.get('loss', [])
    val_loss = history.history.get('val_loss', [])
    epochs = range(1, len(acc) + 1)
    
    # Plot accuracy
    axes[0].plot(epochs, acc, 'b-o', label='Training Accuracy', linewidth=2, markersize=8)
    axes[0].plot(epochs, val_acc, 'r-s', label='Validation Accuracy', linewidth=2, markersize=8)
    axes[0].set_title('Model Accuracy', fontsize=14, fontweight='bold')
    axes[0].set_xlabel('Epoch', fontsize=12)
    axes[0].set_ylabel('Accuracy', fontsize=12)
    axes[0].legend(loc='lower right', fontsize=10)
    axes[0].grid(True, alpha=0.3)
    axes[0].set_ylim([0, 1.05])
    
    # Plot loss
    axes[1].plot(epochs, loss, 'b-o', label='Training Loss', linewidth=2, markersize=8)
    axes[1].plot(epochs, val_loss, 'r-s', label='Validation Loss', linewidth=2, markersize=8)
    axes[1].set_title('Model Loss', fontsize=14, fontweight='bold')
    axes[1].set_xlabel('Epoch', fontsize=12)
    axes[1].set_ylabel('Loss', fontsize=12)
    axes[1].legend(loc='upper right', fontsize=10)
    axes[1].grid(True, alpha=0.3)
    
    plt.tight_layout()
    
    if save_path:
        plt.savefig(save_path, dpi=300, bbox_inches='tight', facecolor='white')
        logger.info(f"Training history plot saved to {save_path}")
    
    if show_plot:
        plt.show()
    
    plt.close()


def plot_confusion_matrix(y_true, y_pred, class_names, save_path: str = None, show_plot: bool = False):
    """
    Plot confusion matrix
    
    Args:
        y_true: True labels
        y_pred: Predicted labels
        class_names: List of class names
        save_path: Path to save the plot
        show_plot: Whether to display the plot
    """
    cm = confusion_matrix(y_true, y_pred)
    
    plt.figure(figsize=(10, 8))
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues',
                xticklabels=class_names,
                yticklabels=class_names,
                annot_kws={'size': 14},
                cbar_kws={'label': 'Count'})
    plt.title('Confusion Matrix', fontsize=16, fontweight='bold', pad=20)
    plt.xlabel('Predicted Label', fontsize=12)
    plt.ylabel('True Label', fontsize=12)
    plt.xticks(rotation=45, ha='right')
    plt.yticks(rotation=0)
    plt.tight_layout()
    
    if save_path:
        plt.savefig(save_path, dpi=300, bbox_inches='tight', facecolor='white')
        logger.info(f"Confusion matrix saved to {save_path}")
    
    if show_plot:
        plt.show()
    
    plt.close()


def plot_prediction_probabilities(probabilities, class_names, save_path: str = None, show_plot: bool = False):
    """
    Plot prediction probabilities as a bar chart
    
    Args:
        probabilities: Array of class probabilities
        class_names: List of class names
        save_path: Path to save the plot
        show_plot: Whether to display the plot
    """
    plt.figure(figsize=(10, 6))
    
    colors = ['#2ecc71' if p == max(probabilities) else '#3498db' for p in probabilities]
    
    bars = plt.bar(class_names, probabilities, color=colors, edgecolor='black', linewidth=1.5)
    
    # Add value labels on bars
    for bar, prob in zip(bars, probabilities):
        height = bar.get_height()
        plt.text(bar.get_x() + bar.get_width()/2., height + 0.01,
                f'{prob:.2%}', ha='center', va='bottom', fontsize=12, fontweight='bold')
    
    plt.title('Prediction Probabilities', fontsize=16, fontweight='bold', pad=20)
    plt.xlabel('Disease Class', fontsize=12)
    plt.ylabel('Probability', fontsize=12)
    plt.ylim([0, 1.15])
    plt.xticks(rotation=45, ha='right')
    plt.grid(axis='y', alpha=0.3)
    plt.tight_layout()
    
    if save_path:
        plt.savefig(save_path, dpi=300, bbox_inches='tight', facecolor='white')
        logger.info(f"Prediction probabilities plot saved to {save_path}")
    
    if show_plot:
        plt.show()
    
    plt.close()


def plot_class_distribution(y, class_names, save_path: str = None, show_plot: bool = False):
    """
    Plot class distribution in dataset
    
    Args:
        y: Array of labels
        class_names: List of class names
        save_path: Path to save the plot
        show_plot: Whether to display the plot
    """
    unique, counts = np.unique(y, return_counts=True)
    
    plt.figure(figsize=(10, 6))
    
    colors = plt.cm.Set3(np.linspace(0, 1, len(unique)))
    bars = plt.bar([class_names[i] for i in unique], counts, color=colors, edgecolor='black', linewidth=1.5)
    
    # Add value labels on bars
    for bar, count in zip(bars, counts):
        height = bar.get_height()
        plt.text(bar.get_x() + bar.get_width()/2., height + 0.5,
                str(count), ha='center', va='bottom', fontsize=12, fontweight='bold')
    
    plt.title('Class Distribution in Dataset', fontsize=16, fontweight='bold', pad=20)
    plt.xlabel('Disease Class', fontsize=12)
    plt.ylabel('Number of Samples', fontsize=12)
    plt.xticks(rotation=45, ha='right')
    plt.grid(axis='y', alpha=0.3)
    plt.tight_layout()
    
    if save_path:
        plt.savefig(save_path, dpi=300, bbox_inches='tight', facecolor='white')
        logger.info(f"Class distribution plot saved to {save_path}")
    
    if show_plot:
        plt.show()
    
    plt.close()


def plot_sample_images(X, y, class_names, num_samples: int = 4, save_path: str = None, show_plot: bool = False):
    """
    Plot sample images from each class
    
    Args:
        X: Image array
        y: Labels array
        class_names: List of class names
        num_samples: Number of samples per class
        save_path: Path to save the plot
        show_plot: Whether to display the plot
    """
    fig, axes = plt.subplots(len(class_names), num_samples, figsize=(15, 3 * len(class_names)))
    
    for class_idx, class_name in enumerate(class_names):
        # Get indices for this class
        class_indices = np.where(y == class_idx)[0][:num_samples]
        
        for sample_idx, img_idx in enumerate(class_indices):
            ax = axes[class_idx, sample_idx] if len(class_names) > 1 else axes[sample_idx]
            ax.imshow(X[img_idx])
            
            if sample_idx == 0:
                ax.set_ylabel(class_name, fontsize=12, fontweight='bold')
            
            if class_idx == 0:
                ax.set_title(f'Sample {sample_idx + 1}', fontsize=10)
            
            ax.axis('off')
    
    plt.suptitle('Sample Images from Dataset', fontsize=16, fontweight='bold', y=1.02)
    plt.tight_layout()
    
    if save_path:
        plt.savefig(save_path, dpi=300, bbox_inches='tight', facecolor='white')
        logger.info(f"Sample images plot saved to {save_path}")
    
    if show_plot:
        plt.show()
    
    plt.close()


if __name__ == "__main__":
    # Example usage
    print("Plotting utilities module loaded successfully!")
    print("Available functions:")
    print("  - plot_training_history(history, save_path)")
    print("  - plot_confusion_matrix(y_true, y_pred, class_names, save_path)")
    print("  - plot_prediction_probabilities(probabilities, class_names, save_path)")
    print("  - plot_class_distribution(y, class_names, save_path)")
    print("  - plot_sample_images(X, y, class_names, num_samples, save_path)")

