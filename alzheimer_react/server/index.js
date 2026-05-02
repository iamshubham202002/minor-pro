require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
const fs = require("fs");

const predictRouter = require("./routes/predict");
const modelsRouter  = require("./routes/models");
const healthRouter  = require("./routes/health");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Ensure upload dir exists ────────────────────────────────────────────────
const uploadDir = path.join(__dirname, process.env.UPLOAD_DIR || "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ───────────────────────────────────────────────────────────────────
app.use("/api/health",  healthRouter);
app.use("/api/models",  modelsRouter);
app.use("/api/predict", predictRouter);

// ── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log("\n╔════════════════════════════════════════╗");
  console.log(`║  Alzheimer MRI API running             ║`);
  console.log(`║  http://localhost:${PORT}               ║`);
  console.log("╚════════════════════════════════════════╝\n");
});
