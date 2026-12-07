import { AXIS_DIRECTIONS } from './types';
import type { Axis, Phase, Signals } from './types';

export class SafetyViolationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SafetyViolationError';
  }
}

const NEXT_PHASE: Record<Phase, Phase> = {
  GREEN: 'YELLOW',
  YELLOW: 'ALL_RED',
  ALL_RED: 'GREEN',
};

function isAxisOpen(signals: Signals, axis: Axis): boolean {
  return AXIS_DIRECTIONS[axis].some((direction) => signals[direction] !== 'RED');
}

export function hasConflict(signals: Signals): boolean {
  return isAxisOpen(signals, 'NORTH_SOUTH') && isAxisOpen(signals, 'EAST_WEST');
}

export function assertSafeSignals(signals: Signals): void {
  if (hasConflict(signals)) {
    throw new SafetyViolationError(
      `Conflicting signals: ${JSON.stringify(signals)}`,
    );
  }
}

export function canTransition(from: Phase, to: Phase): boolean {
  return NEXT_PHASE[from] === to;
}

export function assertValidTransition(from: Phase, to: Phase): void {
  if (!canTransition(from, to)) {
    throw new SafetyViolationError(`Forbidden transition: ${from} -> ${to}`);
  }
}