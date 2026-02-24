export type PatrolPoint = [number, number, number];

export type GuardState = {
  patrolPath: PatrolPoint[];
  targetIndex: number;
  alerted: boolean;
};

export function createInitialGuardState(): GuardState {
  return {
    patrolPath: [
      [3, 0.5, -2],
      [3, 0.5, 4],
    ],
    targetIndex: 0,
    alerted: false,
  };
}
