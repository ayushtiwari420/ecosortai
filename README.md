# EcoSort AI — Full Stack Project

## Overview

EcoSort AI is an AI-powered smart waste segregation and recycling assistant built with React, Vite, Tailwind CSS, Node.js, Express, and Google Gemini Vision API.

**Supports UN SDG 12: Responsible Consumption and Production**

---

## Features

- 🔍 **AI Waste Scanner** — Upload or capture waste images for instant Gemini Vision analysis
- 💬 **AI Chat Assistant** — Natural language waste and recycling Q&A
- 📊 **Dashboard** — Track scan history, waste statistics, and carbon impact
- 🌍 **SDG 12 Page** — Educational content about sustainable development
- 🎯 **Daily Eco Challenges** — Actionable sustainability habits
- 🏷️ **10 Waste Categories** — Organic, Plastic, Metal, Glass, E-Waste, Hazardous, Medical, Paper, Textile, Mixed
- 🌙 **Dark Mode** — Premium glass-morphism UI

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Animations | Framer Motion |
| Charts | Recharts |
| Icons | React Icons (Remix Icons) |
| Backend | Node.js, Express.js |
| AI | Google Gemini 2.5 Flash |

---

## Project Structure

```
ecosort-ai/
├── backend/
│   ├── controllers/         # Route handlers
│   │   ├── scanController.js
│   │   ├── chatController.js
│   │   └── historyController.js
│   ├── routes/              # Express routes
│   │   ├── scan.js
│   │   ├── chat.js
│   │   └── history.js
│   ├── services/            # Gemini API integrations
│   │   ├── geminiVision.js
│   │   └── geminiChat.js
│   ├── prompts/             # AI prompt templates
│   │   └── wasteAnalysis.js
│   ├── utils/
│   │   └── historyStore.js  # In-memory history store
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/      # Reusable UI components
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── WasteBadge.jsx
    │   │   ├── EcoScore.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   ├── SkeletonCard.jsx
    │   │   ├── Disclaimer.jsx
    │   │   └── AnimatedComponents.jsx
    │   ├── pages/           # Application pages
    │   │   ├── Landing.jsx
    │   │   ├── Scanner.jsx
    │   │   ├── Result.jsx
    │   │   ├── ChatAssistant.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── AboutSDG.jsx
    │   │   └── Contact.jsx
    │   ├── context/
    │   │   └── AppContext.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   └── wasteCategories.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## Quick Start

### Prerequisites

- Node.js 18+
- Google Gemini API Key → [Get one here](https://aistudio.google.com/app/apikey)

---

### 1. Clone / Navigate to Project

```bash
cd ecosort-ai
```

### 2. Setup Backend

```bash
cd backend
npm install

# Create .env from example
cp .env.example .env

# Edit .env and add your Gemini API key:
# GEMINI_API_KEY=your_key_here
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

### 4. Start Development

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Visit: **http://localhost:5173**

---

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/scan` | Analyze waste image via Gemini Vision |
| POST | `/chat` | Send chat message to Gemini AI |
| GET | `/history` | Fetch scan history |
| GET | `/history/stats` | Fetch scan statistics |
| GET | `/health` | Health check |

### POST /scan Request Body
```json
{
  "image": "data:image/jpeg;base64,...",
  "mimeType": "image/jpeg"
}
```

### POST /scan Response
```json
{
  "success": true,
  "data": {
    "item": "Plastic Bottle",
    "material": "PET Plastic",
    "category": "Plastic",
    "confidence": "97%",
    "recyclable": true,
    "reusable": true,
    "reuse": "Can be repurposed as a plant pot",
    "dispose": "Rinse and place in blue recycling bin",
    "bin": "Blue / Recyclables Bin",
    "impact": "Takes 450 years to decompose",
    "decomposition": "450 years",
    "carbonImpact": "Producing 1 PET bottle emits ~69g CO2",
    "tips": ["..."],
    "fact": "Over 1 million plastic bottles are purchased every minute",
    "environmentalScore": 5,
    "hazardous": false,
    "recyclabilityReason": "PET plastic is widely recyclable"
  }
}
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | ✅ Yes | Google Gemini API key |
| `PORT` | No | Server port (default: 5000) |
| `NODE_ENV` | No | Environment (development/production) |
| `FRONTEND_URL` | No | Frontend URL for CORS |

### Frontend (`frontend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | No | Backend URL (leave empty for Vite proxy) |

---

## Deployment

### Backend (Railway / Render / Fly.io)

1. Push backend folder to a repo
2. Set environment variable `GEMINI_API_KEY`
3. Set `FRONTEND_URL` to your deployed frontend URL
4. Start command: `node server.js`

### Frontend (Vercel / Netlify)

1. Push frontend folder to a repo
2. Set `VITE_API_URL` to your deployed backend URL
3. Build command: `npm run build`
4. Output directory: `dist`

### Docker (Optional)

```bash
# Backend
cd backend
docker build -t ecosort-backend .
docker run -e GEMINI_API_KEY=your_key -p 5000:5000 ecosort-backend

# Frontend
cd frontend
docker build -t ecosort-frontend .
docker run -p 80:80 ecosort-frontend
```

---

## Waste Categories & Color Legend

| Category | Color | Bin |
|----------|-------|-----|
| Organic | 🟢 Green | Green/Organic Bin |
| Plastic | 🔵 Blue | Blue/Recycling Bin |
| Paper | 🟤 Brown | Brown/Paper Bin |
| Metal | ⚪ Gray | Gray/Metal Bin |
| Glass | 🩵 Cyan | Glass Container |
| Electronic Waste | 🟣 Purple | E-Waste Center |
| Hazardous Waste | 🔴 Red | Hazardous Facility |
| Medical Waste | 🔴 Dark Red | Medical Disposal |
| Textile Waste | 🩷 Pink | Textile Recycling |
| Mixed Waste | 🟠 Orange | General Waste |

---

## Responsible AI Notice

> ⚠️ AI predictions may occasionally be incorrect. Always follow your local municipality's recycling guidelines for confirmed disposal instructions.

---

## SDG Alignment

EcoSort AI directly supports:
- **SDG 12.5** — Substantially reduce waste generation through prevention, reduction, recycling and reuse
- **SDG 12.8** — Ensure people everywhere have relevant information for sustainable development
- **SDG 13** — Climate action through reduced carbon emissions

---

## License

MIT License — Free to use, modify, and distribute for educational and commercial purposes.
