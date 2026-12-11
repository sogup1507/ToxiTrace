// Severity thresholds — NOT FINALIZED.
// These are placeholder cut points for the Neutral / Caution / Toxic bands.
// Update the two numbers below once model testing settles on final values;
// nothing else in the app needs to change.
export const SEVERITY_THRESHOLDS = {
  cautionAt: 20, // toxicity_score % at/above which a comment is "Caution"
  toxicAt: 80,   // toxicity_score % at/above which a comment is "Toxic"
};

export function severityFromScore(score) {
  if (score >= SEVERITY_THRESHOLDS.toxicAt) return 'Toxic';
  if (score >= SEVERITY_THRESHOLDS.cautionAt) return 'Caution';
  return 'Neutral';
}

export const SEVERITY_META = {
  Neutral: { color: 'success', label: 'Neutral' },
  Caution: { color: 'caution', label: 'Caution' },
  Toxic: { color: 'toxic', label: 'Toxic' },
};
