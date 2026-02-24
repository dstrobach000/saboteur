"use client";

import { WORLD_FOREST_LAYOUT } from "@/systems/worldLayout";
import { useLayoutEffect, useRef } from "react";
import { InstancedMesh, Object3D } from "three";

const TREE_TRUNK_COLOR = "#4a3425";
const TREE_CANOPY_COLOR = "#2f6f3f";
const BUSH_COLOR = "#3e8f50";

const INSTANCE_DUMMY = new Object3D();

export default function Forest() {
  const trunkMeshRef = useRef<InstancedMesh>(null);
  const canopyMeshRef = useRef<InstancedMesh>(null);
  const bushMeshRef = useRef<InstancedMesh>(null);

  const trees = WORLD_FOREST_LAYOUT.trees;
  const bushes = WORLD_FOREST_LAYOUT.bushes;

  useLayoutEffect(() => {
    if (!trunkMeshRef.current || !canopyMeshRef.current || !bushMeshRef.current) {
      return;
    }

    for (let index = 0; index < trees.length; index += 1) {
      const tree = trees[index];

      INSTANCE_DUMMY.position.set(tree.position[0], tree.trunkHeight * 0.5, tree.position[2]);
      INSTANCE_DUMMY.scale.set(tree.trunkRadius, tree.trunkHeight, tree.trunkRadius);
      INSTANCE_DUMMY.updateMatrix();
      trunkMeshRef.current.setMatrixAt(index, INSTANCE_DUMMY.matrix);

      INSTANCE_DUMMY.position.set(
        tree.position[0],
        tree.trunkHeight + tree.canopyRadius * 0.5,
        tree.position[2],
      );
      INSTANCE_DUMMY.scale.set(tree.canopyRadius, tree.canopyRadius * 0.85, tree.canopyRadius);
      INSTANCE_DUMMY.updateMatrix();
      canopyMeshRef.current.setMatrixAt(index, INSTANCE_DUMMY.matrix);
    }

    trunkMeshRef.current.instanceMatrix.needsUpdate = true;
    canopyMeshRef.current.instanceMatrix.needsUpdate = true;

    for (let index = 0; index < bushes.length; index += 1) {
      const bush = bushes[index];

      INSTANCE_DUMMY.position.set(bush.position[0], bush.height * 0.5, bush.position[2]);
      INSTANCE_DUMMY.scale.set(bush.radius, bush.height, bush.radius);
      INSTANCE_DUMMY.updateMatrix();
      bushMeshRef.current.setMatrixAt(index, INSTANCE_DUMMY.matrix);
    }

    bushMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [bushes, trees]);

  return (
    <group>
      <instancedMesh ref={trunkMeshRef} args={[undefined, undefined, trees.length]} castShadow>
        <cylinderGeometry args={[1, 1, 1, 7]} />
        <meshStandardMaterial color={TREE_TRUNK_COLOR} />
      </instancedMesh>

      <instancedMesh ref={canopyMeshRef} args={[undefined, undefined, trees.length]} castShadow>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color={TREE_CANOPY_COLOR} />
      </instancedMesh>

      <instancedMesh ref={bushMeshRef} args={[undefined, undefined, bushes.length]} castShadow>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color={BUSH_COLOR} />
      </instancedMesh>
    </group>
  );
}
