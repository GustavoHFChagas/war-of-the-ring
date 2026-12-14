import React, { useState } from 'react';
import { Crown, Eye, EyeOff, Flame, Minus, Plus, Skull, Sparkles } from 'lucide-react';
import { COMPANIONS_DATA } from '../data/gameData';
import { t } from '../i18n';
import {
  AragornIcon,
  ElvenRingIcon,
  FellowshipLeafIcon,
  FlamingEyeTokenIcon,
  GandalfIcon,
  OneRingIcon,
} from '../icons/LotrIcons';
import type { GameStore } from '../store/useGameStore';

interface FellowshipPanelProps {
  store: GameStore;
}

export const FellowshipPanel: React.FC<FellowshipPanelProps> = ({ store }) => {
  const { state, lang, companionsInFsp, actions } = store;
  const [lastCasualtyMsg, setLastCasualtyMsg] = useState<string | null>(null);

  const inFspCompanions = COMPANIONS_DATA.filter((c) => state.companionStatuses[c.id] === 'fellowship');
  const maxCompanionLevel = inFspCompanions.length > 0 ? Math.max(...inFspCompanions.map((c) => c.level)) : 0;

  const handleRandomCasualty = () => {
    const res = actions.eliminateRandomCompanion();
    if (!res) {
      setLastCasualtyMsg(lang === 'pt' ? 'Não restam Companheiros na Sociedade (apenas Gollum).' : 'No Companions left in Fellowship (only Gollum).');
      return;
    }
    setLastCasualtyMsg(
      lang === 'pt'
        ? `Sorteado na Caçada: ${res.name} (absorve ${res.level} de dano de Caçada).`
        : `Random Hunt Casualty: ${res.name} (absorbs ${res.level} Hunt damage).`
    );
  };

  return (
    <div className="space-y-5">
      {/* TOP ROW: Fellowship Progress / Mordor Track + Corruption Track */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* FELLOWSHIP PROGRESS OR MORDOR TRACK */}
        <div className="me-card-fp rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FellowshipLeafIcon size={22} className="text-emerald-400" />
              <h2 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
                {state.fspInMordor
                  ? lang === 'pt'
                    ? 'Trilha de Mordor — Montanha da Perdição'
                    : 'Mordor Track — Mount Doom'
                  : lang === 'pt'
                    ? 'Progresso da Sociedade'
                    : 'Fellowship Progress Track'}
              </h2>
            </div>

            <button
              onClick={actions.toggleRevealed}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-bold transition ${
                state.fspRevealed
                  ? 'border-red-400/75 bg-red-950/75 text-red-200 animate-ember'
                  : 'border-emerald-400/50 bg-emerald-950/60 text-emerald-200'
              }`}
            >
              {state.fspRevealed ? <Eye size={14} /> : <EyeOff size={14} />}
              {state.fspRevealed
                ? lang === 'pt'
                  ? 'REVELADA (Revealed)'
                  : 'REVEALED'
                : lang === 'pt'
                  ? 'OCULTA (Hidden)'
                  : 'HIDDEN'}
            </button>
          </div>

          {!state.fspInMordor ? (
            <>
              {/* 0..12 Progress grid */}
              <div className="mt-4 grid grid-cols-7 gap-1.5 sm:grid-cols-13">
                {Array.from({ length: 13 }, (_, step) => {
                  const isActive = step === state.fspProgress;
                  return (
                    <button
                      key={step}
                      onClick={() => actions.adjustProgress(step - state.fspProgress)}
                      className={`flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${
                        isActive
                          ? state.fspRevealed
                            ? 'border-red-400 bg-red-800 text-white shadow'
                            : 'border-emerald-300 bg-emerald-700 text-white shadow'
                          : step < state.fspProgress
                            ? 'border-sky-400/25 bg-sky-950/40 text-sky-300'
                            : 'border-sky-400/15 bg-[#0f1926] text-slate-400 hover:border-sky-400/45'
                      }`}
                    >
                      {step}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => actions.adjustProgress(-1)}
                    className="rounded-lg border border-sky-400/30 bg-sky-950/50 px-2.5 py-1.5 text-xs font-bold text-sky-100 hover:bg-sky-900"
                  >
                    <Minus size={14} />
                  </button>
                  <button
                    onClick={() => actions.adjustProgress(1)}
                    className="rounded-lg border border-sky-400/45 bg-sky-900/60 px-3 py-1.5 text-xs font-bold text-sky-100 hover:bg-sky-800"
                  >
                    +1 {lang === 'pt' ? 'Progresso' : 'Progress'}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => actions.declareFellowship(false)}
                    className="rounded-lg border border-[#d4a853]/40 bg-[#241b12] px-3 py-1.5 text-xs font-semibold text-[#f3d285] hover:bg-[#322416]"
                  >
                    {lang === 'pt' ? 'Declarar (Zerar)' : 'Declare (Reset)'}
                  </button>
                  <button
                    onClick={() => actions.declareFellowship(true)}
                    className="rounded-lg border border-emerald-400/45 bg-emerald-950/60 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-900/70"
                  >
                    {lang === 'pt' ? 'Declarar + Curar -1' : 'Declare + Heal -1'}
                  </button>
                  <button
                    onClick={actions.enterMordor}
                    className="inline-flex items-center gap-1 rounded-lg border border-orange-500/60 bg-gradient-to-r from-[#7c1d12] to-[#b45309] px-3 py-1.5 text-xs font-bold text-amber-100 hover:brightness-110"
                  >
                    <Flame size={13} />
                    {lang === 'pt' ? 'Entrar em Mordor' : 'Enter Mordor'}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="mt-4">
              <div className="grid grid-cols-6 gap-2">
                {[0, 1, 2, 3, 4, 5].map((step) => {
                  const active = step === state.mordorStep;
                  const isDoom = step === 5;
                  return (
                    <button
                      key={step}
                      onClick={() => actions.adjustMordorStep(step - state.mordorStep)}
                      className={`flex flex-col items-center justify-center rounded-xl border py-3 font-cinzel transition ${
                        active
                          ? 'border-amber-300 bg-gradient-to-b from-orange-600 to-red-800 text-white shadow-lg'
                          : isDoom
                            ? 'border-amber-500/50 bg-orange-950/50 text-amber-300'
                            : 'border-red-500/25 bg-[#200e0c] text-red-200/70'
                      }`}
                    >
                      <span className="text-base font-bold">{step}</span>
                      <span className="text-[9px] uppercase">
                        {step === 0 ? 'Entrada' : isDoom ? 'Crack of Doom' : `Passo ${step}`}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-amber-200/90">
                {lang === 'pt'
                  ? 'Em Mordor: toda tentativa de mover puxa 1 Hunt Tile automaticamente (sem rolagem). Se não mover nem esconder no turno inteiro, +1 Corrupção!'
                  : 'In Mordor: every move attempt draws 1 Hunt Tile automatically (no Hunt Roll). If neither moving nor hiding all turn, +1 Corruption!'}
              </p>
            </div>
          )}
        </div>

        {/* CORRUPTION TRACK & ELVEN RINGS */}
        <div className="space-y-4">
          <div className="me-card-shadow rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <OneRingIcon size={22} className="text-amber-400" />
                <h2 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
                  {lang === 'pt' ? 'Trilha de Corrupção (Derrota em 12)' : 'Corruption Track (Loss at 12)'}
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => actions.adjustCorruption(-1)}
                  className="rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-2.5 py-1 text-xs font-bold text-emerald-200 hover:bg-emerald-900"
                >
                  <Minus size={13} />
                </button>
                <span className="w-12 text-center font-mono text-lg font-bold text-orange-200">
                  {state.corruption}/12
                </span>
                <button
                  onClick={() => actions.adjustCorruption(1)}
                  className="rounded-lg border border-red-500/50 bg-red-950/70 px-2.5 py-1 text-xs font-bold text-red-100 hover:bg-red-900"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-7 gap-1.5 sm:grid-cols-13">
              {Array.from({ length: 13 }, (_, lvl) => {
                const isCurrent = lvl === state.corruption;
                const danger = lvl >= 9;
                return (
                  <button
                    key={lvl}
                    onClick={() => actions.adjustCorruption(lvl - state.corruption)}
                    className={`flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${
                      isCurrent
                        ? 'border-amber-300 bg-gradient-to-b from-orange-600 to-red-800 text-white shadow'
                        : lvl < state.corruption
                          ? 'border-red-500/35 bg-red-950/60 text-red-300'
                          : danger
                            ? 'border-red-500/30 bg-[#2a0f0d] text-red-400/80'
                            : 'border-[#d4a853]/15 bg-[#16110e] text-[#9b8a71]'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ELVEN RINGS BOX */}
          <div className="me-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#f3d285]">
                {lang === 'pt' ? 'Os Três Anéis Élficos (Vilya, Narya, Nenya)' : 'The Three Elven Rings (Vilya, Narya, Nenya)'}
              </h3>
              <span className="text-[11px] text-[#a5947c]">
                {lang === 'pt' ? 'Clique p/ usar (1 por turno/lado)' : 'Click to use (max 1/turn per side)'}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {['Vilya', 'Narya', 'Nenya'].map((ringName, idx) => {
                const owner = state.elvenRings[idx];
                return (
                  <button
                    key={ringName}
                    onClick={() => actions.useElvenRing(idx)}
                    disabled={owner === 'discarded'}
                    className={`flex flex-col items-center rounded-xl border p-3 transition ${
                      owner === 'fp'
                        ? 'border-sky-400/60 bg-gradient-to-b from-[#173052] to-[#0e1c30] text-sky-100 hover:brightness-110'
                        : owner === 'shadow'
                          ? 'border-orange-500/70 bg-gradient-to-b from-[#54190c] to-[#260b07] text-orange-200 hover:brightness-110'
                          : 'border-slate-700/30 bg-[#12100e] text-slate-600 opacity-50'
                    }`}
                  >
                    {owner === 'shadow' ? <FlamingEyeTokenIcon size={26} /> : <ElvenRingIcon size={26} />}
                    <span className="mt-1 font-cinzel text-xs font-bold">{ringName}</span>
                    <span className="text-[10px] uppercase tracking-wider opacity-80">
                      {owner === 'fp'
                        ? lang === 'pt'
                          ? 'Povos Livres'
                          : 'Free Peoples'
                        : owner === 'shadow'
                          ? lang === 'pt'
                            ? 'Sombra (Eye)'
                            : 'Shadow (Eye)'
                          : lang === 'pt'
                            ? 'Descartado'
                            : 'Removed'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* COMPANIONS ROSTER, GUIDE & SPECIAL PROMOTIONS */}
      <div className="me-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
              {lang === 'pt'
                ? `Companheiros da Sociedade (${companionsInFsp} na Sociedade • Guia: ${state.guideId === 'gollum' ? 'Gollum' : COMPANIONS_DATA.find((c) => c.id === state.guideId)?.name[lang] ?? ''})`
                : `Companions of the Fellowship (${companionsInFsp} in Fellowship • Guide: ${state.guideId === 'gollum' ? 'Gollum' : COMPANIONS_DATA.find((c) => c.id === state.guideId)?.name[lang] ?? ''})`}
            </h3>
            <p className="text-xs text-[#b8a586]">
              {lang === 'pt'
                ? 'O Guia deve ter o maior Nível entre os presentes na Sociedade. Quando restam 0 Companheiros, Gollum assume automaticamente.'
                : 'Guide must be one of the highest-Level Companions in the Fellowship. At 0 Companions, Gollum takes over automatically.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleRandomCasualty}
              disabled={companionsInFsp === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/50 bg-red-950/60 px-3 py-2 text-xs font-bold text-red-100 transition hover:bg-red-900/75 disabled:opacity-40"
            >
              <Skull size={14} />
              {lang === 'pt' ? 'Sortear Baixa Aleatória (Hunt)' : 'Draw Random Hunt Casualty'}
            </button>

            <button
              onClick={actions.toggleGandalfWhite}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                state.gandalfWhiteInPlay
                  ? 'border-sky-300 bg-sky-900/70 text-white'
                  : 'border-[#d4a853]/30 bg-[#1a1410] text-[#d9c7a8] hover:border-sky-400/50'
              }`}
            >
              <GandalfIcon size={15} />
              Gandalf {lang === 'pt' ? 'o Branco' : 'the White'} (+1 Die)
            </button>

            <button
              onClick={actions.toggleAragorn}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                state.aragornInPlay
                  ? 'border-sky-300 bg-sky-900/70 text-white'
                  : 'border-[#d4a853]/30 bg-[#1a1410] text-[#d9c7a8] hover:border-sky-400/50'
              }`}
            >
              <AragornIcon size={15} />
              Aragorn (+1 Die)
            </button>
          </div>
        </div>

        {lastCasualtyMsg && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-500/45 bg-amber-950/45 px-3.5 py-2 text-xs font-semibold text-amber-200">
            <Sparkles size={15} />
            {lastCasualtyMsg}
          </div>
        )}

        {/* Gollum Banner if active */}
        {state.guideId === 'gollum' && (
          <div className="mt-3 rounded-xl border border-slate-400/45 bg-slate-900/70 p-3 text-xs text-slate-200">
            <strong className="font-cinzel text-amber-300">Gollum (Guia da Sociedade):</strong>{' '}
            {lang === 'pt'
              ? 'Hunt Tiles numeradas padrão com Reveal NÃO revelam a Sociedade. Se a tile não revelar, você pode revelar voluntariamente para reduzir o Hunt Damage em 1.'
              : 'Standard numbered Hunt tiles with Reveal do NOT reveal the Fellowship. If a tile does not reveal, you may reveal to reduce Hunt damage by 1.'}
          </div>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANIONS_DATA.map((comp) => {
            const status = state.companionStatuses[comp.id];
            const isGuide = state.guideId === comp.id && status === 'fellowship';
            const canBeGuide = status === 'fellowship' && comp.level === maxCompanionLevel;

            return (
              <div
                key={comp.id}
                className={`rounded-xl border p-3.5 transition ${
                  isGuide
                    ? 'border-[#f3d285]/75 bg-gradient-to-br from-[#2a2115] to-[#17120d]'
                    : status === 'eliminated'
                      ? 'border-red-900/40 bg-[#150d0c]/70 opacity-55'
                      : status === 'separated'
                        ? 'border-sky-500/40 bg-[#101c2b]/80'
                        : 'border-[#d4a853]/20 bg-[#17120e]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 font-cinzel text-sm font-bold text-[#f3e2be]">
                      {isGuide && <Crown size={14} className="text-amber-400" />}
                      {t(comp.name, lang)}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#b8a586]">
                      Level <strong className="text-[#f3d285]">{comp.level}</strong> • Leadership{' '}
                      <strong className="text-[#f3d285]">{comp.leadership}</strong>
                    </div>
                  </div>

                  {canBeGuide && !isGuide && (
                    <button
                      onClick={() => actions.setGuide(comp.id)}
                      className="rounded-md border border-amber-400/45 bg-amber-950/60 px-2 py-0.5 text-[10px] font-bold text-amber-200 hover:bg-amber-900"
                    >
                      {lang === 'pt' ? 'Tornar Guia' : 'Set Guide'}
                    </button>
                  )}
                </div>

                <p className="mt-2 font-lore text-xs leading-snug text-[#d4c4a8]">
                  {status === 'fellowship' ? t(comp.guideAbility, lang) : t(comp.fieldAbility, lang)}
                </p>

                <div className="mt-3 flex flex-wrap gap-1">
                  {(['fellowship', 'separated', 'eliminated'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => actions.setCompanionStatus(comp.id, st)}
                      className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold transition ${
                        status === st
                          ? st === 'fellowship'
                            ? 'border-emerald-400/60 bg-emerald-950/75 text-emerald-200'
                            : st === 'separated'
                              ? 'border-sky-400/60 bg-sky-950/75 text-sky-200'
                              : 'border-red-400/60 bg-red-950/75 text-red-200'
                          : 'border-[#d4a853]/15 bg-[#120e0b] text-[#8a7c66] hover:text-[#dfd0b4]'
                      }`}
                    >
                      {st === 'fellowship'
                        ? lang === 'pt'
                          ? 'Sociedade'
                          : 'Fellowship'
                        : st === 'separated'
                          ? lang === 'pt'
                            ? 'Separado'
                            : 'Separated'
                          : lang === 'pt'
                            ? 'Eliminado'
                            : 'Eliminated'}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
