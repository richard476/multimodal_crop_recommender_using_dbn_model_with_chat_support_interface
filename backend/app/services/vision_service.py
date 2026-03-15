"""
Google Cloud Vision API integration for pest detection
"""

import os
import json
import httpx
from typing import Dict, List
from app.config import Config

class VisionPestDetector:
    """Detect pests using Google Cloud Vision API"""
    
    def __init__(self):
        """Initialize Vision API client"""
        self.api_key = Config.GOOGLE_VISION_API_KEY
        self.project_id = Config.GOOGLE_VISION_PROJECT_ID
        self.base_url = "https://vision.googleapis.com/v1/images:annotate"
        
        if not self.api_key:
            print("⚠️ Google Vision API key not found. Using fallback mode.")
        else:
            print(f"✅ Google Vision API initialized for project: {self.project_id}")
        
        self.pest_keywords = {
            'aphid': ['aphid', 'greenfly', 'blackfly', 'plant lice'],
            'mite': ['mite', 'spider mite', 'red spider'],
            'whitefly': ['whitefly', 'white fly'],
            'leafhopper': ['leafhopper', 'hopper'],
            'caterpillar': ['caterpillar', 'worm', 'larvae'],
            'thrips': ['thrips', 'thunder bugs'],
            'scale_insect': ['scale', 'scale insect', 'mealy bug'],
            'borer': ['borer', 'stem borer'],
            'disease': ['blight', 'rust', 'mildew', 'rot', 'wilt', 'canker']
        }
    
    def detect_pests(self, image_bytes: bytes) -> Dict:
        """
        Detect pests in an image using Google Cloud Vision
        
        Args:
            image_bytes: Image file bytes
            
        Returns:
            Dictionary with pest detection results
        """
        if not self.api_key:
            return self._fallback_detection()
        
        try:
            import base64
            
            # Encode image to base64
            image_base64 = base64.b64encode(image_bytes).decode('utf-8')
            
            # Prepare request for Vision API
            request_body = {
                "requests": [
                    {
                        "image": {
                            "content": image_base64
                        },
                        "features": [
                            {"type": "LABEL_DETECTION", "maxResults": 10},
                            {"type": "OBJECT_LOCALIZATION", "maxResults": 10},
                            {"type": "TEXT_DETECTION"}
                        ]
                    }
                ]
            }
            
            # Call Vision API
            import httpx
            response = httpx.post(
                self.base_url,
                params={"key": self.api_key},
                json=request_body,
                timeout=30.0
            )
            
            if response.status_code != 200:
                print(f"Vision API Error: {response.text}")
                return self._fallback_detection()
            
            result = response.json()
            
            # Extract pest-related detections
            annotations = result.get("responses", [{}])[0]
            labels = annotations.get("labelAnnotations", [])
            
            detected_pests = self._extract_pests(labels)
            
            if detected_pests:
                primary_pest = detected_pests[0]
                return {
                    "primaryRecommendation": primary_pest['name'],
                    "confidence": min(primary_pest['confidence'], 0.95),
                    "all_detections": detected_pests,
                    "method": "Google Cloud Vision"
                }
            else:
                return {
                    "primaryRecommendation": "Healthy Plant",
                    "confidence": 0.85,
                    "analysisSummary": "No pests or diseases detected in the image.",
                    "method": "Google Cloud Vision"
                }
                
        except Exception as e:
            print(f"Vision API Error: {e}")
            return self._fallback_detection()
    
    def _extract_pests(self, labels) -> List[Dict]:
        """Extract pest-related labels from Vision API response"""
        detected_pests = []
        
        for label in labels:
            description = label.description.lower()
            confidence = label.score
            
            # Check if label matches any pest keyword
            for pest_type, keywords in self.pest_keywords.items():
                if any(keyword in description for keyword in keywords):
                    detected_pests.append({
                        'name': label.description,
                        'type': pest_type,
                        'confidence': confidence
                    })
                    break
        
        # Sort by confidence
        detected_pests.sort(key=lambda x: x['confidence'], reverse=True)
        return detected_pests
    
    def _fallback_detection(self) -> Dict:
        """Fallback detection when Vision API is unavailable"""
        return {
            "primaryRecommendation": "Unable to analyze",
            "confidence": 0.0,
            "analysisSummary": "Vision API unavailable. Please ensure GOOGLE_VISION_API_KEY is configured.",
            "method": "fallback"
        }
    
    def get_recommendations(self, pest_name: str) -> Dict:
        """Get control recommendations for identified pest"""
        recommendations = {
            "Aphid": {
                "summary": "Aphid infestation detected. These soft-bodied insects cause yellowing and stunted growth.",
                "action_plan": [
                    "Spray with insecticidal soap or neem oil",
                    "Introduce ladybugs for biological control",
                    "Prune heavily infested leaves",
                    "Increase water pressure to dislodge aphids"
                ],
                "risk_factors": [
                    "Rapid spread to adjacent plants",
                    "Sooty mold growth on honeydew",
                    "Vector for plant viruses"
                ]
            },
            "Mite": {
                "summary": "Spider mite infestation identified. Causes stippling and fine webbing on leaves.",
                "action_plan": [
                    "Apply sulfur dust or miticide",
                    "Increase humidity to suppress mites",
                    "Remove heavily infested leaves",
                    "Release predatory mites if available"
                ],
                "risk_factors": [
                    "Rapid population growth in hot, dry conditions",
                    "Difficult to control once established",
                    "Can cause severe leaf drop"
                ]
            },
            "Whitefly": {
                "summary": "Whitefly detected. Small white insects congregate on leaf undersides.",
                "action_plan": [
                    "Use yellow sticky traps for monitoring",
                    "Spray with pyrethrin or insecticidal soap",
                    "Improve air circulation",
                    "Remove infested leaves promptly"
                ],
                "risk_factors": [
                    "Transmits plant viruses",
                    "Can reach epidemic levels quickly",
                    "Develops resistance to insecticides"
                ]
            },
            "Healthy Plant": {
                "summary": "Plant appears healthy with no visible signs of pest or disease infestation.",
                "action_plan": [
                    "Continue regular monitoring",
                    "Maintain good cultural practices",
                    "Keep records of spray applications",
                    "Scout weekly for early pest detection"
                ],
                "risk_factors": [
                    "Stay vigilant for emerging problems",
                    "Monitor weather for disease conditions"
                ]
            }
        }
        
        return recommendations.get(pest_name, {
            "summary": f"{pest_name} detected. Monitor closely.",
            "action_plan": ["Scout and monitor regularly", "Apply appropriate control measure"],
            "risk_factors": ["Can spread rapidly"]
        })
