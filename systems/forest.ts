import { CircularArea, isPositionInsideAnyArea } from "@/systems/spatial";

export type Vector3Tuple = [number, number, number];

export type TreeInstance = {
  position: Vector3Tuple;
  trunkHeight: number;
  trunkRadius: number;
  canopyRadius: number;
  coverRadius: number;
};

export type BushInstance = {
  position: Vector3Tuple;
  radius: number;
  height: number;
  coverRadius: number;
};

export type ForestLayout = {
  trees: TreeInstance[];
  bushes: BushInstance[];
  treeBlockers: CircularArea[];
};

export type ForestGenerationConfig = {
  seed: number;
  treeCount: number;
  bushCount: number;
  radius: number;
  minTreeDistance: number;
  minBushDistance: number;
  clearings: CircularArea[];
};

export type VegetationCoverResult = {
  inTreeCover: boolean;
  inBushCover: boolean;
};

function createSeededRandom(seed: number) {
  let t = seed + 0x6d2b79f5;

  return () => {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function samplePointInCircle(nextRandom: () => number, radius: number) {
  const angle = nextRandom() * Math.PI * 2;
  const distance = Math.sqrt(nextRandom()) * radius;

  return {
    x: Math.cos(angle) * distance,
    z: Math.sin(angle) * distance,
  };
}

function isTooCloseToPointList(
  x: number,
  z: number,
  points: Array<{ x: number; z: number }>,
  minDistance: number,
) {
  const minimumDistanceSquared = minDistance * minDistance;

  for (const point of points) {
    const dx = x - point.x;
    const dz = z - point.z;

    if (dx * dx + dz * dz < minimumDistanceSquared) {
      return true;
    }
  }

  return false;
}

function findProceduralPoint(
  nextRandom: () => number,
  radius: number,
  minDistance: number,
  clearings: CircularArea[],
  points: Array<{ x: number; z: number }>,
  maxAttempts = 40,
) {
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const point = samplePointInCircle(nextRandom, radius);

    if (isPositionInsideAnyArea(point.x, point.z, clearings)) {
      continue;
    }

    if (isTooCloseToPointList(point.x, point.z, points, minDistance)) {
      continue;
    }

    return point;
  }

  return null;
}

export function generateForestLayout(config: ForestGenerationConfig): ForestLayout {
  const nextRandom = createSeededRandom(config.seed);
  const trees: TreeInstance[] = [];
  const bushes: BushInstance[] = [];
  const treeBlockers: CircularArea[] = [];
  const treePoints: Array<{ x: number; z: number }> = [];
  const bushPoints: Array<{ x: number; z: number }> = [];

  for (let index = 0; index < config.treeCount; index += 1) {
    const point = findProceduralPoint(
      nextRandom,
      config.radius,
      config.minTreeDistance,
      config.clearings,
      treePoints,
    );

    if (!point) {
      continue;
    }

    const trunkHeight = 2 + nextRandom() * 2.5;
    const trunkRadius = 0.22 + nextRandom() * 0.18;
    const canopyRadius = 1.15 + nextRandom() * 1.1;
    const coverRadius = canopyRadius + 0.7;

    trees.push({
      position: [point.x, 0, point.z],
      trunkHeight,
      trunkRadius,
      canopyRadius,
      coverRadius,
    });

    treeBlockers.push({
      x: point.x,
      z: point.z,
      radius: trunkRadius + 0.35,
    });

    treePoints.push(point);
  }

  for (let index = 0; index < config.bushCount; index += 1) {
    const point = findProceduralPoint(
      nextRandom,
      config.radius,
      config.minBushDistance,
      config.clearings,
      bushPoints,
    );

    if (!point) {
      continue;
    }

    const radius = 0.65 + nextRandom() * 0.75;
    const height = 0.5 + nextRandom() * 0.65;
    const coverRadius = radius + 0.8;

    bushes.push({
      position: [point.x, 0, point.z],
      radius,
      height,
      coverRadius,
    });

    bushPoints.push(point);
  }

  return {
    trees,
    bushes,
    treeBlockers,
  };
}

export function evaluateVegetationCover(
  playerPosition: Vector3Tuple,
  forestLayout: ForestLayout,
): VegetationCoverResult {
  const playerX = playerPosition[0];
  const playerZ = playerPosition[2];

  let inTreeCover = false;
  for (const tree of forestLayout.trees) {
    const dx = playerX - tree.position[0];
    const dz = playerZ - tree.position[2];
    const distanceSquared = dx * dx + dz * dz;

    if (distanceSquared <= tree.coverRadius * tree.coverRadius) {
      inTreeCover = true;
      break;
    }
  }

  let inBushCover = false;
  for (const bush of forestLayout.bushes) {
    const dx = playerX - bush.position[0];
    const dz = playerZ - bush.position[2];
    const distanceSquared = dx * dx + dz * dz;

    if (distanceSquared <= bush.coverRadius * bush.coverRadius) {
      inBushCover = true;
      break;
    }
  }

  return {
    inTreeCover,
    inBushCover,
  };
}
