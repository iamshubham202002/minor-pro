import React from "react";
import { motion } from "framer-motion";

export default function LoadingSteps({ steps, progress }) {
  return (
    <div style={{ padding: "2rem 0" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "2rem" }}>
        <div style={{ position: "relative", width: 64, height: 64 }}>
          <svg viewBox="0 0 64 64" style={{ width: 64, height: 64, transform: "rotate(-90deg)" }}>
            <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(108,143,255,0.1)" strokeWidth="4" />
            <motion.circle
              cx="32" cy="32" r="28" fill="none"
              stroke="#6c8fff" strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 28}`}
              strokeDashoffset={`${2 * Math.PI * 28 * (1 - progress.length / steps.length)}`}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div style={{
            position: "absolute", inset: 0, display: "flex",
            alignItems: "center", justifyContent: "center",
            fontSize: 13, fontFamily: "'DM Mono', monospace", color: "#6c8fff",
          }}>
            {progress.length}/{steps.length}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440, margin: "0 auto" }}>
        {steps.map((step, i) => {
          const done    = i < progress.length;
          const active  = i === progress.length - 1;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: done ? 1 : 0.3, x: 0 }}
              transition={{ delay: i * 0.05 }}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "8px 12px", borderRadius: 8,
                background: active ? "rgba(108,143,255,0.08)" : "transparent",
                border: active ? "1px solid rgba(108,143,255,0.2)" : "1px solid transparent",
              }}
            >
              <div style={{
                width: 20, height: 20, borderRadius: "50%", flexShrink: 0,
                background: done ? "#4ade80" : "rgba(255,255,255,0.06)",
                border: active ? "2px solid #6c8fff" : "none",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 10,
              }}>
                {done && "✓"}
              </div>
              <span style={{ fontSize: 13, color: done ? "#ccccee" : "#555577",
                fontFamily: "'DM Mono', monospace" }}>
                {step}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
