import { TimeOfDay } from "@/systems/dayNight";
import { ForestLayout, Vector3Tuple, evaluateVegetationCover } from "@/systems/forest";

export const TREE_COVER_VISIBILITY_MULTIPLIER = 0.75;
export const BUSH_COVER_VISIBILITY_MULTIPLIER = 0.4;
export const NIGHT_VISIBILITY_MULTIPLIER = 0.7;
export const SPRINT_VISIBILITY_MULTIPLIER = 1.3;

export type StealthState = {
  inTreeCover: boolean;
  inBushCover: boolean;
  isSprinting: boolean;
  visibilityMultiplier: number;
  detectionMultiplier: number;
};

type VisibilityContext = {
  inTreeCover: boolean;
  inBushCover: boolean;
  isSprinting: boolean;
  timeOfDay: TimeOfDay;
};

export function evaluateVisibilityMultiplier(context: VisibilityContext) {
  const coverMultiplier = context.inBushCover
    ? BUSH_COVER_VISIBILITY_MULTIPLIER
    : context.inTreeCover
      ? TREE_COVER_VISIBILITY_MULTIPLIER
      : 1;
  const lightingMultiplier = context.timeOfDay === "night" ? NIGHT_VISIBILITY_MULTIPLIER : 1;
  const sprintMultiplier = context.isSprinting ? SPRINT_VISIBILITY_MULTIPLIER : 1;

  return coverMultiplier * lightingMultiplier * sprintMultiplier;
}

export function evaluateStealthState(
  playerPosition: Vector3Tuple,
  forestLayout: ForestLayout,
  isSprinting: boolean,
  timeOfDay: TimeOfDay,
): StealthState {
  const cover = evaluateVegetationCover(playerPosition, forestLayout);
  const visibilityMultiplier = evaluateVisibilityMultiplier({
    inTreeCover: cover.inTreeCover,
    inBushCover: cover.inBushCover,
    isSprinting,
    timeOfDay,
  });

  return {
    inTreeCover: cover.inTreeCover,
    inBushCover: cover.inBushCover,
    isSprinting,
    visibilityMultiplier,
    detectionMultiplier: visibilityMultiplier,
  };
}
