import { useEffect, useRef } from "react";
import type { Camera } from "three";
import { Vector3 } from "three";

export const PLAYER_EYE_HEIGHT = 1.6;
export const PLAYER_MOVE_SPEED = 4;

export type MovementInput = {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  sprint: boolean;
};

const KEY_TO_INPUT: Record<string, keyof MovementInput> = {
  KeyW: "forward",
  ArrowUp: "forward",
  KeyS: "backward",
  ArrowDown: "backward",
  KeyA: "left",
  ArrowLeft: "left",
  KeyD: "right",
  ArrowRight: "right",
  ShiftLeft: "sprint",
  ShiftRight: "sprint",
};

const FORWARD = new Vector3();
const RIGHT = new Vector3();
const STEP = new Vector3();

function setInputFlag(input: MovementInput, code: string, value: boolean) {
  const mapped = KEY_TO_INPUT[code];

  if (mapped) {
    input[mapped] = value;
  }
}

export function useMovementInput() {
  const inputRef = useRef<MovementInput>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      setInputFlag(inputRef.current, event.code, true);
    };

    const onKeyUp = (event: KeyboardEvent) => {
      setInputFlag(inputRef.current, event.code, false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  return inputRef;
}

export function applyFirstPersonMovement(
  camera: Camera,
  input: MovementInput,
  deltaTime: number,
) {
  camera.getWorldDirection(FORWARD);
  FORWARD.y = 0;

  if (FORWARD.lengthSq() === 0) {
    camera.position.y = PLAYER_EYE_HEIGHT;
    return camera.position;
  }

  FORWARD.normalize();
  RIGHT.crossVectors(FORWARD, camera.up).normalize();

  STEP.set(0, 0, 0);

  if (input.forward) {
    STEP.add(FORWARD);
  }

  if (input.backward) {
    STEP.sub(FORWARD);
  }

  if (input.right) {
    STEP.add(RIGHT);
  }

  if (input.left) {
    STEP.sub(RIGHT);
  }

  if (STEP.lengthSq() > 0) {
    const speed = input.sprint ? PLAYER_MOVE_SPEED * 1.5 : PLAYER_MOVE_SPEED;
    STEP.normalize();
    camera.position.addScaledVector(STEP, speed * deltaTime);
  }

  camera.position.y = PLAYER_EYE_HEIGHT;

  return camera.position;
}
