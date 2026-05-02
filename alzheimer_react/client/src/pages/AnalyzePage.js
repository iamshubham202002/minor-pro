import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePredict } from "../hooks/usePredict";
import UploadZone from "../components/UploadZone";
import LoadingSteps from "../components/LoadingSteps";
import ResultsPanel from "../components/ResultsPanel";

const STEPS = [
  "Reorienting MRI image...",
  "Running B-spline registration...",
  "Extracting brain tissue (BSE)...",
  "Applying N3 shading correction...",
  "Segmenting grey matter (FCM)...",
  "Running EfficientNet-B0 & MobileNetV2...",
  "Running InceptionV3 & NASNetLarge...",
  "Running DenseNet121, ResNet50 & AlexNet...",
  "Computing weighted ensemble vote...",
];

export default function AnalyzePage() {
  const [file, setFile]   = useState(null);
  const { predict, loading, result, progress, error, reset } = usePredict();

  const handleFile  = (f) => { setFile(f); reset(); };
  const handleReset = ()  => { setFile(null); reset(); };

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "3rem 1.5rem" }}>
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: "2.5rem" }}
      >
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 34, marginBottom: 8, letterSpacing: "-0.5px" }}>
          MRI Analysis
        </h1>
        <p style={{ fontSize: 15, color: "#8888aa", lineHeight: 1.7 }}>
          Upload a T1-weighted brain MRI scan. All 7 CNN models will run in parallel
          and return a weighted ensemble diagnosis across 6 Alzheimer's stages.
        </p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: result ? "1fr 1.6fr" : "1fr", gap: "1.5rem", alignItems: "start" }}>

        {/* Left panel — upload + controls */}
        <motion.div layout style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 16, padding: "1.5rem",
          }}>
            <div style={{ fontSize: 12, color: "#6666aa", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.07em" }}>
              Step 1 — Upload scan
            </div>
            <UploadZone onFile={handleFile} disabled={loading} />
          </div>

          {/* Stage legend */}
          <div style={{
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14, padding: "1.25rem",
          }}>
            <div style={{ fontSize: 12, color: "#6666aa", marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.07em" }}>
              6 AD Stages
            </div>
            {[
              { k: "NC",   c: "#4ade80", n: "Normal Control" },
              { k: "SMC",  c: "#60a5fa", n: "Significant Memory Concern" },
              { k: "EMCI", c: "#f59e0b", n: "Early MCI" },
              { k: "LMCI", c: "#fb923c", n: "Late MCI" },
              { k: "MCI",  c: "#f87171", n: "Mild Cognitive Impairment" },
              { k: "AD",   c: "#ef4444", n: "Alzheimer's Disease" },
            ].map(({ k, c, n }) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: c, display: "inline-block", flexShrink: 0 }} />
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: c, width: 38 }}>{k}</span>
                <span style={{ fontSize: 12, color: "#6666aa" }}>{n}</span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <button
            onClick={() => predict(file)}
            disabled={!file || loading}
            style={{
              padding: "13px", borderRadius: 10, fontSize: 15, fontWeight: 600,
              background: file && !loading
                ? "linear-gradient(135deg, #6c8fff, #a78bfa)"
                : "rgba(255,255,255,0.05)",
              color: file && !loading ? "#fff" : "#555577",
              border: "none", transition: "all 0.2s",
              cursor: file && !loading ? "pointer" : "not-allowed",
            }}
          >
            {loading ? "Analyzing…" : "Analyze with 7 Models →"}
          </button>

          {result && (
            <button
              onClick={handleReset}
              style={{
                padding: "10px", borderRadius: 10, fontSize: 13,
                background: "transparent", color: "#6666aa",
                border: "1px solid rgba(255,255,255,0.08)", transition: "all 0.2s",
              }}
            >
              Upload another scan
            </button>
          )}

          {error && (
            <div style={{
              padding: "10px 14px", borderRadius: 8, fontSize: 13,
              background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)",
              color: "#f87171",
            }}>
              ✕ {error}
            </div>
          )}
        </motion.div>

        {/* Right panel — loading / results */}
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 16, padding: "1.5rem",
              }}
            >
              <div style={{ fontSize: 12, color: "#6666aa", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.07em" }}>
                Step 2 — Processing
              </div>
              <LoadingSteps steps={STEPS} progress={progress} />
            </motion.div>
          )}

          {result && !loading && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            >
              <ResultsPanel result={result} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
