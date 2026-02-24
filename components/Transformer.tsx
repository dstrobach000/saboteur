"use client";

import { useGameStore } from "@/store/useGameStore";

export default function Transformer() {
  const position = useGameStore((state) => state.transformerPosition);

  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#5ac98d" />
    </mesh>
  );
}
