import { CircularArea, isLineSegmentBlockedByAreas } from "@/systems/spatial";

export type DetectionResult = {
  detected: boolean;
  distance: number;
  detectionRadius: number;
  withinDistance: boolean;
  withinFov: boolean;
  lineOfSightBlocked: boolean;
};

type DetectionOptions = {
  baseRadius?: number;
  visibilityMultiplier?: number;
  guardForward?: [number, number];
  fieldOfViewDegrees?: number;
  blockers?: CircularArea[];
};

function normalize2D(x: number, z: number): [number, number] {
  const magnitude = Math.sqrt(x * x + z * z);

  if (magnitude === 0) {
    return [0, 0];
  }

  return [x / magnitude, z / magnitude];
}

export function evaluateDetection(
  playerPosition: [number, number, number],
  guardPosition: [number, number, number],
  options: DetectionOptions = {},
): DetectionResult {
  const dx = playerPosition[0] - guardPosition[0];
  const dz = playerPosition[2] - guardPosition[2];
  const distance = Math.sqrt(dx * dx + dz * dz);
  const baseRadius = options.baseRadius ?? 3;
  const visibilityMultiplier = options.visibilityMultiplier ?? 1;
  const detectionRadius = baseRadius * visibilityMultiplier;
  const withinDistance = distance <= detectionRadius;
  const halfFovRadians = ((options.fieldOfViewDegrees ?? 70) * Math.PI) / 360;
  const directionToPlayer = normalize2D(dx, dz);
  const guardForward = options.guardForward ? normalize2D(...options.guardForward) : [0, 1];
  const dot = directionToPlayer[0] * guardForward[0] + directionToPlayer[1] * guardForward[1];
  const withinFov = distance === 0 || dot >= Math.cos(halfFovRadians);
  const lineOfSightBlocked = options.blockers
    ? isLineSegmentBlockedByAreas(
        guardPosition[0],
        guardPosition[2],
        playerPosition[0],
        playerPosition[2],
        options.blockers,
      )
    : false;
  const detected = withinDistance && withinFov && !lineOfSightBlocked;

  return {
    detected,
    distance,
    detectionRadius,
    withinDistance,
    withinFov,
    lineOfSightBlocked,
  };
}
