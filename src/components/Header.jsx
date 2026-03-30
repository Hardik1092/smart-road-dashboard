import React, { useState, useEffect } from "react";

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = (n) => String(n).padStart(2, "0");
  const timeStr = `${fmt(time.getHours())}:${fmt(time.getMinutes())}:${fmt(time.getSeconds())}`;
  const dateStr = time.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <header className="glass-card px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Left: logo + title */}
      <div className="flex items-center gap-4">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-info/20 animate-pulse-slow" />
          <span className="text-2xl relative z-10">🛡️</span>
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-wide text-white">
            Smart Road Safety Dashboard
          </h1>
          <p className="text-xs md:text-sm text-slate-400 font-light tracking-wider">
            Mumbai IoT-Based Pedestrian Safety System
          </p>
        </div>
      </div>

      {/* Center: live status pill */}
      <div className="flex items-center gap-2 glass-card px-4 py-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-safe/80" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-safe" />
        </span>
        <span className="text-xs font-medium text-safe tracking-wider uppercase">System Live</span>
        <span className="text-xs text-slate-500 ml-2">| 120/120 sensors online</span>
      </div>

      {/* Right: clock */}
      <div className="text-right">
        <p className="font-mono text-2xl font-medium text-white tracking-widest">{timeStr}</p>
        <p className="text-xs text-slate-500 mt-0.5">{dateStr}</p>
      </div>
    </header>
  );
}
