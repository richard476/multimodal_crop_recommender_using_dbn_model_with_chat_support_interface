import type { AnalysisMode } from '../store/AgriStore';

export interface SoilData {
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    ph: number;
}

export interface RecommendationResult {
    primaryRecommendation: string;
    confidence: number;
    analysisSummary: string;
    actionPlan: string[];
    riskFactors: string[];
    generatedVisuals?: string[];
}

const API_BASE = "http://localhost:8000/api";

export async function analyzeFarmData(
    mode: AnalysisMode,
    language: string,
    soilData?: SoilData,
    imageBase64?: string
): Promise<RecommendationResult> {
    
    try {
        if (mode === 'Crop') {
            if (!soilData) throw new Error("Soil data required for crop recommendation");
            
            const payload = {
                ...soilData,
                language
            };

            const response = await fetch(`${API_BASE}/predict/crop`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`Backend error: ${response.statusText}`);
            }

            return await response.json();

        } else if (mode === 'Pest') {
             if (!imageBase64) throw new Error("Image required for pest detection");
             
             // Convert base64 back to a Blob for FormData submission so FastAPI UploadFile works
             const base64Data = imageBase64.split(',')[1] || imageBase64;
             const mimeType = imageBase64.split(';')[0].split(':')[1] || 'image/jpeg';
             
             const byteCharacters = atob(base64Data);
             const byteArrays = [];
             for (let offset = 0; offset < byteCharacters.length; offset += 512) {
                 const slice = byteCharacters.slice(offset, offset + 512);
                 const byteNumbers = new Array(slice.length);
                 for (let i = 0; i < slice.length; i++) {
                     byteNumbers[i] = slice.charCodeAt(i);
                 }
                 const byteArray = new Uint8Array(byteNumbers);
                 byteArrays.push(byteArray);
             }
             const blob = new Blob(byteArrays, { type: mimeType });

             const formData = new FormData();
             formData.append("image", blob, "upload.jpg");
             formData.append("language", language);

             const response = await fetch(`${API_BASE}/predict/pest`, {
                 method: 'POST',
                 body: formData
             });

             if (!response.ok) {
                 throw new Error(`Backend error: ${response.statusText}`);
             }
             
             return await response.json();
        } else {
            throw new Error("Invalid mode");
        }
    } catch (error) {
        console.error("API Service Error:", error);
        throw error;
    }
}

export async function sendChatMessage(message: string): Promise<{reply: string, search_used: boolean}> {
    try {
        const response = await fetch(`${API_BASE}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message })
        });
        if (!response.ok) {
            throw new Error(`Backend error: ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Chat API Service Error:", error);
        throw error;
    }
}

