# NeuroScan — Alzheimer's MRI Analyzer
### React + Node.js Full-Stack Version

---

## Project Structure

```
alzheimer_react/
├── client/                  ← React frontend (port 3000)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js / index.css
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── UploadZone.js
│   │   │   ├── ResultsPanel.js
│   │   │   └── LoadingSteps.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── AnalyzePage.js
│   │   │   ├── ModelsPage.js
│   │   │   └── AboutPage.js
│   │   └── hooks/
│   │       └── usePredict.js
│   └── package.json
│
├── server/                  ← Node.js / Express API (port 5000)
│   ├── index.js
│   ├── config/
│   │   └── constants.js
│   ├── routes/
│   │   ├── health.js
│   │   ├── models.js
│   │   └── predict.js
│   ├── utils/
│   │   └── demoPredictor.js
│   ├── uploads/             ← temp upload folder (auto-created)
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## Setup (step by step)

### Requirements
- Node.js 18+ → https://nodejs.org
- npm (comes with Node)

---

### Step 1 — Install server dependencies
```bash
cd server
npm install
```

### Step 2 — Install client dependencies
```bash
cd ../client
npm install
```

---

### Step 3 — Start the server
```bash
cd server
npm run dev       # with auto-reload (nodemon)
# OR
npm start         # production
```
Server runs at: **http://localhost:5000**

### Step 4 — Start the React app (new terminal)
```bash
cd client
npm start
```
App opens at: **http://localhost:3000**

---

## API Endpoints

| Method | Endpoint             | Description                          |
|--------|----------------------|--------------------------------------|
| GET    | /api/health          | Server status + model info           |
| GET    | /api/models          | All 7 model configs + accuracies     |
| GET    | /api/models/preprocessing | 5-step pipeline info            |
| POST   | /api/predict         | Upload MRI → get predictions         |

### POST /api/predict
```
Content-Type: multipart/form-data
Field name: "file"
Accepted: JPG, PNG, WEBP, GIF (max 16MB)
```

### Response example
```json
{
  "success": true,
  "demoMode": true,
  "consensus": {
    "predictedClass": "EMCI",
    "className": "Early Mild Cognitive Impairment",
    "confidence": 78.4,
    "explanation": "...",
    "color": "#8B4513",
    "bgColor": "#FDF0E0",
    "voteCounts": { "NC": 1, "SMC": 0, "EMCI": 5, ... }
  },
  "perModel": {
    "EfficientNetB0": { "predictedClass": "EMCI", "confidence": 91.2, ... },
    ...
  },
  "numModels": 7
}
```

---

## Connecting real Python ML models

When you have trained the Python models (from the Python project):

1. Start the Python FastAPI server:
```bash
cd ../python_project
uvicorn model_server:app --port 8000
```

2. Edit `server/.env`:
```
USE_PYTHON_MODELS=true
PYTHON_MODEL_URL=http://localhost:8000
```

3. Restart the Node server.

---

## Pages

| Route      | Description                                    |
|------------|------------------------------------------------|
| /          | Home — hero, model accuracy strip, pipeline    |
| /analyze   | Upload MRI → run analysis → view results       |
| /models    | All 7 models with accuracy chart + descriptions|
| /about     | AD stages, tech stack, references, disclaimer  |

---

## Disclaimer
For educational and research purposes only.  
Not a medical device. Not for clinical diagnosis.  
Always consult a qualified neurologist.
