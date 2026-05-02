import React from "react";
import { motion } from "framer-motion";

const STAGES = [
  { k:"NC",   c:"#4ade80", n:"Normal Control",                  d:"No detectable brain changes. Routine monitoring recommended." },
  { k:"SMC",  c:"#60a5fa", n:"Significant Memory Concern",      d:"Self-reported memory issues. No measurable decline yet." },
  { k:"EMCI", c:"#f59e0b", n:"Early Mild Cognitive Impairment", d:"Subtle hippocampal changes. 6-month follow-up advised." },
  { k:"LMCI", c:"#fb923c", n:"Late Mild Cognitive Impairment",  d:"Measurable memory decline. Treatment planning needed." },
  { k:"MCI",  c:"#f87171", n:"Mild Cognitive Impairment",       d:"Daily activities affected. Neurologist consultation required." },
  { k:"AD",   c:"#ef4444", n:"Alzheimer's Disease",             d:"Significant neurodegeneration. Comprehensive care essential." },
];

const REFS = [
  "Singh A., Kumar R. (2024). Brain MRI Image Analysis for Alzheimer's Disease (AD) Prediction Using Deep Learning Approaches. SN Computer Science, 5, 160.",
  "ADNI Dataset — Alzheimer's Disease Neuroimaging Initiative. https://ida.loni.usc.edu",
  "Szegedy et al. (2015). Going Deeper with Convolutions. IEEE CVPR.",
  "Sandler et al. (2018). MobileNetV2: Inverted Residuals and Linear Bottlenecks. IEEE CVPR.",
];

export default function AboutPage() {
  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "3rem 1.5rem" }}>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 34, marginBottom: 8, letterSpacing: "-0.5px" }}>
          About this Project
        </h1>
        <p style={{ color: "#8888aa", fontSize: 15, lineHeight: 1.8, marginBottom: "2.5rem" }}>
          This tool is a full-stack implementation of the research paper
          <em> "Brain MRI Image Analysis for Alzheimer's Disease Prediction Using Deep Learning"</em>
          {" "}by Singh & Kumar (SN Computer Science, 2024).
        </p>

        {/* AD Stages */}
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, marginBottom: "1rem" }}>
          The 6 AD Stages
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: "2.5rem" }}>
          {STAGES.map(({ k, c, n, d }, i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              style={{
                display: "grid", gridTemplateColumns: "48px 1fr",
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 10, overflow: "hidden",
              }}
            >
              <div style={{ background: `${c}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: c, fontWeight: 600 }}>{k}</span>
              </div>
              <div style={{ padding: "10px 14px" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#e8e8f4", marginBottom: 2 }}>{n}</div>
                <div style={{ fontSize: 12, color: "#8888aa" }}>{d}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stack */}
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, marginBottom: "1rem" }}>
          Tech Stack
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "2.5rem" }}>
          {[
            { title: "Frontend", items: ["React 18", "Framer Motion", "Recharts", "React Dropzone", "React Router"] },
            { title: "Backend",  items: ["Node.js", "Express", "Multer (file upload)", "CORS + Helmet"] },
            { title: "ML Models", items: ["Python + TensorFlow 2.15", "Keras pre-trained CNNs", "7 architectures", "ADNI dataset"] },
            { title: "Pipeline",  items: ["Reorientation (AC-PC)", "B-spline Registration", "BSE Brain Extraction", "N3 Shading Correction", "Fuzzy C-Means (GM)"] },
          ].map(({ title, items }) => (
            <div key={title} style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 12, padding: "1.25rem",
            }}>
              <div style={{ fontSize: 12, color: "#6c8fff", fontWeight: 600, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.07em" }}>
                {title}
              </div>
              {items.map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ color: "#333366", fontSize: 10 }}>◆</span>
                  <span style={{ fontSize: 13, color: "#aaaacc" }}>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* References */}
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, marginBottom: "1rem" }}>References</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {REFS.map((ref, i) => (
            <div key={i} style={{
              fontSize: 12, color: "#6666aa", lineHeight: 1.7,
              padding: "10px 14px",
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
            }}>
              [{i + 1}] {ref}
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div style={{
          marginTop: "2rem", padding: "1rem 1.25rem",
          background: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.15)",
          borderRadius: 10, fontSize: 12, color: "#cc9999", lineHeight: 1.8,
        }}>
          ⚠️ This tool is for <strong>educational and research purposes only</strong>. It is not a
          certified medical device and must not be used for clinical diagnosis or treatment decisions.
          Always consult a qualified neurologist.
        </div>
      </motion.div>
    </div>
  );
}
