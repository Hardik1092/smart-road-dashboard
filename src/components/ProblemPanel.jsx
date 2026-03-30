import React, { useState } from "react";
import { problems } from "../data/dummyData";

const severityConfig = {
  critical: { label: "Critical", bg: "bg-danger/10", border: "border-danger/30", text: "text-danger", bar: "bg-danger" },
  high:     { label: "High",     bg: "bg-warning/10", border: "border-warning/30", text: "text-warning", bar: "bg-warning" },
  medium:   { label: "Medium",  bg: "bg-info/10",    border: "border-info/30",    text: "text-info",    bar: "bg-info"    },
};

export default function ProblemPanel() {
  const [active, setActive] = useState(null);

  return (
    <section>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-5 bg-danger rounded-full" />
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Infrastructure Problems</h2>
        <span className="ml-auto text-xs text-danger glass-card px-2 py-0.5 border border-danger/30">
          {problems.filter(p => p.severity === "critical").length} Critical
        </span>
      </div>

      <div className="glass-card p-4 space-y-3">
        {problems.map((p) => {
          const s = severityConfig[p.severity];
          const isOpen = active === p.id;
          return (
            <div
              key={p.id}
              className={`rounded-xl border ${s.border} ${s.bg} p-3 cursor-pointer transition-all duration-200 hover:border-opacity-60`}
              onClick={() => setActive(isOpen ? null : p.id)}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl flex-shrink-0">{p.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white">{p.title}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${s.bg} ${s.text} border ${s.border} flex-shrink-0`}>
                      {s.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{p.affected}</p>
                </div>
                <span className={`text-slate-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </div>

              {/* Expanded detail */}
              {isOpen && (
                <div className="mt-3 pt-3 border-t border-white/5">
                  <p className="text-xs text-slate-300 leading-relaxed">{p.detail}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${s.bar} rounded-full transition-all duration-500`}
                        style={{
                          width: p.severity === "critical" ? "88%" : p.severity === "high" ? "65%" : "42%",
                        }}
                      />
                    </div>
                    <span className={`text-xs font-mono ${s.text}`}>
                      {p.severity === "critical" ? "88%" : p.severity === "high" ? "65%" : "42%"} impact
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
