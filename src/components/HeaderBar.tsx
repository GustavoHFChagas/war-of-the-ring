import React, { useRef } from 'react';
import { Download, RotateCcw, Undo2, Upload, ChevronRight, Globe } from 'lucide-react';
import { GAME_PHASES } from '../data/gameData';
import { t, UI_TEXT } from '../i18n';
import { EyeOfSauronIcon, FellowshipLeafIcon, OneRingIcon, StrongholdIcon } from '../icons/LotrIcons';
import type { GameStore } from '../store/useGameStore';

interface HeaderBarProps {
  store: GameStore;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ store }) => {
  const { state, lang, setLang, undo, canUndo, victory, actions } = store;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wotr-solo-turn-${state.turn}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const ok = actions.importState(reader.result);
        if (!ok) {
          alert(lang === 'pt' ? 'Arquivo JSON inválido.' : 'Invalid save JSON file.');
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm(t(UI_TEXT.confirmReset, lang))) {
      actions.resetGame();
    }
  };

  const currentPhase = GAME_PHASES[state.phase - 1];

  return (
    <header className="sticky top-0 z-30 border-b border-[#d4a853]/25 bg-[#0e0b09]/95 backdrop-blur-md">
      {/* Victory Banner if triggered */}
      {victory.winner && (
        <div
          className={`px-4 py-2 text-center font-cinzel text-sm font-bold tracking-wider ${
            victory.winner === 'fp'
              ? 'bg-gradient-to-r from-[#1d3b63] via-[#2b5a96] to-[#1d3b63] text-[#e8f2ff]'
              : 'bg-gradient-to-r from-[#5c1111] via-[#991b1b] to-[#5c1111] text-[#fde68a]'
          }`}
        >
          {victory.type === 'ring' &&
            (lang === 'pt'
              ? 'VITÓRIA DOS POVOS LIVRES — O Um Anel foi destruído nas Fendas da Perdição!'
              : 'FREE PEOPLES VICTORY — The One Ring is destroyed in the Crack of Doom!')}
          {victory.type === 'corruption' &&
            (lang === 'pt'
              ? 'VITÓRIA DA SOMBRA — Os Portadores do Anel sucumbiram a 12 de Corrupção!'
              : 'SHADOW VICTORY — The Ring-bearers succumbed to 12 Corruption!')}
          {victory.type === 'shadow_military' &&
            (lang === 'pt'
              ? 'VITÓRIA MILITAR DA SOMBRA — 10 Pontos de Vitória conquistados!'
              : 'SHADOW MILITARY VICTORY — 10 Victory Points conquered!')}
          {victory.type === 'fp_military' &&
            (lang === 'pt'
              ? 'VITÓRIA MILITAR DOS POVOS LIVRES — 4 Pontos de Vitória conquistados!'
              : 'FREE PEOPLES MILITARY VICTORY — 4 Victory Points conquered!')}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-3 py-3 sm:px-5">
        {/* Row 1: Brand + KPIs + Utilities */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d4a853]/45 bg-gradient-to-br from-[#2a190d] to-[#120d0a] text-[#f3d285] shadow-lg animate-ring">
              <OneRingIcon size={28} />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold tracking-wide text-[#f3d285] sm:text-xl leading-tight">
                {t(UI_TEXT.appTitle, lang)}
              </h1>
              <p className="text-[11px] font-medium tracking-widest uppercase text-[#b8a586]">
                {t(UI_TEXT.appSubtitle, lang)}
              </p>
            </div>
          </div>

          {/* Live Board KPIs */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tabular-nums">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#d4a853]/30 bg-[#1c1510] px-2.5 py-1.5 text-[#f3d285]">
              {t(UI_TEXT.turn, lang)} <strong className="text-sm">{state.turn}</strong>
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 ${
                state.strategy === 'corruption'
                  ? 'border-amber-500/40 bg-amber-950/40 text-amber-200'
                  : 'border-red-500/40 bg-red-950/40 text-red-200'
              }`}
            >
              <EyeOfSauronIcon size={15} />
              {state.strategy === 'corruption' ? 'Corruption' : 'Military'}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/35 bg-orange-950/35 px-2.5 py-1.5 text-orange-200">
              <OneRingIcon size={14} />
              <span>{lang === 'pt' ? 'Corr' : 'Corr'}:</span>
              <strong className="text-sm">{state.corruption}/12</strong>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-950/30 px-2.5 py-1.5 text-emerald-200">
              <FellowshipLeafIcon size={14} />
              {state.fspInMordor ? (
                <span>Mordor {state.mordorStep}/5</span>
              ) : (
                <span>
                  {lang === 'pt' ? 'Prog' : 'Prog'}: {state.fspProgress}
                </span>
              )}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/35 bg-red-950/30 px-2.5 py-1.5 text-red-200">
              <StrongholdIcon size={14} />
              SP {state.shadowVP}/10
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/35 bg-sky-950/30 px-2.5 py-1.5 text-sky-200">
              <StrongholdIcon size={14} />
              FP {state.fpVP}/4
            </span>
          </div>

          {/* Utility Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
              className="inline-flex items-center gap-1 rounded-lg border border-[#d4a853]/30 bg-[#1a1410] px-2.5 py-1.5 text-xs font-semibold text-[#e6d2aa] transition hover:border-[#d4a853]/70 hover:bg-[#261d16]"
              title="PT-BR / EN"
            >
              <Globe size={14} />
              {lang.toUpperCase()}
            </button>

            <button
              onClick={undo}
              disabled={!canUndo}
              className="inline-flex items-center gap-1 rounded-lg border border-[#d4a853]/25 bg-[#1a1410] px-2.5 py-1.5 text-xs font-medium text-[#e6d2aa] transition hover:border-[#d4a853]/60 disabled:opacity-35"
              title={t(UI_TEXT.undo, lang)}
            >
              <Undo2 size={14} />
              <span className="hidden sm:inline">{t(UI_TEXT.undo, lang)}</span>
            </button>

            <button
              onClick={handleExport}
              className="rounded-lg border border-[#d4a853]/25 bg-[#1a1410] p-1.5 text-[#d4b886] transition hover:border-[#d4a853]/60 hover:text-[#f3d285]"
              title={t(UI_TEXT.exportJson, lang)}
            >
              <Download size={15} />
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="rounded-lg border border-[#d4a853]/25 bg-[#1a1410] p-1.5 text-[#d4b886] transition hover:border-[#d4a853]/60 hover:text-[#f3d285]"
              title={t(UI_TEXT.importJson, lang)}
            >
              <Upload size={15} />
            </button>
            <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />

            <button
              onClick={handleReset}
              className="rounded-lg border border-red-500/30 bg-red-950/30 p-1.5 text-red-300 transition hover:border-red-400/60 hover:bg-red-950/60"
              title={t(UI_TEXT.newGame, lang)}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        {/* Row 2: 6-Phase Turn Stepper */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#d4a853]/15 pt-2.5">
          <div className="flex flex-1 items-center gap-1 overflow-x-auto pb-0.5">
            {GAME_PHASES.map((p) => {
              const active = p.id === state.phase;
              const passed = p.id < state.phase;
              return (
                <button
                  key={p.id}
                  onClick={() => actions.setPhase(p.id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                    active
                      ? 'border border-[#d4a853]/70 bg-gradient-to-r from-[#3a2812] to-[#281b0d] text-[#f8df9d] shadow-sm'
                      : passed
                        ? 'border border-[#d4a853]/15 bg-[#18130e] text-[#9b8a70] hover:text-[#dfd0b4]'
                        : 'border border-transparent bg-[#130f0c] text-[#7c6f5c] hover:border-[#d4a853]/20 hover:text-[#cbb999]'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                      active ? 'bg-[#d4a853] text-[#140f0a]' : 'bg-[#2a2118] text-[#b8a586]'
                    }`}
                  >
                    {p.id}
                  </span>
                  <span>{t(p.shortName, lang)}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={actions.advancePhase}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#d4a853]/55 bg-gradient-to-r from-[#8b5e1a] to-[#b5812c] px-3 py-1.5 text-xs font-bold text-[#140e08] shadow transition hover:brightness-110"
          >
            {state.phase === 6 ? t(UI_TEXT.nextTurn, lang) : t(UI_TEXT.nextPhase, lang)}
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Concise phase guidance strip */}
        <p className="mt-1.5 text-[11px] leading-relaxed text-[#b9a88e]">
          <strong className="text-[#e6c883]">{t(currentPhase.name, lang)}:</strong> {t(currentPhase.summary, lang)}
        </p>
      </div>
    </header>
  );
};
