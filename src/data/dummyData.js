// ── Metric Cards ────────────────────────────────────────────────
export const metrics = [
  { icon: "🚶", value: "12,00,000", label: "Daily Pedestrians", color: "info",    trend: "+4.2%" },
  { icon: "⚠️",  value: "18",        label: "Risk Zones",        color: "danger",  trend: "+2" },
  { icon: "🛣️",  value: "68%",       label: "Road Condition",    color: "warning", trend: "-3%" },
  { icon: "📡",  value: "120",       label: "Active Sensors",    color: "safe",    trend: "+15" },
  { icon: "🎓",  value: "70%",       label: "Student Dependency",color: "info",    trend: "±0%" },
];

// ── Map Zones ────────────────────────────────────────────────────
export const dangerZones = [
  { id: 1, name: "Dharavi Junction",   top: "28%", left: "35%", intensity: "high" },
  { id: 2, name: "Andheri West",       top: "18%", left: "22%", intensity: "high" },
  { id: 3, name: "Kurla Station",      top: "42%", left: "55%", intensity: "medium" },
  { id: 4, name: "Bandra-Kurla",       top: "34%", left: "40%", intensity: "high" },
  { id: 5, name: "Dadar Circle",       top: "38%", left: "30%", intensity: "medium" },
  { id: 6, name: "Thane West",         top: "12%", left: "68%", intensity: "medium" },
];

export const safeZones = [
  { id: 1, name: "Marine Drive",       top: "55%", left: "18%", },
  { id: 2, name: "Worli Sea Face",     top: "62%", left: "22%", },
  { id: 3, name: "Powai Lake Area",    top: "22%", left: "72%", },
  { id: 4, name: "BKC Pedestrian",     top: "38%", left: "52%", },
];

export const sensorPoints = [
  { id: 1, top: "25%", left: "42%", type: "AI Cam" },
  { id: 2, top: "48%", left: "28%", type: "IoT Node" },
  { id: 3, top: "60%", left: "60%", type: "Radar" },
  { id: 4, top: "20%", left: "58%", type: "AI Cam" },
  { id: 5, top: "70%", left: "35%", type: "IoT Node" },
];

// ── Pedestrian Flow (hourly) ─────────────────────────────────────
export const pedestrianFlow = [
  { time: "6AM",  count: 12000,  students: 4000,  workers: 7000  },
  { time: "7AM",  count: 38000,  students: 15000, workers: 20000 },
  { time: "8AM",  count: 72000,  students: 35000, workers: 30000 },
  { time: "9AM",  count: 58000,  students: 28000, workers: 25000 },
  { time: "10AM", count: 30000,  students: 10000, workers: 18000 },
  { time: "11AM", count: 22000,  students: 8000,  workers: 12000 },
  { time: "12PM", count: 35000,  students: 14000, workers: 18000 },
  { time: "1PM",  count: 42000,  students: 18000, workers: 20000 },
  { time: "2PM",  count: 28000,  students: 12000, workers: 14000 },
  { time: "3PM",  count: 25000,  students: 8000,  workers: 15000 },
  { time: "4PM",  count: 48000,  students: 22000, workers: 22000 },
  { time: "5PM",  count: 80000,  students: 30000, workers: 44000 },
  { time: "6PM",  count: 95000,  students: 35000, workers: 52000 },
  { time: "7PM",  count: 68000,  students: 20000, workers: 42000 },
  { time: "8PM",  count: 45000,  students: 10000, workers: 30000 },
  { time: "9PM",  count: 22000,  students: 4000,  workers: 16000 },
  { time: "10PM", count: 10000,  students: 1000,  workers: 8000  },
];

// ── Risk Level by Area ───────────────────────────────────────────
export const riskByArea = [
  { area: "Dharavi",   riskScore: 87, accidents: 24, footpathWidth: 0.8 },
  { area: "Andheri W", riskScore: 78, accidents: 18, footpathWidth: 1.1 },
  { area: "Dadar",     riskScore: 72, accidents: 21, footpathWidth: 1.4 },
  { area: "Kurla",     riskScore: 69, accidents: 15, footpathWidth: 1.6 },
  { area: "Bandra",    riskScore: 55, accidents: 10, footpathWidth: 1.9 },
  { area: "BKC",       riskScore: 38, accidents: 6,  footpathWidth: 2.4 },
  { area: "Powai",     riskScore: 28, accidents: 4,  footpathWidth: 2.8 },
  { area: "Worli",     riskScore: 22, accidents: 3,  footpathWidth: 3.1 },
];

// ── Peak Hour Heatmap Data ───────────────────────────────────────
export const peakHourData = [
  { hour: "6AM",  Mon: 15, Tue: 12, Wed: 14, Thu: 13, Fri: 18, Sat: 8,  Sun: 5  },
  { hour: "7AM",  Mon: 55, Tue: 52, Wed: 58, Thu: 54, Fri: 65, Sat: 22, Sun: 12 },
  { hour: "8AM",  Mon: 90, Tue: 88, Wed: 92, Thu: 89, Fri: 95, Sat: 35, Sun: 18 },
  { hour: "9AM",  Mon: 70, Tue: 68, Wed: 72, Thu: 69, Fri: 75, Sat: 30, Sun: 22 },
  { hour: "10AM", Mon: 40, Tue: 38, Wed: 42, Thu: 39, Fri: 45, Sat: 48, Sun: 38 },
  { hour: "12PM", Mon: 55, Tue: 52, Wed: 58, Thu: 54, Fri: 60, Sat: 55, Sun: 45 },
  { hour: "5PM",  Mon: 85, Tue: 82, Wed: 88, Thu: 84, Fri: 95, Sat: 40, Sun: 25 },
  { hour: "6PM",  Mon: 92, Tue: 90, Wed: 95, Thu: 91, Fri: 98, Sat: 45, Sun: 30 },
  { hour: "8PM",  Mon: 50, Tue: 48, Wed: 52, Thu: 49, Fri: 60, Sat: 38, Sun: 28 },
  { hour: "10PM", Mon: 18, Tue: 15, Wed: 20, Thu: 16, Fri: 28, Sat: 20, Sun: 12 },
];

// ── Problems ─────────────────────────────────────────────────────
export const problems = [
  {
    id: 1, icon: "📏", severity: "critical",
    title: "Narrow Footpaths",
    detail: "68% of footpaths in Mumbai are under 2m width — far below the BIS 4.5m standard. Dharavi avg: 0.8m.",
    affected: "8.4L pedestrians/day",
  },
  {
    id: 2, icon: "🕳️", severity: "critical",
    title: "Broken Road Surfaces",
    detail: "Over 1,400 potholes reported post-monsoon 2024. 34% of roads rated 'poor' by MCGM inspection data.",
    affected: "24 accidents this year",
  },
  {
    id: 3, icon: "🪜", severity: "high",
    title: "Excessive Kerb Height",
    detail: "High curbs (>30cm) at 42% of major junctions block wheelchair access and create trip hazards at night.",
    affected: "Affects 1.2L disabled",
  },
  {
    id: 4, icon: "🦓", severity: "high",
    title: "Faded Zebra Crossings",
    detail: "Only 31% of zebra crossings meet visibility standards. Low-reflectivity paint + poor lighting = night risk.",
    affected: "18 risk zones flagged",
  },
  {
    id: 5, icon: "🚗", severity: "medium",
    title: "Illegal Footpath Parking",
    detail: "Vendors and vehicles routinely block footpaths, pushing pedestrians onto roads. Peak offence: 8–10AM.",
    affected: "55% footpaths blocked",
  },
  {
    id: 6, icon: "💡", severity: "medium",
    title: "Poor Street Lighting",
    detail: "Night-time pedestrian incidents are 2.8× higher in under-lit corridors — especially near school zones.",
    affected: "Night risk: 2.8×",
  },
];

// ── Solutions ────────────────────────────────────────────────────
export const solutions = [
  {
    id: 1, icon: "🤖", color: "info",
    title: "AI Camera Network (YOLO v8)",
    subtitle: "Object Detection & Crowd Analysis",
    detail: "YOLOv8-based cameras detect jaywalking, footpath blockages, and crowd density in real-time. Alert latency < 800ms.",
    stat: "94.2% detection accuracy",
  },
  {
    id: 2, icon: "🚦", color: "safe",
    title: "Smart Pedestrian Signals",
    subtitle: "IoT Button-Activated Crossings",
    detail: "Push-button crossings with adaptive timing — longer green phases during school rush. 30% fewer crossing incidents in pilot.",
    stat: "30% fewer incidents",
  },
  {
    id: 3, icon: "📡", color: "warning",
    title: "IoT Sensor Mesh",
    subtitle: "Parking & Footpath Monitoring",
    detail: "120 ultrasonic + LiDAR sensors detect illegal parking on footpaths. Auto-alerts sent to traffic police in < 2 min.",
    stat: "120 active nodes",
  },
  {
    id: 4, icon: "🌙", color: "info",
    title: "Radar Night Safety",
    subtitle: "Motion Detection After Dark",
    detail: "Millimetre-wave radar at 8 major junctions detects pedestrians at night. Triggers adaptive lighting when motion detected.",
    stat: "8 junction coverage",
  },
  {
    id: 5, icon: "📱", color: "safe",
    title: "SafeWalk Mobile App",
    subtitle: "Real-Time Route Safety Scores",
    detail: "Citizens get danger-zone alerts and safer alternate routes via app. Crowdsourced hazard reporting feeds the IoT dashboard.",
    stat: "Live route scoring",
  },
  {
    id: 6, icon: "🗺️", color: "warning",
    title: "Digital Twin Mapping",
    subtitle: "GIS-Based Footpath Model",
    detail: "Full GIS digital twin of Mumbai's 2,000km footpath network. AI predicts high-risk zones 48h in advance using weather + event data.",
    stat: "2,000km footpath data",
  },
];

// ── Alerts ───────────────────────────────────────────────────────
export const alerts = [
  { id: 1, type: "danger",  icon: "🚨", time: "2 min ago",  location: "Dharavi Junction",   msg: "High pedestrian density — 3.2× above threshold. Signal timing adjusted." },
  { id: 2, type: "danger",  icon: "⚠️",  time: "8 min ago",  location: "Andheri West Signal", msg: "Accident risk zone identified. Patrol unit dispatched." },
  { id: 3, type: "warning", icon: "🚧", time: "15 min ago", location: "Kurla Station East",  msg: "Footpath obstruction reported. IoT sensor #47 triggered." },
  { id: 4, type: "warning", icon: "🌧️", time: "22 min ago", location: "Dadar TT Circle",     msg: "Post-rain pothole risk elevated. Advisory issued to commuters." },
  { id: 5, type: "info",    icon: "✅", time: "31 min ago", location: "BKC Pedestrian Zone", msg: "Smart signal sync complete. All 12 crossings operational." },
  { id: 6, type: "info",    icon: "📡", time: "45 min ago", location: "Sensor Node #112",    msg: "New IoT node online — Powai IT Park West Gate." },
];
