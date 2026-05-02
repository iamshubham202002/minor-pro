// ── AD Stage definitions ─────────────────────────────────────────────────────
const CLASSES = ["NC", "SMC", "EMCI", "LMCI", "MCI", "AD"];

const CLASS_INFO = {
  NC:   { name: "Normal Control",                  color: "#2D6A4F", bg: "#D8F3DC" },
  SMC:  { name: "Significant Memory Concern",       color: "#1E6091", bg: "#DBE9F7" },
  EMCI: { name: "Early Mild Cognitive Impairment",  color: "#8B4513", bg: "#FDF0E0" },
  LMCI: { name: "Late Mild Cognitive Impairment",   color: "#7B3F00", bg: "#FDE8D0" },
  MCI:  { name: "Mild Cognitive Impairment",        color: "#922B21", bg: "#FDECEA" },
  AD:   { name: "Alzheimer's Disease",              color: "#7B241C", bg: "#FCEAE9" },
};

const EXPLANATIONS = {
  NC:   "No signs of Alzheimer's detected. Brain structure appears normal for the patient's age. Routine neurological check-ups every 1–2 years are still recommended for individuals over 60.",
  SMC:  "Memory concerns reported but no measurable cognitive decline detected. This is the earliest warning stage — lifestyle changes (exercise, Mediterranean diet, cognitive training) are highly effective here.",
  EMCI: "Very subtle grey matter changes near the hippocampus may be present. Medical follow-up every 6 months is recommended. Early pharmacological intervention can slow further progression.",
  LMCI: "Moderate changes in the hippocampus and entorhinal cortex detected — the brain's core memory centres. Specialist consultation and structured treatment planning is strongly advised.",
  MCI:  "Clear cognitive impairment is visible on the scan. Brain shrinkage in key memory regions is measurable. A neurologist should guide next steps including biomarker testing and possible medication.",
  AD:   "Significant grey matter loss and ventricle expansion consistent with Alzheimer's disease. Immediate medical consultation, family support planning, and a comprehensive care strategy are essential.",
};

// ── CNN Models from the paper ─────────────────────────────────────────────────
const MODELS_CONFIG = [
  { name: "EfficientNetB0", publishedAccuracy: 99.79, params: "2.6M",  tier: "best",
    description: "Highest accuracy. Uses MBConv blocks with squeeze-and-excitation optimisation." },
  { name: "MobileNetV2",    publishedAccuracy: 98.74, params: "3.4M",  tier: "best",
    description: "Lightweight depthwise separable convolutions. Fast and accurate." },
  { name: "InceptionV3",    publishedAccuracy: 94.39, params: "23.9M", tier: "good",
    description: "Multi-scale feature extractor using parallel 1×1, 3×3, and 5×5 convolutions." },
  { name: "NASNetLarge",    publishedAccuracy: 88.99, params: "88.9M", tier: "good",
    description: "Architecture discovered by neural architecture search via reinforcement learning." },
  { name: "DenseNet121",    publishedAccuracy: 84.39, params: "8M",    tier: "mid",
    description: "Dense skip connections between all layers. Prevents vanishing gradient." },
  { name: "ResNet50",       publishedAccuracy: 84.28, params: "25.6M", tier: "mid",
    description: "Residual (skip) connections allow training of very deep networks." },
  { name: "AlexNet",        publishedAccuracy: 83.75, params: "61M",   tier: "mid",
    description: "Classic 8-layer CNN (5 conv + 3 FC). The original deep learning baseline." },
];

const PREPROCESSING_STEPS = [
  { id: 1, name: "Reorientation",       desc: "Align to AC-PC reference line" },
  { id: 2, name: "B-spline Registration", desc: "Normalise to standard space" },
  { id: 3, name: "Brain Extraction",    desc: "Remove skull and background (BSE)" },
  { id: 4, name: "Shading Correction",  desc: "Fix intensity inhomogeneity (N3)" },
  { id: 5, name: "GM Segmentation",     desc: "Extract grey matter (Fuzzy C-Means)" },
];

module.exports = { CLASSES, CLASS_INFO, EXPLANATIONS, MODELS_CONFIG, PREPROCESSING_STEPS };
