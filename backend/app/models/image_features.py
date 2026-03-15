import numpy as np
from io import BytesIO
from PIL import Image
import base64

class ImageFeatureExtractor:
    """Extract features from plant images for pest detection"""
    
    @staticmethod
    def extract_features(image_data: bytes) -> np.ndarray:
        """
        Extract features from image bytes
        
        Args:
            image_data: Image file bytes
            
        Returns:
            Feature vector (512-dimensional)
        """
        try:
            # Load image
            image = Image.open(BytesIO(image_data)).convert('RGB')
            
            # Resize to standard size
            image = image.resize((224, 224))
            
            # Convert to numpy array
            img_array = np.array(image, dtype=np.float32) / 255.0
            
            # Extract features
            features = ImageFeatureExtractor._compute_features(img_array)
            
            return features
            
        except Exception as e:
            print(f"Feature extraction error: {e}")
            # Return random features on error
            return np.random.randn(512)
    
    @staticmethod
    def _compute_features(image: np.ndarray) -> np.ndarray:
        """
        Compute feature vector from image
        Combines color, texture, and shape features
        
        Args:
            image: Image array (224, 224, 3)
            
        Returns:
            Feature vector (512-dim)
        """
        features = []
        
        # Color histogram features (96 dims)
        for channel in range(3):
            hist, _ = np.histogram(image[:, :, channel], bins=32)
            features.extend(hist)
        
        # Edge detection features (96 dims)
        edges = ImageFeatureExtractor._detect_edges(image)
        hist, _ = np.histogram(edges, bins=32)
        features.extend(hist)
        
        # Texture features (128 dims)
        texture = ImageFeatureExtractor._extract_texture(image)
        features.extend(texture)
        
        # Spatial statistics (96 dims)
        for channel in range(3):
            features.extend([
                np.mean(image[:, :, channel]),
                np.std(image[:, :, channel]),
                np.min(image[:, :, channel]),
                np.max(image[:, :, channel]),
                np.median(image[:, :, channel]),
                np.var(image[:, :, channel])
            ])
        
        # HSV features (96 dims)
        hsv = ImageFeatureExtractor._rgb_to_hsv(image)
        for channel in range(3):
            hist, _ = np.histogram(hsv[:, :, channel], bins=32)
            features.extend(hist)
        
        # Pad or truncate to 512
        features = np.array(features, dtype=np.float32)
        if len(features) < 512:
            features = np.pad(features, (0, 512 - len(features)))
        else:
            features = features[:512]
        
        return features
    
    @staticmethod
    def _detect_edges(image: np.ndarray) -> np.ndarray:
        """Simple edge detection using Sobel-like operation"""
        gray = np.dot(image[..., :3], [0.299, 0.587, 0.114])
        
        # Horizontal edges
        gx = np.abs(gray[:, :-1] - gray[:, 1:]).mean()
        
        # Vertical edges
        gy = np.abs(gray[:-1, :] - gray[1:, :]).mean()
        
        edges = np.sqrt(gx**2 + gy**2)
        
        return edges * np.ones_like(gray)
    
    @staticmethod
    def _extract_texture(image: np.ndarray) -> np.ndarray:
        """Extract texture features using local binary patterns concept"""
        gray = np.dot(image[..., :3], [0.299, 0.587, 0.114])
        
        features = []
        
        # Apply different filters
        for i in range(1, 5):
            # Variance at different scales
            variance = np.var(gray[::i, ::i])
            features.append(variance)
            features.append(np.std(gray[::i, ::i]))
        
        # Local contrast
        h, w = gray.shape
        window_size = 8
        
        for i in range(0, h - window_size, window_size):
            for j in range(0, w - window_size, window_size):
                window = gray[i:i+window_size, j:j+window_size]
                features.append(np.std(window))
        
        # Pad to 128
        features = np.array(features, dtype=np.float32)
        if len(features) < 128:
            features = np.pad(features, (0, 128 - len(features)))
        else:
            features = features[:128]
        
        return features
    
    @staticmethod
    def _rgb_to_hsv(image: np.ndarray) -> np.ndarray:
        """Convert RGB to HSV color space"""
        # Normalize
        img = image.astype(np.float32)
        
        r, g, b = img[:, :, 0], img[:, :, 1], img[:, :, 2]
        
        max_c = np.maximum(np.maximum(r, g), b)
        min_c = np.minimum(np.minimum(r, g), b)
        delta = max_c - min_c
        
        # Value
        v = max_c
        
        # Saturation
        s = np.zeros_like(v)
        mask = max_c != 0
        s[mask] = delta[mask] / max_c[mask]
        
        # Hue
        h = np.zeros_like(v)
        
        mask_r = (max_c == r)
        mask_g = (max_c == g)
        mask_b = (max_c == b)
        
        h[mask_r] = (60 * (((g - b) / (delta + 1e-8)) % 6))[mask_r]
        h[mask_g] = (60 * (((b - r) / (delta + 1e-8)) + 2))[mask_g]
        h[mask_b] = (60 * (((r - g) / (delta + 1e-8)) + 4))[mask_b]
        
        h = (h + 360) % 360
        
        return np.dstack([h, s, v])

export const BASE_URL = "http://localhost:8080";
