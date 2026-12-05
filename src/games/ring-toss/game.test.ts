import { describe, expect, it } from 'vitest';
import {
  FLIGHT_TIME,
  NECK_RADIUS,
  RINGS_PER_ROUND,
  ROWS,
  SWAY,
  THROWER,
  bottleAt,
  createState,
  ringPosition,
  step,
  swayAt,
  toss,
} from './game';

describe('ring toss', () => {
  it('starts with a full set of rings, a grid of bottles and no score', () => {
    const state = createState();
    expect(state.ringsLeft).toBe(RINGS_PER_ROUND);
    expect(state.score).toBe(0);
    expect(state.phase).toBe('playing');
    expect(state.bottles).toHaveLength(15);
    expect(state.bottles.every((b) => !b.ringed)).toBe(true);
  });

  it('uses one ring per toss', () => {
    const state = createState();
    expect(toss(state, 400, 200)).toBe(true);
    expect(state.ringsLeft).toBe(RINGS_PER_ROUND - 1);
    expect(state.rings).toHaveLength(1);
  });

  it('cannot toss once the rings run out', () => {
    const state = createState();
    state.ringsLeft = 0;
    expect(toss(state, 400, 200)).toBe(false);
    expect(state.rings).toHaveLength(0);
  });

  it('pushes the ring sideways by the sway', () => {
    const state = createState();
    state.time = Math.PI / 2 / SWAY.speed;
    toss(state, 400, 200);
    expect(state.rings[0].toX).toBeCloseTo(400 + SWAY.amplitude);
    expect(swayAt(0)).toBe(0);
  });

  it('never throws a ring behind the thrower', () => {
    const state = createState();
    toss(state, 400, THROWER.y + 100);
    expect(state.rings[0].toY).toBeLessThan(THROWER.y);
  });

  it('flies the ring from the thrower to where it lands', () => {
    const ring = { fromX: 0, fromY: 400, toX: 100, toY: 100, age: FLIGHT_TIME / 2 };
    expect(ringPosition(ring)).toEqual({ x: 50, y: 250 });
  });

  it('scores a ring that lands on a bottle neck, once it lands', () => {
    const state = createState();
    const bottle = state.bottles[0];
    toss(state, bottle.x, bottle.y);
    step(state, FLIGHT_TIME / 2);
    expect(state.score).toBe(0);
    step(state, FLIGHT_TIME / 2);
    expect(state.score).toBe(bottle.points);
    expect(bottle.ringed).toBe(true);
    expect(state.rings).toHaveLength(0);
  });

  it('scores bottles further back higher', () => {
    const points = ROWS.map((row) => row.points);
    expect(points).toEqual([...points].sort((a, b) => b - a));
    const state = createState();
    const back = state.bottles.find((b) => b.y === ROWS[0].y)!;
    const front = state.bottles.find((b) => b.y === ROWS[ROWS.length - 1].y)!;
    expect(back.points).toBeGreaterThan(front.points);
  });

  it('misses a ring that lands off the neck', () => {
    const state = createState();
    const bottle = state.bottles[0];
    toss(state, bottle.x + NECK_RADIUS + 5, bottle.y);
    step(state, FLIGHT_TIME);
    expect(state.score).toBe(0);
    expect(state.misses).toHaveLength(1);
  });

  it('lets a bottle hold only one ring', () => {
    const state = createState();
    const bottle = state.bottles[0];
    expect(bottleAt(state, bottle.x, bottle.y)).toBe(bottle);
    bottle.ringed = true;
    expect(bottleAt(state, bottle.x, bottle.y)).toBeUndefined();
  });

  it('ends the round when the rings run out and the last ring has landed', () => {
    const state = createState();
    state.ringsLeft = 1;
    toss(state, 400, 200);
    step(state, FLIGHT_TIME / 2);
    expect(state.phase).toBe('playing');
    step(state, FLIGHT_TIME / 2);
    expect(state.phase).toBe('over');
  });
});
