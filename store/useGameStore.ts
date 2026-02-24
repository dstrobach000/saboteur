import { create } from "zustand";

export type Vector3Tuple = [number, number, number];

type GameState = {
  debugMode: boolean;
  playerPosition: Vector3Tuple;
  guardPosition: Vector3Tuple;
  transformerPosition: Vector3Tuple;
  setPlayerPosition: (position: Vector3Tuple) => void;
  setDebugMode: (value: boolean) => void;
  toggleDebugMode: () => void;
};

export const useGameStore = create<GameState>((set) => ({
  debugMode: false,
  playerPosition: [0, 1.6, 6],
  guardPosition: [3, 0.5, -2],
  transformerPosition: [0, 0.5, 0],
  setPlayerPosition: (position) => set({ playerPosition: position }),
  setDebugMode: (value) => set({ debugMode: value }),
  toggleDebugMode: () =>
    set((state) => ({
      debugMode: !state.debugMode,
    })),
}));
