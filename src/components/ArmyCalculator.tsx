import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Dices, Minus, Plus, Shield, Swords } from 'lucide-react';
import {
  evaluateQuellerMatchup,
  type ArmyForceInput,
  type TerrainDefenseType,
} from '../engine/armyValue';
import { rollCombatDice, type CombatRollResult } from '../engine/diceEngine';
import { t } from '../i18n';
import { CombatSwordsIcon } from '../icons/LotrIcons';
import type { GameStore } from '../store/useGameStore';

interface ArmyCalculatorProps {
  store: GameStore;
}

interface PresetScenario {
  label: string;
  shadow: ArmyForceInput;
  fp: ArmyForceInput;
}

const PRESETS: PresetScenario[] = [
  {
    label: 'Dol Guldur (13) vs Lórien (13)',
    shadow: { regulars: 5, elites: 1, leaders: 1, captainsOrMinionsLeadership: 0, captainsOfTheWest: 0, isActiveNation: true, terrain: 'open' },
    fp: { regulars: 1, elites: 2, leaders: 1, captainsOrMinionsLeadership: 0, captainsOfTheWest: 0, isActiveNation: true, terrain: 'stronghold' },
  },
  {
    label: "Orthanc (11) vs Helm's Deep (3)",
    shadow: { regulars: 4, elites: 1, leaders: 1, captainsOrMinionsLeadership: 0, captainsOfTheWest: 0, isActiveNation: true, terrain: 'open' },
    fp: { regulars: 1, elites: 0, leaders: 0, captainsOrMinionsLeadership: 0, captainsOfTheWest: 0, isActiveNation: false, terrain: 'stronghold' },
  },
  {
    label: 'Mordor vs Minas Tirith (15)',
    shadow: { regulars: 6, elites: 2, leaders: 2, captainsOrMinionsLeadership: 0, captainsOfTheWest: 0, isActiveNation: true, terrain: 'open' },
    fp: { regulars: 3, elites: 1, leaders: 1, captainsOrMinionsLeadership: 0, captainsOfTheWest: 0, isActiveNation: false, terrain: 'stronghold' },
  },
  {
    label: 'Gundabad vs Rivendell (10)',
    shadow: { regulars: 4, elites: 1, leaders: 0, captainsOrMinionsLeadership: 0, captainsOfTheWest: 0, isActiveNation: true, terrain: 'open' },
    fp: { regulars: 0, elites: 2, leaders: 1, captainsOrMinionsLeadership: 0, captainsOfTheWest: 0, isActiveNation: true, terrain: 'stronghold' },
  },
];

const Stepper: React.FC<{ label: string; value: number; max?: number; onChange: (v: number) => void }> = ({
  label,
  value,
  max = 10,
  onChange,
}) => (
  <div className="flex items-center justify-between gap-2 text-xs">
    <span className="text-[#d6c4a6]">{label}</span>
    <div className="flex items-center gap-1.5">
      <button
        onClick={() => onChange(Math.max(0, value - 1))}
        className="rounded border border-[#d4a853]/25 bg-[#1a1410] p-1 text-[#d9c7a8] hover:border-[#d4a853]/60"
      >
        <Minus size={12} />
      </button>
      <span className="w-6 text-center font-mono font-bold text-[#f4e2bc]">{value}</span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        className="rounded border border-[#d4a853]/25 bg-[#1a1410] p-1 text-[#d9c7a8] hover:border-[#d4a853]/60"
      >
        <Plus size={12} />
      </button>
    </div>
  </div>
);

export const ArmyCalculator: React.FC<ArmyCalculatorProps> = ({ store }) => {
  const { lang } = store;

  const [shadow, setShadow] = useState<ArmyForceInput>(PRESETS[0].shadow);
  const [fp, setFp] = useState<ArmyForceInput>(PRESETS[0].fp);
  const [createsThreatIfMoves, setCreatesThreatIfMoves] = useState(false);
  const [fpWithin2OfShadowSH, setFpWithin2OfShadowSH] = useState(false);
  const [fpIsGarrison, setFpIsGarrison] = useState(true);

  // Quick Combat Roller state
  const [combatRoll, setCombatRoll] = useState<{ shadow: CombatRollResult; fp: CombatRollResult } | null>(null);

  const evalResult = useMemo(
    () =>
      evaluateQuellerMatchup(shadow, fp, {
        createsThreatIfMoves,
        fpWithin2OfShadowStronghold: fpWithin2OfShadowSH,
        fpIsGarrison,
      }),
    [shadow, fp, createsThreatIfMoves, fpWithin2OfShadowSH, fpIsGarrison]
  );

  const applyPreset = (p: PresetScenario) => {
    setShadow({ ...p.shadow });
    setFp({ ...p.fp });
    setCombatRoll(null);
  };

  const handleRollBattle = () => {
    const shHitOn = fp.terrain === 'stronghold' || fp.terrain === 'city_or_fort' ? 6 : 5;
    const fpHitOn = shadow.terrain === 'stronghold' || shadow.terrain === 'city_or_fort' ? 6 : 5;
    setCombatRoll({
      shadow: rollCombatDice(evalResult.shadow.combatDice, shHitOn, evalResult.shadow.effectiveLeadership),
      fp: rollCombatDice(evalResult.freePeoples.combatDice, fpHitOn, evalResult.freePeoples.effectiveLeadership),
    });
  };

  return (
    <div className="space-y-5">
      {/* Header + Presets */}
      <div className="me-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CombatSwordsIcon size={22} className="text-[#f3d285]" />
            <div>
              <h2 className="font-cinzel text-base font-bold uppercase tracking-wider text-[#f3d285]">
                {lang === 'pt' ? 'Calculadora Queller v3.2 — Value, Mobile, Aggressive & Threat' : 'Queller v3.2 Calculator — Value, Mobile, Aggressive & Threat'}
              </h2>
              <p className="text-xs text-[#b8a586]">
                {lang === 'pt'
                  ? 'Aplica exatamente a fórmula da pág. 2 do Queller 3.2 (incluindo ×1.5 em Stronghold apenas nos 5 mais fortes, teto 5 dados/liderança e exclusão de Saruman p/ Mobile).'
                  : 'Implements the exact Queller 3.2 formula (including ×1.5 Stronghold on top 5 units only, 5-die/leadership caps, and Saruman exclusion for Mobile).'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="self-center text-[11px] font-semibold uppercase tracking-wider text-[#9b8a71]">
            {lang === 'pt' ? 'Presets Iniciais:' : 'Cheat Sheet Presets:'}
          </span>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => applyPreset(p)}
              className="rounded-lg border border-[#d4a853]/30 bg-[#1a1410] px-2.5 py-1 text-xs font-medium text-[#e6d2aa] transition hover:border-[#d4a853]/70 hover:bg-[#271d15]"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* LIVE VERDICT BANNER */}
      <div
        className={`rounded-2xl border-2 p-4 sm:p-5 ${
          evalResult.isThreatToShadowStronghold
            ? 'border-orange-400/80 bg-orange-950/55'
            : evalResult.isAggressive
              ? 'border-red-500/70 bg-red-950/50'
              : 'border-sky-500/55 bg-sky-950/40'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-cinzel text-xs font-bold uppercase ${
                evalResult.isAggressive
                  ? 'border-red-400 bg-red-900/80 text-red-100'
                  : 'border-slate-400/40 bg-slate-900/70 text-slate-300'
              }`}
            >
              <Swords size={14} />
              {evalResult.isAggressive ? 'AGGRESSIVE' : 'PASSIVE'}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-cinzel text-xs font-bold uppercase ${
                evalResult.isMobileAgainstTarget
                  ? 'border-amber-400 bg-amber-900/80 text-amber-100'
                  : 'border-slate-500/40 bg-slate-900/70 text-slate-400'
              }`}
            >
              <CheckCircle2 size={14} />
              {evalResult.isMobileAgainstTarget ? 'MOBILE' : 'NOT MOBILE'}
            </span>

            {evalResult.isThreatToShadowStronghold && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-300 bg-orange-800/90 px-3 py-1 font-cinzel text-xs font-bold uppercase text-white animate-ember">
                <AlertTriangle size={14} />
                THREAT!
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 font-mono text-lg font-bold">
            <span className="text-red-200">
              Shadow: <strong className="text-2xl text-white">{evalResult.shadow.finalValue}</strong>
            </span>
            <span className="text-[#8a7a62]">vs</span>
            <span className="text-sky-200">
              FP: <strong className="text-2xl text-white">{evalResult.freePeoples.finalValue}</strong>
            </span>
          </div>
        </div>

        <p className="mt-2 font-lore text-sm font-medium text-[#f1e4c9]">{t(evalResult.reason, lang)}</p>
      </div>

      {/* SIDE-BY-SIDE ARMY BUILDERS */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* SHADOW ARMY */}
        <div className="me-card-shadow rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-red-500/25 pb-2">
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-red-200">
              {lang === 'pt' ? 'Exército da Sombra' : 'Shadow Army'}
            </h3>
            <span className="font-mono text-sm font-bold text-red-100">
              Value = {evalResult.shadow.finalValue}
            </span>
          </div>

          <Stepper label={lang === 'pt' ? 'Unidades Regulares (1 HP)' : 'Regular Units (1 HP)'} value={shadow.regulars} onChange={(v) => setShadow({ ...shadow, regulars: v })} />
          <Stepper label={lang === 'pt' ? 'Unidades Elite (2 HP)' : 'Elite Units (2 HP)'} value={shadow.elites} onChange={(v) => setShadow({ ...shadow, elites: v })} />
          <Stepper label={lang === 'pt' ? 'Nazgûl / Líderes (1 Lead)' : 'Nazgûl / Leaders (1 Lead)'} value={shadow.leaders} max={8} onChange={(v) => setShadow({ ...shadow, leaders: v })} />
          <Stepper label={lang === 'pt' ? 'Liderança de Minions (WK=2, Boca=2, Saruman=1)' : 'Minion Leadership (WK=2, Mouth=2, Saruman=1)'} value={shadow.captainsOrMinionsLeadership} max={5} onChange={(v) => setShadow({ ...shadow, captainsOrMinionsLeadership: v })} />

          <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-red-100">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={Boolean(shadow.hasWitchKing)} onChange={(e) => setShadow({ ...shadow, hasWitchKing: e.target.checked })} className="accent-red-500" />
              Witch-king
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={Boolean(shadow.includesSaruman)} onChange={(e) => setShadow({ ...shadow, includesSaruman: e.target.checked })} className="accent-red-500" />
              Saruman (excl. Mobile)
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={Boolean(shadow.isSortie)} onChange={(e) => setShadow({ ...shadow, isSortie: e.target.checked })} className="accent-red-500" />
              Sortie (×0.5)
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={createsThreatIfMoves} onChange={(e) => setCreatesThreatIfMoves(e.target.checked)} className="accent-amber-500" />
              {lang === 'pt' ? 'Mover cria Threat?' : 'Move creates Threat?'}
            </label>
          </div>

          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wider text-red-300/80">
              {lang === 'pt' ? 'Terreno de Defesa da Sombra:' : 'Shadow Defense Terrain:'}
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {(['open', 'city_or_fort', 'stronghold'] as TerrainDefenseType[]).map((ter) => (
                <button
                  key={ter}
                  onClick={() => setShadow({ ...shadow, terrain: ter })}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold ${
                    shadow.terrain === ter
                      ? 'border-red-400 bg-red-900/75 text-white'
                      : 'border-red-500/20 bg-[#170c0b] text-red-200/70'
                  }`}
                >
                  {ter === 'open' ? 'Open' : ter === 'city_or_fort' ? 'City/Fort (+1)' : 'Stronghold (×1.5)'}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-red-500/20 bg-[#140b0a] p-2.5 font-mono text-[11px] text-red-200/85">
            Units: {evalResult.shadow.totalUnits} • HP: {evalResult.shadow.totalHp} • Dice: {evalResult.shadow.combatDice} • Lead: {evalResult.shadow.effectiveLeadership}
          </div>
        </div>

        {/* FREE PEOPLES ARMY */}
        <div className="me-card-fp rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-sky-400/25 pb-2">
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-sky-200">
              {lang === 'pt' ? 'Exército dos Povos Livres (Alvo / Ameaça)' : 'Free Peoples Army (Target / Threat)'}
            </h3>
            <span className="font-mono text-sm font-bold text-sky-100">
              Value = {evalResult.freePeoples.finalValue}
            </span>
          </div>

          <Stepper label={lang === 'pt' ? 'Unidades Regulares (1 HP)' : 'Regular Units (1 HP)'} value={fp.regulars} onChange={(v) => setFp({ ...fp, regulars: v })} />
          <Stepper label={lang === 'pt' ? 'Unidades Elite (2 HP)' : 'Elite Units (2 HP)'} value={fp.elites} onChange={(v) => setFp({ ...fp, elites: v })} />
          <Stepper label={lang === 'pt' ? 'Líderes (1 Lead)' : 'Leaders (1 Lead)'} value={fp.leaders} max={6} onChange={(v) => setFp({ ...fp, leaders: v })} />
          <Stepper label={lang === 'pt' ? 'Liderança de Companions (Aragorn=2, outros=1)' : 'Companion Leadership (Aragorn=2, others=1)'} value={fp.captainsOrMinionsLeadership} max={6} onChange={(v) => setFp({ ...fp, captainsOrMinionsLeadership: v })} />
          <Stepper label={lang === 'pt' ? 'Captains of the West (Gandalf/Aragorn/Boromir)' : 'Captains of the West (Gandalf/Aragorn/Boromir)'} value={fp.captainsOfTheWest} max={3} onChange={(v) => setFp({ ...fp, captainsOfTheWest: v })} />

          <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-sky-100">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={fp.isActiveNation ?? true} onChange={(e) => setFp({ ...fp, isActiveNation: e.target.checked })} className="accent-sky-400" />
              {lang === 'pt' ? 'Nação FP Ativa?' : 'FP Nation Active?'}
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={fpWithin2OfShadowSH} onChange={(e) => setFpWithin2OfShadowSH(e.target.checked)} className="accent-orange-400" />
              {lang === 'pt' ? '≤ 2 de Shadow SH?' : '≤ 2 of Shadow SH?'}
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={fpIsGarrison} onChange={(e) => setFpIsGarrison(e.target.checked)} className="accent-sky-400" />
              {lang === 'pt' ? 'É Garrison FP?' : 'Is FP Garrison?'}
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={Boolean(fp.isSortie)} onChange={(e) => setFp({ ...fp, isSortie: e.target.checked })} className="accent-sky-400" />
              Sortie (×0.5)
            </label>
          </div>

          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wider text-sky-300/80">
              {lang === 'pt' ? 'Terreno de Defesa dos Povos Livres:' : 'Free Peoples Defense Terrain:'}
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {(['open', 'city_or_fort', 'stronghold'] as TerrainDefenseType[]).map((ter) => (
                <button
                  key={ter}
                  onClick={() => setFp({ ...fp, terrain: ter })}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold ${
                    fp.terrain === ter
                      ? 'border-sky-400 bg-sky-900/75 text-white'
                      : 'border-sky-500/20 bg-[#0c141f] text-sky-200/70'
                  }`}
                >
                  {ter === 'open' ? 'Open' : ter === 'city_or_fort' ? 'City/Fort (+1)' : 'Stronghold (×1.5)'}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-sky-500/20 bg-[#0b131d] p-2.5 font-mono text-[11px] text-sky-200/85">
            Units: {evalResult.freePeoples.totalUnits} • HP: {evalResult.freePeoples.totalHp} • Dice: {evalResult.freePeoples.combatDice} • Lead: {evalResult.freePeoples.effectiveLeadership}
          </div>
        </div>
      </div>

      {/* BONUS: QUICK 1-CLICK COMBAT ROUND ROLLER */}
      <div className="me-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-[#d4a853]" />
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
              {lang === 'pt' ? 'Simulador Rápido de Rodada de Combate' : 'Quick Combat Round Roller'}
            </h3>
          </div>
          <button
            onClick={handleRollBattle}
            className="inline-flex items-center gap-2 rounded-xl border border-[#d4a853]/65 bg-gradient-to-r from-[#855a18] to-[#b5812c] px-4 py-2 text-xs font-bold text-[#140e08] shadow hover:brightness-110"
          >
            <Dices size={15} />
            {lang === 'pt' ? 'Rolar Combate + Re-rolls de Liderança' : 'Roll Combat + Leadership Re-rolls'}
          </button>
        </div>

        {combatRoll && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-red-500/35 bg-red-950/35 p-3 text-xs">
              <div className="font-bold text-red-200">
                Shadow → <span className="text-base text-white">{combatRoll.shadow.totalHits} hit(s)</span>
              </div>
              <div className="mt-1 font-mono text-red-100/80">
                Rolls: [{combatRoll.shadow.dice.join(', ')}] ({combatRoll.shadow.hits})
                {combatRoll.shadow.rerollDice && combatRoll.shadow.rerollDice.length > 0 && (
                  <> • Re-rolls: [{combatRoll.shadow.rerollDice.join(', ')}] (+{combatRoll.shadow.rerollHits})</>
                )}
              </div>
            </div>
            <div className="rounded-xl border border-sky-500/35 bg-sky-950/35 p-3 text-xs">
              <div className="font-bold text-sky-200">
                Free Peoples → <span className="text-base text-white">{combatRoll.fp.totalHits} hit(s)</span>
              </div>
              <div className="mt-1 font-mono text-sky-100/80">
                Rolls: [{combatRoll.fp.dice.join(', ')}] ({combatRoll.fp.hits})
                {combatRoll.fp.rerollDice && combatRoll.fp.rerollDice.length > 0 && (
                  <> • Re-rolls: [{combatRoll.fp.rerollDice.join(', ')}] (+{combatRoll.fp.rerollHits})</>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
