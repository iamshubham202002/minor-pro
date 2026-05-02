import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MODELS = [
  { name: "EfficientNetB0", acc: 99.79, color: "#4ade80" },
  { name: "MobileNetV2",    acc: 98.74, color: "#4ade80" },
  { name: "InceptionV3",    acc: 94.39, color: "#6c8fff" },
  { name: "NASNetLarge",    acc: 88.99, color: "#6c8fff" },
  { name: "DenseNet121",    acc: 84.39, color: "#fbbf24" },
  { name: "ResNet50",       acc: 84.28, color: "#fbbf24" },
  { name: "AlexNet",        acc: 83.75, color: "#fbbf24" },
];

const PIPELINE = [
  { n: 1, label: "Reorientation",     desc: "AC-PC line alignment" },
  { n: 2, label: "Registration",      desc: "B-spline normalisation" },
  { n: 3, label: "Brain Extraction",  desc: "BSE skull stripping" },
  { n: 4, label: "Shading Correction",desc: "N3 bias field removal" },
  { n: 5, label: "GM Segmentation",   desc: "Fuzzy C-Means → grey matter" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section style={{ maxWidth: 860, margin: "0 auto", padding: "5rem 1.5rem 4rem", textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div style={{
            display: "inline-block", fontSize: 11, padding: "5px 14px",
            border: "1px solid rgba(108,143,255,0.3)", borderRadius: 20,
            color: "#6c8fff", marginBottom: "1.5rem", letterSpacing: "0.1em",
          }}>
            DEEP LEARNING · MEDICAL IMAGING · 6 AD STAGES
          </div>
          <h1 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(38px, 6vw, 62px)",
            lineHeight: 1.1, letterSpacing: "-1px",
            background: "linear-gradient(135deg, #e8e8f4 0%, #8888cc 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            marginBottom: "1.5rem",
          }}>
            Alzheimer's Disease<br />MRI Detection
          </h1>
          <p style={{ fontSize: 17, color: "#8888aa", lineHeight: 1.8, maxWidth: 560, margin: "0 auto 2.5rem" }}>
            Upload a brain MRI scan. Seven pre-trained CNN models analyze it simultaneously
            and return a weighted ensemble diagnosis across six clinical stages.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/analyze">
              <button style={{
                padding: "13px 28px", borderRadius: 10, fontSize: 15, fontWeight: 600,
                background: "linear-gradient(135deg, #6c8fff, #a78bfa)", color: "#fff", border: "none",
              }}>
                Start Analysis →
              </button>
            </Link>
            <Link to="/models">
              <button style={{
                padding: "13px 28px", borderRadius: 10, fontSize: 15,
                background: "transparent", color: "#8888aa",
                border: "1px solid rgba(255,255,255,0.1)",
              }}>
                View Models
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Model accuracy strip */}
      <section style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "2.5rem 1.5rem", overflow: "hidden",
      }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <p style={{ fontSize: 11, color: "#444466", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1.5rem", textAlign: "center" }}>
            7 CNN Models · Published Accuracies
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            {MODELS.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                style={{
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 10, padding: "10px 16px",
                  display: "flex", alignItems: "center", gap: 10,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: m.color }} />
                <span style={{ fontSize: 12, color: "#ccccee", fontFamily: "'DM Mono', monospace" }}>{m.name}</span>
                <span style={{ fontSize: 13, color: m.color, fontWeight: 600 }}>{m.acc}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pipeline */}
      <section style={{ maxWidth: 860, margin: "0 auto", padding: "4rem 1.5rem" }}>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, marginBottom: "0.75rem", letterSpacing: "-0.5px" }}>
          5-Step MRI Preprocessing
        </h2>
        <p style={{ color: "#8888aa", fontSize: 14, marginBottom: "2rem", lineHeight: 1.7 }}>
          Every scan goes through the same pipeline from the paper before reaching any model.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))", gap: "1rem" }}>
          {PIPELINE.map(({ n, label, desc }, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12, padding: "1.25rem",
              }}
            >
              <div style={{
                width: 32, height: 32, borderRadius: 8, background: "rgba(108,143,255,0.12)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'DM Mono', monospace", fontSize: 13, color: "#6c8fff",
                marginBottom: 12,
              }}>
                {n}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e8e8f4", marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 12, color: "#6666aa" }}>{desc}</div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
