import React from "react";
import Header from "./components/Header";
import MetricCards from "./components/MetricCards";
import MapSection from "./components/MapSection";
import ChartsSection from "./components/ChartsSection";
import ProblemPanel from "./components/ProblemPanel";
import SolutionPanel from "./components/SolutionPanel";
import AlertPanel from "./components/AlertPanel";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-base-900 text-slate-200 p-4 space-y-4">
      {/* ── Header ── */}
      <Header />

      {/* ── Key Metric Cards ── */}
      <MetricCards />

      {/* ── Map + Alert Panel (side by side on large screens) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <MapSection />
        </div>
        <div className="lg:col-span-1">
          <AlertPanel />
        </div>
      </div>

      {/* ── Charts ── */}
      <ChartsSection />

      {/* ── Problem + Solution Panels (side by side on large screens) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ProblemPanel />
        <SolutionPanel />
      </div>

      {/* ── Footer ── */}
      <Footer />
    </div>
  );
}
