export type CircularArea = {
  x: number;
  z: number;
  radius: number;
};

export function isPositionInsideArea(x: number, z: number, area: CircularArea) {
  const dx = x - area.x;
  const dz = z - area.z;

  return dx * dx + dz * dz <= area.radius * area.radius;
}

export function isPositionInsideAnyArea(x: number, z: number, areas: CircularArea[]) {
  for (const area of areas) {
    if (isPositionInsideArea(x, z, area)) {
      return true;
    }
  }

  return false;
}

function distanceToSegmentSquared(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
) {
  const abx = bx - ax;
  const abz = bz - az;
  const apx = px - ax;
  const apz = pz - az;
  const abLengthSquared = abx * abx + abz * abz;

  if (abLengthSquared === 0) {
    return apx * apx + apz * apz;
  }

  const t = Math.max(0, Math.min(1, (apx * abx + apz * abz) / abLengthSquared));
  const closestX = ax + abx * t;
  const closestZ = az + abz * t;
  const dx = px - closestX;
  const dz = pz - closestZ;

  return dx * dx + dz * dz;
}

export function isLineSegmentBlockedByAreas(
  startX: number,
  startZ: number,
  endX: number,
  endZ: number,
  areas: CircularArea[],
) {
  for (const area of areas) {
    const distanceSquared = distanceToSegmentSquared(
      area.x,
      area.z,
      startX,
      startZ,
      endX,
      endZ,
    );

    if (distanceSquared <= area.radius * area.radius) {
      return true;
    }
  }

  return false;
}
