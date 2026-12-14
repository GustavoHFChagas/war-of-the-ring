import { createStandardHuntTiles, SPECIAL_HUNT_TILES, type HuntTile } from '../data/gameData';
import { rollD6 } from './diceEngine';

export interface HuntPoolState {
  available: HuntTile[];
  drawn: HuntTile[];
  permanentlyRemoved: HuntTile[];
  /** Special tiles activated by Event Cards, waiting to enter when Fellowship enters Mordor (or immediately if already in Mordor) */
  stagedSpecialIds: string[];
  lastDrawn?: HuntTile;
  lastShelobRoll?: number;
}

export function createInitialHuntPool(): HuntPoolState {
  return {
    available: createStandardHuntTiles(),
    drawn: [],
    permanentlyRemoved: [],
    stagedSpecialIds: [],
  };
}

/**
 * Draw a random Hunt Tile from the Hunt Pool.
 * If pool is empty, automatically reshuffle all previously drawn STANDARD (beige) tiles back in
 * (never Special blue/red tiles and never permanently removed tiles — Rulebook p. 40).
 */
export function drawHuntTile(
  state: HuntPoolState,
  rng: () => number = Math.random
): { nextState: HuntPoolState; tile: HuntTile | null; reshuffled: boolean } {
  let pool = [...state.available];
  let drawn = [...state.drawn];
  let reshuffled = false;

  if (pool.length === 0) {
    const standardToReturn = drawn.filter((t) => t.kind === 'standard');
    const keptDrawn = drawn.filter((t) => t.kind !== 'standard');
    if (standardToReturn.length === 0) {
      return { nextState: state, tile: null, reshuffled: false };
    }
    pool = standardToReturn;
    drawn = keptDrawn;
    reshuffled = true;
  }

  const index = Math.floor(rng() * pool.length);
  const [tile] = pool.splice(index, 1);
  const lastShelobRoll = tile.valueType === 'die' ? rollD6(rng) : undefined;

  return {
    tile,
    reshuffled,
    nextState: {
      ...state,
      available: pool,
      drawn: [tile, ...drawn],
      lastDrawn: tile,
      lastShelobRoll,
    },
  };
}

/**
 * Stage or immediately add a Special Hunt Tile (Blue FP or Red Shadow).
 * If Fellowship is already in Mordor, adds straight into the Hunt Pool; otherwise stages it for Mordor entry.
 */
export function toggleSpecialHuntTile(
  state: HuntPoolState,
  tileId: string,
  inMordor: boolean
): HuntPoolState {
  const alreadyAvailable = state.available.some((t) => t.id === tileId);
  const alreadyDrawn = state.drawn.some((t) => t.id === tileId);
  const alreadyStaged = state.stagedSpecialIds.includes(tileId);

  if (alreadyAvailable) {
    return {
      ...state,
      available: state.available.filter((t) => t.id !== tileId),
    };
  }
  if (alreadyDrawn) {
    return state; // Already consumed
  }
  if (alreadyStaged) {
    return {
      ...state,
      stagedSpecialIds: state.stagedSpecialIds.filter((id) => id !== tileId),
    };
  }

  const tile = SPECIAL_HUNT_TILES.find((t) => t.id === tileId);
  if (!tile) return state;

  if (inMordor) {
    return {
      ...state,
      available: [...state.available, tile],
    };
  }

  return {
    ...state,
    stagedSpecialIds: [...state.stagedSpecialIds, tileId],
  };
}

/**
 * Official Rulebook p. 43 — Entering Mordor:
 * 1. Return all previously drawn standard "Eye" tiles back to the Hunt Pool (unless permanently removed).
 * 2. Add all staged Special Hunt Tiles into the Hunt Pool.
 */
export function transitionHuntPoolToMordor(state: HuntPoolState): HuntPoolState {
  const eyeTilesToReturn = state.drawn.filter((t) => t.kind === 'standard' && t.valueType === 'eye');
  const remainingDrawn = state.drawn.filter((t) => !(t.kind === 'standard' && t.valueType === 'eye'));

  const specialTilesToAdd = state.stagedSpecialIds
    .map((id) => SPECIAL_HUNT_TILES.find((t) => t.id === id))
    .filter((t): t is HuntTile => Boolean(t))
    .filter((t) => !state.available.some((a) => a.id === t.id) && !state.drawn.some((d) => d.id === t.id));

  return {
    ...state,
    available: [...state.available, ...eyeTilesToReturn, ...specialTilesToAdd],
    drawn: remainingDrawn,
    stagedSpecialIds: [],
  };
}

export function permanentlyRemoveDrawnTile(state: HuntPoolState, tileId: string): HuntPoolState {
  const found = state.drawn.find((t) => t.id === tileId);
  if (!found) return state;
  return {
    ...state,
    drawn: state.drawn.filter((t) => t.id !== tileId),
    permanentlyRemoved: [found, ...state.permanentlyRemoved],
  };
}

export interface HuntRollInput {
  shadowDiceInHuntBox: number; // Max 5 dice rolled
  fpDiceInHuntBox: number; // +1 modifier per FP die already in Hunt Box
  rerollStronghold: boolean;
  rerollArmy: boolean;
  rerollNazgul: boolean;
}

export interface HuntRollOutcome {
  diceRolled: number;
  targetThreshold: number; // 6 - fpDiceInHuntBox (min 2 because 1 always fails)
  initialRolls: number[];
  initialSuccesses: number;
  rerollsAllowed: number;
  rerollResults: number[];
  rerollSuccesses: number;
  totalSuccesses: number;
  huntSucceeded: boolean;
}

export function resolveHuntRoll(
  input: HuntRollInput,
  rng: () => number = Math.random
): HuntRollOutcome {
  const diceRolled = Math.max(0, Math.min(5, input.shadowDiceInHuntBox));
  const modifier = Math.max(0, input.fpDiceInHuntBox);
  // Rulebook p. 41: roll + modifier >= 6, and unmodified 1 is ALWAYS a failure!
  const targetThreshold = Math.max(2, 6 - modifier);

  const initialRolls = Array.from({ length: diceRolled }, () => rollD6(rng));
  const initialSuccesses = initialRolls.filter((r) => r !== 1 && r + modifier >= 6).length;
  const failures = diceRolled - initialSuccesses;

  const rerollConditions =
    (input.rerollStronghold ? 1 : 0) +
    (input.rerollArmy ? 1 : 0) +
    (input.rerollNazgul ? 1 : 0);

  const rerollsAllowed = Math.min(3, failures, rerollConditions);
  const rerollResults = Array.from({ length: rerollsAllowed }, () => rollD6(rng));
  const rerollSuccesses = rerollResults.filter((r) => r !== 1 && r + modifier >= 6).length;

  const totalSuccesses = initialSuccesses + rerollSuccesses;
  return {
    diceRolled,
    targetThreshold,
    initialRolls,
    initialSuccesses,
    rerollsAllowed,
    rerollResults,
    rerollSuccesses,
    totalSuccesses,
    huntSucceeded: totalSuccesses >= 1,
  };
}

export function getHuntPoolStats(pool: HuntTile[]) {
  const total = pool.length;
  const eyes = pool.filter((t) => t.valueType === 'eye').length;
  const reveals = pool.filter((t) => t.reveal).length;
  const stops = pool.filter((t) => t.stop).length;
  const healing = pool.filter((t) => t.valueType === 'number' && t.value < 0).length;
  const numbered = pool.filter((t) => t.valueType === 'number');
  const avgFixedDamage =
    numbered.length > 0
      ? Number((numbered.reduce((sum, t) => sum + t.value, 0) / numbered.length).toFixed(2))
      : 0;

  return {
    total,
    eyes,
    reveals,
    stops,
    healing,
    revealPct: total > 0 ? Math.round((reveals / total) * 100) : 0,
    eyePct: total > 0 ? Math.round((eyes / total) * 100) : 0,
    avgFixedDamage,
  };
}
