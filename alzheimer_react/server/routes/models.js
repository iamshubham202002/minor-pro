const express = require("express");
const router  = express.Router();
const { MODELS_CONFIG, PREPROCESSING_STEPS } = require("../config/constants");

// GET /api/models  — return all model info
router.get("/", (req, res) => {
  res.json({ success: true, models: MODELS_CONFIG });
});

// GET /api/models/preprocessing — return pipeline steps
router.get("/preprocessing", (req, res) => {
  res.json({ success: true, steps: PREPROCESSING_STEPS });
});

module.exports = router;
