import React from "react";
import { metrics } from "../data/dummyData";

const colorMap = {
  info:    { text: "text-info",    bg: "bg-info/10",    border: "border-info/30",    glow: "glow-blue"   },
  danger:  { text: "text-danger",  bg: "bg-danger/10",  border: "border-danger/30",  glow: "glow-red"    },
  warning: { text: "text-warning", bg: "bg-warning/10", border: "border-warning/30", glow: "glow-yellow" },
  safe:    { text: "text-safe",    bg: "bg-safe/10",    border: "border-safe/30",    glow: "glow-green"  },
};

export default function MetricCards() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-5 bg-info rounded-full" />
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Key Metrics</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {metrics.map((m, i) => {
          const c = colorMap[m.color];
          return (
            <div
              key={i}
              className={`glass-card p-4 border ${c.border} hover:scale-105 transition-transform duration-200 cursor-default`}
            >
              {/* Icon circle */}
              <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center mb-3 text-xl`}>
                {m.icon}
              </div>
              {/* Value */}
              <p className={`text-2xl font-bold ${c.text} leading-none`}>{m.value}</p>
              {/* Label */}
              <p className="text-xs text-slate-400 mt-1 leading-tight">{m.label}</p>
              {/* Trend */}
              <div className={`mt-2 inline-block text-xs px-2 py-0.5 rounded-full ${c.bg} ${c.text} font-mono`}>
                {m.trend}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
