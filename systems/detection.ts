export type DetectionResult = {
  detected: boolean;
  distance: number;
};

export function evaluateDetection(
  playerPosition: [number, number, number],
  guardPosition: [number, number, number],
  detectionRadius = 3,
): DetectionResult {
  const dx = playerPosition[0] - guardPosition[0];
  const dy = playerPosition[1] - guardPosition[1];
  const dz = playerPosition[2] - guardPosition[2];
  const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

  return {
    detected: distance <= detectionRadius,
    distance,
  };
}
