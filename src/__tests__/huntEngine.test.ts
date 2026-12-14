import { describe, expect, it } from 'vitest';
import {
  createInitialHuntPool,
  drawHuntTile,
  resolveHuntRoll,
  toggleSpecialHuntTile,
  transitionHuntPoolToMordor,
} from '../engine/huntEngine';

describe('Hunt Pool & Hunt Roll Engine', () => {
  it('starts with exactly 16 Standard Hunt Tiles (12 numbered + 4 Eye)', () => {
    const pool = createInitialHuntPool();
    expect(pool.available).toHaveLength(16);
    expect(pool.available.filter((t) => t.valueType === 'eye')).toHaveLength(4);
    expect(pool.available.filter((t) => t.valueType === 'number')).toHaveLength(12);
  });

  it('returns drawn Eye tiles and injects staged Special tiles when entering Mordor', () => {
    let pool = createInitialHuntPool();
    pool = toggleSpecialHuntTile(pool, 'spec-fp-phial', false);
    pool = toggleSpecialHuntTile(pool, 'spec-sh-shelob', false);
    expect(pool.stagedSpecialIds).toHaveLength(2);
    expect(pool.available).toHaveLength(16);

    // Draw all 16 standard tiles so all 4 Eyes are in drawn
    for (let i = 0; i < 16; i++) {
      pool = drawHuntTile(pool, () => 0).nextState;
    }
    expect(pool.available).toHaveLength(0);
    expect(pool.drawn).toHaveLength(16);

    const mordorPool = transitionHuntPoolToMordor(pool);
    // 4 Eye tiles returned + 2 staged Special tiles added = 6 available
    expect(mordorPool.available).toHaveLength(6);
    expect(mordorPool.stagedSpecialIds).toHaveLength(0);
    expect(mordorPool.drawn).toHaveLength(12);
  });

  it('reshuffles only Standard tiles when Hunt Pool is exhausted', () => {
    let pool = createInitialHuntPool();
    pool = toggleSpecialHuntTile(pool, 'spec-fp-phial', true); // 17 total in bag
    for (let i = 0; i < 17; i++) {
      pool = drawHuntTile(pool, () => 0).nextState;
    }
    expect(pool.available).toHaveLength(0);

    // Next draw must reshuffle the 16 standard tiles ONLY (not the special blue tile)
    const next = drawHuntTile(pool, () => 0);
    expect(next.reshuffled).toBe(true);
    expect(next.tile).not.toBeNull();
    expect(next.nextState.available).toHaveLength(15);
    expect(next.nextState.drawn.some((t) => t.id === 'spec-fp-phial')).toBe(true);
  });

  it('enforces unmodified 1 always fails and caps Hunt Roll at 5 dice', () => {
    // Roll all 1s even with +4 FP modifier -> must still be 0 successes!
    const allOnes = resolveHuntRoll(
      {
        shadowDiceInHuntBox: 7, // capped at 5
        fpDiceInHuntBox: 4,
        rerollStronghold: false,
        rerollArmy: false,
        rerollNazgul: false,
      },
      () => 0 // produces d6 = 1
    );
    expect(allOnes.diceRolled).toBe(5);
    expect(allOnes.targetThreshold).toBe(2);
    expect(allOnes.totalSuccesses).toBe(0);
    expect(allOnes.huntSucceeded).toBe(false);

    // Roll 5s with +1 FP modifier -> hits!
    const allFives = resolveHuntRoll(
      {
        shadowDiceInHuntBox: 3,
        fpDiceInHuntBox: 1,
        rerollStronghold: true,
        rerollArmy: false,
        rerollNazgul: false,
      },
      () => 0.75 // produces d6 = 5
    );
    expect(allFives.totalSuccesses).toBe(3);
    expect(allFives.huntSucceeded).toBe(true);
  });
});
