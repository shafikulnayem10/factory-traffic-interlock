import {
  SafetyViolationError,
  assertSafeSignals,
  assertValidTransition,
  canTransition,
  hasConflict,
} from './safety';
import { PHASES } from './types';
import type { Signals } from './types';

const ALL_RED: Signals = {
  NORTH: 'RED',
  SOUTH: 'RED',
  EAST: 'RED',
  WEST: 'RED',
};

describe('signal conflicts', () => {
  it('allows all red', () => {
    expect(hasConflict(ALL_RED)).toBe(false);
  });

  it('allows NORTH and SOUTH green together', () => {
    const signals: Signals = { ...ALL_RED, NORTH: 'GREEN', SOUTH: 'GREEN' };
    expect(hasConflict(signals)).toBe(false);
  });

  it('rejects NORTH green with EAST green', () => {
    const signals: Signals = { ...ALL_RED, NORTH: 'GREEN', EAST: 'GREEN' };
    expect(() => assertSafeSignals(signals)).toThrow(SafetyViolationError);
  });

  it('rejects SOUTH yellow with WEST green', () => {
    const signals: Signals = { ...ALL_RED, SOUTH: 'YELLOW', WEST: 'GREEN' };
    expect(hasConflict(signals)).toBe(true);
  });
});

describe('phase transitions', () => {
  it('allows only the three clearance steps', () => {
    const allowed: string[] = [];

    for (const from of PHASES) {
      for (const to of PHASES) {
        if (canTransition(from, to)) allowed.push(`${from}>${to}`);
      }
    }

    expect(allowed).toEqual(['GREEN>YELLOW', 'YELLOW>ALL_RED', 'ALL_RED>GREEN']);
  });

  it('rejects direct GREEN to GREEN', () => {
    expect(() => assertValidTransition('GREEN', 'GREEN')).toThrow(
      SafetyViolationError,
    );
  });
});