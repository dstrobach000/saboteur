import { create } from "zustand";

export type Vector3Tuple = [number, number, number];
export type Vector2Tuple = [number, number];

export type TimeOfDay = "day" | "night";

export type StealthState = {
  inTreeCover: boolean;
  inBushCover: boolean;
  isSprinting: boolean;
  visibilityMultiplier: number;
  detectionMultiplier: number;
};

export type DetectionState = {
  detected: boolean;
  distance: number;
  detectionRadius: number;
  withinDistance: boolean;
  withinFov: boolean;
  lineOfSightBlocked: boolean;
};

export type WrenchTransform = {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
};

const DEFAULT_PLAYER_POSITION: Vector3Tuple = [0, 1.6, 6];
const DEFAULT_GUARD_POSITION: Vector3Tuple = [5.656854, 0, 5.656854];
const DEFAULT_GUARD_FORWARD: Vector2Tuple = [-0.707107, 0.707107];
const DEFAULT_GUARD_YAW_RADIANS = -Math.PI * 0.25;

const DEFAULT_STEALTH_STATE: StealthState = {
  inTreeCover: false,
  inBushCover: false,
  isSprinting: false,
  visibilityMultiplier: 1,
  detectionMultiplier: 1,
};

const DEFAULT_DETECTION_STATE: DetectionState = {
  detected: false,
  distance: Infinity,
  detectionRadius: 3,
  withinDistance: false,
  withinFov: false,
  lineOfSightBlocked: false,
};

const DEFAULT_WRENCH_TRANSFORM: WrenchTransform = {
  x: 0.13,
  y: -0.28,
  z: -1.07,
  rx: -2.8,
  ry: -0.5,
  rz: 0.9,
  scale: 1.7,
};

type GameState = {
  debugMode: boolean;
  playerPosition: Vector3Tuple;
  guardPosition: Vector3Tuple;
  guardForward: Vector2Tuple;
  guardYawRadians: number;
  transformerPosition: Vector3Tuple;
  worldTimeSeconds: number;
  timeOfDay: TimeOfDay;
  stealthState: StealthState;
  detectionState: DetectionState;
  wrenchTransform: WrenchTransform;
  detectionMeter: number;
  isPlayerDetected: boolean;
  resetTimerSeconds: number | null;
  setPlayerPosition: (position: Vector3Tuple) => void;
  setGuardPose: (position: Vector3Tuple, forward: Vector2Tuple, yawRadians: number) => void;
  setStealthState: (state: StealthState) => void;
  setDetectionState: (state: DetectionState) => void;
  setWrenchTransform: (transform: WrenchTransform) => void;
  setDetectionMeter: (meter: number) => void;
  setIsPlayerDetected: (isDetected: boolean) => void;
  setResetTimerSeconds: (seconds: number | null) => void;
  advanceWorldTime: (deltaSeconds: number) => void;
  setTimeOfDay: (timeOfDay: TimeOfDay) => void;
  resetStealthLoop: () => void;
  setDebugMode: (value: boolean) => void;
  toggleDebugMode: () => void;
};

export const useGameStore = create<GameState>((set) => ({
  debugMode: false,
  playerPosition: DEFAULT_PLAYER_POSITION,
  guardPosition: DEFAULT_GUARD_POSITION,
  guardForward: DEFAULT_GUARD_FORWARD,
  guardYawRadians: DEFAULT_GUARD_YAW_RADIANS,
  transformerPosition: [0, 0.5, 0],
  worldTimeSeconds: 0,
  timeOfDay: "day",
  stealthState: DEFAULT_STEALTH_STATE,
  detectionState: DEFAULT_DETECTION_STATE,
  wrenchTransform: DEFAULT_WRENCH_TRANSFORM,
  detectionMeter: 0,
  isPlayerDetected: false,
  resetTimerSeconds: null,
  setPlayerPosition: (position) => set({ playerPosition: position }),
  setGuardPose: (position, forward, yawRadians) =>
    set({
      guardPosition: position,
      guardForward: forward,
      guardYawRadians: yawRadians,
    }),
  setStealthState: (state) => set({ stealthState: state }),
  setDetectionState: (state) => set({ detectionState: state }),
  setWrenchTransform: (transform) => set({ wrenchTransform: transform }),
  setDetectionMeter: (meter) => set({ detectionMeter: meter }),
  setIsPlayerDetected: (isDetected) => set({ isPlayerDetected: isDetected }),
  setResetTimerSeconds: (seconds) => set({ resetTimerSeconds: seconds }),
  advanceWorldTime: (deltaSeconds) =>
    set((state) => ({
      worldTimeSeconds: state.worldTimeSeconds + deltaSeconds,
    })),
  setTimeOfDay: (timeOfDay) => set({ timeOfDay }),
  resetStealthLoop: () =>
    set((state) => ({
      playerPosition: DEFAULT_PLAYER_POSITION,
      guardPosition: DEFAULT_GUARD_POSITION,
      guardForward: DEFAULT_GUARD_FORWARD,
      guardYawRadians: DEFAULT_GUARD_YAW_RADIANS,
      worldTimeSeconds: 0,
      timeOfDay: "day",
      stealthState: DEFAULT_STEALTH_STATE,
      detectionState: DEFAULT_DETECTION_STATE,
      wrenchTransform: state.wrenchTransform,
      detectionMeter: 0,
      isPlayerDetected: false,
      resetTimerSeconds: null,
      debugMode: state.debugMode,
      transformerPosition: state.transformerPosition,
    })),
  setDebugMode: (value) => set({ debugMode: value }),
  toggleDebugMode: () =>
    set((state) => ({
      debugMode: !state.debugMode,
    })),
}));
