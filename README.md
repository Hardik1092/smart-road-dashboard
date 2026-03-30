# 🛡️ Smart Road Safety IoT Dashboard — Mumbai

A modern React dashboard UI for a college project demo. Fully frontend-only — no backend, no APIs, all dummy data.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 3. Start the dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Folder Structure

```
smart-road-dashboard/
├── public/
│   └── index.html          ← Google Fonts loaded here
├── src/
│   ├── data/
│   │   └── dummyData.js    ← All hardcoded dummy data
│   ├── components/
│   │   ├── Header.jsx      ← Title, live clock, status pill
│   │   ├── MetricCards.jsx ← 5 KPI cards
│   │   ├── MapSection.jsx  ← Fake Mumbai map with zones/sensors
│   │   ├── ChartsSection.jsx ← Line, Bar, Area + Heatmap
│   │   ├── ProblemPanel.jsx ← Expandable problem cards
│   │   ├── SolutionPanel.jsx ← Solution cards + roadmap
│   │   ├── AlertPanel.jsx  ← Live alert feed
│   │   └── Footer.jsx      ← Project info
│   ├── App.jsx             ← Layout assembly
│   ├── index.js            ← Entry point
│   └── index.css           ← Dark theme + glass CSS
├── tailwind.config.js
└── package.json
```

---

## 🎨 Design Features

- **Dark glassmorphism** theme throughout
- **Animated live clock** in header
- **Pulsing sensor dots** on map
- **Colour-coded** danger (red) / safe (green) / warning (yellow)
- **Interactive** — alerts dismissible, map filterable, charts filterable
- **Scrolling live alert ticker** auto-cycles every 4s
- **Heatmap grid** for peak hour congestion

---

## 📦 Tech Stack

| Package | Purpose |
|---|---|
| React 18 | UI framework |
| Tailwind CSS | Utility styling |
| Recharts | Line, Bar, Area charts |
| Lucide React | Icons (optional) |

---

## 🗂️ Data Sections

All in `src/data/dummyData.js`:

- `metrics` — 5 KPI cards
- `dangerZones / safeZones / sensorPoints` — map overlays
- `pedestrianFlow` — 17 hourly data points
- `riskByArea` — 8 Mumbai areas with risk scores
- `peakHourData` — Mon–Sun congestion heatmap
- `problems` — 6 infrastructure issues
- `solutions` — 6 IoT/AI solutions
- `alerts` — 6 live notification items

---

*College Project | Smart Road Safety IoT System | Mumbai 2024*
