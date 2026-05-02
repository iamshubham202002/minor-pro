/**
 * demoPredictor.js
 * ─────────────────
 * Generates realistic demo predictions when Python models are not connected.
 * Uses the filename as a seed so the same image always gets the same result.
 */

const { CLASSES, MODELS_CONFIG } = require("../config/constants");

// Simple seeded random from a string
function seededRandom(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  return () => {
    h ^= h << 13; h ^= h >> 17; h ^= h << 5;
    return ((h >>> 0) / 0xFFFFFFFF);
  };
}

function runDemoPrediction(filename) {
  const rand      = seededRandom(filename || "default");
  const stageIdx  = Math.floor(rand() * CLASSES.length);
  const stageKey  = CLASSES[stageIdx];

  const perModel  = {};
  const voteCounts = {};
  CLASSES.forEach(c => (voteCounts[c] = 0));

  const avgProbs = {};
  CLASSES.forEach(c => (avgProbs[c] = 0));

  for (const model of MODELS_CONFIG) {
    const roll = rand();
    // Higher accuracy models → more likely to agree with consensus
    const agreeProbability = model.publishedAccuracy / 100;
    let predIdx;
    if (roll < agreeProbability * 0.75) {
      predIdx = stageIdx;
    } else {
      predIdx = Math.max(0, Math.min(CLASSES.length - 1,
        stageIdx + (rand() > 0.5 ? 1 : -1)));
    }
    const predKey  = CLASSES[predIdx];
    const conf     = parseFloat((72 + rand() * 26).toFixed(1));

    // Generate probability distribution
    const probs = {};
    let total = 0;
    CLASSES.forEach((c, i) => {
      const raw = i === predIdx ? conf : rand() * 15;
      probs[c]  = raw;
      total    += raw;
    });
    CLASSES.forEach(c => {
      probs[c] = parseFloat(((probs[c] / total) * 100).toFixed(2));
      avgProbs[c] += probs[c];
    });

    perModel[model.name] = {
      predictedClass: predKey,
      confidence: conf,
      probabilities: probs,
      publishedAccuracy: model.publishedAccuracy,
    };
    voteCounts[predKey]++;
  }

  // Average probabilities
  const n = MODELS_CONFIG.length;
  CLASSES.forEach(c => { avgProbs[c] = parseFloat((avgProbs[c] / n).toFixed(2)); });

  // Weighted consensus (weight = published accuracy)
  const weightedVotes = {};
  CLASSES.forEach(c => (weightedVotes[c] = 0));
  for (const [modelName, res] of Object.entries(perModel)) {
    const model = MODELS_CONFIG.find(m => m.name === modelName);
    weightedVotes[res.predictedClass] += model.publishedAccuracy / 100;
  }
  const consensusClass = Object.entries(weightedVotes)
    .sort((a, b) => b[1] - a[1])[0][0];

  return {
    consensus: {
      predictedClass:   consensusClass,
      confidence:       parseFloat(avgProbs[consensusClass].toFixed(1)),
      voteCounts,
      avgProbabilities: avgProbs,
    },
    perModel,
    numModels: n,
    preprocessingSteps: [
      "Reorientation (AC-PC alignment)",
      "B-spline Registration",
      "Brain Extraction (BSE)",
      "N3 Shading Correction",
      "Fuzzy C-Means Segmentation → GM",
    ],
  };
}

module.exports = { runDemoPrediction };
