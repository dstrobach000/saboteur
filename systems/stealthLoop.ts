export const PLAYER_RESPAWN_POSITION: [number, number, number] = [0, 1.6, 6];
export const DETECTION_METER_MAX = 100;
export const DETECTION_GAIN_PER_SECOND = 42;
export const DETECTION_DECAY_PER_SECOND = 26;
export const RESET_DELAY_SECONDS = 5;

function clamp(value: number, minimum: number, maximum: number) {
  return Math.max(minimum, Math.min(maximum, value));
}

export function updateDetectionMeter(
  currentMeter: number,
  hasVision: boolean,
  deltaSeconds: number,
) {
  const delta = hasVision
    ? DETECTION_GAIN_PER_SECOND * deltaSeconds
    : -DETECTION_DECAY_PER_SECOND * deltaSeconds;

  return clamp(currentMeter + delta, 0, DETECTION_METER_MAX);
}

export function updateResetTimerSeconds(
  currentTimer: number | null,
  isDetected: boolean,
  deltaSeconds: number,
) {
  if (!isDetected) {
    return null;
  }

  if (currentTimer === null) {
    return RESET_DELAY_SECONDS;
  }

  return Math.max(0, currentTimer - deltaSeconds);
}

export function isResetTriggered(resetTimerSeconds: number | null) {
  return resetTimerSeconds !== null && resetTimerSeconds <= 0;
}
