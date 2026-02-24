"use client";

import PlayerTool from "@/components/PlayerTool";
import {
  PLAYER_EYE_HEIGHT,
  applyFirstPersonMovement,
  useMovementInput,
} from "@/systems/movement";
import { evaluateDetection } from "@/systems/detection";
import { evaluateTimeOfDay } from "@/systems/dayNight";
import { evaluateStealthState } from "@/systems/stealth";
import {
  DETECTION_METER_MAX,
  PLAYER_RESPAWN_POSITION,
  isResetTriggered,
  updateDetectionMeter,
  updateResetTimerSeconds,
} from "@/systems/stealthLoop";
import { WORLD_FOREST_LAYOUT } from "@/systems/worldLayout";
import { useGameStore } from "@/store/useGameStore";
import { PointerLockControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect } from "react";

export default function Player() {
  const inputRef = useMovementInput();
  const camera = useThree((state) => state.camera);
  const setPlayerPosition = useGameStore((state) => state.setPlayerPosition);
  const setStealthState = useGameStore((state) => state.setStealthState);
  const setDetectionState = useGameStore((state) => state.setDetectionState);
  const setDetectionMeter = useGameStore((state) => state.setDetectionMeter);
  const setIsPlayerDetected = useGameStore((state) => state.setIsPlayerDetected);
  const setResetTimerSeconds = useGameStore((state) => state.setResetTimerSeconds);
  const advanceWorldTime = useGameStore((state) => state.advanceWorldTime);
  const setTimeOfDay = useGameStore((state) => state.setTimeOfDay);
  const resetStealthLoop = useGameStore((state) => state.resetStealthLoop);

  useEffect(() => {
    camera.position.set(0, PLAYER_EYE_HEIGHT, 6);
  }, [camera]);

  useFrame((_, deltaTime) => {
    const snapshot = useGameStore.getState();
    const nextWorldTimeSeconds = snapshot.worldTimeSeconds + deltaTime;
    const nextTimeOfDay = evaluateTimeOfDay(nextWorldTimeSeconds);
    const movement = applyFirstPersonMovement(
      camera,
      inputRef.current,
      deltaTime,
      WORLD_FOREST_LAYOUT.treeBlockers,
    );
    const playerPosition: [number, number, number] = [
      movement.position.x,
      movement.position.y,
      movement.position.z,
    ];

    setPlayerPosition(playerPosition);
    advanceWorldTime(deltaTime);

    if (snapshot.timeOfDay !== nextTimeOfDay) {
      setTimeOfDay(nextTimeOfDay);
    }

    const stealthState = evaluateStealthState(
      playerPosition,
      WORLD_FOREST_LAYOUT,
      movement.isSprinting,
      nextTimeOfDay,
    );
    setStealthState(stealthState);

    const detectionState = evaluateDetection(playerPosition, snapshot.guardPosition, {
      baseRadius: 13,
      visibilityMultiplier: stealthState.detectionMultiplier,
      guardForward: snapshot.guardForward,
      fieldOfViewDegrees: 68,
      blockers: WORLD_FOREST_LAYOUT.treeBlockers,
    });
    setDetectionState(detectionState);

    const nextDetectionMeter = snapshot.isPlayerDetected
      ? DETECTION_METER_MAX
      : updateDetectionMeter(snapshot.detectionMeter, detectionState.detected, deltaTime);
    setDetectionMeter(nextDetectionMeter);

    const nextIsPlayerDetected =
      snapshot.isPlayerDetected || nextDetectionMeter >= DETECTION_METER_MAX;

    if (nextIsPlayerDetected !== snapshot.isPlayerDetected) {
      setIsPlayerDetected(nextIsPlayerDetected);
    }

    const nextResetTimerSeconds = updateResetTimerSeconds(
      snapshot.resetTimerSeconds,
      nextIsPlayerDetected,
      deltaTime,
    );

    if (isResetTriggered(nextResetTimerSeconds)) {
      resetStealthLoop();
      camera.position.set(...PLAYER_RESPAWN_POSITION);
      camera.rotation.set(0, 0, 0);
      return;
    }

    if (nextResetTimerSeconds !== snapshot.resetTimerSeconds) {
      setResetTimerSeconds(nextResetTimerSeconds);
    }
  });

  return (
    <>
      <PointerLockControls makeDefault />
      <Suspense fallback={null}>
        <PlayerTool />
      </Suspense>
    </>
  );
}
