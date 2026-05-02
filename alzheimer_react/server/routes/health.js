const express = require("express");
const router  = express.Router();
const { MODELS_CONFIG } = require("../config/constants");

router.get("/", (req, res) => {
  res.json({
    success: true,
    status: "ok",
    message: "Alzheimer MRI Detection API",
    modelsAvailable: MODELS_CONFIG.length,
    modelNames: MODELS_CONFIG.map(m => m.name),
    pythonModels: process.env.USE_PYTHON_MODELS === "true",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
