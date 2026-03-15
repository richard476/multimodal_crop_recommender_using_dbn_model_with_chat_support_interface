# AgriMind: Multimodal Crop Recommender & AI Agronomist

AgriMind is a comprehensive agricultural assistant powered by Deep Belief Networks (DBN) and Generative AI. It provides farmers and agronomists with data-driven insights through crop recommendations, pest detection, and real-time chat support.

## 🚀 Key Features

- **Multimodal Crop Recommendation**: Uses a DBN-based model to suggest the most suitable crops based on soil parameters (N, P, K, pH).
- **Vision-Based Pest Detection**: Integrates Google Cloud Vision to identify pests from uploaded images and provides actionable treatment plans.
- **AI Agronomist Chat**: A real-time chat interface powered by the Gemini API, providing expert-level agricultural advice.
- **Weather Insights**: Integrated weather data and forecasts to aid in farm management decisions.

## 🛠 Tech Stack

### Backend
- **Framework**: FastAPI (Python)
- **AI/ML**: Deep Belief Networks (DBN), Gemini API (Generative AI)
- **Services**: Google Cloud Vision API, OpenWeather API, WeatherAPI

### Frontend
- **Framework**: React + Vite + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: MobX (AgriStore)

## 📦 Project Structure

```text
.
├── backend/            # FastAPI Backend application
│   ├── app/           # Core application logic
│   └── requirements.txt
├── frontend/           # React + Vite Frontend
│   ├── src/           # Component and view logic
│   └── package.json
└── .gitignore          # Git exclusion rules
```

## ⚙️ Quick Start

### Backend Setup
1. Navigate to the `backend` directory.
2. Create a virtual environment: `python -m venv .venv`
3. Activate it: `source .venv/bin/activate` (Mac/Linux) or `.venv\Scripts\activate` (Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Configure `.env` with your API keys (Gemini, Google Cloud, OpenWeather).
6. Run the server: `python app/main.py`

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`
3. Configure `.env` with the backend URL.
4. Start the development server: `npm run dev`

## 📄 License
This project is part of a major academic project.
