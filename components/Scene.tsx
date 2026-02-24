"use client";

import Forest from "@/components/Forest";
import Guard from "@/components/Guard";
import Player from "@/components/Player";
import Transformer from "@/components/Transformer";
import { getLightingProfile } from "@/systems/dayNight";
import { useGameStore } from "@/store/useGameStore";
import { Stats } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

function Ground({ color }: { color: string }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export default function Scene() {
  const debugMode = useGameStore((state) => state.debugMode);
  const timeOfDay = useGameStore((state) => state.timeOfDay);
  const lighting = getLightingProfile(timeOfDay);

  return (
    <Canvas
      frameloop="always"
      camera={{ fov: 75, near: 0.1, far: 200, position: [0, 1.6, 6] }}
      shadows
    >
      <color attach="background" args={[lighting.backgroundColor]} />
      <fog attach="fog" args={[lighting.fogColor, 15, 70]} />

      <ambientLight intensity={lighting.ambientIntensity} />
      <directionalLight
        castShadow
        intensity={lighting.directionalIntensity}
        position={[0, 16, 0]}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <Ground color={lighting.groundColor} />
      <Forest />
      <Transformer />
      <Guard />
      <Player />
      {debugMode ? <Stats /> : null}
    </Canvas>
  );
}
