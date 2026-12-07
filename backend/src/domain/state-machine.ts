import { assertSafeSignals, assertValidTransition } from './safety';
import { AXIS_DIRECTIONS } from './types';
import type { Axis, Phase, Signals } from './types';

export const YELLOW_MS = 5000;
export const ALL_RED_MS = 2000;

export interface SignalPlan {
  phase: Phase;
  axis: Axis | null; // line that is GREEN or YELLOW
  targetAxis: Axis | null; // line waiting to become GREEN
  phaseEndsAt: number | null; // time in milliseconds
}

export function initialPlan(now: number): SignalPlan {
  return {
    phase: 'ALL_RED',
    axis: null,
    targetAxis: null,
    phaseEndsAt: now + ALL_RED_MS,
  };
}

export function requestGreen(
  plan: SignalPlan,
  axis: Axis,
  now: number,
): SignalPlan {
  if (plan.phase !== 'GREEN') {
    // Clearance is already running: only remember who goes next
    return { ...plan, targetAxis: axis };
  }

  if (plan.axis === axis) {
    return plan;
  }

  assertValidTransition(plan.phase, 'YELLOW');
  return {
    phase: 'YELLOW',
    axis: plan.axis,
    targetAxis: axis,
    phaseEndsAt: now + YELLOW_MS,
  };
}

export function tick(plan: SignalPlan, now: number): SignalPlan {
  if (plan.phaseEndsAt !== null && now < plan.phaseEndsAt) {
    return plan;
  }

  if (plan.phase === 'YELLOW') {
    assertValidTransition(plan.phase, 'ALL_RED');
    return {
      phase: 'ALL_RED',
      axis: null,
      targetAxis: plan.targetAxis,
      phaseEndsAt: now + ALL_RED_MS,
    };
  }

  if (plan.phase === 'ALL_RED' && plan.targetAxis !== null) {
    assertValidTransition(plan.phase, 'GREEN');
    return {
      phase: 'GREEN',
      axis: plan.targetAxis,
      targetAxis: null,
      phaseEndsAt: null,
    };
  }

  return plan;
}

export function getSignals(plan: SignalPlan): Signals {
  const signals: Signals = {
    NORTH: 'RED',
    SOUTH: 'RED',
    EAST: 'RED',
    WEST: 'RED',
  };

  if (plan.axis !== null && plan.phase !== 'ALL_RED') {
    for (const direction of AXIS_DIRECTIONS[plan.axis]) {
      signals[direction] = plan.phase === 'GREEN' ? 'GREEN' : 'YELLOW';
    }
  }

  assertSafeSignals(signals);
  return signals;
}