/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Exo 2'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        danger:  { DEFAULT: "#FF3B3B", glow: "rgba(255,59,59,0.25)" },
        safe:    { DEFAULT: "#00E676", glow: "rgba(0,230,118,0.25)" },
        warning: { DEFAULT: "#FFB800", glow: "rgba(255,184,0,0.25)" },
        info:    { DEFAULT: "#29B6F6", glow: "rgba(41,182,246,0.25)" },
        base:    { 900: "#070B14", 800: "#0C1220", 700: "#111827", 600: "#1A2235", 500: "#212D43" },
        glass:   { DEFAULT: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.08)" },
      },
      boxShadow: {
        "glow-red":    "0 0 20px rgba(255,59,59,0.35)",
        "glow-green":  "0 0 20px rgba(0,230,118,0.35)",
        "glow-yellow": "0 0 20px rgba(255,184,0,0.35)",
        "glow-blue":   "0 0 20px rgba(41,182,246,0.35)",
        "card":        "0 4px 24px rgba(0,0,0,0.4)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        "ping-slow":  "ping 2s cubic-bezier(0,0,0.2,1) infinite",
      },
    },
  },
  plugins: [],
};
