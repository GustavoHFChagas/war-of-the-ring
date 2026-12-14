import { FREE_PEOPLES_DIE_FACES, SHADOW_DIE_FACES } from '../data/gameData';
import type { FreePeoplesDieFace, ShadowDieFace } from '../icons/LotrIcons';

export interface RolledFreeDie {
  id: string;
  face: FreePeoplesDieFace;
  used: boolean;
  inHuntBox?: boolean;
  convertedByRing?: boolean;
}

export interface RolledShadowDie {
  id: string;
  face: ShadowDieFace;
  used: boolean;
  inHuntBox: boolean;
  allocatedToHunt: boolean;
  convertedByRing?: boolean;
}

export function rollD6(rng: () => number = Math.random): number {
  return Math.floor(rng() * 6) + 1;
}

export function rollFreePeoplesDice(count: number, rng: () => number = Math.random): RolledFreeDie[] {
  const safeCount = Math.max(0, Math.min(6, count));
  return Array.from({ length: safeCount }, (_, i) => {
    const face = FREE_PEOPLES_DIE_FACES[Math.floor(rng() * FREE_PEOPLES_DIE_FACES.length)];
    return {
      id: `fp-die-${Date.now()}-${i}-${Math.floor(rng() * 10000)}`,
      face,
      used: false,
    };
  });
}

export function rollShadowDice(
  totalPool: number,
  allocatedToHunt: number,
  rng: () => number = Math.random
): RolledShadowDie[] {
  const safeTotal = Math.max(0, Math.min(10, totalPool));
  const safeAlloc = Math.max(0, Math.min(safeTotal, allocatedToHunt));
  const dice: RolledShadowDie[] = [];

  for (let i = 0; i < safeAlloc; i++) {
    dice.push({
      id: `sh-alloc-${Date.now()}-${i}-${Math.floor(rng() * 10000)}`,
      face: 'eye',
      used: true,
      inHuntBox: true,
      allocatedToHunt: true,
    });
  }

  for (let i = safeAlloc; i < safeTotal; i++) {
    const face = SHADOW_DIE_FACES[Math.floor(rng() * SHADOW_DIE_FACES.length)];
    const isEye = face === 'eye';
    dice.push({
      id: `sh-die-${Date.now()}-${i}-${Math.floor(rng() * 10000)}`,
      face,
      used: isEye,
      inHuntBox: isEye,
      allocatedToHunt: false,
    });
  }

  return dice;
}

/**
 * Official 2nd Ed Elven Ring conversion rules:
 * - Free Peoples cannot convert a die into 'will_of_the_west'
 * - Shadow cannot convert a die that is ALREADY 'eye'
 * - If Shadow converts a die TO 'eye', it moves immediately to the Hunt Box (free action)
 */
export function canFreePeoplesConvertTo(targetFace: FreePeoplesDieFace): boolean {
  return targetFace !== 'will_of_the_west';
}

export function canShadowConvertDie(die: RolledShadowDie): boolean {
  return !die.used && !die.inHuntBox && die.face !== 'eye';
}

export interface CombatRollResult {
  dice: number[];
  hits: number;
  rerollDice?: number[];
  rerollHits?: number;
  totalHits: number;
}

export function rollCombatDice(
  numDice: number,
  hitOn: number,
  leadershipRerolls: number,
  rng: () => number = Math.random
): CombatRollResult {
  const safeDice = Math.max(0, Math.min(5, numDice));
  const dice = Array.from({ length: safeDice }, () => rollD6(rng));
  const hits = dice.filter((d) => d >= hitOn && d !== 1).length;
  const misses = safeDice - hits;
  const rerollCount = Math.min(5, misses, Math.max(0, leadershipRerolls));
  const rerollDice = Array.from({ length: rerollCount }, () => rollD6(rng));
  const rerollHits = rerollDice.filter((d) => d >= hitOn && d !== 1).length;

  return {
    dice,
    hits,
    rerollDice,
    rerollHits,
    totalHits: hits + rerollHits,
  };
}
