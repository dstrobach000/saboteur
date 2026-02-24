export type TimeOfDay = "day" | "night";

export type LightingProfile = {
  backgroundColor: string;
  fogColor: string;
  groundColor: string;
  ambientIntensity: number;
  directionalIntensity: number;
};

export const TIME_OF_DAY_PHASE_DURATION_SECONDS = 600;

const DAY_PROFILE: LightingProfile = {
  backgroundColor: "#8fb6d8",
  fogColor: "#8fb6d8",
  groundColor: "#415043",
  ambientIntensity: 0.65,
  directionalIntensity: 1.2,
};

const NIGHT_PROFILE: LightingProfile = {
  backgroundColor: "#0f172a",
  fogColor: "#0f172a",
  groundColor: "#2a2a2a",
  ambientIntensity: 0.36,
  directionalIntensity: 0.8,
};

export function evaluateTimeOfDay(worldTimeSeconds: number): TimeOfDay {
  const phaseIndex =
    Math.floor(worldTimeSeconds / TIME_OF_DAY_PHASE_DURATION_SECONDS) % 2;

  return phaseIndex === 0 ? "day" : "night";
}

export function getLightingProfile(timeOfDay: TimeOfDay): LightingProfile {
  return timeOfDay === "day" ? DAY_PROFILE : NIGHT_PROFILE;
}
