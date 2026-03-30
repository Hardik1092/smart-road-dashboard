import React from "react";
import { solutions } from "../data/dummyData";

const colorMap = {
  info:    { text: "text-info",    bg: "bg-info/10",    border: "border-info/30"    },
  safe:    { text: "text-safe",    bg: "bg-safe/10",    border: "border-safe/30"    },
  warning: { text: "text-warning", bg: "bg-warning/10", border: "border-warning/30" },
};

export default function SolutionPanel() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-5 bg-safe rounded-full" />
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">IoT & AI Solutions</h2>
        <span className="ml-auto text-xs text-safe glass-card px-2 py-0.5 border border-safe/30">
          6 Active Systems
        </span>
      </div>

      <div className="glass-card p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {solutions.map((s) => {
            const c = colorMap[s.color];
            return (
              <div
                key={s.id}
                className={`rounded-xl border ${c.border} ${c.bg} p-4 hover:scale-[1.02] transition-transform duration-200`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{s.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white leading-tight">{s.title}</p>
                    <p className={`text-xs ${c.text} mt-0.5`}>{s.subtitle}</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{s.detail}</p>
                    <div className={`mt-2 inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${c.bg} ${c.text} border ${c.border}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {s.stat}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Implementation Timeline */}
        <div className="mt-4 pt-4 border-t border-white/5">
          <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">Implementation Roadmap</p>
          <div className="flex items-center gap-0">
            {[
              { phase: "Phase 1", label: "Sensor Deploy", done: true,  color: "bg-safe"    },
              { phase: "Phase 2", label: "AI Cameras",    done: true,  color: "bg-info"    },
              { phase: "Phase 3", label: "Smart Signals", done: false, color: "bg-warning" },
              { phase: "Phase 4", label: "Full Coverage", done: false, color: "bg-danger"  },
            ].map((ph, i, arr) => (
              <React.Fragment key={ph.phase}>
                <div className="flex flex-col items-center gap-1 flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${ph.done ? ph.color : "bg-white/5 border border-white/10"}`}>
                    {ph.done ? "✓" : i + 1}
                  </div>
                  <p className="text-xs text-slate-500 text-center leading-tight whitespace-nowrap">{ph.phase}</p>
                  <p className="text-xs text-slate-600 text-center leading-tight">{ph.label}</p>
                </div>
                {i < arr.length - 1 && (
                  <div className={`h-0.5 flex-1 -mt-7 ${ph.done ? "bg-white/20" : "bg-white/5"}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
