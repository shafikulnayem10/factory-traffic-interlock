import {
  ALL_RED_MS,
  YELLOW_MS,
  getSignals,
  initialPlan,
  requestGreen,
  tick,
} from './state-machine';
import type { SignalPlan } from './state-machine';

const NS_GREEN: SignalPlan = {
  phase: 'GREEN',
  axis: 'NORTH_SOUTH',
  targetAxis: null,
  phaseEndsAt: null,
};

describe('state machine', () => {
  it('starts with all signals red', () => {
    expect(getSignals(initialPlan(0))).toEqual({
      NORTH: 'RED',
      SOUTH: 'RED',
      EAST: 'RED',
      WEST: 'RED',
    });
  });

  it('turns green only after the starting all-red time', () => {
    const plan = requestGreen(initialPlan(0), 'NORTH_SOUTH', 0);

    expect(tick(plan, ALL_RED_MS - 1).phase).toBe('ALL_RED');
    expect(tick(plan, ALL_RED_MS).phase).toBe('GREEN');
  });

  it('goes GREEN > YELLOW > ALL_RED > GREEN with correct timing', () => {
    const yellow = requestGreen(NS_GREEN, 'EAST_WEST', 0);
    expect(yellow.phase).toBe('YELLOW');
    expect(tick(yellow, YELLOW_MS - 1).phase).toBe('YELLOW');

    const allRed = tick(yellow, YELLOW_MS);
    expect(allRed.phase).toBe('ALL_RED');
    expect(tick(allRed, YELLOW_MS + ALL_RED_MS - 1).phase).toBe('ALL_RED');

    const green = tick(allRed, YELLOW_MS + ALL_RED_MS);
    expect(green.phase).toBe('GREEN');
    expect(green.axis).toBe('EAST_WEST');
  });

  it('does not skip ALL_RED after a long delay', () => {
    const yellow = requestGreen(NS_GREEN, 'EAST_WEST', 0);

    expect(tick(yellow, 999_999).phase).toBe('ALL_RED');
  });

  it('keeps the yellow timer when the target changes', () => {
    const yellow = requestGreen(NS_GREEN, 'EAST_WEST', 0);
    const changed = requestGreen(yellow, 'NORTH_SOUTH', 3000);

    expect(changed.phase).toBe('YELLOW');
    expect(changed.phaseEndsAt).toBe(YELLOW_MS);
    expect(changed.targetAxis).toBe('NORTH_SOUTH');
  });

  it('does nothing when the line is already green', () => {
    expect(requestGreen(NS_GREEN, 'NORTH_SOUTH', 0)).toEqual(NS_GREEN);
  });
});