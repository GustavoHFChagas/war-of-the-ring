import React, { useMemo, useState } from 'react';
import { BookOpen, CheckSquare, Search, Shield, Square } from 'lucide-react';
import {
  OFFICIAL_FAQ_HIGHLIGHTS,
  QUELLER_CHEAT_SHEET_TARGETS,
  QUELLER_GENERAL_RULES,
  QUELLER_GLOSSARY,
  QUELLER_INITIAL_MOVES,
  SETUP_CHECKLIST,
} from '../data/gameData';
import { t } from '../i18n';
import type { GameStore } from '../store/useGameStore';

interface ReferenceCodexProps {
  store: GameStore;
}

type CodexSubTab = 'setup' | 'cheatsheet' | 'glossary' | 'tables' | 'faq';

export const ReferenceCodex: React.FC<ReferenceCodexProps> = ({ store }) => {
  const { state, lang, actions } = store;
  const [subTab, setSubTab] = useState<CodexSubTab>('cheatsheet');
  const [search, setSearch] = useState('');

  const q = search.trim().toLowerCase();

  const filteredGlossary = useMemo(
    () =>
      QUELLER_GLOSSARY.filter(
        (g) =>
          !q ||
          g.term.toLowerCase().includes(q) ||
          g.definition[lang].toLowerCase().includes(q)
      ),
    [q, lang]
  );

  const filteredRules = useMemo(
    () =>
      QUELLER_GENERAL_RULES.filter(
        (r) =>
          !q ||
          r.category[lang].toLowerCase().includes(q) ||
          r.text[lang].toLowerCase().includes(q)
      ),
    [q, lang]
  );

  const completedSetup = SETUP_CHECKLIST.filter((s) => state.setupChecked[s.id]).length;

  return (
    <div className="space-y-5">
      {/* Sub-tab header + Search */}
      <div className="me-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['cheatsheet', { pt: 'Queller Cheat Sheet', en: 'Queller Cheat Sheet' }],
                ['glossary', { pt: 'Glossário & Regras', en: 'Glossary & Rules' }],
                ['setup', { pt: `Setup (${completedSetup}/${SETUP_CHECKLIST.length})`, en: `Setup (${completedSetup}/${SETUP_CHECKLIST.length})` }],
                ['tables', { pt: 'Batalhas & Cercos', en: 'Battles & Sieges' }],
                ['faq', { pt: 'FAQ 2ª Edição', en: '2nd Ed FAQ' }],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setSubTab(id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  subTab === id
                    ? 'border-[#d4a853]/75 bg-gradient-to-r from-[#3f2a12] to-[#2c1c0d] text-[#f8df9d]'
                    : 'border-[#d4a853]/20 bg-[#15110e] text-[#b8a586] hover:border-[#d4a853]/50'
                }`}
              >
                {t(label, lang)}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search size={14} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#9b8a71]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'pt' ? 'Filtrar termos e regras...' : 'Filter terms & rules...'}
              className="w-full rounded-xl border border-[#d4a853]/25 bg-[#120e0b] py-1.5 pr-3 pl-8 text-xs text-[#ebe1cf] placeholder-[#7a6d5a] focus:border-[#d4a853]/70 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 1. QUELLER CHEAT SHEET */}
      {subTab === 'cheatsheet' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="me-card rounded-2xl p-5 lg:col-span-7">
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
              {lang === 'pt' ? 'Queller v3.2 — Targets Iniciais & Value para Exército Mobile' : 'Queller v3.2 — Starting Targets & Value for Mobile Army'}
            </h3>
            <p className="mt-1 text-xs text-[#b8a586]">
              {lang === 'pt'
                ? 'Válido no início da partida (Pág. 4 do Queller 3.2): nenhum Stronghold da Sombra começa sob Threat e nenhum Target começa Exposed.'
                : 'True at game start (Queller 3.2 p. 4): no Shadow Stronghold starts under Threat and no Target starts Exposed.'}
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#d4a853]/25 text-[#d4a853]">
                    <th className="py-2 pr-3">Target</th>
                    <th className="py-2 pr-3">Value</th>
                    <th className="py-2 pr-3">{lang === 'pt' ? 'Mais Próximo Para' : 'Closest For'}</th>
                    <th className="py-2">{lang === 'pt' ? 'Mobile Inicial' : 'Starting Mobile'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d4a853]/10">
                  {QUELLER_CHEAT_SHEET_TARGETS.map((row) => (
                    <tr key={row.target} className="hover:bg-[#1e1712]/60">
                      <td className="py-2.5 pr-3 font-cinzel font-bold text-[#f3e2be]">{row.target}</td>
                      <td className="py-2.5 pr-3 font-mono font-bold text-amber-300">{row.valueForMobile}</td>
                      <td className="py-2.5 pr-3 text-[#cbb898]">{row.closestFor.join(', ')}</td>
                      <td className="py-2.5 font-semibold text-red-300">{row.startingMobileArmy ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="me-card-shadow rounded-2xl p-5 lg:col-span-5">
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-red-200">
              {lang === 'pt' ? 'Formação Inicial de Exércitos Mobile (3 Primeiros Army Dice)' : 'Initial Formation of Mobile Armies (First 3 Army Dice)'}
            </h3>
            <p className="mt-1 text-xs text-red-200/75">
              {lang === 'pt'
                ? 'Assumindo que nenhum movimento de exército via Character dice ocorreu ainda.'
                : 'Assumes no army movement via Character dice has occurred yet.'}
            </p>
            <div className="mt-4 space-y-3">
              {QUELLER_INITIAL_MOVES.map((m) => (
                <div key={m.die} className="rounded-xl border border-red-500/30 bg-[#1a0e0c] p-3 text-xs">
                  <div className="flex items-center justify-between font-bold text-amber-300">
                    <span>Army Die #{m.die}</span>
                    <span className="text-red-200">→ {m.destination}</span>
                  </div>
                  <div className="mt-1 text-[#e6d2aa]">
                    <strong>{lang === 'pt' ? 'Origem:' : 'Sources:'}</strong> {m.sources.join(' + ')}
                  </div>
                  <div className="mt-1 text-[11px] text-emerald-300">{m.mobileResult}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. GLOSSARY & GENERAL RULES */}
      {subTab === 'glossary' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="me-card rounded-2xl p-5">
            <h3 className="mb-3 flex items-center gap-2 font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
              <BookOpen size={16} />
              {lang === 'pt' ? 'Glossário Queller Bot v3.2' : 'Queller Bot v3.2 Glossary'}
            </h3>
            <div className="space-y-3">
              {filteredGlossary.map((g) => (
                <div key={g.term} className="rounded-xl border border-[#d4a853]/18 bg-[#15110e] p-3">
                  <div className="font-cinzel text-xs font-bold text-amber-300">{g.term}</div>
                  <p className="mt-1 font-lore text-sm leading-snug text-[#dbd0bd]">{t(g.definition, lang)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="me-card rounded-2xl p-5">
            <h3 className="mb-3 flex items-center gap-2 font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
              <Shield size={16} />
              {lang === 'pt' ? 'Regras Gerais do Queller Bot' : 'Queller Bot General Rules'}
            </h3>
            <div className="space-y-2.5">
              {filteredRules.map((r) => (
                <div key={r.num} className="rounded-xl border border-[#d4a853]/15 bg-[#15110e] p-3">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    <span>#{r.num}</span>
                    <span>•</span>
                    <span>{t(r.category, lang)}</span>
                  </div>
                  <p className="mt-1 font-lore text-sm leading-snug text-[#dbd0bd]">{t(r.text, lang)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. SETUP CHECKLIST */}
      {subTab === 'setup' && (
        <div className="me-card rounded-2xl p-5">
          <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
            {lang === 'pt' ? 'Checklist de Setup — War of the Ring 2ª Edição' : 'Setup Checklist — War of the Ring 2nd Edition'}
          </h3>
          <div className="mt-4 space-y-2">
            {SETUP_CHECKLIST.map((item) => {
              const checked = Boolean(state.setupChecked[item.id]);
              return (
                <button
                  key={item.id}
                  onClick={() => actions.toggleSetupItem(item.id)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                    checked
                      ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-200/75 line-through'
                      : 'border-[#d4a853]/20 bg-[#15110e] text-[#e7d9bf] hover:border-[#d4a853]/55'
                  }`}
                >
                  {checked ? (
                    <CheckSquare size={18} className="mt-0.5 shrink-0 text-emerald-400" />
                  ) : (
                    <Square size={18} className="mt-0.5 shrink-0 text-[#9b8a71]" />
                  )}
                  <span className="font-lore text-sm leading-snug">{t(item.text, lang)}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. BATTLES, SIEGES & SETTLEMENTS TABLES */}
      {subTab === 'tables' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="me-card rounded-2xl p-5">
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
              {lang === 'pt' ? 'Tabela de Assentamentos & Fortificações' : 'Settlements & Fortifications Table'}
            </h3>
            <div className="mt-3 overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#d4a853]/25 text-[#d4a853]">
                    <th className="py-2 pr-2">{lang === 'pt' ? 'Tipo' : 'Type'}</th>
                    <th className="py-2 pr-2">VP</th>
                    <th className="py-2 pr-2">{lang === 'pt' ? 'Recruta?' : 'Recruit?'}</th>
                    <th className="py-2">{lang === 'pt' ? 'Efeito em Combate' : 'Battle Effect'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d4a853]/10 text-[#dfd2ba]">
                  <tr>
                    <td className="py-2.5 pr-2 font-bold">Stronghold</td>
                    <td className="py-2.5 pr-2 font-mono">2</td>
                    <td className="py-2.5 pr-2">Sim*</td>
                    <td className="py-2.5">
                      {lang === 'pt'
                        ? 'Defensor pode recuar p/ Cerco (limite 5). Precisa 6 p/ acertar; 1 rodada (atacante rebaixa 1 Elite p/ estender).'
                        : 'Defender may Retreat into Siege (cap 5). Hit on 6; lasts 1 round (attacker downgrades 1 Elite to extend).'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-2 font-bold">City</td>
                    <td className="py-2.5 pr-2 font-mono">1</td>
                    <td className="py-2.5 pr-2">Sim</td>
                    <td className="py-2.5">
                      {lang === 'pt'
                        ? 'Precisa 6 p/ acertar o Defensor na 1ª rodada. Cura -1 Corruption e ativa Nação.'
                        : 'Need 6 to hit Defender on Round 1. Heals -1 Corruption and activates Nation.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-2 font-bold">Fortification</td>
                    <td className="py-2.5 pr-2 font-mono">0</td>
                    <td className="py-2.5 pr-2">Não</td>
                    <td className="py-2.5">
                      {lang === 'pt' ? 'Precisa 6 p/ acertar o Defensor na 1ª rodada.' : 'Need 6 to hit Defender on Round 1.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-2 font-bold">Town</td>
                    <td className="py-2.5 pr-2 font-mono">0</td>
                    <td className="py-2.5 pr-2">Sim</td>
                    <td className="py-2.5">{lang === 'pt' ? 'Sem bônus defensivo.' : 'No defensive bonus.'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="me-card rounded-2xl p-5">
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f3d285]">
              {lang === 'pt' ? 'Limites, Baixas & Recrutamento' : 'Stacking, Casualties & Recruiting'}
            </h3>
            <ul className="mt-3 space-y-2 font-lore text-sm leading-snug text-[#dcd0bc]">
              <li>
                <strong className="text-amber-300">{lang === 'pt' ? 'Empilhamento:' : 'Stacking:'}</strong>{' '}
                {lang === 'pt' ? 'Máximo 10 unidades de exército por região; 5 dentro de Stronghold cercado.' : 'Max 10 army units per region; 5 inside a besieged Stronghold.'}
              </li>
              <li>
                <strong className="text-amber-300">{lang === 'pt' ? 'Baixas FP vs Sombra:' : 'FP vs Shadow Casualties:'}</strong>{' '}
                {lang === 'pt'
                  ? 'Unidades FP eliminadas saem permanentemente do jogo (Regulares mortos podem ser reusados apenas ao rebaixar Elite → Regular). Unidades Sombra e Nazgûl voltam para reserva de reforços!'
                  : 'Eliminated FP units are removed from the game (dead Regulars may still substitute when downgrading Elite → Regular). Shadow units & Nazgûl return to reinforcement pool!'}
              </li>
              <li>
                <strong className="text-amber-300">{lang === 'pt' ? 'Recrutamento (Muster Die):' : 'Recruiting (Muster Die):'}</strong>{' '}
                {lang === 'pt'
                  ? 'Apenas Nações At War: 1 Elite OU 2 Regulares OU 2 Líderes/Nazgûl OU 1 Líder + 1 Regular (máx. 1 figura por assentamento livre). Cartas de Evento podem recrutar mesmo sob cerco ou fora de At War!'
                  : 'At War Nations only: 1 Elite OR 2 Regulars OR 2 Leaders/Nazgûl OR 1 Leader + 1 Regular (max 1 figure per free settlement). Event cards may recruit even under siege or not At War!'}
              </li>
              <li>
                <strong className="text-amber-300">{lang === 'pt' ? 'Sortie (Saída do Cerco):' : 'Sortie:'}</strong>{' '}
                {lang === 'pt'
                  ? 'Unidades cercadas podem atacar quem cerca em batalha de campo (acerto em 5+ para ambos). Personagens não podem ficar sozinhos no Stronghold.'
                  : 'Besieged units may attack besiegers as a Field Battle (hits on 5+ for both). Characters cannot be left alone inside.'}
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* 5. OFFICIAL 2ND ED FAQ */}
      {subTab === 'faq' && (
        <div className="grid gap-4 md:grid-cols-2">
          {OFFICIAL_FAQ_HIGHLIGHTS.map((item, idx) => (
            <div key={idx} className="me-card rounded-2xl p-4">
              <h4 className="font-cinzel text-sm font-bold text-[#f3d285]">{t(item.title, lang)}</h4>
              <p className="mt-1.5 font-lore text-sm leading-relaxed text-[#dbd0bd]">{t(item.text, lang)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
