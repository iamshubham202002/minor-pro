import React from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer } from "recharts";

const MODELS = [
  { name:"EfficientNetB0", acc:99.79, params:"2.6M",  tier:"best",
    desc:"Squeeze-and-excitation MBConv blocks. Scales depth, width, and resolution jointly." },
  { name:"MobileNetV2",    acc:98.74, params:"3.4M",  tier:"best",
    desc:"Inverted residuals + depthwise separable convolutions. Designed for mobile devices." },
  { name:"InceptionV3",    acc:94.39, params:"23.9M", tier:"good",
    desc:"Parallel 1×1, 3×3, 5×5 convolutions extract multi-scale features simultaneously." },
  { name:"NASNetLarge",    acc:88.99, params:"88.9M", tier:"good",
    desc:"Architecture found by neural architecture search using reinforcement learning." },
  { name:"DenseNet121",    acc:84.39, params:"8M",    tier:"mid",
    desc:"Each layer connects to every other layer. Maximum gradient flow, minimum parameters." },
  { name:"ResNet50",       acc:84.28, params:"25.6M", tier:"mid",
    desc:"Residual skip connections allow training of very deep networks without vanishing gradient." },
  { name:"AlexNet",        acc:83.75, params:"61M",   tier:"mid",
    desc:"Classic 8-layer CNN (5 conv + 3 FC). The original deep learning breakthrough." },
];

const COLORS = { best: "#4ade80", good: "#6c8fff", mid: "#fbbf24" };

export default function ModelsPage() {
  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "3rem 1.5rem" }}>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 34, marginBottom: 8, letterSpacing: "-0.5px" }}>
          CNN Model Library
        </h1>
        <p style={{ color: "#8888aa", fontSize: 15, lineHeight: 1.7 }}>
          All 7 pre-trained ImageNet models fine-tuned on the ADNI dataset for 6-class AD classification.
          Published accuracies from Singh & Kumar, SN Computer Science 2024.
        </p>
      </motion.div>

      {/* Accuracy comparison chart */}
      <div style={{
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 14, padding: "1.5rem", marginBottom: "1.5rem",
      }}>
        <div style={{ fontSize: 12, color: "#6666aa", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.07em" }}>
          Published accuracy comparison
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={MODELS} margin={{ left: 0, right: 20, bottom: 0 }}>
            <XAxis dataKey="name" tick={{ fill: "#6666aa", fontSize: 10, fontFamily: "'DM Mono', monospace" }} />
            <YAxis domain={[80, 101]} tick={{ fill: "#6666aa", fontSize: 11 }} />
            <Tooltip
              formatter={(v) => [`${v}%`, "Accuracy"]}
              contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontSize: 12 }}
            />
            <Bar dataKey="acc" radius={4}>
              {MODELS.map((m) => (
                <Cell key={m.name} fill={COLORS[m.tier]} fillOpacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Model cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {MODELS.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 12, padding: "1.25rem",
              display: "grid", gridTemplateColumns: "1fr auto", gap: "1rem", alignItems: "center",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS[m.tier] }} />
                <span style={{ fontSize: 15, fontWeight: 600, color: "#e8e8f4" }}>{m.name}</span>
                <span style={{ fontSize: 11, color: "#555577", fontFamily: "'DM Mono', monospace" }}>
                  {m.params} params
                </span>
              </div>
              <p style={{ fontSize: 13, color: "#8888aa", lineHeight: 1.6 }}>{m.desc}</p>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 22, fontWeight: 500, color: COLORS[m.tier] }}>
                {m.acc}%
              </div>
              <div style={{ fontSize: 11, color: "#555577" }}>accuracy</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
