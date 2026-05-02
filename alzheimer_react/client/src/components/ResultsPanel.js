import React from "react";
import { motion } from "framer-motion";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
         BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";

const TIER_COLORS = { best: "#4ade80", good: "#6c8fff", mid: "#fbbf24" };
const CLASS_COLORS = {
  NC:"#4ade80", SMC:"#60a5fa", EMCI:"#f59e0b", LMCI:"#fb923c", MCI:"#f87171", AD:"#ef4444"
};

function StatBadge({ label, value, unit = "%" }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 10, padding: "12px 16px", textAlign: "center",
    }}>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 22, fontWeight: 500, color: "#e8e8f4" }}>
        {value}{unit}
      </div>
      <div style={{ fontSize: 11, color: "#6666aa", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        {label}
      </div>
    </div>
  );
}

function ModelRow({ name, data, index }) {
  const tier  = data.publishedAccuracy >= 98 ? "best" : data.publishedAccuracy >= 90 ? "good" : "mid";
  const color = TIER_COLORS[tier];
  const cls   = CLASS_COLORS[data.predictedClass] || "#6c8fff";

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
      style={{
        padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            width: 8, height: 8, borderRadius: "50%", background: color, display: "inline-block",
          }} />
          <span style={{ fontSize: 13, fontWeight: 500, color: "#e8e8f4" }}>{name}</span>
          <span style={{ fontSize: 11, color: "#555577", fontFamily: "'DM Mono', monospace" }}>
            pub. {data.publishedAccuracy}%
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{
            fontSize: 12, padding: "2px 8px", borderRadius: 20,
            background: `${cls}18`, color: cls, fontWeight: 600,
          }}>
            {data.predictedClass}
          </span>
          <span style={{ fontSize: 12, color: "#8888aa", fontFamily: "'DM Mono', monospace" }}>
            {data.confidence.toFixed(1)}%
          </span>
        </div>
      </div>
      <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${data.confidence}%` }}
          transition={{ duration: 0.8, delay: index * 0.06 + 0.2, ease: "easeOut" }}
          style={{ height: "100%", background: color, borderRadius: 2 }}
        />
      </div>
    </motion.div>
  );
}

export default function ResultsPanel({ result }) {
  const { consensus, perModel, numModels, demoMode } = result;

  // Prepare chart data
  const probData = Object.entries(consensus.avgProbabilities)
    .map(([cls, val]) => ({ cls, val }))
    .sort((a, b) => b.val - a.val);

  const radarData = Object.entries(consensus.avgProbabilities).map(([cls, val]) => ({
    subject: cls, value: val, fullMark: 100,
  }));

  const voteData = Object.entries(consensus.voteCounts)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
    >
      {/* Demo badge */}
      {demoMode && (
        <div style={{
          background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)",
          borderRadius: 10, padding: "8px 14px", fontSize: 12, color: "#fbbf24",
          display: "flex", alignItems: "center", gap: 8,
        }}>
          ⚠️ Demo mode — train the Python models for real predictions
        </div>
      )}

      {/* Consensus banner */}
      <motion.div
        initial={{ scale: 0.96 }} animate={{ scale: 1 }}
        style={{
          background: `linear-gradient(135deg, ${consensus.bgColor}22, ${consensus.bgColor}08)`,
          border: `1px solid ${consensus.color}30`,
          borderRadius: 16, padding: "1.5rem",
        }}
      >
        <div style={{ fontSize: 11, color: consensus.color, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>
          Consensus Diagnosis · {numModels} Models
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <span style={{
              display: "inline-block", fontSize: 11, fontWeight: 600, padding: "3px 10px",
              borderRadius: 20, background: `${consensus.color}22`, color: consensus.color,
              marginBottom: 8, letterSpacing: "0.05em",
            }}>
              {consensus.predictedClass}
            </span>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: "#e8e8f4", marginBottom: 6 }}>
              {consensus.className}
            </div>
            <div style={{ fontSize: 13, color: "#8888aa" }}>
              Confidence: <span style={{ color: consensus.color, fontWeight: 600 }}>{consensus.confidence}%</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, minWidth: 180 }}>
            {voteData.slice(0, 4).map(([cls, count]) => (
              <StatBadge key={cls} label={cls} value={`${count}/${numModels}`} unit="" />
            ))}
          </div>
        </div>
        <p style={{ marginTop: "1rem", fontSize: 14, color: "#9999bb", lineHeight: 1.75, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1rem" }}>
          {consensus.explanation}
        </p>
      </motion.div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
        {/* Probability bar chart */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "1.25rem" }}>
          <div style={{ fontSize: 12, color: "#6666aa", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.07em" }}>
            Avg Probability
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={probData} layout="vertical" margin={{ left: 0, right: 20 }}>
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis type="category" dataKey="cls" width={38}
                tick={{ fill: "#8888aa", fontSize: 12, fontFamily: "'DM Mono', monospace" }} />
              <Tooltip
                formatter={(v) => [`${v}%`, "Avg prob"]}
                contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="val" radius={3}>
                {probData.map(({ cls }) => (
                  <Cell key={cls} fill={CLASS_COLORS[cls] || "#6c8fff"} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar chart */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "1.25rem" }}>
          <div style={{ fontSize: 12, color: "#6666aa", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.07em" }}>
            Stage Distribution
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject"
                tick={{ fill: "#8888aa", fontSize: 11, fontFamily: "'DM Mono', monospace" }} />
              <Radar dataKey="value" stroke="#6c8fff" fill="#6c8fff" fillOpacity={0.2} strokeWidth={1.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Per-model breakdown */}
      <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "1.25rem" }}>
        <div style={{ fontSize: 12, color: "#6666aa", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.07em" }}>
          Model-by-model predictions
        </div>
        <div style={{ fontSize: 11, color: "#444466", marginBottom: 14 }}>
          <span style={{ color: "#4ade80" }}>● best</span> &nbsp;
          <span style={{ color: "#6c8fff" }}>● good</span> &nbsp;
          <span style={{ color: "#fbbf24" }}>● mid</span>
        </div>
        {Object.entries(perModel).map(([name, data], i) => (
          <ModelRow key={name} name={name} data={data} index={i} />
        ))}
      </div>

      {/* Disclaimer */}
      <p style={{ fontSize: 11, color: "#444466", textAlign: "center", lineHeight: 1.8 }}>
        For educational and research purposes only. Not a medical device.
        Always consult a qualified neurologist for clinical diagnosis.
      </p>
    </motion.div>
  );
}
