"use client";

import Scene from "@/components/Scene";
import { useGameStore } from "@/store/useGameStore";

export default function Home() {
  const debugMode = useGameStore((state) => state.debugMode);
  const toggleDebugMode = useGameStore((state) => state.toggleDebugMode);

  return (
    <main className="app-shell">
      <Scene />
      <section className="hud">
        <h1>Saboteur: Phase 1 Prototype</h1>
        <p>Click the viewport to lock mouse. Move with WASD, sprint with Shift.</p>
        <button type="button" onClick={toggleDebugMode}>
          Debug Mode: {debugMode ? "ON" : "OFF"}
        </button>
      </section>
    </main>
  );
}
