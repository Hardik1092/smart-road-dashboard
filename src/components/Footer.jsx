import React from "react";

export default function Footer() {
  return (
    <footer className="glass-card px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
      <p>Smart Road Safety IoT Dashboard — Mumbai &nbsp;|&nbsp; College Project Demo 2024</p>
      <div className="flex items-center gap-4">
        <span>Data: Simulated / Dummy</span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-safe inline-block" />
          No real sensors connected
        </span>
      </div>
    </footer>
  );
}
