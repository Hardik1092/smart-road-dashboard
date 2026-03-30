import React, { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell,
} from "recharts";
import { pedestrianFlow, riskByArea, peakHourData } from "../data/dummyData";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ── Custom Tooltip Styles ── */
const TooltipBox = ({ active, payload, label, unit = "" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 text-xs border border-white/10 min-w-[140px]">
      <p className="text-slate-300 font-semibold mb-1.5">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-4">
          <span style={{ color: p.color }}>{p.name}</span>
          <span className="text-white font-mono">{p.value.toLocaleString()}{unit}</span>
        </div>
      ))}
    </div>
  );
};

/* ── Risk colour helper ── */
const riskColor = (v) => {
  if (v >= 80) return "#FF3B3B";
  if (v >= 60) return "#FFB800";
  if (v >= 40) return "#29B6F6";
  return "#00E676";
};

/* ── Heatmap cell colour ── */
const heatColor = (v) => {
  if (v >= 85) return "#FF3B3B";
  if (v >= 65) return "#FF6B35";
  if (v >= 45) return "#FFB800";
  if (v >= 25) return "#4FC3F7";
  return "#1A2B40";
};

export default function ChartsSection() {
  const [flowFilter, setFlowFilter] = useState("all");

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-1 h-5 bg-info rounded-full" />
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Analytics & Data</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* ── Chart 1: Pedestrian Flow Line Chart ── */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-white">Pedestrian Flow</h3>
              <p className="text-xs text-slate-500">Mumbai — Today (hourly)</p>
            </div>
            <div className="flex gap-1">
              {["all", "students", "workers"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFlowFilter(f)}
                  className={`text-xs px-2 py-0.5 rounded-full border transition-all ${
                    flowFilter === f
                      ? "bg-info/20 border-info/40 text-info"
                      : "border-white/10 text-slate-500 hover:border-white/20"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={pedestrianFlow} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" tick={{ fill: "#64748B", fontSize: 10 }} interval={2} />
              <YAxis tick={{ fill: "#64748B", fontSize: 10 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<TooltipBox />} />
              {(flowFilter === "all" || flowFilter === "workers") && (
                <Line type="monotone" dataKey="workers" name="Workers" stroke="#29B6F6" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              )}
              {(flowFilter === "all" || flowFilter === "students") && (
                <Line type="monotone" dataKey="students" name="Students" stroke="#FFB800" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              )}
              {flowFilter === "all" && (
                <Line type="monotone" dataKey="count" name="Total" stroke="#00E676" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ── Chart 2: Risk Level by Area Bar Chart ── */}
        <div className="glass-card p-4">
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-white">Risk Score by Area</h3>
            <p className="text-xs text-slate-500">Red ≥80 · Yellow ≥60 · Blue ≥40 · Green safe</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={riskByArea} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="area" tick={{ fill: "#64748B", fontSize: 10 }} />
              <YAxis tick={{ fill: "#64748B", fontSize: 10 }} domain={[0, 100]} />
              <Tooltip content={<TooltipBox unit="%" />} />
              <Bar dataKey="riskScore" name="Risk Score" radius={[4, 4, 0, 0]}>
                {riskByArea.map((entry, index) => (
                  <Cell key={index} fill={riskColor(entry.riskScore)} opacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Chart 3: Peak Hour Heatmap ── */}
      <div className="glass-card p-4">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-white">Pedestrian Density Heatmap</h3>
          <p className="text-xs text-slate-500">Congestion score by hour and day of week</p>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={peakHourData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <defs>
              {DAYS.map((d, i) => (
                <linearGradient key={d} id={`grad-${d}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={`hsl(${200 + i * 20}, 70%, 55%)`} stopOpacity={0.6} />
                  <stop offset="100%" stopColor={`hsl(${200 + i * 20}, 70%, 55%)`} stopOpacity={0.05} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="hour" tick={{ fill: "#64748B", fontSize: 10 }} />
            <YAxis tick={{ fill: "#64748B", fontSize: 10 }} domain={[0, 100]} />
            <Tooltip content={<TooltipBox unit="%" />} />
            <Legend wrapperStyle={{ fontSize: "11px", color: "#64748B" }} />
            {DAYS.map((d, i) => (
              <Area
                key={d}
                type="monotone"
                dataKey={d}
                name={d}
                stroke={`hsl(${200 + i * 20}, 70%, 55%)`}
                fill={`url(#grad-${d})`}
                strokeWidth={1.5}
                dot={false}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>

        {/* Heatmap grid overlay */}
        <div className="mt-4">
          <p className="text-xs text-slate-500 mb-2">Congestion Grid</p>
          <div className="overflow-x-auto">
            <table className="w-full text-center" style={{ borderCollapse: "separate", borderSpacing: "3px" }}>
              <thead>
                <tr>
                  <th className="text-xs text-slate-500 pb-1 text-left w-16">Hour</th>
                  {DAYS.map((d) => (
                    <th key={d} className="text-xs text-slate-500 pb-1">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {peakHourData.map((row) => (
                  <tr key={row.hour}>
                    <td className="text-xs text-slate-500 font-mono text-left pr-2">{row.hour}</td>
                    {DAYS.map((d) => (
                      <td key={d} className="rounded" style={{ background: heatColor(row[d]), padding: "6px 4px" }}>
                        <span className="text-xs font-mono" style={{ color: row[d] >= 45 ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.4)" }}>
                          {row[d]}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
