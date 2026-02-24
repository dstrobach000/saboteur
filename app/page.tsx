"use client";

import Scene from "@/components/Scene";
import { useGameStore } from "@/store/useGameStore";

export default function Home() {
  const debugMode = useGameStore((state) => state.debugMode);
  const toggleDebugMode = useGameStore((state) => state.toggleDebugMode);
  const timeOfDay = useGameStore((state) => state.timeOfDay);
  const stealthState = useGameStore((state) => state.stealthState);
  const detectionState = useGameStore((state) => state.detectionState);
  const wrenchTransform = useGameStore((state) => state.wrenchTransform);
  const detectionMeter = useGameStore((state) => state.detectionMeter);
  const isPlayerDetected = useGameStore((state) => state.isPlayerDetected);
  const resetTimerSeconds = useGameStore((state) => state.resetTimerSeconds);
  const visibilityPercent = Math.round(stealthState.visibilityMultiplier * 100);
  const meterPercent = Math.round(detectionMeter);
  const wrenchReadout = `x:${wrenchTransform.x.toFixed(3)} y:${wrenchTransform.y.toFixed(3)} z:${wrenchTransform.z.toFixed(3)}
rx:${wrenchTransform.rx.toFixed(3)} ry:${wrenchTransform.ry.toFixed(3)} rz:${wrenchTransform.rz.toFixed(3)}
scale:${wrenchTransform.scale.toFixed(3)}`;

  return (
    <main className="app-shell">
      <Scene />
      <section className="hud">
        <h1>Saboteur: Phase 1 Prototype</h1>
        <p>Click viewport to lock mouse. Move with WASD, sprint with Shift.</p>
        <p className="status-line">
          Wrench tune: `[` `]` depth, `,` `.` x, `;` `&apos;` y, `Q/E` `Z/X` `C/V` rotate, `P` reset.
        </p>
        <p className="status-line">Time: {timeOfDay === "day" ? "Day" : "Night"}</p>
        <p className="status-line">Visibility: {visibilityPercent}%</p>
        <p className="status-line">
          Cover: {stealthState.inBushCover ? "Bush" : stealthState.inTreeCover ? "Tree" : "None"}
        </p>
        <p className={`status-line ${detectionState.detected ? "status-watch" : ""}`}>
          Vision: {detectionState.detected ? "Guard has sightline" : "No direct sight"}
        </p>
        <p className={`status-line ${isPlayerDetected ? "status-alert" : ""}`}>
          Alert: {isPlayerDetected ? "DETECTED" : "Hidden"}
        </p>
        <div className="meter">
          <div
            className={`meter-fill ${isPlayerDetected ? "meter-fill-alert" : ""}`}
            style={{ width: `${meterPercent}%` }}
          />
        </div>
        <p className="status-line">Detection Meter: {meterPercent}%</p>
        {isPlayerDetected && resetTimerSeconds !== null ? (
          <p className="status-line status-alert">Reset in: {resetTimerSeconds.toFixed(1)}s</p>
        ) : null}
        {stealthState.isSprinting ? (
          <p className="noise-indicator">NOISE HIGH: Sprinting increases detection</p>
        ) : null}
        <p className="status-line">Wrench Readout:</p>
        <pre className="wrench-readout">{wrenchReadout}</pre>
        <button type="button" onClick={toggleDebugMode}>
          Debug Mode: {debugMode ? "ON" : "OFF"}
        </button>
      </section>
    </main>
  );
}
