"use client";

import { useGameStore } from "@/store/useGameStore";

export default function Guard() {
  const position = useGameStore((state) => state.guardPosition);

  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#cc5a5a" />
    </mesh>
  );
}
