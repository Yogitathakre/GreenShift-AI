<<<<<<< HEAD
# 🌿 GreenShift AI – Carbon Footprint Tracker

> **Final Year Engineering Project** | AI-Powered Carbon Footprint Tracker

---

## 📋 Project Overview

GreenShift AI is a complete, production-ready web application that helps users track, analyze, and reduce their carbon footprint using AI-powered insights. Built entirely with HTML, CSS, and Vanilla JavaScript — no backend required.

---

## 🚀 How to Run

1. **Download / Clone** the project folder
2. **Open `index.html`** in any modern web browser
3. No server or build tools needed!

> ⚠️ For the Leaflet map to work, you need an internet connection (it loads OpenStreetMap tiles).

---

## 📁 Project Structure

```
greenshift-ai/
│
├── index.html          → Landing Page
├── login.html          → Login Page
├── register.html       → Register Page
├── dashboard.html      → User Dashboard
├── calculator.html     → 5-Step Carbon Calculator
├── result.html         → AI Analysis Results
├── history.html        → History & Trends
│
├── css/
│   ├── style.css       → Main Stylesheet (2000+ lines)
│   └── animations.css  → All Keyframe Animations
│
├── js/
│   ├── app.js          → Core App Logic (Auth, Navigation, Utils)
│   ├── calculator.js   → Carbon Calculation Engine
│   ├── charts.js       → Chart.js Integration
│   ├── ai-engine.js    → AI Insight Engine + Leaflet Map
│   ├── chatbot.js      → EcoBot AI Chatbot (16 topics)
│   ├── darkmode.js     → Dark/Light Theme Toggle
│   └── history.js      → History & CSV Export
│
└── assets/
    ├── images/         → Project images
    └── icons/          → Custom icons
```

---

## 🛠️ Tech Stack

| Technology | Usage |
|-----------|-------|
| HTML5 | Semantic structure, all 7 pages |
| CSS3 | Glassmorphism, animations, responsive |
| Vanilla JavaScript | All logic, no frameworks |
| Chart.js 4.4.0 | Pie, Bar, Line charts |
| Leaflet.js 1.9.4 | Interactive global emissions map |
| LocalStorage | User data persistence |
| Google Fonts | Poppins + Inter typography |
| Font Awesome 6.5 | Icon library |

---

## ✨ Features

### 🏠 Landing Page
- Animated hero with orbiting globe
- Particle effects background
- Animated counters (125K+ users, 48K+ tons saved)
- Feature cards with hover glow effects
- Step-by-step how-it-works section
- Mini comparison bar chart

### 🔐 Authentication
- Login with floating labels & validation
- Register with real-time password strength meter (5 levels)
- Show/hide password toggle
- Remember me checkbox
- LocalStorage-based session management

### 📊 Dashboard
- Sidebar navigation
- KPI cards: Total Carbon, Eco Score, Trees Equivalent, Count
- Doughnut chart: Emission breakdown by category
- Bar chart: You vs India vs Global averages
- Eco Achievement Badges (4 levels)
- Dark/Light mode toggle

### 🧮 5-Step Carbon Calculator
**Step 1 – Transport:** Car, fuel type, two-wheeler, bus/train, flights
**Step 2 – Energy:** Electricity kWh, AC hours, refrigerator, washing machine, water heater, energy source
**Step 3 – Food:** Diet type (3 options), red meat, dairy, packaged food, food waste
**Step 4 – Lifestyle:** Clothing, electronics, online deliveries, streaming, hotel stays
**Step 5 – Waste:** Recycling habit, plastic usage, garbage bags, composting

### 🤖 AI Engine
- IPCC-based emission factors
- India grid emission factor (0.82 kg CO₂/kWh)
- Personalized insights for each emission category
- Compares to India average (1.9t) and global average (7.1t)
- Eco score (0-100) calculation
- 4-level achievement badge system

### 📈 Results Page
- Animated SVG score ring
- AI-generated insights (8+ personalized tips)
- Pie chart: emission breakdown
- Bar chart: You vs India vs World
- **Carbon Reduction Simulator** with 4 sliders (real-time simulation)
- **Leaflet.js Map** with 12 global city markers
- Color-coded by emission level

### 📅 History Page
- All calculations stored in LocalStorage
- Stats: Best score, Average, Improvement %
- Multi-dataset line chart (Total + Transport + Energy + Food trends)
- Sortable data table with eco level badges
- CSV export functionality
- Clear history option

### 💬 EcoBot Chatbot
- Floating widget on all pages
- 16-topic knowledge base covering:
  - Carbon footprint basics
  - Transport tips
  - Diet & food emissions
  - Home energy efficiency
  - Aviation
  - Recycling & waste
  - Carbon offsetting
  - Climate change facts
  - Net zero & Paris Agreement
  - India-specific data
  - Calculator explanation
- Typing animation indicator
- Quick reply buttons

---

## 🎨 Design System

```css
Primary:    #22c55e  (Green)
Accent:     #4ade80  (Light Green)
Background: #0f172a  (Dark Navy)
Surface:    rgba(255,255,255,0.07) (Glass)
```

**Glassmorphism Cards:**
```css
background: rgba(255,255,255,0.07);
backdrop-filter: blur(12px);
border-radius: 16px;
border: 1px solid rgba(255,255,255,0.12);
```

---

## 📊 Emission Factors Used

| Category | Factor | Source |
|----------|--------|--------|
| India Grid | 0.82 kg CO₂/kWh | CEA 2023 |
| Petrol Car | 0.192 kg CO₂/km | IPCC |
| Electric Car | 0.050 kg CO₂/km | IPCC + India grid |
| Flight (Domestic) | 255 kg CO₂/flight | IPCC |
| Vegetarian Diet | 1.0 t CO₂/yr | DEFRA |
| Non-Veg Diet | 2.5 t CO₂/yr | DEFRA |

---

## 👨‍💻 Developer Notes

- All data stored in browser's **LocalStorage** — 100% private
- No server, no database, no API keys needed
- Compatible with: Chrome, Firefox, Safari, Edge
- Mobile-responsive with breakpoints at 1024px, 768px, 480px

---

## 📄 License

Built as a Final Year Engineering Project. For educational purposes.

---

*Built with 💚 for the Planet | GreenShift AI 2024*
=======
# GreenShift-AI
>>>>>>> 10e18dd078a2363b24499f84240db604dd628289
