"use client";

import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useGameStore } from "@/store/useGameStore";
import {
  Box3,
  Color,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Vector3,
} from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";

const TOOL_PATH = "/assets/models/player/tools/wrench.obj";

const DEFAULT_TOOL_TRANSFORM = {
  x: 0.13,
  y: -0.28,
  z: -1.07,
  rx: -2.8,
  ry: -0.5,
  rz: 0.9,
  scale: 1.7,
};

function normalizeObjectSize(object: Object3D, targetSize: number) {
  const bounds = new Box3().setFromObject(object);
  const size = new Vector3();
  const center = new Vector3();
  bounds.getSize(size);
  bounds.getCenter(center);

  const longestAxis = Math.max(size.x, size.y, size.z);

  if (longestAxis <= 0) {
    return;
  }

  const scale = targetSize / longestAxis;
  object.scale.setScalar(scale);
  object.position.sub(center.multiplyScalar(scale));
}

function styleToolMaterials(object: Object3D) {
  object.traverse((child) => {
    if (!(child instanceof Mesh)) {
      return;
    }

    child.material = new MeshStandardMaterial({
      color: new Color("#ff7a1a"),
      metalness: 0,
      roughness: 1,
      emissive: new Color("#000000"),
      side: DoubleSide,
      transparent: false,
      opacity: 1,
      depthTest: true,
      depthWrite: true,
    });
    child.castShadow = false;
    child.receiveShadow = false;
    child.frustumCulled = false;
    child.renderOrder = 100;
  });
}

export default function PlayerTool() {
  const camera = useThree((state) => state.camera);
  const setWrenchTransform = useGameStore((state) => state.setWrenchTransform);
  const toolRootRef = useRef<Group>(null);
  const toolObject = useLoader(OBJLoader, TOOL_PATH);
  const tool = useMemo(() => toolObject.clone(true), [toolObject]);
  const transformRef = useRef({ ...DEFAULT_TOOL_TRANSFORM });

  useLayoutEffect(() => {
    normalizeObjectSize(tool, 1);
    styleToolMaterials(tool);
  }, [tool]);

  useEffect(() => {
    setWrenchTransform({ ...transformRef.current });

    const onKeyDown = (event: KeyboardEvent) => {
      const t = transformRef.current;
      const positionStep = event.shiftKey ? 0.08 : 0.03;
      const rotationStep = event.shiftKey ? 0.16 : 0.08;

      switch (event.code) {
        case "BracketLeft":
          t.z -= positionStep;
          break;
        case "BracketRight":
          t.z += positionStep;
          break;
        case "Comma":
          t.x -= positionStep;
          break;
        case "Period":
          t.x += positionStep;
          break;
        case "Semicolon":
          t.y -= positionStep;
          break;
        case "Quote":
          t.y += positionStep;
          break;
        case "KeyZ":
          t.rx -= rotationStep;
          break;
        case "KeyX":
          t.rx += rotationStep;
          break;
        case "KeyQ":
          t.ry -= rotationStep;
          break;
        case "KeyE":
          t.ry += rotationStep;
          break;
        case "KeyC":
          t.rz -= rotationStep;
          break;
        case "KeyV":
          t.rz += rotationStep;
          break;
        case "KeyU":
          t.rx -= rotationStep;
          break;
        case "KeyJ":
          t.rx += rotationStep;
          break;
        case "KeyI":
          t.ry -= rotationStep;
          break;
        case "KeyK":
          t.ry += rotationStep;
          break;
        case "KeyO":
          t.rz -= rotationStep;
          break;
        case "KeyL":
          t.rz += rotationStep;
          break;
        case "Minus":
          t.scale = Math.max(0.2, t.scale - 0.1);
          break;
        case "Equal":
          t.scale += 0.1;
          break;
        case "KeyP":
          transformRef.current = { ...DEFAULT_TOOL_TRANSFORM };
          break;
        default:
          return;
      }

      setWrenchTransform({ ...transformRef.current });
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [setWrenchTransform]);

  useFrame(() => {
    const toolRoot = toolRootRef.current;
    const t = transformRef.current;

    if (!toolRoot) {
      return;
    }

    toolRoot.position.copy(camera.position);
    toolRoot.quaternion.copy(camera.quaternion);

    tool.position.set(t.x, t.y, t.z);
    tool.rotation.set(t.rx, t.ry, t.rz);
    tool.scale.setScalar(t.scale);
  });

  return (
    <group ref={toolRootRef}>
      <primitive object={tool} />
    </group>
  );
}
