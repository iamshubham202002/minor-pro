const express = require("express");
const multer  = require("multer");
const path    = require("path");
const fs      = require("fs");
const { v4: uuidv4 } = require("uuid");
const router  = express.Router();

const { CLASSES, CLASS_INFO, EXPLANATIONS, MODELS_CONFIG } = require("../config/constants");
const { runDemoPrediction } = require("../utils/demoPredictor");

// ── Multer setup ─────────────────────────────────────────────────────────────
const ALLOWED = ["image/jpeg", "image/png", "image/gif", "image/webp"];
const uploadDir = path.join(__dirname, "..", process.env.UPLOAD_DIR || "uploads");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename:    (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${uuidv4()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 16 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (ALLOWED.includes(file.mimetype)) return cb(null, true);
    cb(new Error("Only image files (JPG, PNG, GIF, WEBP) are allowed."));
  },
});

// ── POST /api/predict ────────────────────────────────────────────────────────
router.post("/", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: "No file uploaded." });
  }

  const filePath = req.file.path;

  try {
    let result;

    if (process.env.USE_PYTHON_MODELS === "true") {
      // ── Real mode: forward to Python FastAPI model server ─────────────────
      const FormData = require("form-data");
      const axios    = require("axios");

      const form = new FormData();
      form.append("file", fs.createReadStream(filePath));

      const resp = await axios.post(
        `${process.env.PYTHON_MODEL_URL}/predict`,
        form,
        { headers: form.getHeaders(), timeout: 60000 }
      );
      result = resp.data;
    } else {
      // ── Demo mode: realistic simulated predictions ─────────────────────────
      result = runDemoPrediction(req.file.originalname);
    }

    // Enrich consensus with class info + explanation
    const cls = result.consensus.predictedClass;
    result.consensus.className   = CLASS_INFO[cls]?.name   || cls;
    result.consensus.color       = CLASS_INFO[cls]?.color  || "#333";
    result.consensus.bgColor     = CLASS_INFO[cls]?.bg     || "#f5f5f5";
    result.consensus.explanation = EXPLANATIONS[cls]       || "";
    result.demoMode = process.env.USE_PYTHON_MODELS !== "true";

    res.json({ success: true, ...result });

  } catch (err) {
    console.error("Prediction error:", err.message);
    res.status(500).json({ success: false, error: "Prediction failed: " + err.message });
  } finally {
    // Always clean up uploaded file
    fs.unlink(filePath, () => {});
  }
});

module.exports = router;
