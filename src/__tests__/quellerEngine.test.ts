import { describe, expect, it } from 'vitest';
import {
  computeQuellerHuntAllocation,
  validateQuellerGraph,
  type QuellerContextSnapshot,
} from '../engine/quellerEngine';

const baseCtx: QuellerContextSnapshot = {
  strategy: 'corruption',
  corruption: 0,
  shadowVP: 0,
  fspProgress: 0,
  fspRevealed: false,
  fspInMordor: false,
  fspAtStart: true,
  companionsInFsp: 7,
  fpDiceInHuntLastTurn: false,
  shadowTotalDice: 7,
  shadowHandTotal: 2,
  witchKingInPlay: false,
  sarumanInPlay: false,
  mouthInPlay: false,
  sauronAtWar: false,
  isengardAtWar: false,
  southronsAtWar: false,
  anyFpAtWar: false,
  allFpAtWar: false,
  fpHasWotwUnused: false,
  gandalfWhiteInPlay: false,
  useWome: false,
};

describe('Queller Bot v3.2 Flowchart & Recommendation Engine', () => {
  it('has 100% valid flowchart links with zero broken transitions', () => {
    const validation = validateQuellerGraph();
    expect(validation.missingIds).toEqual([]);
    expect(validation.valid).toBe(true);
  });

  it('allocates maximum allowed Hunt dice when Fellowship is on the Mordor Track', () => {
    const rec = computeQuellerHuntAllocation({
      ...baseCtx,
      fspInMordor: true,
      fspAtStart: false,
      companionsInFsp: 3,
    });
    expect(rec.recommendedDice).toBe(3);
    expect(rec.maxAllowed).toBe(3);
  });

  it('allocates 2 dice in Corruption Strategy when Progress > 4 and Shadow has > 7 dice', () => {
    const rec = computeQuellerHuntAllocation({
      ...baseCtx,
      strategy: 'corruption',
      fspAtStart: false,
      fspProgress: 5,
      shadowTotalDice: 8,
    });
    expect(rec.recommendedDice).toBe(2);
  });

  it('allocates 0 dice in Military Strategy when Fellowship is at start and Progress = 0', () => {
    const rec = computeQuellerHuntAllocation({
      ...baseCtx,
      strategy: 'military',
      fspAtStart: true,
      fspProgress: 0,
      fpDiceInHuntLastTurn: false,
    });
    expect(rec.recommendedDice).toBe(0);
  });
});
