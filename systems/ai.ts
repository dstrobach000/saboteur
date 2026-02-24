export type Vector3Tuple = [number, number, number];
export type Vector2Tuple = [number, number];

export type CircularPatrolConfig = {
  center: Vector3Tuple;
  radius: number;
  angularSpeedRadians: number;
  startAngleRadians?: number;
};

export type GuardPatrolPose = {
  position: Vector3Tuple;
  forward: Vector2Tuple;
  yawRadians: number;
};

export const DEFAULT_GUARD_PATROL: CircularPatrolConfig = {
  center: [0, 0, 0],
  radius: 12,
  angularSpeedRadians: 0.65,
  startAngleRadians: Math.PI * 0.25,
};

export function evaluateCircularPatrolPose(
  worldTimeSeconds: number,
  config: CircularPatrolConfig = DEFAULT_GUARD_PATROL,
): GuardPatrolPose {
  const angle =
    (config.startAngleRadians ?? 0) + worldTimeSeconds * config.angularSpeedRadians;
  const x = config.center[0] + Math.cos(angle) * config.radius;
  const z = config.center[2] + Math.sin(angle) * config.radius;
  const tangentX = -Math.sin(angle);
  const tangentZ = Math.cos(angle);
  const yawRadians = Math.atan2(tangentX, tangentZ);

  return {
    position: [x, config.center[1], z],
    forward: [tangentX, tangentZ],
    yawRadians,
  };
}
