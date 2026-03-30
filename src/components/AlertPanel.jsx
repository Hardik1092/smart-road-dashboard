import React, { useState, useEffect } from "react";
import { alerts } from "../data/dummyData";

const typeConfig = {
  danger:  { bg: "bg-danger/10",  border: "border-danger/30",  text: "text-danger",  label: "CRITICAL" },
  warning: { bg: "bg-warning/10", border: "border-warning/30", text: "text-warning", label: "WARNING"  },
  info:    { bg: "bg-info/10",    border: "border-info/30",    text: "text-info",    label: "INFO"     },
};

const LIVE_ALERTS = [
  "🚨 Sudden crowd surge at Dadar Station — 4.1× threshold",
  "⚠️ Pothole on SV Road near Malad — 2 vehicles flagged",
  "📡 Sensor #88 back online after maintenance",
  "🚶 School dispersal detected — Andheri West signals adjusted",
  "🌧️ Rain alert: surface grip index low in 6 zones",
];

export default function AlertPanel() {
  const [liveIdx, setLiveIdx] = useState(0);
  const [dismissed, setDismissed] = useState([]);

  useEffect(() => {
    const t = setInterval(() => setLiveIdx((i) => (i + 1) % LIVE_ALERTS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const visible = alerts.filter((a) => !dismissed.includes(a.id));

  return (
    <section>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-5 bg-warning rounded-full" />
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Live Alert Feed</h2>
        <span className="ml-auto text-xs text-warning glass-card px-2 py-0.5 border border-warning/30">
          {visible.filter((a) => a.type === "danger").length} Critical
        </span>
      </div>

      {/* Scrolling live alert banner */}
      <div className="glass-card px-4 py-2.5 mb-3 border border-warning/20 flex items-center gap-3 overflow-hidden">
        <span className="relative flex h-2 w-2 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-warning/80" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-warning" />
        </span>
        <p className="text-xs text-warning font-medium truncate">{LIVE_ALERTS[liveIdx]}</p>
      </div>

      <div className="glass-card p-4 space-y-2.5">
        {visible.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-sm">All alerts cleared ✅</div>
        ) : (
          visible.map((a) => {
            const c = typeConfig[a.type];
            return (
              <div
                key={a.id}
                className={`flex items-start gap-3 rounded-xl border ${c.border} ${c.bg} p-3 group`}
              >
                <span className="text-lg flex-shrink-0">{a.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-bold ${c.text} font-mono`}>{c.label}</span>
                    <span className="text-xs text-slate-500">{a.location}</span>
                    <span className="text-xs text-slate-600 ml-auto">{a.time}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{a.msg}</p>
                </div>
                <button
                  onClick={() => setDismissed((d) => [...d, a.id])}
                  className="text-slate-600 hover:text-slate-400 text-xs flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Dismiss"
                >
                  ✕
                </button>
              </div>
            );
          })
        )}

        {dismissed.length > 0 && (
          <button
            onClick={() => setDismissed([])}
            className="w-full text-xs text-slate-500 hover:text-slate-300 py-2 border border-white/5 rounded-xl transition-colors"
          >
            Restore {dismissed.length} dismissed alert{dismissed.length > 1 ? "s" : ""}
          </button>
        )}
      </div>

      {/* Alert Stats */}
      <div className="mt-3 grid grid-cols-3 gap-3">
        {[
          { label: "Last 24h", value: "47", color: "text-slate-300" },
          { label: "Resolved", value: "41", color: "text-safe" },
          { label: "Pending",  value: "6",  color: "text-danger" },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-3 text-center border border-white/5">
            <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
