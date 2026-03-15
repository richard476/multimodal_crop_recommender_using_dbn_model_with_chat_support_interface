from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import httpx
import os
import json
import base64
from app.config import Config
from app.models import DBNModel, ImageFeatureExtractor
from app.services.vision_service import VisionPestDetector

# Log configuration status
Config.log_config()

app = FastAPI(title="AgriMind DBN Model API")

# Initialize ML Models
crop_model = DBNModel(model_type="crop")
pest_model = DBNModel(model_type="pest")

# Initialize Vision Service for pest detection
vision_detector = VisionPestDetector()

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Get API keys from config
gemini_key = Config.GEMINI_API_KEY
openweather_key = Config.OPENWEATHER_API_KEY
weather_api_key = Config.WEATHER_API_KEY

class SoilData(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    ph: float
    language: str = "English"

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def read_root():
    return {
        "status": "AgriMind Backend is running",
        "api_keys_configured": Config.validate_keys()
    }

@app.get("/api/health")
def health_check():
    """Health check endpoint with configuration status"""
    return {
        "status": "healthy",
        "config": Config.validate_keys()
    }

@app.get("/api/weather/{latitude}/{longitude}")
async def get_weather(latitude: float, longitude: float):
    """Get weather data for location using OpenWeather API"""
    if not openweather_key:
        raise HTTPException(status_code=400, detail="OpenWeather API key not configured")
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                "https://api.openweathermap.org/data/2.5/weather",
                params={
                    "lat": latitude,
                    "lon": longitude,
                    "appid": openweather_key,
                    "units": "metric"
                },
                timeout=10.0
            )
        
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail=response.text)
        
        return response.json()
    except Exception as e:
        print(f"Weather API Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/weather-forecast/{latitude}/{longitude}")
async def get_weather_forecast(latitude: float, longitude: float):
    """Get weather forecast using WeatherAPI"""
    if not weather_api_key:
        raise HTTPException(status_code=400, detail="Weather API key not configured")
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                "https://api.weatherapi.com/v1/current.json",
                params={
                    "key": weather_api_key,
                    "q": f"{latitude},{longitude}",
                    "aqi": "yes"
                },
                timeout=10.0
            )
        
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail=response.text)
        
        return response.json()
    except Exception as e:
        print(f"WeatherAPI Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

def _get_mock_crop_response(data: SoilData):
    return {
        "primaryRecommendation": "Wheat (Triticum aestivum)",
        "confidence": 0.92,
        "analysisSummary": f"Based on your soil parameters (N:{data.nitrogen}, P:{data.phosphorus}, K:{data.potassium}, pH:{data.ph}), Wheat is highly suitable. The slightly alkaline pH and nutrient balance supports optimal grain yield.",
        "actionPlan": [
            "Prepare soil by deep plowing to 15-20cm.",
            "Apply basal dose of remaining required NPK.",
            "Ensure proper irrigation channels are established."
        ],
        "riskFactors": [
            "Susceptible to early rust if humidity exceeds 80%.",
            "Requires careful water management during tillering stage."
        ],
        "generatedVisuals": ["https://images.unsplash.com/photo-1592982537447-6f2c6e0a3023?q=80&w=600&auto=format&fit=crop"]
    }

def _get_mock_pest_response():
    return {
        "primaryRecommendation": "Aphid Infestation",
        "confidence": 0.88,
        "analysisSummary": "Visual analysis indicates a probable aphid infestation. The presence of honeydew and characteristic leaf curling are strong indicators.",
        "actionPlan": [
            "Apply insecticidal soap or neem oil immediately.",
            "Introduce natural predators like ladybugs if applicable.",
            "Prune heavily infested leaves and destroy them."
        ],
        "riskFactors": [
            "Rapid spread to adjacent healthy plants.",
            "Sooty mold growth on honeydew exudate."
        ],
        "generatedVisuals": ["https://images.unsplash.com/photo-1518534154673-c8004f2d2dc4?q=80&w=600&auto=format&fit=crop"]
    }

@app.post("/api/predict/crop")
async def predict_crop(data: SoilData):
    try:
        # Use ML model for prediction
        result = crop_model.predict_crop(
            nitrogen=data.nitrogen,
            phosphorus=data.phosphorus,
            potassium=data.potassium,
            ph=data.ph
        )
        result["generatedVisuals"] = ["https://images.unsplash.com/photo-1592982537447-6f2c6e0a3023?q=80&w=600&auto=format&fit=crop"]
        return result
    except Exception as e:
        print(f"Gemini API Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/predict/pest")
async def predict_pest(
    image: UploadFile = File(...), 
    language: str = Form("English")
):
    try:
        image_content = await image.read()
        
        # Use Google Cloud Vision for pest detection
        vision_result = vision_detector.detect_pests(image_content)
        
        # Get recommendations for the detected pest
        pest_name = vision_result.get("primaryRecommendation", "Unknown")
        recommendations = vision_detector.get_recommendations(pest_name)
        
        result = {
            "primaryRecommendation": pest_name,
            "confidence": vision_result.get("confidence", 0.8),
            "analysisSummary": recommendations.get("summary", "Plant health analysis complete."),
            "actionPlan": recommendations.get("action_plan", []),
            "riskFactors": recommendations.get("risk_factors", []),
            "method": vision_result.get("method", "Google Cloud Vision"),
            "generatedVisuals": ["https://images.unsplash.com/photo-1518534154673-c8004f2d2dc4?q=80&w=600&auto=format&fit=crop"]
        }
        
        return result
    except Exception as e:
        print(f"Gemini API Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat")
async def chat_with_agronomist(request: ChatRequest):
    if not gemini_key:
         return {
             "reply": "This is a mock response because GEMINI_API_KEY is not set. A real response would utilize Google Search to find up-to-date agronomy information.",
             "search_used": False
         }
         
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
                params={"key": gemini_key},
                json={
                    "system_instruction": {
                        "parts": [
                            {
                                "text": "You are an expert Agronomist with deep knowledge of crop management, pest control, soil health, and sustainable farming practices. Provide detailed, practical recommendations based on the user's agricultural questions."
                            }
                        ]
                    },
                    "contents": [
                        {
                            "parts": [
                                {"text": request.message}
                            ]
                        }
                    ]
                },
                timeout=30.0
            )
        
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail=response.text)
            
        result_data = response.json()
        reply_text = result_data['candidates'][0]['content']['parts'][0]['text']
        
        return {
            "reply": reply_text,
            "search_used": False
        }
        
    except Exception as e:
        print(f"Gemini Chat API Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
