"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { useLayoutEffect, useMemo, Suspense, useRef } from "react";
import { Box3, Mesh, MeshStandardMaterial, Object3D, Vector3 } from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { DEFAULT_GUARD_PATROL, evaluateCircularPatrolPose } from "@/systems/ai";
import { useGameStore } from "@/store/useGameStore";

const GUARD_MODEL_PATH = "/assets/models/npc/sentinel.obj";
const GUARD_TARGET_HEIGHT = 2;

function normalizeGuardModel(object: Object3D, targetHeight: number) {
  const bounds = new Box3().setFromObject(object);
  if (bounds.isEmpty()) {
    return;
  }

  const size = new Vector3();
  bounds.getSize(size);

  if (size.y <= 0) {
    return;
  }

  const scale = targetHeight / size.y;
  object.scale.setScalar(scale);
  object.updateMatrixWorld(true);

  const scaledBounds = new Box3().setFromObject(object);
  const center = new Vector3();
  scaledBounds.getCenter(center);

  object.position.x -= center.x;
  object.position.z -= center.z;
  object.position.y -= scaledBounds.min.y;
}

function GuardFallback() {
  return (
    <mesh castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#cc5a5a" />
    </mesh>
  );
}

function GuardModel() {
  const guardObjectSource = useLoader(OBJLoader, GUARD_MODEL_PATH);
  const guardObject = useMemo(() => guardObjectSource.clone(true), [guardObjectSource]);

  useLayoutEffect(() => {
    normalizeGuardModel(guardObject, GUARD_TARGET_HEIGHT);

    guardObject.traverse((child) => {
      if (child instanceof Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.material = new MeshStandardMaterial({
          color: "#d8dce1",
          metalness: 0.12,
          roughness: 0.82,
          transparent: false,
          opacity: 1,
        });
      }
    });
  }, [guardObject]);

  return <primitive object={guardObject} />;
}

export default function Guard() {
  const guardGroupRef = useRef<Object3D>(null);
  const setGuardPose = useGameStore((state) => state.setGuardPose);

  useFrame((state) => {
    const guardPose = evaluateCircularPatrolPose(state.clock.elapsedTime, DEFAULT_GUARD_PATROL);
    setGuardPose(guardPose.position, guardPose.forward, guardPose.yawRadians);

    if (!guardGroupRef.current) {
      return;
    }

    guardGroupRef.current.position.set(
      guardPose.position[0],
      guardPose.position[1],
      guardPose.position[2],
    );
    guardGroupRef.current.rotation.set(0, guardPose.yawRadians, 0);
  });

  return (
    <group ref={guardGroupRef}>
      <Suspense fallback={<GuardFallback />}>
        <GuardModel />
      </Suspense>
    </group>
  );
}

useLoader.preload(OBJLoader, GUARD_MODEL_PATH);
