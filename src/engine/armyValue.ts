export type TerrainDefenseType = 'open' | 'city_or_fort' | 'stronghold';

export interface ArmyForceInput {
  regulars: number;
  elites: number;
  leaders: number; // Regular leaders or Nazgûl
  captainsOrMinionsLeadership: number; // Leadership from Companions/Minions (e.g., Witch-king = 2, Aragorn = 2, Saruman = 1)
  captainsOfTheWest: number; // Adds +1 combat die (up to cap 5) AND +1 bonus per Captain of the West
  hasWitchKing?: boolean;
  includesSaruman?: boolean;
  isActiveNation?: boolean;
  terrain?: TerrainDefenseType;
  isSortie?: boolean;
  evaluatingMobility?: boolean; // Exclude Saruman when checking if Shadow army is mobile
}

export interface ArmyValueBreakdown {
  totalUnits: number;
  totalHp: number;
  combatDice: number;
  effectiveLeadership: number;
  captainsBonus: number;
  terrainFlatBonus: number;
  strongholdMultipliedBase: number;
  rawValue: number;
  finalValue: number;
  atStackingLimit: boolean;
}

/**
 * Exact Queller Bot v3.2 Army Value calculation (Glossary p. 2):
 * - +1 for each hit point (Regular = 1 HP, Elite = 2 HP)
 * - +1 for each combat die including Captain of the West (capped at 5)
 * - +1 for each point of leadership (capped at min(5, total army units))
 * - +1 for each Captain of the West
 * - +1 for defending in a fortification or city region
 * - x1.5 (rounded down) for defending in a Stronghold
 *   - HP multiplied for ONLY the 5 strongest units in the region!
 *   - Mobile and Threat ALWAYS use Stronghold multiplier even if no siege is occurring
 * - x0.5 (rounded down) for sorties
 * - Exclude Saruman from value when calculating if an army is mobile
 */
export function calculateArmyValue(input: ArmyForceInput): ArmyValueBreakdown {
  const regulars = Math.max(0, Math.floor(input.regulars));
  const elites = Math.max(0, Math.floor(input.elites));
  const totalUnits = regulars + elites;
  const totalHp = regulars + elites * 2;

  const captainsOfTheWest = Math.max(0, Math.floor(input.captainsOfTheWest));
  const combatDice = Math.min(5, totalUnits + captainsOfTheWest);

  const rawMinionLead = Math.max(0, Math.floor(input.captainsOrMinionsLeadership));
  const adjustedMinionLead =
    input.evaluatingMobility && input.includesSaruman ? Math.max(0, rawMinionLead - 1) : rawMinionLead;
  const totalRawLeadership = Math.max(0, Math.floor(input.leaders)) + adjustedMinionLead;
  const effectiveLeadership = Math.min(5, totalUnits, totalRawLeadership);

  const terrain = input.terrain ?? 'open';
  const terrainFlatBonus = terrain === 'city_or_fort' ? 1 : 0;

  let rawValue = 0;
  let strongholdMultipliedBase = 0;

  if (terrain === 'stronghold') {
    // Only the 5 strongest units get their HP multiplied by 1.5!
    const top5Elites = Math.min(5, elites);
    const top5Regulars = Math.min(5 - top5Elites, regulars);
    const top5Hp = top5Elites * 2 + top5Regulars;
    const overflowHp = totalHp - top5Hp;

    strongholdMultipliedBase = top5Hp + combatDice + effectiveLeadership + captainsOfTheWest;
    rawValue = Math.floor(strongholdMultipliedBase * 1.5) + overflowHp;
  } else {
    rawValue = totalHp + combatDice + effectiveLeadership + captainsOfTheWest + terrainFlatBonus;
  }

  const finalValue = input.isSortie ? Math.floor(rawValue * 0.5) : rawValue;

  return {
    totalUnits,
    totalHp,
    combatDice,
    effectiveLeadership,
    captainsBonus: captainsOfTheWest,
    terrainFlatBonus,
    strongholdMultipliedBase,
    rawValue,
    finalValue,
    atStackingLimit: totalUnits >= 10,
  };
}

export interface QuellerMatchupEvaluation {
  shadow: ArmyValueBreakdown;
  freePeoples: ArmyValueBreakdown;
  isAggressive: boolean;
  isMobileAgainstTarget: boolean;
  isThreatToShadowStronghold: boolean;
  reason: { pt: string; en: string };
}

export function evaluateQuellerMatchup(
  shadowInput: ArmyForceInput,
  fpInput: ArmyForceInput,
  options: {
    createsThreatIfMoves?: boolean;
    fpWithin2OfShadowStronghold?: boolean;
    fpIsGarrison?: boolean;
  } = {}
): QuellerMatchupEvaluation {
  const shadow = calculateArmyValue({ ...shadowInput, evaluatingMobility: true });
  const freePeoples = calculateArmyValue(fpInput);

  const shadowActive = shadowInput.isActiveNation ?? true;
  const stackingOverride =
    shadow.atStackingLimit && (Boolean(shadowInput.hasWitchKing) || shadow.effectiveLeadership >= 5);

  const isAggressive = shadowActive && (shadow.finalValue >= freePeoples.finalValue || stackingOverride);
  const isMobileAgainstTarget =
    !options.createsThreatIfMoves && (isAggressive || shadow.atStackingLimit);

  const fpActive = fpInput.isActiveNation ?? true;
  const isThreatToShadowStronghold =
    Boolean(options.fpWithin2OfShadowStronghold) &&
    !options.fpIsGarrison &&
    fpActive &&
    freePeoples.finalValue > shadow.finalValue;

  let reason: { pt: string; en: string };
  if (!shadowActive) {
    reason = {
      pt: 'Nação da Sombra inativa → Exército PASSIVO.',
      en: 'Shadow nation inactive → PASSIVE army.',
    };
  } else if (stackingOverride) {
    reason = {
      pt: 'Limite de empilhamento (10) com Rei-Bruxo ou 5 Liderança → AGRESSIVO (mesmo se Value menor).',
      en: 'At stacking limit (10) with Witch-king or 5 Leadership → AGGRESSIVE.',
    };
  } else if (shadow.finalValue >= freePeoples.finalValue) {
    reason = {
      pt: `Sombra (${shadow.finalValue}) ≥ Povos Livres (${freePeoples.finalValue}) → AGRESSIVO${isMobileAgainstTarget ? ' e MOBILE' : ' (bloqueado por Threat)'}.`,
      en: `Shadow (${shadow.finalValue}) ≥ Free Peoples (${freePeoples.finalValue}) → AGGRESSIVE${isMobileAgainstTarget ? ' & MOBILE' : ' (blocked by Threat)'}.`,
    };
  } else {
    reason = {
      pt: `Sombra (${shadow.finalValue}) < Povos Livres (${freePeoples.finalValue}) → PASSIVO (precisa de +${freePeoples.finalValue - shadow.finalValue} Value).`,
      en: `Shadow (${shadow.finalValue}) < Free Peoples (${freePeoples.finalValue}) → PASSIVE (needs +${freePeoples.finalValue - shadow.finalValue} Value).`,
    };
  }

  return {
    shadow,
    freePeoples,
    isAggressive,
    isMobileAgainstTarget,
    isThreatToShadowStronghold,
    reason,
  };
}
