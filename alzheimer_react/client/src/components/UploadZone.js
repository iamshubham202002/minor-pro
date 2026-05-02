import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";

const ACCEPTED = { "image/*": [".jpg", ".jpeg", ".png", ".webp"] };

export default function UploadZone({ onFile, disabled }) {
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");

  const onDrop = useCallback((accepted) => {
    const file = accepted[0];
    if (!file) return;
    setFileName(file.name);
    const url = URL.createObjectURL(file);
    setPreview(url);
    onFile(file);
  }, [onFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: ACCEPTED, maxFiles: 1, disabled,
    maxSize: 16 * 1024 * 1024,
  });

  return (
    <div style={{ width: "100%" }}>
      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            {...getRootProps()}
            style={{
              border: `2px dashed ${isDragActive ? "#6c8fff" : "rgba(255,255,255,0.12)"}`,
              borderRadius: 16,
              padding: "3.5rem 2rem",
              textAlign: "center",
              cursor: disabled ? "not-allowed" : "pointer",
              background: isDragActive ? "rgba(108,143,255,0.06)" : "rgba(255,255,255,0.02)",
              transition: "all 0.2s",
              opacity: disabled ? 0.5 : 1,
            }}
          >
            <input {...getInputProps()} />
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              background: "rgba(108,143,255,0.1)", border: "1px solid rgba(108,143,255,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 1.5rem", fontSize: 26,
            }}>
              🧠
            </div>
            <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, marginBottom: 8, color: "#e8e8f4" }}>
              {isDragActive ? "Drop your MRI scan here" : "Upload brain MRI scan"}
            </p>
            <p style={{ fontSize: 13, color: "#6666aa", lineHeight: 1.7 }}>
              Drag & drop or <span style={{ color: "#6c8fff" }}>click to browse</span><br />
              JPG, PNG, WEBP · max 16 MB
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              borderRadius: 16, overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(0,0,0,0.4)",
              position: "relative",
            }}
          >
            <img
              src={preview} alt="MRI preview"
              style={{ width: "100%", maxHeight: 280, objectFit: "contain", display: "block" }}
            />
            <div style={{
              padding: "10px 16px",
              background: "rgba(0,0,0,0.6)",
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <span style={{ fontSize: 12, color: "#8888aa", fontFamily: "'DM Mono', monospace" }}>
                {fileName}
              </span>
              <button
                onClick={() => { setPreview(null); setFileName(""); }}
                style={{
                  fontSize: 11, color: "#f87171", background: "none", border: "none",
                  cursor: "pointer", padding: "2px 6px",
                }}
              >
                ✕ Remove
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
