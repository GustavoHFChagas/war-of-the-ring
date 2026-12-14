import React, { useMemo, useState } from 'react';
import { Dices, Flame, Minus, Plus, ShieldAlert, Sparkles, Trash2 } from 'lucide-react';
import { DIE_FACE_LABELS, SPECIAL_HUNT_TILES } from '../data/gameData';
import { canFreePeoplesConvertTo, canShadowConvertDie } from '../engine/diceEngine';
import { getHuntPoolStats } from '../engine/huntEngine';
import { t } from '../i18n';
import {
  ElvenRingIcon,
  EyeOfSauronIcon,
  FellowshipLeafIcon,
  FlamingEyeTokenIcon,
  FreePeoplesDieFaceIcon,
  HuntRevealIcon,
  HuntStopIcon,
  ShadowDieFaceIcon,
  type FreePeoplesDieFace,
  type ShadowDieFace,
} from '../icons/LotrIcons';
import type { GameStore } from '../store/useGameStore';

interface DiceHuntPanelProps {
  store: GameStore;
}

const FP_CONVERT_TARGETS: FreePeoplesDieFace[] = ['character', 'muster', 'muster_army', 'event'];
const SHADOW_CONVERT_TARGETS: ShadowDieFace[] = ['character', 'army', 'muster', 'muster_army', 'event', 'eye'];

export const DiceHuntPanel: React.FC<DiceHuntPanelProps> = ({ store }) => {
  const {
    state,
    lang,
    fpDicePoolSize,
    shadowDicePoolSize,
    shadowDiceInHuntBox,
    fpDiceInHuntBox,
    huntRecommendation,
    actions,
  } = store;

  const [rerollStronghold, setRerollStronghold] = useState(false);
  const [rerollArmy, setRerollArmy] = useState(false);
  const [rerollNazgul, setRerollNazgul] = useState(false);
  const [convertingFpId, setConvertingFpId] = useState<string | null>(null);
  const [convertingShadowId, setConvertingShadowId] = useState<string | null>(null);

  const fpUnused = state.fpDice.filter((d) => !d.used).length;
  const shadowUnused = state.shadowDice.filter((d) => !d.used && !d.inHuntBox).length;

  const huntStats = useMemo(() => getHuntPoolStats(state.huntPool.available), [state.huntPool.available]);

  const fpHasRing = state.elvenRings.includes('fp') && !state.fpUsedRingThisTurn;
  const shadowHasRing = state.elvenRings.includes('shadow') && !state.shadowUsedRingThisTurn;

  const handleFpRingConvert = (dieId: string, face: FreePeoplesDieFace) => {
    if (!canFreePeoplesConvertTo(face)) return;
    const ringIndex = state.elvenRings.indexOf('fp');
    if (ringIndex === -1) return;
    actions.useElvenRing(ringIndex);
    actions.convertFpDie(dieId, face);
    setConvertingFpId(null);
  };

  const handleShadowRingConvert = (dieId: string, face: ShadowDieFace) => {
    const ringIndex = state.elvenRings.indexOf('shadow');
    if (ringIndex === -1) return;
    actions.useElvenRing(ringIndex);
    actions.convertShadowDie(dieId, face);
    setConvertingShadowId(null);
  };

  return (
    <div className="space-y-5">
      {/* TOP BAR: Phase 3 Hunt Allocation + Roll Action Dice */}
      <div className="me-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-cinzel text-base font-bold uppercase tracking-wider text-[#f3d285]">
              {lang === 'pt' ? 'Fase 3 & 4 — Alocação da Caçada e Action Dice' : 'Phase 3 & 4 — Hunt Allocation & Action Dice'}
            </h2>
            <p className="mt-0.5 text-xs text-[#b8a586]">
              {lang === 'pt'
                ? `Pools ativos: Povos Livres ${fpDicePoolSize} dados azuis • Sombra ${shadowDicePoolSize} dados vermelhos`
                : `Active Pools: Free Peoples ${fpDicePoolSize} blue dice • Shadow ${shadowDicePoolSize} red dice`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Shadow Phase 3 Hunt Allocation Stepper */}
            <div className="flex items-center gap-2 rounded-xl border border-red-500/35 bg-red-950/35 px-3 py-2">
              <EyeOfSauronIcon size={18} className="text-red-400" />
              <span className="text-xs font-semibold text-red-200">
                {lang === 'pt' ? 'Alocar Hunt:' : 'Allocate Hunt:'}
              </span>
              <button
                onClick={() => actions.setShadowHuntAllocation(state.shadowAllocatedHuntDice - 1)}
                className="rounded bg-red-950 p-1 text-red-200 hover:bg-red-900"
              >
                <Minus size={13} />
              </button>
              <span className="w-6 text-center font-mono text-sm font-bold text-white">
                {state.shadowAllocatedHuntDice}
              </span>
              <button
                onClick={() => actions.setShadowHuntAllocation(state.shadowAllocatedHuntDice + 1)}
                className="rounded bg-red-950 p-1 text-red-200 hover:bg-red-900"
              >
                <Plus size={13} />
              </button>
              <button
                onClick={() => actions.setShadowHuntAllocation(huntRecommendation.recommendedDice)}
                className="ml-1 rounded-md border border-amber-400/40 bg-amber-950/50 px-2 py-0.5 text-[10px] font-bold text-amber-200 hover:bg-amber-900/60"
                title={t(huntRecommendation.reason, lang)}
              >
                Queller: {huntRecommendation.recommendedDice}
              </button>
            </div>

            <button
              onClick={actions.rollAllActionDice}
              className="inline-flex items-center gap-2 rounded-xl border border-[#d4a853]/70 bg-gradient-to-r from-[#8b5e1a] to-[#c48d33] px-4 py-2.5 text-sm font-bold text-[#140e08] shadow-lg transition hover:brightness-110"
            >
              <Dices size={17} />
              {lang === 'pt' ? 'Rolar Action Dice' : 'Roll Action Dice'}
            </button>
          </div>
        </div>

        {/* Turn Order & Pass Eligibility Strip */}
        {(state.fpDice.length > 0 || state.shadowDice.length > 0) && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#d4a853]/20 bg-[#14100d] px-3.5 py-2 text-xs">
            <div className="flex items-center gap-4">
              <span className="text-sky-300">
                {lang === 'pt' ? 'FP restantes' : 'FP remaining'}: <strong className="text-sm">{fpUnused}</strong>
              </span>
              <span className="text-red-300">
                {lang === 'pt' ? 'Sombra restantes' : 'Shadow remaining'}: <strong className="text-sm">{shadowUnused}</strong>
              </span>
            </div>
            <div className="font-medium text-[#e6c883]">
              {fpUnused < shadowUnused
                ? lang === 'pt'
                  ? 'Povos Livres podem PASSAR (têm menos dados)'
                  : 'Free Peoples may PASS (fewer unused dice)'
                : shadowUnused < fpUnused
                  ? lang === 'pt'
                    ? 'Sombra pode PASSAR (Queller checa Pass na Fase 5)'
                    : 'Shadow may PASS (Queller checks Pass in Phase 5)'
                  : lang === 'pt'
                    ? 'Empate de dados — ninguém pode Passar'
                    : 'Equal unused dice — neither side may Pass'}
            </div>
          </div>
        )}
      </div>

      {/* ACTION DICE TRAYS SIDE-BY-SIDE */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* FREE PEOPLES DICE TRAY */}
        <div className="me-card-fp rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-sky-200">
              {lang === 'pt' ? 'Dados dos Povos Livres' : 'Free Peoples Action Dice'} ({fpUnused}/{fpDicePoolSize})
            </h3>
            <span className="inline-flex items-center gap-1 text-xs text-sky-300/80">
              <ElvenRingIcon size={15} />
              {state.elvenRings.filter((r) => r === 'fp').length} {lang === 'pt' ? 'Anéis' : 'Rings'}
            </span>
          </div>

          {state.fpDice.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-sky-400/25 py-8 text-center text-xs text-sky-200/60">
              {lang === 'pt' ? 'Clique em "Rolar Action Dice" acima para rolar os dados.' : 'Click "Roll Action Dice" above to roll.'}
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {state.fpDice.map((die) => (
                <div
                  key={die.id}
                  className={`animate-dice-roll relative rounded-xl border p-3 transition ${
                    die.inHuntBox
                      ? 'border-orange-500/45 bg-orange-950/35 opacity-75'
                      : die.used
                        ? 'border-sky-900/50 bg-[#0d141e]/60 opacity-45'
                        : 'border-sky-400/55 bg-gradient-to-br from-[#1b3658] to-[#112238] shadow-md'
                  }`}
                >
                  <button
                    onClick={() => actions.toggleFpDieUsed(die.id)}
                    className="flex w-full flex-col items-center text-center"
                  >
                    <FreePeoplesDieFaceIcon
                      face={die.face}
                      size={32}
                      className={die.used ? 'text-sky-400/50' : 'text-sky-100'}
                    />
                    <span className="mt-1.5 text-[11px] font-semibold leading-tight text-sky-100">
                      {t(DIE_FACE_LABELS[die.face], lang)}
                    </span>
                    <span className="mt-0.5 text-[10px] uppercase tracking-wider text-sky-300/75">
                      {die.inHuntBox
                        ? 'Hunt Box'
                        : die.used
                          ? lang === 'pt'
                            ? 'Gasto'
                            : 'Spent'
                          : lang === 'pt'
                            ? 'Clique p/ gastar'
                            : 'Click to spend'}
                    </span>
                  </button>

                  {!die.used && (
                    <div className="mt-2 flex items-center justify-center gap-1 border-t border-sky-400/20 pt-2">
                      {(die.face === 'character' || die.face === 'will_of_the_west') && (
                        <button
                          onClick={() => actions.sendFpDieToHuntBox(die.id)}
                          className="inline-flex items-center gap-1 rounded bg-emerald-950/80 px-2 py-0.5 text-[10px] font-semibold text-emerald-200 border border-emerald-500/40 hover:bg-emerald-900"
                          title={lang === 'pt' ? 'Mover Sociedade (vai p/ Hunt Box)' : 'Move Fellowship (to Hunt Box)'}
                        >
                          <FellowshipLeafIcon size={11} />
                          {lang === 'pt' ? 'Mover Soc.' : 'Move FSP'}
                        </button>
                      )}
                      {fpHasRing && (
                        <button
                          onClick={() => setConvertingFpId(convertingFpId === die.id ? null : die.id)}
                          className="rounded bg-amber-950/80 px-1.5 py-0.5 text-[10px] font-semibold text-amber-200 border border-amber-400/40 hover:bg-amber-900"
                          title={lang === 'pt' ? 'Usar Anel Élfico' : 'Use Elven Ring'}
                        >
                          <ElvenRingIcon size={12} />
                        </button>
                      )}
                    </div>
                  )}

                  {/* Inline Ring Conversion Popover */}
                  {convertingFpId === die.id && (
                    <div className="mt-2 rounded-lg border border-amber-400/50 bg-[#14100d] p-2">
                      <div className="mb-1 text-[10px] font-bold text-amber-300">
                        {lang === 'pt' ? 'Converter com Anel Élfico:' : 'Convert with Elven Ring:'}
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {FP_CONVERT_TARGETS.map((face) => (
                          <button
                            key={face}
                            onClick={() => handleFpRingConvert(die.id, face)}
                            className="rounded border border-sky-400/35 bg-sky-950/60 px-1.5 py-1 text-[10px] font-semibold text-sky-100 hover:bg-sky-900"
                          >
                            {face === 'muster_army' ? 'M/A' : face}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SHADOW DICE TRAY */}
        <div className="me-card-shadow rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-red-200">
              {lang === 'pt' ? 'Dados da Sombra' : 'Shadow Action Dice'} ({shadowUnused}/{shadowDicePoolSize - shadowDiceInHuntBox})
            </h3>
            <span className="inline-flex items-center gap-1 text-xs text-orange-300/90">
              <FlamingEyeTokenIcon size={15} />
              {state.elvenRings.filter((r) => r === 'shadow').length} {lang === 'pt' ? 'Anéis' : 'Rings'}
            </span>
          </div>

          {state.shadowDice.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-red-400/25 py-8 text-center text-xs text-red-200/60">
              {lang === 'pt' ? 'Aguardando rolagem dos dados da Sombra.' : 'Waiting to roll Shadow dice.'}
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {state.shadowDice.map((die) => (
                <div
                  key={die.id}
                  className={`animate-dice-roll rounded-xl border p-3 transition ${
                    die.inHuntBox
                      ? 'border-orange-500/60 bg-gradient-to-br from-[#4d170b] to-[#260b07] shadow-inner'
                      : die.used
                        ? 'border-red-950/60 bg-[#1a0d0c]/60 opacity-45'
                        : 'border-red-500/55 bg-gradient-to-br from-[#5c1614] to-[#2c0b0a] shadow-md'
                  }`}
                >
                  <button
                    onClick={() => actions.toggleShadowDieUsed(die.id)}
                    disabled={die.inHuntBox}
                    className="flex w-full flex-col items-center text-center disabled:cursor-default"
                  >
                    <ShadowDieFaceIcon
                      face={die.face}
                      size={32}
                      className={die.inHuntBox ? 'text-orange-400' : die.used ? 'text-red-400/45' : 'text-red-100'}
                    />
                    <span className="mt-1.5 text-[11px] font-semibold leading-tight text-red-100">
                      {t(DIE_FACE_LABELS[die.face], lang)}
                    </span>
                    <span className="mt-0.5 text-[10px] uppercase tracking-wider text-red-300/80">
                      {die.inHuntBox
                        ? die.allocatedToHunt
                          ? lang === 'pt'
                            ? 'Alocado Hunt'
                            : 'Hunt Alloc'
                          : 'Hunt Box (Eye)'
                        : die.used
                          ? lang === 'pt'
                            ? 'Gasto'
                            : 'Spent'
                          : lang === 'pt'
                            ? 'Clique p/ gastar'
                            : 'Click to spend'}
                    </span>
                  </button>

                  {canShadowConvertDie(die) && shadowHasRing && (
                    <div className="mt-2 flex justify-center border-t border-red-400/20 pt-2">
                      <button
                        onClick={() => setConvertingShadowId(convertingShadowId === die.id ? null : die.id)}
                        className="inline-flex items-center gap-1 rounded bg-orange-950/90 px-2 py-0.5 text-[10px] font-semibold text-orange-200 border border-orange-400/45 hover:bg-orange-900"
                      >
                        <FlamingEyeTokenIcon size={11} />
                        Ring
                      </button>
                    </div>
                  )}

                  {convertingShadowId === die.id && (
                    <div className="mt-2 rounded-lg border border-orange-400/50 bg-[#140d0b] p-2">
                      <div className="mb-1 text-[10px] font-bold text-orange-300">
                        {lang === 'pt' ? 'Converter com Flaming Eye:' : 'Convert with Flaming Eye:'}
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {SHADOW_CONVERT_TARGETS.map((face) => (
                          <button
                            key={face}
                            onClick={() => handleShadowRingConvert(die.id, face)}
                            className="rounded border border-red-400/35 bg-red-950/60 px-1.5 py-1 text-[10px] font-semibold text-red-100 hover:bg-red-900"
                          >
                            {face === 'muster_army' ? 'M/A' : face}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* HUNT BOX, HUNT ROLL SIMULATOR & 24-TILE DIGITAL HUNT BAG */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* HUNT ROLL SIMULATOR */}
        <div className="me-card-shadow rounded-2xl p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center gap-2">
            <EyeOfSauronIcon size={22} className="text-orange-400" />
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
              {lang === 'pt' ? 'Caixa da Caçada (Hunt Box) & Rolagem' : 'The Hunt Box & Hunt Roll'}
            </h3>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-red-500/35 bg-[#1b0e0c] p-3 text-center">
              <div className="text-[11px] uppercase tracking-wider text-red-300">
                {lang === 'pt' ? 'Dados Sombra (Hunt)' : 'Shadow Hunt Dice'}
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-red-100">
                {shadowDiceInHuntBox} <span className="text-xs text-red-400">/ máx 5</span>
              </div>
            </div>
            <div className="rounded-xl border border-sky-500/35 bg-[#0e1622] p-3 text-center">
              <div className="text-[11px] uppercase tracking-wider text-sky-300">
                {lang === 'pt' ? 'Dados FP (+1 cada)' : 'FP Dice (+1 each)'}
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-sky-100">
                +{fpDiceInHuntBox}{' '}
                <span className="text-xs text-sky-400">
                  ({lang === 'pt' ? 'acerto' : 'hit'} {Math.max(2, 6 - fpDiceInHuntBox)}+)
                </span>
              </div>
            </div>
          </div>

          {/* Re-roll conditions */}
          <div className="mt-3 space-y-1.5 rounded-xl border border-[#d4a853]/15 bg-[#140f0c] p-3 text-xs text-[#d6c5a7]">
            <div className="font-semibold uppercase tracking-wider text-[10px] text-[#b9a585]">
              {lang === 'pt' ? 'Re-rolagens da Caçada (última região conhecida da Sociedade):' : 'Hunt Re-rolls (last known Fellowship region):'}
            </div>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={rerollStronghold} onChange={(e) => setRerollStronghold(e.target.checked)} className="accent-red-500" />
              {lang === 'pt' ? 'Stronghold controlado pela Sombra (+1 re-roll)' : 'Shadow-controlled Stronghold (+1 re-roll)'}
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={rerollArmy} onChange={(e) => setRerollArmy(e.target.checked)} className="accent-red-500" />
              {lang === 'pt' ? '1+ unidade de Exército da Sombra (+1 re-roll)' : '1+ Shadow Army unit (+1 re-roll)'}
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={rerollNazgul} onChange={(e) => setRerollNazgul(e.target.checked)} className="accent-red-500" />
              {lang === 'pt' ? '1+ Nazgûl ou Witch-king (+1 re-roll)' : '1+ Nazgûl or Witch-king (+1 re-roll)'}
            </label>
          </div>

          <button
            onClick={() => actions.runHuntRoll({ rerollStronghold, rerollArmy, rerollNazgul })}
            disabled={state.fspInMordor || shadowDiceInHuntBox === 0}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-orange-400/60 bg-gradient-to-r from-[#8c2312] to-[#c2410c] px-4 py-2.5 text-sm font-bold text-white shadow transition hover:brightness-110 disabled:opacity-40"
          >
            <Flame size={16} />
            {state.fspInMordor
              ? lang === 'pt'
                ? 'Em Mordor: Compre Hunt Tile direto!'
                : 'In Mordor: Draw Hunt Tile directly!'
              : lang === 'pt'
                ? `Rolar Hunt (${Math.min(5, shadowDiceInHuntBox)}d6, alvo ${Math.max(2, 6 - fpDiceInHuntBox)}+)`
                : `Roll Hunt (${Math.min(5, shadowDiceInHuntBox)}d6, hit ${Math.max(2, 6 - fpDiceInHuntBox)}+)`}
          </button>

          {state.lastHuntRoll && (
            <div
              className={`mt-3 rounded-xl border p-3 text-xs ${
                state.lastHuntRoll.huntSucceeded
                  ? 'border-red-500/60 bg-red-950/60 text-red-100'
                  : 'border-emerald-500/50 bg-emerald-950/45 text-emerald-100'
              }`}
            >
              <div className="flex items-center justify-between font-bold">
                <span>
                  {state.lastHuntRoll.huntSucceeded
                    ? lang === 'pt'
                      ? `CAÇADA BEM-SUCEDIDA (${state.lastHuntRoll.totalSuccesses} acerto(s))!`
                      : `HUNT SUCCEEDED (${state.lastHuntRoll.totalSuccesses} hit(s))!`
                    : lang === 'pt'
                      ? 'CAÇADA FALHOU — Sociedade passou ilesa!'
                      : 'HUNT FAILED — Fellowship slips past!'}
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono">
                <span>Rolls: [{state.lastHuntRoll.initialRolls.join(', ')}]</span>
                {state.lastHuntRoll.rerollResults.length > 0 && (
                  <span className="text-amber-300">
                    Re-rolls: [{state.lastHuntRoll.rerollResults.join(', ')}]
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* DIGITAL 24-TILE HUNT POOL BAG */}
        <div className="me-card rounded-2xl p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
                {lang === 'pt' ? 'Saco de Hunt Tiles Digital (24 Tiles Oficiais)' : 'Digital Hunt Pool Bag (24 Official Tiles)'}
              </h3>
              <p className="text-[11px] text-[#b8a586]">
                {lang === 'pt'
                  ? `No saco: ${huntStats.total} • Reveal: ${huntStats.revealPct}% (${huntStats.reveals}) • Eyes: ${huntStats.eyes} (${huntStats.eyePct}%) • Dano fixo médio: ${huntStats.avgFixedDamage}`
                  : `In bag: ${huntStats.total} • Reveal: ${huntStats.revealPct}% (${huntStats.reveals}) • Eyes: ${huntStats.eyes} (${huntStats.eyePct}%) • Avg fixed dmg: ${huntStats.avgFixedDamage}`}
              </p>
            </div>

            <button
              onClick={actions.drawTileFromHuntPool}
              className="inline-flex items-center gap-2 rounded-xl border border-[#d4a853]/70 bg-gradient-to-r from-[#5c1614] via-[#8f2414] to-[#b5812c] px-4 py-2 text-xs font-bold text-[#fdf3dc] shadow-lg transition hover:brightness-110"
            >
              <Sparkles size={15} />
              {lang === 'pt' ? 'Sacar Hunt Tile' : 'Draw Hunt Tile'}
            </button>
          </div>

          {/* Last Drawn Hunt Tile Spotlight */}
          {state.huntPool.lastDrawn && (
            <div
              key={state.huntPool.lastDrawn.id + state.huntPool.drawn.length}
              className={`animate-card-reveal mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 p-4 ${
                state.huntPool.lastDrawn.kind === 'special_fp'
                  ? 'border-sky-400/70 bg-sky-950/50'
                  : state.huntPool.lastDrawn.kind === 'special_shadow'
                    ? 'border-red-500/80 bg-red-950/65'
                    : 'border-[#d4a853]/70 bg-[#2a2117]'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-16 w-16 flex-col items-center justify-center rounded-xl border-2 font-display text-2xl font-bold shadow-inner ${
                    state.huntPool.lastDrawn.kind === 'special_fp'
                      ? 'border-sky-300 bg-sky-900/80 text-sky-100'
                      : state.huntPool.lastDrawn.kind === 'special_shadow'
                        ? 'border-red-400 bg-red-900/90 text-amber-200'
                        : 'border-[#c9a050] bg-[#d6c29d] text-[#281b0c]'
                  }`}
                >
                  {state.huntPool.lastDrawn.valueType === 'eye' ? (
                    <EyeOfSauronIcon size={32} />
                  ) : state.huntPool.lastDrawn.valueType === 'die' ? (
                    <span>{state.huntPool.lastShelobRoll ?? 'd6'}</span>
                  ) : (
                    <span>{state.huntPool.lastDrawn.value}</span>
                  )}
                </div>

                <div>
                  <div className="font-cinzel text-base font-bold text-[#f7e7c4]">
                    {state.huntPool.lastDrawn.label}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5 text-xs">
                    {state.huntPool.lastDrawn.reveal && (
                      <span className="inline-flex items-center gap-1 rounded bg-red-900/80 px-2 py-0.5 font-semibold text-red-100">
                        <HuntRevealIcon size={13} /> REVEAL
                      </span>
                    )}
                    {state.huntPool.lastDrawn.stop && (
                      <span className="inline-flex items-center gap-1 rounded bg-orange-900/80 px-2 py-0.5 font-semibold text-orange-100">
                        <HuntStopIcon size={13} /> STOP (Mordor)
                      </span>
                    )}
                    {state.huntPool.lastDrawn.valueType === 'eye' && (
                      <span className="rounded bg-amber-950/80 px-2 py-0.5 text-amber-200">
                        {state.fspInMordor
                          ? lang === 'pt'
                            ? `Dano em Mordor = ${shadowDiceInHuntBox + fpDiceInHuntBox} (todos dados na Hunt Box)`
                            : `Mordor Dmg = ${shadowDiceInHuntBox + fpDiceInHuntBox} (all dice in Hunt Box)`
                          : lang === 'pt'
                            ? `Dano = nº de acertos no Hunt Roll (${state.lastHuntRoll?.totalSuccesses ?? '?'})`
                            : `Dmg = Hunt Roll hits (${state.lastHuntRoll?.totalSuccesses ?? '?'})`}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {state.huntPool.lastDrawn.valueType === 'number' && state.huntPool.lastDrawn.value !== 0 && (
                  <button
                    onClick={() => actions.adjustCorruption(state.huntPool.lastDrawn!.value)}
                    className="rounded-lg border border-orange-400/50 bg-orange-950/70 px-3 py-1.5 text-xs font-bold text-orange-100 hover:bg-orange-900"
                  >
                    {state.huntPool.lastDrawn.value > 0
                      ? `+${state.huntPool.lastDrawn.value} Corruption`
                      : `${state.huntPool.lastDrawn.value} Corruption`}
                  </button>
                )}
                <button
                  onClick={() => actions.permanentlyRemoveTile(state.huntPool.lastDrawn!.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-500/40 bg-slate-900/60 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white"
                  title={lang === 'pt' ? 'Remover permanentemente (ex.: Nenya / Carta)' : 'Permanently remove (e.g. Nenya / Card)'}
                >
                  <Trash2 size={13} />
                  {lang === 'pt' ? 'Remover do Jogo' : 'Remove Permanently'}
                </button>
              </div>
            </div>
          )}

          {/* Special Hunt Tiles (4 Blue FP + 4 Red Shadow) */}
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#b9a585]">
              <span>
                {lang === 'pt'
                  ? `Special Hunt Tiles (${state.fspInMordor ? 'entram direto no Pool' : 'reservadas até entrar em Mordor'})`
                  : `Special Hunt Tiles (${state.fspInMordor ? 'added directly to Pool' : 'staged until entering Mordor'})`}
              </span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <ShieldAlert size={12} /> {state.huntPool.stagedSpecialIds.length} staged
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {SPECIAL_HUNT_TILES.map((tile) => {
                const inBag = state.huntPool.available.some((a) => a.id === tile.id);
                const staged = state.huntPool.stagedSpecialIds.includes(tile.id);
                const drawn = state.huntPool.drawn.some((d) => d.id === tile.id);
                const isFp = tile.kind === 'special_fp';

                return (
                  <button
                    key={tile.id}
                    onClick={() => actions.toggleSpecialTile(tile.id)}
                    disabled={drawn}
                    className={`rounded-lg border px-2 py-1.5 text-left text-[11px] transition ${
                      drawn
                        ? 'border-slate-700/40 bg-slate-950/50 text-slate-500 line-through'
                        : inBag
                          ? isFp
                            ? 'border-sky-400 bg-sky-900/60 text-sky-100'
                            : 'border-red-400 bg-red-900/60 text-red-100'
                          : staged
                            ? 'border-amber-400/75 bg-amber-950/55 text-amber-100'
                            : 'border-[#d4a853]/15 bg-[#15110e] text-[#9b8a71] hover:border-[#d4a853]/45'
                    }`}
                  >
                    <div className="font-bold leading-tight">{tile.label}</div>
                    <div className="mt-0.5 text-[10px] opacity-75">
                      {drawn ? 'Drawn' : inBag ? 'In Pool' : staged ? 'Staged (Mordor)' : 'Set aside'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Drawn History pills */}
          {state.huntPool.drawn.length > 0 && (
            <div className="mt-3 border-t border-[#d4a853]/15 pt-2.5">
              <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#9b8a71]">
                {lang === 'pt' ? `Já sacadas (${state.huntPool.drawn.length}):` : `Already drawn (${state.huntPool.drawn.length}):`}
              </div>
              <div className="flex flex-wrap gap-1">
                {state.huntPool.drawn.map((tile) => (
                  <span
                    key={tile.id}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      tile.kind === 'special_fp'
                        ? 'bg-sky-950 text-sky-200 border border-sky-500/40'
                        : tile.kind === 'special_shadow'
                          ? 'bg-red-950 text-red-200 border border-red-500/40'
                          : 'bg-[#282017] text-[#d6c29d] border border-[#d4a853]/25'
                    }`}
                  >
                    {tile.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
