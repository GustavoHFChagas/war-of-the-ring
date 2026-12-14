import { describe, expect, it } from 'vitest';
import {
  createInitialSoloCardsState,
  drawSoloCard,
  injectElvenRingSoloCard,
  removeDiplomaticSoloCards,
} from '../engine/soloCardsEngine';

describe('Solo Action Cards Engine', () => {
  it('initializes all 5 Shadow Solo decks without Elven Ring cards', () => {
    const state = createInitialSoloCardsState(() => 0.5);
    expect(state.decks.character.drawPile).toHaveLength(14);
    expect(state.decks.army.drawPile).toHaveLength(6);
    expect(state.decks.muster.drawPile).toHaveLength(14);
    expect(state.decks.event.drawPile).toHaveLength(4);
    expect(state.decks.muster_army.drawPile).toHaveLength(2);
  });

  it('injects up to 3 Elven Ring cards into muster_army deck and permanently discards them when drawn', () => {
    let state = createInitialSoloCardsState(() => 0.5);
    state = injectElvenRingSoloCard(state, () => 0.5);
    expect(state.injectedRingCount).toBe(1);
    expect(state.decks.muster_army.drawPile).toHaveLength(3);

    // Draw all 3 cards; ring card should NOT enter discardPile
    let drewRing = false;
    for (let i = 0; i < 3; i++) {
      const res = drawSoloCard(state, 'muster_army', () => 0.5);
      state = res.nextState;
      if (res.card?.isElvenRingCard) drewRing = true;
    }
    expect(drewRing).toBe(true);
    expect(state.decks.muster_army.discardPile).toHaveLength(2);
  });

  it('removes all 4 Diplomatic Action cards from the Muster deck once Shadow is At War', () => {
    const initial = createInitialSoloCardsState(() => 0.5);
    const cleaned = removeDiplomaticSoloCards(initial);
    expect(cleaned.diplomaticRemoved).toBe(true);
    expect(cleaned.decks.muster.drawPile).toHaveLength(10);
  });
});
