import React from 'react';
import { RefreshCw, Sparkles, Ban } from 'lucide-react';
import { DIE_FACE_LABELS } from '../data/gameData';
import type { SoloDeckType } from '../data/soloCardsData';
import { getSoloCardById } from '../engine/soloCardsEngine';
import { t } from '../i18n';
import {
  ElvenRingIcon,
  ShadowDieFaceIcon,
  SoloCardsIcon,
} from '../icons/LotrIcons';
import type { GameStore } from '../store/useGameStore';

interface SoloCardsPanelProps {
  store: GameStore;
}

const DECK_LIST: SoloDeckType[] = ['character', 'army', 'muster', 'event', 'muster_army'];

export const SoloCardsPanel: React.FC<SoloCardsPanelProps> = ({ store }) => {
  const { state, lang, actions } = store;
  const activeCard = getSoloCardById(state.soloCards.lastDrawnCardId);

  return (
    <div className="space-y-5">
      {/* Intro & Controls */}
      <div className="me-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <SoloCardsIcon size={24} className="text-[#f3d285]" />
            <div>
              <h2 className="font-cinzel text-base font-bold uppercase tracking-wider text-[#f3d285]">
                {lang === 'pt' ? 'Baralho Solo da Sombra (Variante de Cartas)' : 'Shadow Solo Action Cards (Card Variant)'}
              </h2>
              <p className="text-xs text-[#b8a586]">
                {lang === 'pt'
                  ? 'Alternativa rápida ao Queller Bot (War_of_the_Ring_solo_cards.pdf): clique no símbolo do dado da Sombra para comprar a instrução da ação.'
                  : 'Fast card-driven alternative to Queller Bot (War_of_the_Ring_solo_cards.pdf): click the rolled Shadow die face to draw its action card.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={actions.injectSoloRingCard}
              disabled={state.soloCards.injectedRingCount >= 3}
              className="inline-flex items-center gap-1.5 rounded-xl border border-orange-400/50 bg-orange-950/55 px-3 py-1.5 text-xs font-semibold text-orange-200 transition hover:bg-orange-900/70 disabled:opacity-40"
            >
              <ElvenRingIcon size={14} />
              {lang === 'pt'
                ? `Injetar Carta Anel (${state.soloCards.injectedRingCount}/3)`
                : `Inject Ring Card (${state.soloCards.injectedRingCount}/3)`}
            </button>

            <button
              onClick={actions.removeDiplomaticCards}
              disabled={state.soloCards.diplomaticRemoved}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/45 bg-red-950/50 px-3 py-1.5 text-xs font-semibold text-red-200 transition hover:bg-red-900/70 disabled:opacity-40"
            >
              <Ban size={13} />
              {state.soloCards.diplomaticRemoved
                ? lang === 'pt'
                  ? 'Diplomáticas Removidas'
                  : 'Diplomatic Removed'
                : lang === 'pt'
                  ? 'Remover Diplomáticas (At War)'
                  : 'Discard Diplomatic (At War)'}
            </button>

            <button
              onClick={actions.resetSoloDecks}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#d4a853]/30 bg-[#1a1410] px-3 py-1.5 text-xs font-semibold text-[#d9c7a8] hover:border-[#d4a853]/65"
            >
              <RefreshCw size={13} />
              {lang === 'pt' ? 'Reembaralhar Tudo' : 'Reset All Decks'}
            </button>
          </div>
        </div>
      </div>

      {/* 5 SHADOW DIE DECKS */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {DECK_LIST.map((deck) => {
          const pile = state.soloCards.decks[deck];
          return (
            <button
              key={deck}
              onClick={() => actions.drawSoloActionCard(deck)}
              className="me-card-shadow group flex flex-col items-center rounded-2xl p-4 text-center transition hover:-translate-y-0.5 hover:border-red-400/75"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-red-400/45 bg-gradient-to-br from-[#5e1714] to-[#290b0a] text-red-100 shadow-lg transition group-hover:scale-105">
                <ShadowDieFaceIcon face={deck} size={32} />
              </div>
              <div className="mt-2.5 font-cinzel text-xs font-bold uppercase tracking-wider text-[#f3e1bc]">
                {t(DIE_FACE_LABELS[deck], lang)}
              </div>
              <div className="mt-1 text-[11px] text-red-300/80">
                {lang === 'pt'
                  ? `${pile.drawPile.length} no monte • ${pile.discardPile.length} desc.`
                  : `${pile.drawPile.length} left • ${pile.discardPile.length} disc.`}
              </div>
            </button>
          );
        })}
      </div>

      {/* DRAWN CARD SPOTLIGHT */}
      {activeCard ? (
        <div
          key={activeCard.id + state.chronicle.length}
          className={`animate-card-reveal mx-auto max-w-xl rounded-2xl border-2 p-6 shadow-2xl ${
            activeCard.isElvenRingCard
              ? 'border-amber-400 bg-gradient-to-b from-[#3d1c0c] via-[#261108] to-[#170b07]'
              : 'border-[#d4a853]/70 bg-gradient-to-b from-[#2b1f16] via-[#1b140f] to-[#120e0b]'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#d4a853]/25 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-400/50 bg-red-950/75 text-red-100">
                <ShadowDieFaceIcon face={activeCard.deck} size={22} />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#c9a050]">
                  {t(DIE_FACE_LABELS[activeCard.deck], lang)}
                </div>
                <h3 className="font-cinzel text-base font-bold text-[#f7e7c2]">
                  {t(activeCard.title, lang)}
                </h3>
              </div>
            </div>
            <Sparkles size={18} className="text-amber-400" />
          </div>

          <p className="mt-3 text-xs italic text-[#b9a585]">{t(activeCard.ruleReminder, lang)}</p>

          <div className="mt-4 rounded-xl border border-[#d4a853]/30 bg-[#120e0b]/85 p-4 font-lore text-lg font-semibold leading-snug text-[#f6e4bd]">
            {t(activeCard.instruction, lang)}
          </div>

          <div className="mt-4 flex flex-wrap justify-end gap-2">
            {activeCard.subDeckRedirect && (
              <button
                onClick={() => actions.drawSoloActionCard(activeCard.subDeckRedirect!)}
                className="rounded-xl border border-amber-400/70 bg-gradient-to-r from-[#855a18] to-[#b5812c] px-4 py-2 text-xs font-bold text-[#140e08] hover:brightness-110"
              >
                {lang === 'pt'
                  ? `Comprar do Baralho ${activeCard.subDeckRedirect.toUpperCase()}!`
                  : `Draw from ${activeCard.subDeckRedirect.toUpperCase()} Deck!`}
              </button>
            )}
            <button
              onClick={() => actions.drawSoloActionCard(activeCard.deck)}
              className="rounded-xl border border-[#d4a853]/35 bg-[#221912] px-4 py-2 text-xs font-semibold text-[#e6d2aa] hover:border-[#d4a853]/70"
            >
              {lang === 'pt' ? 'Comprar Outra (se inelegível)' : 'Draw Another (if ineligible)'}
            </button>
          </div>
        </div>
      ) : (
        <div className="me-card rounded-2xl p-10 text-center">
          <SoloCardsIcon size={40} className="mx-auto text-[#8a7248]" />
          <p className="mt-3 font-lore text-base text-[#b8a586]">
            {lang === 'pt'
              ? 'Selecione um dos 5 baralhos de dado acima para revelar a próxima ação da Sombra.'
              : 'Select one of the 5 Shadow Action Die decks above to reveal the next Shadow action.'}
          </p>
        </div>
      )}
    </div>
  );
};
