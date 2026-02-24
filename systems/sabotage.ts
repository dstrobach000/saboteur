export function canSabotage(
  playerPosition: [number, number, number],
  transformerPosition: [number, number, number],
  interactionRadius = 1.5,
) {
  const dx = playerPosition[0] - transformerPosition[0];
  const dy = playerPosition[1] - transformerPosition[1];
  const dz = playerPosition[2] - transformerPosition[2];
  const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

  return distance <= interactionRadius;
}
