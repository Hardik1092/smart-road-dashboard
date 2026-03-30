import React, { useState } from "react";
import { dangerZones, safeZones, sensorPoints } from "../data/dummyData";

export default function MapSection() {
  const [tooltip, setTooltip] = useState(null);
  const [filter, setFilter] = useState("all");

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-danger rounded-full" />
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Mumbai Risk Zone Map</h2>
        </div>
        <div className="flex gap-2">
          {["all", "danger", "safe", "sensors"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs px-3 py-1 rounded-full border transition-all ${
                filter === f
                  ? "bg-info/20 border-info/50 text-info"
                  : "border-white/10 text-slate-500 hover:border-white/20"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card p-4">
        {/* Map container */}
        <div
          className="relative w-full overflow-hidden rounded-xl"
          style={{ height: "380px", background: "linear-gradient(135deg, #0A1628 0%, #0D1F3A 40%, #0A1628 100%)" }}
        >
          {/* SVG grid lines (fake map grid) */}
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E3A5F" strokeWidth="0.5" />
              </pattern>
              <pattern id="grid-major" width="200" height="200" patternUnits="userSpaceOnUse">
                <path d="M 200 0 L 0 0 0 200" fill="none" stroke="#1E5080" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <rect width="100%" height="100%" fill="url(#grid-major)" />
          </svg>

          {/* Fake "road" lines */}
          <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
            {/* Horizontal roads */}
            <line x1="0%" y1="30%" x2="100%" y2="28%" stroke="#1E4080" strokeWidth="2" />
            <line x1="0%" y1="55%" x2="100%" y2="58%" stroke="#1E4080" strokeWidth="3" />
            <line x1="0%" y1="75%" x2="100%" y2="78%" stroke="#1E4080" strokeWidth="1.5" />
            {/* Vertical roads */}
            <line x1="25%" y1="0%" x2="22%" y2="100%" stroke="#1E4080" strokeWidth="2" />
            <line x1="50%" y1="0%" x2="52%" y2="100%" stroke="#1E4080" strokeWidth="3" />
            <line x1="75%" y1="0%" x2="73%" y2="100%" stroke="#1E4080" strokeWidth="1.5" />
            {/* Diagonal roads */}
            <line x1="10%" y1="10%" x2="90%" y2="90%" stroke="#1A3060" strokeWidth="1.5" />
            <line x1="90%" y1="10%" x2="30%" y2="90%" stroke="#1A3060" strokeWidth="1" />
          </svg>

          {/* Sea/water area (west side of Mumbai) */}
          <div
            className="absolute left-0 top-0 bottom-0 w-16 opacity-40 rounded-l-xl"
            style={{ background: "linear-gradient(90deg, #0A2040, transparent)" }}
          />

          {/* Zone labels */}
          <div className="absolute text-xs text-slate-600 font-mono" style={{ top: "5%", left: "8%" }}>
            ARABIAN SEA
          </div>
          <div className="absolute text-xs text-slate-500 font-mono" style={{ top: "15%", left: "20%" }}>
            ANDHERI
          </div>
          <div className="absolute text-xs text-slate-500 font-mono" style={{ top: "35%", left: "45%" }}>
            BANDRA-KURLA
          </div>
          <div className="absolute text-xs text-slate-500 font-mono" style={{ top: "42%", left: "25%" }}>
            DHARAVI
          </div>
          <div className="absolute text-xs text-slate-500 font-mono" style={{ top: "55%", left: "15%" }}>
            WORLI
          </div>
          <div className="absolute text-xs text-slate-500 font-mono" style={{ top: "62%", left: "12%" }}>
            MARINE DR
          </div>
          <div className="absolute text-xs text-slate-500 font-mono" style={{ top: "20%", left: "65%" }}>
            THANE
          </div>

          {/* Danger Zones */}
          {(filter === "all" || filter === "danger") &&
            dangerZones.map((z) => (
              <div
                key={z.id}
                className="absolute cursor-pointer"
                style={{ top: z.top, left: z.left, transform: "translate(-50%, -50%)" }}
                onMouseEnter={() => setTooltip({ ...z, type: "danger" })}
                onMouseLeave={() => setTooltip(null)}
              >
                <span className="relative flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger/60" />
                  <span
                    className={`relative inline-flex rounded-full h-4 w-4 ${
                      z.intensity === "high" ? "bg-danger shadow-glow-red" : "bg-danger/70"
                    }`}
                  />
                </span>
              </div>
            ))}

          {/* Safe Zones */}
          {(filter === "all" || filter === "safe") &&
            safeZones.map((z) => (
              <div
                key={z.id}
                className="absolute cursor-pointer"
                style={{ top: z.top, left: z.left, transform: "translate(-50%, -50%)" }}
                onMouseEnter={() => setTooltip({ ...z, type: "safe" })}
                onMouseLeave={() => setTooltip(null)}
              >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-safe/50" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-safe shadow-glow-green" />
                </span>
              </div>
            ))}

          {/* Sensor Points */}
          {(filter === "all" || filter === "sensors") &&
            sensorPoints.map((s) => (
              <div
                key={s.id}
                className="absolute cursor-pointer"
                style={{ top: s.top, left: s.left, transform: "translate(-50%, -50%)" }}
                onMouseEnter={() => setTooltip({ ...s, type: "sensor" })}
                onMouseLeave={() => setTooltip(null)}
              >
                <div className="w-5 h-5 rounded-sm bg-info/30 border border-info/60 flex items-center justify-center text-xs">
                  📡
                </div>
              </div>
            ))}

          {/* Tooltip */}
          {tooltip && (
            <div
              className="absolute z-20 glass-card px-3 py-2 text-xs pointer-events-none border border-white/20"
              style={{ top: "5%", right: "5%" }}
            >
              <p className="font-semibold text-white">{tooltip.name}</p>
              <p
                className={`mt-0.5 ${
                  tooltip.type === "danger"
                    ? "text-danger"
                    : tooltip.type === "safe"
                    ? "text-safe"
                    : "text-info"
                }`}
              >
                {tooltip.type === "danger"
                  ? `🔴 Risk Zone${tooltip.intensity === "high" ? " — HIGH" : " — MEDIUM"}`
                  : tooltip.type === "safe"
                  ? "🟢 Safe Zone"
                  : `📡 ${tooltip.type}`}
              </p>
            </div>
          )}

          {/* Legend */}
          <div className="absolute bottom-3 right-3 glass-card px-3 py-2 flex flex-col gap-1.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-danger inline-block" />
              <span className="text-slate-400">Danger Zone</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-safe inline-block" />
              <span className="text-slate-400">Safe Zone</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-sm bg-info/30 border border-info/60 inline-flex items-center justify-center text-xs">📡</span>
              <span className="text-slate-400">IoT Sensor</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
