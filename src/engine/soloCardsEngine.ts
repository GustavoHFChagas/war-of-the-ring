import { SOLO_CARDS_MASTER, type SoloActionCard, type SoloDeckType } from '../data/soloCardsData';

export interface SoloDeckPile {
  drawPile: string[];
  discardPile: string[];
}

export interface SoloCardsState {
  decks: Record<SoloDeckType, SoloDeckPile>;
  lastDrawnCardId: string | null;
  injectedRingCount: number; // 0..3 Elven Ring cards injected into muster_army deck
  diplomaticRemoved: boolean;
}

export function shuffleIds(ids: string[], rng: () => number = Math.random): string[] {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function createInitialSoloCardsState(rng: () => number = Math.random): SoloCardsState {
  const deckTypes: SoloDeckType[] = ['character', 'army', 'muster', 'event', 'muster_army'];
  const decks = {} as Record<SoloDeckType, SoloDeckPile>;

  for (const deck of deckTypes) {
    const baseIds = SOLO_CARDS_MASTER.filter((c) => c.deck === deck && !c.isElvenRingCard).map((c) => c.id);
    decks[deck] = {
      drawPile: shuffleIds(baseIds, rng),
      discardPile: [],
    };
  }

  return {
    decks,
    lastDrawnCardId: null,
    injectedRingCount: 0,
    diplomaticRemoved: false,
  };
}

export function getSoloCardById(id: string | null): SoloActionCard | undefined {
  if (!id) return undefined;
  return SOLO_CARDS_MASTER.find((c) => c.id === id);
}

export function drawSoloCard(
  state: SoloCardsState,
  deck: SoloDeckType,
  rng: () => number = Math.random
): { nextState: SoloCardsState; card: SoloActionCard | null; reshuffled: boolean } {
  const pile = state.decks[deck];
  let drawPile = [...pile.drawPile];
  let discardPile = [...pile.discardPile];
  let reshuffled = false;

  if (drawPile.length === 0) {
    if (discardPile.length === 0) {
      return { nextState: state, card: null, reshuffled: false };
    }
    drawPile = shuffleIds(discardPile, rng);
    discardPile = [];
    reshuffled = true;
  }

  const [cardId, ...rest] = drawPile;
  const card = getSoloCardById(cardId) ?? null;

  // Elven Ring cards are permanently discarded once drawn (do not go back into reshuffle pile!)
  const nextDiscard = card && card.isElvenRingCard ? discardPile : [cardId, ...discardPile];

  return {
    card,
    reshuffled,
    nextState: {
      ...state,
      lastDrawnCardId: cardId,
      decks: {
        ...state.decks,
        [deck]: {
          drawPile: rest,
          discardPile: nextDiscard,
        },
      },
    },
  };
}

/**
 * Injects one Shadow Elven Ring card into the Muster/Army deck when Free Peoples uses an Elven Ring.
 */
export function injectElvenRingSoloCard(
  state: SoloCardsState,
  rng: () => number = Math.random
): SoloCardsState {
  if (state.injectedRingCount >= 3) return state;
  const nextIndex = state.injectedRingCount + 1;
  const ringCardId = `ma-ring-${nextIndex}`;
  const maPile = state.decks.muster_army;
  const nextDraw = shuffleIds([...maPile.drawPile, ringCardId], rng);

  return {
    ...state,
    injectedRingCount: nextIndex,
    decks: {
      ...state.decks,
      muster_army: {
        ...maPile,
        drawPile: nextDraw,
      },
    },
  };
}

/**
 * Removes all Diplomatic Action cards from the Muster deck once all Shadow nations are At War.
 */
export function removeDiplomaticSoloCards(state: SoloCardsState): SoloCardsState {
  if (state.diplomaticRemoved) return state;
  const diplomaticIds = new Set(SOLO_CARDS_MASTER.filter((c) => c.isDiplomatic).map((c) => c.id));
  const musterPile = state.decks.muster;

  return {
    ...state,
    diplomaticRemoved: true,
    decks: {
      ...state.decks,
      muster: {
        drawPile: musterPile.drawPile.filter((id) => !diplomaticIds.has(id)),
        discardPile: musterPile.discardPile.filter((id) => !diplomaticIds.has(id)),
      },
    },
  };
}
