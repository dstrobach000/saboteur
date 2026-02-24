"use client";

import Guard from "@/components/Guard";
import Player from "@/components/Player";
import Transformer from "@/components/Transformer";
import { useGameStore } from "@/store/useGameStore";
import { Stats } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <meshStandardMaterial color="#2a2a2a" />
    </mesh>
  );
}

export default function Scene() {
  const debugMode = useGameStore((state) => state.debugMode);

  return (
    <Canvas camera={{ fov: 75, near: 0.1, far: 200, position: [0, 1.6, 6] }} shadows>
      <color attach="background" args={["#0f172a"]} />
      <fog attach="fog" args={["#0f172a", 15, 60]} />

      <ambientLight intensity={0.4} />
      <directionalLight
        castShadow
        intensity={1.1}
        position={[6, 10, 5]}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <Ground />
      <Transformer />
      <Guard />
      <Player />
      {debugMode ? <Stats /> : null}
    </Canvas>
  );
}
