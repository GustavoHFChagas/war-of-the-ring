import React from 'react';
import { ChevronDown, ChevronUp, Minus, Plus, ScrollText, Shield } from 'lucide-react';
import { INITIAL_NATIONS, SHADOW_MINIONS } from '../data/gameData';
import { t } from '../i18n';
import {
  MouthOfSauronIcon,
  SarumanIcon,
  StrongholdIcon,
  WitchKingIcon,
} from '../icons/LotrIcons';
import type { GameStore } from '../store/useGameStore';

interface WarBoardPanelProps {
  store: GameStore;
}

const TRACK_LABELS = [
  { pt: 'AT WAR', en: 'AT WAR' },
  { pt: '1 passo', en: '1 step' },
  { pt: '2 passos', en: '2 steps' },
  { pt: 'Topo (3)', en: 'Top (3)' },
];

export const WarBoardPanel: React.FC<WarBoardPanelProps> = ({ store }) => {
  const { state, lang, actions } = store;

  const fpNations = INITIAL_NATIONS.filter((n) => n.side === 'fp');
  const shadowNations = INITIAL_NATIONS.filter((n) => n.side === 'shadow');

  const renderNationRow = (def: (typeof INITIAL_NATIONS)[number]) => {
    const n = state.nations[def.id];
    const atWar = n.track === 0;
    const blockedFromWar = n.track === 1 && !n.active;

    return (
      <div
        key={def.id}
        className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 transition ${
          atWar
            ? def.side === 'fp'
              ? 'border-sky-400/65 bg-sky-950/50'
              : 'border-red-500/65 bg-red-950/55'
            : 'border-[#d4a853]/18 bg-[#15110e]'
        }`}
      >
        <div className="min-w-[140px]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: def.accentColor }} />
            <span className="font-cinzel text-sm font-bold text-[#f3e3c2]">{t(def.name, lang)}</span>
          </div>
          <div className="mt-0.5 text-[10px] text-[#9b8a71]">
            {def.strongholds.length > 0 && `SH: ${def.strongholds.join(', ')}`}
          </div>
        </div>

        {/* Active / Passive toggle */}
        <button
          onClick={() => actions.toggleNationActive(def.id)}
          className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition ${
            n.active
              ? 'border-amber-400/60 bg-amber-950/60 text-amber-200'
              : 'border-slate-600/50 bg-slate-900/70 text-slate-400'
          }`}
        >
          {n.active ? (lang === 'pt' ? 'Ativa' : 'Active') : lang === 'pt' ? 'Passiva' : 'Passive'}
        </button>

        {/* Track steps 3 -> 2 -> 1 -> 0 (At War) */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => actions.retreatNation(def.id)}
            disabled={n.track >= 3}
            className="rounded-lg border border-[#d4a853]/25 bg-[#1b1510] p-1 text-[#cbb898] hover:border-[#d4a853]/60 disabled:opacity-30"
            title={lang === 'pt' ? 'Recuar na trilha' : 'Step back'}
          >
            <ChevronUp size={14} />
          </button>

          <span
            className={`w-20 rounded-lg border py-1 text-center text-xs font-bold ${
              atWar
                ? 'border-red-400 bg-red-800/80 text-white'
                : 'border-[#d4a853]/25 bg-[#1d1712] text-[#e6d2aa]'
            }`}
          >
            {t(TRACK_LABELS[n.track], lang)}
          </span>

          <button
            onClick={() => actions.advanceNation(def.id)}
            disabled={atWar || blockedFromWar}
            className="rounded-lg border border-amber-400/45 bg-amber-950/60 p-1 text-amber-200 hover:bg-amber-900 disabled:opacity-30"
            title={
              blockedFromWar
                ? lang === 'pt'
                  ? 'Nação precisa estar ATIVA para entrar em At War!'
                  : 'Nation must be ACTIVE to enter At War!'
                : lang === 'pt'
                  ? 'Avançar rumo a At War'
                  : 'Advance toward At War'
            }
          >
            <ChevronDown size={14} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* TOP ROW: Victory Points + Shadow Hand Counter */}
      <div className="grid gap-5 md:grid-cols-3">
        {/* Shadow VP */}
        <div className="me-card-shadow rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-cinzel text-xs font-bold uppercase tracking-wider text-red-200">
              <StrongholdIcon size={17} className="text-red-400" />
              {lang === 'pt' ? 'VP da Sombra (Meta: 10)' : 'Shadow VP (Win: 10)'}
            </span>
            <span className="font-mono text-2xl font-bold text-red-100">{state.shadowVP}/10</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-red-950">
            <div
              className="h-full bg-gradient-to-r from-red-700 to-amber-500 transition-all"
              style={{ width: `${Math.min(100, (state.shadowVP / 10) * 100)}%` }}
            />
          </div>
          <div className="mt-3 flex justify-end gap-2">
            <button onClick={() => actions.adjustShadowVP(-1)} className="rounded-lg border border-red-500/35 bg-red-950/50 px-3 py-1 text-xs font-bold text-red-200 hover:bg-red-900">
              -1
            </button>
            <button onClick={() => actions.adjustShadowVP(1)} className="rounded-lg border border-red-400/55 bg-red-900/70 px-3 py-1 text-xs font-bold text-white hover:bg-red-800">
              +1 (City)
            </button>
            <button onClick={() => actions.adjustShadowVP(2)} className="rounded-lg border border-amber-400/55 bg-red-800/80 px-3 py-1 text-xs font-bold text-amber-100 hover:bg-red-700">
              +2 (Stronghold)
            </button>
          </div>
        </div>

        {/* Free Peoples VP */}
        <div className="me-card-fp rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-cinzel text-xs font-bold uppercase tracking-wider text-sky-200">
              <Shield size={17} className="text-sky-400" />
              {lang === 'pt' ? 'VP Povos Livres (Meta: 4)' : 'Free Peoples VP (Win: 4)'}
            </span>
            <span className="font-mono text-2xl font-bold text-sky-100">{state.fpVP}/4</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-sky-950">
            <div
              className="h-full bg-gradient-to-r from-sky-600 to-emerald-400 transition-all"
              style={{ width: `${Math.min(100, (state.fpVP / 4) * 100)}%` }}
            />
          </div>
          <div className="mt-3 flex justify-end gap-2">
            <button onClick={() => actions.adjustFpVP(-1)} className="rounded-lg border border-sky-500/35 bg-sky-950/50 px-3 py-1 text-xs font-bold text-sky-200 hover:bg-sky-900">
              -1
            </button>
            <button onClick={() => actions.adjustFpVP(1)} className="rounded-lg border border-sky-400/55 bg-sky-900/70 px-3 py-1 text-xs font-bold text-white hover:bg-sky-800">
              +1
            </button>
            <button onClick={() => actions.adjustFpVP(2)} className="rounded-lg border border-emerald-400/55 bg-sky-800/80 px-3 py-1 text-xs font-bold text-emerald-100 hover:bg-sky-700">
              +2 (Stronghold)
            </button>
          </div>
        </div>

        {/* Shadow Hand Counter */}
        <div className="me-card rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#f3d285]">
              {lang === 'pt' ? 'Mão da Sombra (Queller)' : 'Shadow Hand Counter'}
            </span>
            <span
              className={`rounded-md px-2 py-0.5 font-mono text-xs font-bold ${
                state.shadowCharCards + state.shadowStratCards > 6
                  ? 'bg-red-900 text-red-100'
                  : 'bg-[#251d15] text-[#f3d285]'
              }`}
            >
              {state.shadowCharCards + state.shadowStratCards} / 6
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#d6c4a6]">Character Cards</span>
              <div className="flex items-center gap-2">
                <button onClick={() => actions.adjustShadowCards('char', -1)} className="rounded bg-[#251d15] p-1 hover:bg-[#34281c]"><Minus size={12} /></button>
                <span className="w-5 text-center font-mono font-bold">{state.shadowCharCards}</span>
                <button onClick={() => actions.adjustShadowCards('char', 1)} className="rounded bg-[#251d15] p-1 hover:bg-[#34281c]"><Plus size={12} /></button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#d6c4a6]">Strategy Cards</span>
              <div className="flex items-center gap-2">
                <button onClick={() => actions.adjustShadowCards('strat', -1)} className="rounded bg-[#251d15] p-1 hover:bg-[#34281c]"><Minus size={12} /></button>
                <span className="w-5 text-center font-mono font-bold">{state.shadowStratCards}</span>
                <button onClick={() => actions.adjustShadowCards('strat', 1)} className="rounded bg-[#251d15] p-1 hover:bg-[#34281c]"><Plus size={12} /></button>
              </div>
            </div>
            {state.useWome && (
              <div className="flex items-center justify-between">
                <span className="text-indigo-300">WoME Faction Cards</span>
                <div className="flex items-center gap-2">
                  <button onClick={() => actions.adjustShadowCards('faction', -1)} className="rounded bg-[#251d15] p-1 hover:bg-[#34281c]"><Minus size={12} /></button>
                  <span className="w-5 text-center font-mono font-bold">{state.shadowFactionCards}</span>
                  <button onClick={() => actions.adjustShadowCards('faction', 1)} className="rounded bg-[#251d15] p-1 hover:bg-[#34281c]"><Plus size={12} /></button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* POLITICAL TRACK (8 NATIONS) */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="me-card-fp rounded-2xl p-5">
          <h3 className="mb-3 font-cinzel text-sm font-bold uppercase tracking-wider text-sky-200">
            {lang === 'pt' ? 'Trilha Política — Povos Livres (5 Nações)' : 'Political Track — Free Peoples (5 Nations)'}
          </h3>
          <div className="space-y-2">{fpNations.map(renderNationRow)}</div>
        </div>

        <div className="me-card-shadow rounded-2xl p-5">
          <h3 className="mb-3 font-cinzel text-sm font-bold uppercase tracking-wider text-red-200">
            {lang === 'pt' ? 'Trilha Política — Sombra (3 Nações)' : 'Political Track — Shadow (3 Nations)'}
          </h3>
          <div className="space-y-2">{shadowNations.map(renderNationRow)}</div>

          {/* SHADOW MINIONS */}
          <div className="mt-5 border-t border-red-500/25 pt-4">
            <h4 className="mb-3 font-cinzel text-xs font-bold uppercase tracking-wider text-[#f3d285]">
              {lang === 'pt' ? 'Servos da Sombra (Minions — +1 Action Die cada)' : 'Minions of the Shadow (+1 Action Die each)'}
            </h4>
            <div className="space-y-2.5">
              {SHADOW_MINIONS.map((m) => {
                const active = state.minionsInPlay[m.id];
                const Icon =
                  m.id === 'saruman'
                    ? SarumanIcon
                    : m.id === 'witch_king'
                      ? WitchKingIcon
                      : MouthOfSauronIcon;
                return (
                  <div
                    key={m.id}
                    className={`rounded-xl border p-3 transition ${
                      active
                        ? 'border-orange-400/70 bg-gradient-to-r from-[#45140e] to-[#260c0a]'
                        : 'border-[#d4a853]/18 bg-[#140e0c]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Icon size={20} className={active ? 'text-amber-300' : 'text-[#8c7a62]'} />
                        <div>
                          <div className="font-cinzel text-sm font-bold text-[#f4e2bc]">
                            {t(m.name, lang)}
                          </div>
                          <div className="text-[10px] text-[#b8a586]">
                            Level {m.level} • Leadership {m.leadership}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => actions.toggleMinion(m.id)}
                        className={`rounded-lg border px-3 py-1 text-xs font-bold transition ${
                          active
                            ? 'border-amber-300 bg-amber-500/20 text-amber-200'
                            : 'border-red-500/35 bg-red-950/50 text-red-200 hover:bg-red-900'
                        }`}
                      >
                        {active ? (lang === 'pt' ? 'Em Jogo' : 'In Play') : lang === 'pt' ? 'Recrutar' : 'Recruit'}
                      </button>
                    </div>
                    <p className="mt-1.5 font-lore text-xs leading-snug text-[#d4c4a8]">
                      {active ? t(m.ability, lang) : t(m.prerequisite, lang)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ACTION CHRONICLE LOG */}
      <div className="me-card rounded-2xl p-5">
        <div className="flex items-center gap-2">
          <ScrollText size={18} className="text-[#d4a853]" />
          <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
            {lang === 'pt' ? 'Crônica da Guerra do Anel' : 'Chronicle of the War of the Ring'}
          </h3>
        </div>
        <div className="mt-3 max-h-60 space-y-1.5 overflow-y-auto pr-1">
          {state.chronicle.map((entry) => (
            <div
              key={entry.id}
              className="flex items-start gap-2.5 rounded-lg border border-[#d4a853]/10 bg-[#14100d] px-3 py-2 text-xs"
            >
              <span className="shrink-0 rounded bg-[#261d14] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#d4a853]">
                T{entry.turn}·F{entry.phase}
              </span>
              <span
                className={
                  entry.actor === 'shadow'
                    ? 'text-red-200'
                    : entry.actor === 'fp'
                      ? 'text-sky-200'
                      : 'text-[#d9c7a8]'
                }
              >
                {entry.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
