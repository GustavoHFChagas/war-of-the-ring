import { QUELLER_NODES, type QuellerNode } from '../data/quellerFlowcharts';
import type { LocalizedText } from '../i18n';

export type QuellerStrategy = 'corruption' | 'military';

export interface QuellerContextSnapshot {
  strategy: QuellerStrategy;
  corruption: number;
  shadowVP: number;
  fspProgress: number;
  fspRevealed: boolean;
  fspInMordor: boolean;
  fspAtStart: boolean;
  companionsInFsp: number;
  fpDiceInHuntLastTurn: boolean;
  shadowTotalDice: number;
  shadowHandTotal: number;
  witchKingInPlay: boolean;
  sarumanInPlay: boolean;
  mouthInPlay: boolean;
  sauronAtWar: boolean;
  isengardAtWar: boolean;
  southronsAtWar: boolean;
  anyFpAtWar: boolean;
  allFpAtWar: boolean;
  fpHasWotwUnused: boolean;
  gandalfWhiteInPlay: boolean;
  useWome: boolean;
}

export interface HuntAllocationRecommendation {
  recommendedDice: number;
  minAllowed: number;
  maxAllowed: number;
  needsDieRoll: boolean;
  reason: LocalizedText;
}

/**
 * Computes the exact Queller Bot v3.2 Phase 3 Hunt Allocation from live game state!
 */
export function computeQuellerHuntAllocation(ctx: QuellerContextSnapshot): HuntAllocationRecommendation {
  const maxAllowed = Math.max(1, ctx.companionsInFsp);
  const minAllowed = ctx.fpDiceInHuntLastTurn ? 1 : 0;

  // Special case: Fellowship on Mordor Track -> ALWAYS allocate maximum allowed!
  if (ctx.fspInMordor) {
    return {
      recommendedDice: maxAllowed,
      minAllowed,
      maxAllowed,
      needsDieRoll: false,
      reason: {
        pt: `Sociedade na Trilha de Mordor → alocar o MÁXIMO permitido (${maxAllowed} dado(s)).`,
        en: `Fellowship on Mordor Track → assign MAXIMUM allowed (${maxAllowed} die/dice).`,
      },
    };
  }

  if (ctx.strategy === 'corruption') {
    if (ctx.fspAtStart && ctx.fspProgress === 0) {
      return {
        recommendedDice: Math.max(minAllowed, 1),
        minAllowed,
        maxAllowed,
        needsDieRoll: true,
        reason: {
          pt: 'Sociedade em Rivendell (Progresso 0) → Role 1d6: 1–3 = 0 dados (mín. 1 se FP moveu antes), 4–6 = 1 dado.',
          en: 'Fellowship at start (Progress 0) → Roll 1d6: 1–3 = 0 dice (min 1 if FP moved last turn), 4–6 = 1 die.',
        },
      };
    }
    if (ctx.shadowTotalDice <= 7) {
      return {
        recommendedDice: Math.min(maxAllowed, Math.max(minAllowed, 1)),
        minAllowed,
        maxAllowed,
        needsDieRoll: false,
        reason: {
          pt: 'Sombra tem apenas 7 dados (ou exército Mobile vencendo) → alocar 1 dado na Hunt Box.',
          en: 'Shadow only has 7 dice (or game-winning Mobile army) → assign 1 die to Hunt Box.',
        },
      };
    }
    if (ctx.fspProgress > 4) {
      return {
        recommendedDice: Math.min(maxAllowed, 2),
        minAllowed,
        maxAllowed,
        needsDieRoll: false,
        reason: {
          pt: 'Progresso da Sociedade > 4 (Estratégia Corrupção) → alocar 2 dados na Hunt Box.',
          en: 'Fellowship Progress > 4 (Corruption Strategy) → assign 2 dice to Hunt Box.',
        },
      };
    }
    return {
      recommendedDice: Math.min(maxAllowed, Math.max(minAllowed, 1)),
      minAllowed,
      maxAllowed,
      needsDieRoll: false,
      reason: {
        pt: 'Padrão Corrupção: aloque 1 dado (ou 2 dados se a rota mais curta da Sociedade passar a ≤2 de um Shadow Stronghold).',
        en: 'Corruption default: assign 1 die (or 2 dice if shortest Fellowship route passes within 2 of a Shadow Stronghold).',
      },
    };
  }

  // Military Strategy Phase 3
  if (ctx.fspProgress > 5) {
    return {
      recommendedDice: Math.min(maxAllowed, 2),
      minAllowed,
      maxAllowed,
      needsDieRoll: false,
      reason: {
        pt: 'Progresso da Sociedade > 5 (Estratégia Militar) → alocar 2 dados na Hunt Box.',
        en: 'Fellowship Progress > 5 (Military Strategy) → assign 2 dice to Hunt Box.',
      },
    };
  }
  if (ctx.fspAtStart && ctx.fspProgress === 0) {
    return {
      recommendedDice: minAllowed,
      minAllowed,
      maxAllowed,
      needsDieRoll: false,
      reason: {
        pt: `Sociedade em Rivendell (Progresso 0, Militar) → alocar ${minAllowed} dado(s).`,
        en: `Fellowship at start (Progress 0, Military) → assign ${minAllowed} die/dice.`,
      },
    };
  }
  return {
    recommendedDice: Math.min(maxAllowed, Math.max(minAllowed, 1)),
    minAllowed,
    maxAllowed,
    needsDieRoll: false,
    reason: {
      pt: 'Padrão Estratégia Militar → alocar 1 dado na Hunt Box.',
      en: 'Military Strategy default → assign 1 die to Hunt Box.',
    },
  };
}

/**
 * Evaluates live contextual hint for a Queller node so the user never has to guess board math.
 */
export function getQuellerAutoHint(node: QuellerNode, ctx: QuellerContextSnapshot): LocalizedText | null {
  switch (node.autoHintKey) {
    case 'corr_switch_to_mil':
      return ctx.corruption < ctx.shadowVP
        ? {
            pt: `Estado atual: Corrupção (${ctx.corruption}) < Shadow VP (${ctx.shadowVP}) → SIM, troque para Military Strategy!`,
            en: `Current state: Corruption (${ctx.corruption}) < Shadow VP (${ctx.shadowVP}) → YES, switch to Military Strategy!`,
          }
        : {
            pt: `Estado atual: Corrupção (${ctx.corruption}) ≥ Shadow VP (${ctx.shadowVP}) → NÃO, mantenha Corruption Strategy.`,
            en: `Current state: Corruption (${ctx.corruption}) ≥ Shadow VP (${ctx.shadowVP}) → NO, keep Corruption Strategy.`,
          };

    case 'mil_switch_to_corr':
      return ctx.shadowVP < ctx.corruption
        ? {
            pt: `Estado atual: Shadow VP (${ctx.shadowVP}) < Corrupção (${ctx.corruption}) → SIM, troque para Corruption Strategy!`,
            en: `Current state: Shadow VP (${ctx.shadowVP}) < Corruption (${ctx.corruption}) → YES, switch to Corruption Strategy!`,
          }
        : {
            pt: `Estado atual: Shadow VP (${ctx.shadowVP}) ≥ Corrupção (${ctx.corruption}) → NÃO, mantenha Military Strategy.`,
            en: `Current state: Shadow VP (${ctx.shadowVP}) ≥ Corruption (${ctx.corruption}) → NO, keep Military Strategy.`,
          };

    case 'shadow_hand_over_6':
      return ctx.shadowHandTotal > 6
        ? {
            pt: `Mão rastreada da Sombra: ${ctx.shadowHandTotal} cartas (> 6) → SIM, descarte ${ctx.shadowHandTotal - 6}.`,
            en: `Tracked Shadow hand: ${ctx.shadowHandTotal} cards (> 6) → YES, discard ${ctx.shadowHandTotal - 6}.`,
          }
        : {
            pt: `Mão rastreada da Sombra: ${ctx.shadowHandTotal} cartas (≤ 6) → NÃO precisa descartar.`,
            en: `Tracked Shadow hand: ${ctx.shadowHandTotal} cards (≤ 6) → NO discard needed.`,
          };

    case 'corr_hunt_alloc':
    case 'mil_hunt_alloc': {
      const rec = computeQuellerHuntAllocation(ctx);
      return rec.reason;
    }

    case 'fsp_on_mordor_or_revealed':
      return ctx.fspInMordor || ctx.fspRevealed
        ? {
            pt: `A Sociedade está ${ctx.fspInMordor ? 'em Mordor' : 'Revelada'}! Verifique se a Sombra tem Character cards > 0.`,
            en: `Fellowship is ${ctx.fspInMordor ? 'in Mordor' : 'Revealed'}! Check if Shadow holds Character cards > 0.`,
          }
        : {
            pt: 'Sociedade está Oculta (Hidden) fora de Mordor → NÃO.',
            en: 'Fellowship is Hidden outside Mordor → NO.',
          };

    case 'wk_in_play':
      return ctx.witchKingInPlay
        ? {
            pt: 'O Rei-Bruxo ESTÁ em jogo — verifique no tabuleiro se ele está em um exército Mobile.',
            en: 'The Witch-king IS in play — check on the board if he is in a Mobile army.',
          }
        : {
            pt: 'O Rei-Bruxo ainda NÃO entrou em jogo → NÃO.',
            en: 'The Witch-king is NOT in play yet → NO.',
          };

    case 'minion_eligible_or_southrons': {
      const canSaruman = !ctx.sarumanInPlay && ctx.isengardAtWar;
      const canWk = !ctx.witchKingInPlay && ctx.sauronAtWar && ctx.anyFpAtWar;
      const canMouth = !ctx.mouthInPlay && (ctx.fspInMordor || ctx.allFpAtWar);
      const reasons: string[] = [];
      if (canSaruman) reasons.push('Saruman');
      if (canWk) reasons.push('Witch-king');
      if (canMouth) reasons.push('Mouth of Sauron');
      if (!ctx.southronsAtWar) reasons.push('Southrons not At War');

      return reasons.length > 0
        ? {
            pt: `Condições atendidas: ${reasons.join(', ')} → SIM, ir para Muster 2!`,
            en: `Conditions met: ${reasons.join(', ')} → YES, go to Muster 2!`,
          }
        : {
            pt: 'Nenhum Minion elegível e Sulistas & Orientais já estão At War → NÃO (salvo WoME).',
            en: 'No Minion eligible and Southrons & Easterlings already At War → NO (unless WoME).',
          };
    }

    case 'fp_has_wotw_no_minions': {
      const noMinions = !ctx.sarumanInPlay && !ctx.witchKingInPlay && !ctx.mouthInPlay;
      const triggered = ctx.fpHasWotwUnused && !ctx.gandalfWhiteInPlay && noMinions;
      return triggered
        ? {
            pt: 'ATENÇÃO: FP tem Will of the West disponível, sem Gandalf o Branco e sem Minions → SIM, guarde o Muster!',
            en: 'ALERT: FP has unused Will of the West, no Gandalf the White, no Minions → YES, save Muster die!',
          }
        : {
            pt: 'Condição de atrasar Gandalf o Branco não se aplica agora → NÃO.',
            en: 'Delay Gandalf the White condition does not apply → NO.',
          };
    }

    default:
      return null;
  }
}

/**
 * Validates that every transition target in QUELLER_NODES exists (used in unit tests!).
 */
export function validateQuellerGraph(): { valid: boolean; missingIds: string[] } {
  const missingIds: string[] = [];
  for (const node of Object.values(QUELLER_NODES)) {
    for (const opt of node.options ?? []) {
      if (!QUELLER_NODES[opt.nextId]) {
        missingIds.push(`${node.id} -> ${opt.nextId}`);
      }
    }
  }
  return { valid: missingIds.length === 0, missingIds };
}
