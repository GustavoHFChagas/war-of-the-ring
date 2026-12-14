import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Dices, Flame, RotateCcw, Sparkles, Compass } from 'lucide-react';
import { QUELLER_ENTRY_POINTS, QUELLER_NODES, type QuellerNodeType } from '../data/quellerFlowcharts';
import { getQuellerAutoHint } from '../engine/quellerEngine';
import { t, UI_TEXT } from '../i18n';
import {
  ElvenRingIcon,
  EyeOfSauronIcon,
  QuellerBotIcon,
  ShadowDieFaceIcon,
  type ShadowDieFace,
} from '../icons/LotrIcons';
import type { GameStore } from '../store/useGameStore';

interface QuellerWizardProps {
  store: GameStore;
  onJumpToDice?: () => void;
}

const NODE_TYPE_STYLES: Record<QuellerNodeType, { badge: string; border: string; labelPt: string; labelEn: string }> = {
  start: {
    badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40',
    border: 'border-emerald-500/35',
    labelPt: 'Início',
    labelEn: 'Start',
  },
  decision: {
    badge: 'bg-amber-950/80 text-amber-200 border-amber-500/45',
    border: 'border-amber-500/35',
    labelPt: 'Decisão',
    labelEn: 'Decision',
  },
  priority: {
    badge: 'bg-purple-950/80 text-purple-200 border-purple-500/45',
    border: 'border-purple-500/40',
    labelPt: 'Prioridade',
    labelEn: 'Priority Order',
  },
  step: {
    badge: 'bg-orange-950/80 text-orange-200 border-orange-500/45',
    border: 'border-orange-500/35',
    labelPt: 'Etapa',
    labelEn: 'Step',
  },
  action: {
    badge: 'bg-red-950/90 text-red-200 border-red-500/55',
    border: 'border-red-500/50',
    labelPt: 'Ação Final',
    labelEn: 'Final Action',
  },
  jump: {
    badge: 'bg-slate-900 text-slate-200 border-slate-500/40',
    border: 'border-slate-500/35',
    labelPt: 'Transição',
    labelEn: 'Jump',
  },
};

export const QuellerWizard: React.FC<QuellerWizardProps> = ({ store, onJumpToDice }) => {
  const { state, lang, quellerContext, huntRecommendation, actions } = store;
  const defaultEntry = state.strategy === 'corruption' ? 'corr_p5_start' : 'mil_p5_start';
  const [history, setHistory] = useState<string[]>([defaultEntry]);
  const [lastStrategyRoll, setLastStrategyRoll] = useState<number | null>(null);

  const currentId = history[history.length - 1];
  const node = QUELLER_NODES[currentId] ?? QUELLER_NODES[defaultEntry];

  const autoHint = useMemo(() => getQuellerAutoHint(node, quellerContext), [node, quellerContext]);

  // Available Shadow dice summary so player immediately sees what Queller holds!
  const unusedShadowDice = useMemo(() => {
    const counts: Record<ShadowDieFace, number> = {
      character: 0,
      army: 0,
      muster: 0,
      muster_army: 0,
      event: 0,
      eye: 0,
    };
    for (const d of state.shadowDice) {
      if (!d.used && !d.inHuntBox) {
        counts[d.face]++;
      }
    }
    return counts;
  }, [state.shadowDice]);

  const shadowElvenRings = state.elvenRings.filter((r) => r === 'shadow').length;
  const strategySwitchSuggested =
    (state.strategy === 'corruption' && state.corruption < state.shadowVP) ||
    (state.strategy === 'military' && state.shadowVP < state.corruption);

  const jumpTo = (nodeId: string) => {
    setHistory([nodeId]);
  };

  const chooseOption = (nextId: string) => {
    // Auto-sync strategy when Queller flowchart switches strategy!
    if (currentId === 'corr_p2_check' && nextId === 'mil_p3_start') {
      actions.setStrategy('military');
    } else if (currentId === 'mil_p1_switch' && nextId === 'corr_p1_hand6') {
      actions.setStrategy('corruption');
    }
    setHistory((h) => [...h, nextId]);
  };

  const goBack = () => {
    if (history.length > 1) {
      setHistory((h) => h.slice(0, -1));
    }
  };

  const handleRollStrategy = () => {
    const res = actions.rollInitialStrategy();
    setLastStrategyRoll(res.roll);
    setHistory([res.strategy === 'corruption' ? 'corr_p1_start' : 'mil_p1_start']);
  };

  const visibleEntries = QUELLER_ENTRY_POINTS.filter((ep) => !ep.womeOnly || state.useWome);
  const style = NODE_TYPE_STYLES[node.type];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* LEFT COLUMN: Strategy & Live Shadow Tactical HUD */}
      <div className="space-y-4 lg:col-span-4">
        {/* Strategy Selector Card */}
        <div className="me-card-shadow rounded-2xl p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <QuellerBotIcon size={22} className="text-amber-400" />
              <h2 className="font-cinzel text-sm font-bold tracking-wider uppercase text-[#f3d285]">
                Queller Bot v3.2
              </h2>
            </div>
            <label className="flex cursor-pointer items-center gap-1.5 text-[11px] text-[#cbb898]">
              <input
                type="checkbox"
                checked={state.useWome}
                onChange={actions.toggleWome}
                className="accent-amber-500"
              />
              WoME
            </label>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                actions.setStrategy('corruption');
                jumpTo('corr_p5_start');
              }}
              className={`rounded-xl border px-3 py-2.5 text-left transition ${
                state.strategy === 'corruption'
                  ? 'border-amber-400/80 bg-amber-950/60 text-amber-100 shadow'
                  : 'border-[#d4a853]/20 bg-[#17110e] text-[#a5947c] hover:border-[#d4a853]/45'
              }`}
            >
              <div className="text-[11px] uppercase tracking-wider opacity-75">1–3</div>
              <div className="font-cinzel text-xs font-bold">Corruption</div>
              <div className="mt-0.5 text-[10px] opacity-80">Preferred: Character</div>
            </button>

            <button
              onClick={() => {
                actions.setStrategy('military');
                jumpTo('mil_p5_start');
              }}
              className={`rounded-xl border px-3 py-2.5 text-left transition ${
                state.strategy === 'military'
                  ? 'border-red-400/80 bg-red-950/65 text-red-100 shadow'
                  : 'border-[#d4a853]/20 bg-[#17110e] text-[#a5947c] hover:border-[#d4a853]/45'
              }`}
            >
              <div className="text-[11px] uppercase tracking-wider opacity-75">4–6</div>
              <div className="font-cinzel text-xs font-bold">Military</div>
              <div className="mt-0.5 text-[10px] opacity-80">Preferred: Army / Muster</div>
            </button>
          </div>

          <button
            onClick={handleRollStrategy}
            className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#d4a853]/40 bg-[#261a12] px-3 py-2 text-xs font-semibold text-[#f3d285] transition hover:bg-[#352316]"
          >
            <Dices size={15} />
            {t(UI_TEXT.strategies.rollStrategy, lang)}
            {lastStrategyRoll !== null && <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-amber-200">d6 = {lastStrategyRoll}</span>}
          </button>

          {strategySwitchSuggested && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-400/50 bg-amber-950/50 p-2.5 text-xs text-amber-200">
              <Sparkles size={16} className="mt-0.5 shrink-0 text-amber-400" />
              <div>
                {state.strategy === 'corruption'
                  ? lang === 'pt'
                    ? `Alerta Fase 2: Corrupção (${state.corruption}) < Shadow VP (${state.shadowVP}). O Queller sugere migrar para Military Strategy!`
                    : `Phase 2 Alert: Corruption (${state.corruption}) < Shadow VP (${state.shadowVP}). Queller switches to Military Strategy!`
                  : lang === 'pt'
                    ? `Alerta Fase 1: Shadow VP (${state.shadowVP}) < Corrupção (${state.corruption}). O Queller sugere migrar para Corruption Strategy!`
                    : `Phase 1 Alert: Shadow VP (${state.shadowVP}) < Corruption (${state.corruption}). Queller switches to Corruption Strategy!`}
              </div>
            </div>
          )}
        </div>

        {/* Phase 3 Automatic Hunt Allocation Card */}
        <div className="me-card rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#e4c37b]">
              {lang === 'pt' ? 'Fase 3: Alocação Hunt Recomendada' : 'Phase 3: Recommended Hunt Allocation'}
            </h3>
            <span className="rounded-lg bg-red-950/70 px-2 py-0.5 font-mono text-sm font-bold text-red-200 border border-red-500/40">
              {huntRecommendation.recommendedDice} {lang === 'pt' ? 'dado(s)' : 'die/dice'}
            </span>
          </div>
          <p className="mt-2 font-lore text-sm leading-snug text-[#d4c4a8]">
            {t(huntRecommendation.reason, lang)}
          </p>
          <div className="mt-3 flex items-center justify-between text-[11px] text-[#a5947c]">
            <span>Min: {huntRecommendation.minAllowed} • Max: {huntRecommendation.maxAllowed}</span>
            <button
              onClick={() => {
                actions.setShadowHuntAllocation(huntRecommendation.recommendedDice);
                onJumpToDice?.();
              }}
              className="rounded-lg border border-red-500/40 bg-red-950/40 px-2.5 py-1 font-semibold text-red-200 transition hover:bg-red-900/50"
            >
              {lang === 'pt' ? 'Aplicar na Hunt Box' : 'Apply to Hunt Box'}
            </button>
          </div>
        </div>

        {/* Shadow Available Dice & Ring Snapshot */}
        <div className="me-card rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#e4c37b]">
              {lang === 'pt' ? 'Dados Disponíveis da Sombra' : 'Shadow Unused Action Dice'}
            </h3>
            {onJumpToDice && (
              <button onClick={onJumpToDice} className="text-[11px] text-amber-300 underline hover:text-amber-200">
                {lang === 'pt' ? 'Abrir Bandeja' : 'Open Tray'}
              </button>
            )}
          </div>

          <div className="mt-3 grid grid-cols-5 gap-1.5">
            {(['character', 'army', 'muster', 'muster_army', 'event'] as ShadowDieFace[]).map((face) => {
              const count = unusedShadowDice[face];
              return (
                <div
                  key={face}
                  className={`flex flex-col items-center rounded-lg border py-2 ${
                    count > 0
                      ? 'border-red-500/45 bg-red-950/45 text-red-100'
                      : 'border-[#d4a853]/10 bg-[#14100d] text-[#6a5e4f] opacity-55'
                  }`}
                >
                  <ShadowDieFaceIcon face={face} size={20} />
                  <span className="mt-1 text-xs font-bold tabular-nums">{count}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl border border-[#d4a853]/20 bg-[#15110e] px-3 py-2 text-xs">
            <span className="flex items-center gap-1.5 text-[#cbb898]">
              <ElvenRingIcon size={15} className="text-orange-400" />
              {lang === 'pt' ? 'Anéis da Sombra' : 'Shadow Rings'}: <strong className="text-orange-200">{shadowElvenRings}</strong>
            </span>
            <span className="text-[#cbb898]">
              {lang === 'pt' ? 'Mão Sombra' : 'Shadow Hand'}:{' '}
              <strong className="text-[#f3d285]">{state.shadowCharCards + state.shadowStratCards}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Interactive Flowchart Navigator */}
      <div className="space-y-4 lg:col-span-8">
        {/* Quick Entry Points Strip */}
        <div className="me-card rounded-2xl p-3">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#b9a585]">
            <Compass size={13} className="text-[#d4a853]" />
            {lang === 'pt' ? 'Atalhos dos Fluxogramas Queller v3.2' : 'Queller v3.2 Flowchart Entry Points'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {visibleEntries.map((ep) => {
              const isCurrentChart = node.chart === ep.chart;
              return (
                <button
                  key={ep.id}
                  onClick={() => jumpTo(ep.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    isCurrentChart
                      ? 'border-[#d4a853]/75 bg-gradient-to-r from-[#3f2a12] to-[#2c1c0d] text-[#f8df9d]'
                      : 'border-[#d4a853]/20 bg-[#16120f] text-[#b9a78c] hover:border-[#d4a853]/45 hover:text-[#ebe1cf]'
                  }`}
                >
                  {t(ep.shortLabel, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Flowchart Node Card */}
        <div key={node.id} className={`me-card animate-card-reveal rounded-2xl border-2 p-5 sm:p-6 ${style.border}`}>
          {/* Top metadata row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${style.badge}`}>
                {lang === 'pt' ? style.labelPt : style.labelEn}
              </span>

              {node.ringRecommended && (
                <span className="inline-flex items-center gap-1 rounded-full border border-orange-400/60 bg-orange-950/70 px-2.5 py-0.5 text-[11px] font-bold text-orange-200 animate-ember">
                  <Flame size={12} />
                  {lang === 'pt' ? 'Usar Anel Élfico se faltar dado!' : 'Use Elven Ring if die unavailable!'}
                </span>
              )}

              {node.womeOnly && (
                <span className="rounded-full border border-indigo-400/50 bg-indigo-950/60 px-2.5 py-0.5 text-[11px] font-bold text-indigo-200">
                  WoME
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={goBack}
                disabled={history.length <= 1}
                className="inline-flex items-center gap-1 rounded-lg border border-[#d4a853]/25 bg-[#1b1510] px-2.5 py-1 text-xs font-medium text-[#d9c8ab] transition hover:border-[#d4a853]/55 disabled:opacity-35"
              >
                <ArrowLeft size={13} />
                {t(UI_TEXT.back, lang)}
              </button>
              <button
                onClick={() => jumpTo(state.strategy === 'corruption' ? 'corr_p5_start' : 'mil_p5_start')}
                className="inline-flex items-center gap-1 rounded-lg border border-[#d4a853]/25 bg-[#1b1510] px-2.5 py-1 text-xs font-medium text-[#d9c8ab] transition hover:border-[#d4a853]/55"
              >
                <RotateCcw size={13} />
                {t(UI_TEXT.restartChart, lang)}
              </button>
            </div>
          </div>

          {/* Node Title */}
          <h2 className="mt-4 font-cinzel text-lg font-bold leading-snug text-[#f6e4bd] sm:text-xl">
            {t(node.title, lang)}
          </h2>

          {/* Node Body */}
          {node.body && (
            <p className="mt-2.5 font-lore text-base leading-relaxed text-[#d7c8ae]">
              {t(node.body, lang)}
            </p>
          )}

          {/* Contextual Live State Auto-Hint */}
          {autoHint && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#d4a853]/45 bg-[#291e12]/80 p-3.5 text-sm text-[#f5dfb0]">
              <EyeOfSauronIcon size={18} className="mt-0.5 shrink-0 text-amber-400" />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  {lang === 'pt' ? 'Análise Automática do Estado Atual' : 'Live Board State Hint'}
                </div>
                <div className="mt-0.5 font-medium">{t(autoHint, lang)}</div>
              </div>
            </div>
          )}

          {/* Priority List if present */}
          {node.priorityItems && node.priorityItems.length > 0 && (
            <div className="mt-4 rounded-xl border border-purple-400/25 bg-[#19131c]/75 p-4">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-purple-300">
                {lang === 'pt' ? 'Ordem de Prioridade (Escolha o 1º elegível):' : 'Priority Order (Pick first eligible):'}
              </div>
              <ol className="space-y-1.5 text-sm text-[#e8dcf4]">
                {node.priorityItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-900/80 text-[11px] font-bold text-purple-200">
                      {idx + 1}
                    </span>
                    <span className="font-lore text-base leading-snug">{t(item, lang)}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Decision / Transition Buttons */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {node.options?.map((opt, idx) => {
              const btnTone =
                opt.tone === 'yes'
                  ? 'border-emerald-500/55 bg-emerald-950/60 text-emerald-100 hover:bg-emerald-900/70'
                  : opt.tone === 'no'
                    ? 'border-red-500/45 bg-red-950/45 text-red-100 hover:bg-red-900/60'
                    : opt.tone === 'warning'
                      ? 'border-amber-400/65 bg-amber-950/65 text-amber-100 hover:bg-amber-900/75'
                      : opt.tone === 'primary'
                        ? 'border-[#d4a853]/70 bg-gradient-to-r from-[#855a18] to-[#b5812c] text-[#140e08] font-bold hover:brightness-110'
                        : 'border-[#d4a853]/30 bg-[#1e1712] text-[#e6d6b8] hover:border-[#d4a853]/65';
              return (
                <button
                  key={idx}
                  onClick={() => chooseOption(opt.nextId)}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${btnTone}`}
                >
                  {t(opt.label, lang)}
                </button>
              );
            })}

            {node.isTerminal && (
              <>
                <button
                  onClick={() => {
                    actions.logMessage('shadow', `Queller Bot: ${t(node.title, lang)}`);
                    jumpTo(state.strategy === 'corruption' ? 'corr_p5_start' : 'mil_p5_start');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/60 bg-emerald-950/65 px-4 py-2.5 text-sm font-bold text-emerald-100 transition hover:bg-emerald-900/75"
                >
                  <CheckCircle2 size={16} />
                  {t(UI_TEXT.logToChronicle, lang)} & {lang === 'pt' ? 'Próxima Ação' : 'Next Action'}
                </button>
                {onJumpToDice && (
                  <button
                    onClick={onJumpToDice}
                    className="rounded-xl border border-[#d4a853]/45 bg-[#231911] px-4 py-2.5 text-sm font-semibold text-[#f3d285] transition hover:bg-[#312316]"
                  >
                    {lang === 'pt' ? 'Marcar Dado na Bandeja' : 'Spend Die in Tray'}
                  </button>
                )}
              </>
            )}
          </div>

          {/* Breadcrumb Trail */}
          {history.length > 1 && (
            <div className="mt-5 border-t border-[#d4a853]/15 pt-3">
              <div className="flex flex-wrap items-center gap-1 text-[11px] text-[#9b8a71]">
                <span className="font-semibold uppercase tracking-wider text-[#b9a585]">
                  {lang === 'pt' ? 'Trilha:' : 'Path:'}
                </span>
                {history.map((id, i) => {
                  const n = QUELLER_NODES[id];
                  if (!n) return null;
                  return (
                    <React.Fragment key={`${id}-${i}`}>
                      {i > 0 && <span className="opacity-50">→</span>}
                      <button
                        onClick={() => setHistory(history.slice(0, i + 1))}
                        className={`max-w-[150px] truncate rounded px-1.5 py-0.5 transition ${
                          i === history.length - 1
                            ? 'bg-[#2c2116] text-[#f3d285]'
                            : 'hover:bg-[#1e1711] hover:text-[#dfd0b4]'
                        }`}
                      >
                        {t(n.title, lang)}
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
