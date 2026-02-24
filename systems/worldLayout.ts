import { generateForestLayout } from "@/systems/forest";

export const WORLD_FOREST_LAYOUT = generateForestLayout({
  seed: 42,
  treeCount: 260,
  bushCount: 180,
  radius: 36,
  minTreeDistance: 2.8,
  minBushDistance: 1.6,
  clearings: [
    { x: 0, z: 6, radius: 5 },
    { x: 0, z: 0, radius: 4 },
    { x: 3, z: -2, radius: 4 },
  ],
});
