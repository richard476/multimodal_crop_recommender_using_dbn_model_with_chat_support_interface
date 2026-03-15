"""
Configuration module for API keys and environment variables
"""

import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

class Config:
    """Application configuration from environment variables"""
    
    # Google APIs
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
    GOOGLE_VISION_API_KEY = os.getenv("GOOGLE_VISION_API_KEY", "")
    GOOGLE_VISION_PROJECT_ID = os.getenv("GOOGLE_VISION_PROJECT_ID", "")
    GOOGLE_MAPS_API_KEY = os.getenv("GOOGLE_MAPS_API_KEY", "")
    GOOGLE_EARTH_KEY = os.getenv("GOOGLE_EARTH_KEY", "")
    
    # Weather APIs
    OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "")
    WEATHER_API_KEY = os.getenv("WEATHER_API_KEY", "")
    
    # Satellite & Agricultural Data
    SENTINEL_HUB_API_KEY = os.getenv("SENTINEL_HUB_API_KEY", "")
    
    # Pest Detection APIs
    PEST_DETECTION_API_KEY_PLANT_ID = os.getenv("PEST_DETECTION_API_KEY_PLANT_ID", "")
    
    # Crop Health Monitoring
    NDVI_SERVICE_KEY = os.getenv("NDVI_SERVICE_KEY", "")
    
    # Azure Vision (fallback)
    AZURE_VISION_ENDPOINT = os.getenv("AZURE_VISION_ENDPOINT", "")
    AZURE_VISION_KEY = os.getenv("AZURE_VISION_KEY", "")
    
    @staticmethod
    def validate_keys() -> dict:
        """Validate that required API keys are configured"""
        status = {
            "gemini": bool(Config.GEMINI_API_KEY),
            "google_vision": bool(Config.GOOGLE_VISION_API_KEY),
            "openweather": bool(Config.OPENWEATHER_API_KEY),
            "weather_api": bool(Config.WEATHER_API_KEY),
            "sentinel_hub": bool(Config.SENTINEL_HUB_API_KEY),
            "plant_id": bool(Config.PEST_DETECTION_API_KEY_PLANT_ID),
            "google_maps": bool(Config.GOOGLE_MAPS_API_KEY),
        }
        return status
    
    @staticmethod
    def log_config():
        """Log configuration status (without exposing actual keys)"""
        status = Config.validate_keys()
        print("\n" + "="*50)
        print("API Configuration Status:")
        print("="*50)
        for key, configured in status.items():
            status_symbol = "✅" if configured else "⚠️"
            print(f"{status_symbol} {key.replace('_', ' ').title()}: {'Configured' if configured else 'Not configured'}")
        print("="*50 + "\n")
