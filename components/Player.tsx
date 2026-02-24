"use client";

import {
  PLAYER_EYE_HEIGHT,
  applyFirstPersonMovement,
  useMovementInput,
} from "@/systems/movement";
import { useGameStore } from "@/store/useGameStore";
import { PointerLockControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect } from "react";

export default function Player() {
  const inputRef = useMovementInput();
  const camera = useThree((state) => state.camera);
  const setPlayerPosition = useGameStore((state) => state.setPlayerPosition);

  useEffect(() => {
    camera.position.set(0, PLAYER_EYE_HEIGHT, 6);
  }, [camera]);

  useFrame((_, deltaTime) => {
    const nextPosition = applyFirstPersonMovement(camera, inputRef.current, deltaTime);

    setPlayerPosition([nextPosition.x, nextPosition.y, nextPosition.z]);
  });

  return <PointerLockControls makeDefault />;
}
