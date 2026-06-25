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
