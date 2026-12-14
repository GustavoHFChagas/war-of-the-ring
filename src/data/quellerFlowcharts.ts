import type { LocalizedText } from '../i18n';

export type QuellerChartId =
  | 'corr_p1_4'
  | 'corr_p5'
  | 'mil_p1_4'
  | 'mil_p5'
  | 'character'
  | 'army'
  | 'muster'
  | 'event'
  | 'battle'
  | 'faction';

export type QuellerNodeType = 'start' | 'decision' | 'action' | 'step' | 'priority' | 'jump';

export interface QuellerOption {
  label: LocalizedText;
  nextId: string;
  tone?: 'yes' | 'no' | 'primary' | 'secondary' | 'warning';
}

export interface QuellerNode {
  id: string;
  chart: QuellerChartId;
  type: QuellerNodeType;
  title: LocalizedText;
  body?: LocalizedText;
  priorityItems?: LocalizedText[];
  ringRecommended?: boolean; // Bold text on Phase 5 charts: use Elven Ring if required die unavailable
  womeOnly?: boolean;
  dieHint?: 'character' | 'army' | 'muster' | 'event' | 'faction' | 'any';
  options?: QuellerOption[];
  isTerminal?: boolean;
  /** Optional hint key evaluated dynamically against live game state */
  autoHintKey?:
    | 'corr_switch_to_mil'
    | 'mil_switch_to_corr'
    | 'corr_hunt_alloc'
    | 'mil_hunt_alloc'
    | 'fsp_on_mordor_or_revealed'
    | 'wk_in_play'
    | 'minion_eligible_or_southrons'
    | 'shadow_hand_over_6'
    | 'fp_has_wotw_no_minions';
}

export interface QuellerEntryPoint {
  id: string;
  chart: QuellerChartId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  womeOnly?: boolean;
}

export const QUELLER_ENTRY_POINTS: QuellerEntryPoint[] = [
  {
    id: 'corr_p1_start',
    chart: 'corr_p1_4',
    label: { pt: 'Corrupção: Fases 1–4', en: 'Corruption: Phases 1–4' },
    shortLabel: { pt: 'Corr 1–4', en: 'Corr 1–4' },
  },
  {
    id: 'corr_p5_start',
    chart: 'corr_p5',
    label: { pt: 'Corrupção: Fase 5 (Ação)', en: 'Corruption: Phase 5 (Action)' },
    shortLabel: { pt: 'Corr F5', en: 'Corr P5' },
  },
  {
    id: 'mil_p1_start',
    chart: 'mil_p1_4',
    label: { pt: 'Militar: Fases 1–4', en: 'Military: Phases 1–4' },
    shortLabel: { pt: 'Mil 1–4', en: 'Mil 1–4' },
  },
  {
    id: 'mil_p5_start',
    chart: 'mil_p5',
    label: { pt: 'Militar: Fase 5 (Ação)', en: 'Military: Phase 5 (Action)' },
    shortLabel: { pt: 'Mil F5', en: 'Mil P5' },
  },
  {
    id: 'char_start',
    chart: 'character',
    label: { pt: 'Dado: Character', en: 'Die: Character' },
    shortLabel: { pt: 'Character', en: 'Character' },
  },
  {
    id: 'army_start',
    chart: 'army',
    label: { pt: 'Dado: Army', en: 'Die: Army' },
    shortLabel: { pt: 'Army', en: 'Army' },
  },
  {
    id: 'muster_start',
    chart: 'muster',
    label: { pt: 'Dado: Muster', en: 'Die: Muster' },
    shortLabel: { pt: 'Muster', en: 'Muster' },
  },
  {
    id: 'event_start',
    chart: 'event',
    label: { pt: 'Dado: Event', en: 'Die: Event' },
    shortLabel: { pt: 'Event', en: 'Event' },
  },
  {
    id: 'battle_start',
    chart: 'battle',
    label: { pt: 'Batalha (Battle)', en: 'Battle Resolver' },
    shortLabel: { pt: 'Battle', en: 'Battle' },
  },
  {
    id: 'faction_play_start',
    chart: 'faction',
    label: { pt: 'WoME: Facções', en: 'WoME: Factions' },
    shortLabel: { pt: 'Factions', en: 'Factions' },
    womeOnly: true,
  },
];

/**
 * Complete Queller Bot v3.2 Flowchart Graph (all 10 charts from Queller_Bot_for_War_of_the_Ring_3.2.pdf)
 */
export const QUELLER_NODES: Record<string, QuellerNode> = {
  // =========================================================================
  // 1. CORRUPTION STRATEGY — PHASES 1–4 (Page 5)
  // =========================================================================
  corr_p1_start: {
    id: 'corr_p1_start',
    chart: 'corr_p1_4',
    type: 'step',
    title: { pt: 'Corrupção — Fase 1: Recuperar & Comprar', en: 'Corruption — Phase 1: Recover & Draw' },
    body: {
      pt: 'Recupere todos os Action Dice da Sombra (ajuste por Minions) e compre 1 carta Character e 1 carta Strategy (e Faction Event se jogar WoME).',
      en: 'Recover all Shadow Action Dice (adjust for Minions) and draw 1 Character + 1 Strategy Event card (plus Faction Event if using WoME).',
    },
    options: [{ label: { pt: 'Verificar limite de mão', en: 'Check hand limit' }, nextId: 'corr_p1_hand6', tone: 'primary' }],
  },
  corr_p1_hand6: {
    id: 'corr_p1_hand6',
    chart: 'corr_p1_4',
    type: 'decision',
    title: { pt: 'Mais de 6 Event Cards na mão da Sombra?', en: 'More than 6 Event cards in Shadow hand?' },
    autoHintKey: 'shadow_hand_over_6',
    options: [
      { label: { pt: 'Sim (> 6 cartas)', en: 'Yes (> 6 cards)' }, nextId: 'corr_p1_more_than_1_strat', tone: 'yes' },
      { label: { pt: 'Não (≤ 6 cartas)', en: 'No (≤ 6 cards)' }, nextId: 'corr_p1_wome_hand', tone: 'no' },
    ],
  },
  corr_p1_more_than_1_strat: {
    id: 'corr_p1_more_than_1_strat',
    chart: 'corr_p1_4',
    type: 'decision',
    title: { pt: 'A Sombra tem mais de 1 Strategy Card na mão?', en: 'Holding more than 1 Strategy card?' },
    options: [
      { label: { pt: 'Sim (> 1 Strategy)', en: 'Yes (> 1 Strategy)' }, nextId: 'corr_p1_discard_strat', tone: 'yes' },
      { label: { pt: 'Não (0 ou 1 Strategy)', en: 'No (0 or 1 Strategy)' }, nextId: 'corr_p1_discard_char', tone: 'no' },
    ],
  },
  corr_p1_discard_strat: {
    id: 'corr_p1_discard_strat',
    chart: 'corr_p1_4',
    type: 'priority',
    title: { pt: 'Descarte excedente — Prioridade (Corrupção, >1 Strategy)', en: 'Discard Priority (Corruption, >1 Strategy)' },
    priorityItems: [
      { pt: 'Não usa o termo "Fellowship revealed"', en: 'Doesn’t use the term "Fellowship revealed"' },
      { pt: 'Não coloca uma Hunt Tile no pool', en: 'Doesn’t place a Hunt tile' },
      { pt: 'Strategy card', en: 'Strategy card' },
      { pt: 'Character card', en: 'Character card' },
      { pt: 'Ordem decrescente de iniciativa (número maior primeiro)', en: 'Descending order of initiative (highest number first)' },
    ],
    options: [{ label: { pt: 'Descartado → Continuar', en: 'Discarded → Continue' }, nextId: 'corr_p1_wome_hand', tone: 'primary' }],
  },
  corr_p1_discard_char: {
    id: 'corr_p1_discard_char',
    chart: 'corr_p1_4',
    type: 'priority',
    title: { pt: 'Descarte excedente — Prioridade (Corrupção, ≤1 Strategy)', en: 'Discard Priority (Corruption, ≤1 Strategy)' },
    priorityItems: [
      { pt: 'Não usa o termo "Fellowship revealed"', en: 'Doesn’t use the term "Fellowship revealed"' },
      { pt: 'Não coloca uma Hunt Tile no pool', en: 'Doesn’t place a Hunt tile' },
      { pt: 'Character card', en: 'Character card' },
      { pt: 'Strategy card', en: 'Strategy card' },
      { pt: 'Ordem decrescente de iniciativa', en: 'Descending order of initiative' },
    ],
    options: [{ label: { pt: 'Descartado → Continuar', en: 'Discarded → Continue' }, nextId: 'corr_p1_wome_hand', tone: 'primary' }],
  },
  corr_p1_wome_hand: {
    id: 'corr_p1_wome_hand',
    chart: 'corr_p1_4',
    type: 'decision',
    womeOnly: true,
    title: { pt: '[WoME] Mais de 4 Faction Event cards na mão?', en: '[WoME] More than 4 Faction Event cards in hand?' },
    body: {
      pt: 'Se não estiver usando Warriors of Middle-Earth (WoME), clique em Não.',
      en: 'If not playing with Warriors of Middle-Earth (WoME), select No.',
    },
    options: [
      { label: { pt: 'Sim (> 4 Faction)', en: 'Yes (> 4 Faction)' }, nextId: 'corr_p1_wome_discard', tone: 'yes' },
      { label: { pt: 'Não / Sem WoME', en: 'No / No WoME' }, nextId: 'corr_p2_check', tone: 'no' },
    ],
  },
  corr_p1_wome_discard: {
    id: 'corr_p1_wome_discard',
    chart: 'corr_p1_4',
    type: 'priority',
    womeOnly: true,
    title: { pt: '[WoME] Descarte de Faction Event Cards', en: '[WoME] Faction Event Discard Priority' },
    priorityItems: [
      { pt: 'Sem ícone de facção', en: 'No faction picture' },
      { pt: 'Facção não está em jogo', en: 'Faction not in play' },
      { pt: 'Carta não Preferred (sem Character)', en: 'Not preferred card' },
      { pt: 'Não usa o termo "Fellowship revealed"', en: 'Doesn’t use the term "Fellowship revealed"' },
      { pt: 'Não coloca Hunt tile', en: 'Doesn’t place a tile' },
    ],
    options: [{ label: { pt: 'Ir para Fase 2', en: 'Go to Phase 2' }, nextId: 'corr_p2_check', tone: 'primary' }],
  },
  corr_p2_check: {
    id: 'corr_p2_check',
    chart: 'corr_p1_4',
    type: 'decision',
    title: { pt: 'Fase 2: Pontos de Corrupção < Pontos de Vitória (VP) da Sombra?', en: 'Phase 2: Corruption points lower than Shadow Victory Points?' },
    autoHintKey: 'corr_switch_to_mil',
    options: [
      { label: { pt: 'Sim → Trocar para Military (Fase 3)', en: 'Yes → Switch to Military (Phase 3)' }, nextId: 'mil_p3_start', tone: 'warning' },
      { label: { pt: 'Não → Manter Corrupção (Fase 3)', en: 'No → Stay Corruption (Phase 3)' }, nextId: 'corr_p3_start', tone: 'no' },
    ],
  },
  corr_p3_start: {
    id: 'corr_p3_start',
    chart: 'corr_p1_4',
    type: 'decision',
    title: { pt: 'Fase 3 (Hunt): Sociedade em Rivendell (início) e Progresso = 0?', en: 'Phase 3 (Hunt): Fellowship at starting location and Progress = 0?' },
    autoHintKey: 'corr_hunt_alloc',
    options: [
      { label: { pt: 'Sim → Rolar 1 dado (1-3: 0 dados / 4-6: 1 dado)', en: 'Yes → Roll a die (1-3: 0 dice / 4-6: 1 die)' }, nextId: 'corr_p3_alloc_roll', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'corr_p3_mordor', tone: 'no' },
    ],
  },
  corr_p3_alloc_roll: {
    id: 'corr_p3_alloc_roll',
    chart: 'corr_p1_4',
    type: 'step',
    title: { pt: 'Alocação Inicial: Role 1d6', en: 'Starting Allocation: Roll 1d6' },
    body: {
      pt: 'Resultado 1–3: aloque 0 dados na Hunt Box (respeite mín. 1 se FP colocou dado no turno anterior). Resultado 4–6: aloque 1 dado.',
      en: 'Roll 1–3: assign 0 dice to Hunt Box (min 1 if FP placed a die last turn). Roll 4–6: assign 1 die.',
    },
    options: [{ label: { pt: 'Ir para Fase 4 (Rolagem)', en: 'Go to Phase 4 (Action Roll)' }, nextId: 'corr_p4_roll', tone: 'primary' }],
  },
  corr_p3_mordor: {
    id: 'corr_p3_mordor',
    chart: 'corr_p1_4',
    type: 'decision',
    title: { pt: 'A Sociedade está na Trilha de Mordor?', en: 'Is the Fellowship on the Mordor Track?' },
    options: [
      { label: { pt: 'Sim → Aloque o MÁXIMO de dados permitido na Hunt Box', en: 'Yes → Assign MAXIMUM allowed dice to Hunt Box' }, nextId: 'corr_p4_roll', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'corr_p3_win_or_7', tone: 'no' },
    ],
  },
  corr_p3_win_or_7: {
    id: 'corr_p3_win_or_7',
    chart: 'corr_p1_4',
    type: 'decision',
    title: { pt: 'Exército Mobile adjacente a Target que venceria o jogo OU Sombra tem só 7 dados?', en: 'Mobile army adjacent to game-winning Target OR Shadow only has 7 dice?' },
    options: [
      { label: { pt: 'Sim → Aloque 1 dado na Hunt Box', en: 'Yes → Assign 1 die to Hunt Box' }, nextId: 'corr_p4_roll', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'corr_p3_prog4', tone: 'no' },
    ],
  },
  corr_p3_prog4: {
    id: 'corr_p3_prog4',
    chart: 'corr_p1_4',
    type: 'decision',
    title: { pt: 'Progresso da Sociedade > 4?', en: 'Fellowship Progress counter > 4?' },
    options: [
      { label: { pt: 'Sim → Aloque 2 dados na Hunt Box', en: 'Yes → Assign 2 dice to Hunt Box' }, nextId: 'corr_p4_roll', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'corr_p3_stronghold_route', tone: 'no' },
    ],
  },
  corr_p3_stronghold_route: {
    id: 'corr_p3_stronghold_route',
    chart: 'corr_p1_4',
    type: 'decision',
    title: {
      pt: 'A rota mais curta da Sociedade passa por um Shadow Stronghold e está a ≤ 2 de Progresso dele (ou já passou)?',
      en: 'Shortest Fellowship route leads via a Shadow Stronghold and within 2 Progress of it (or passed it)?',
    },
    options: [
      { label: { pt: 'Sim → Aloque 2 dados na Hunt Box', en: 'Yes → Assign 2 dice to Hunt Box' }, nextId: 'corr_p4_roll', tone: 'yes' },
      { label: { pt: 'Não → Aloque 1 dado na Hunt Box', en: 'No → Assign 1 die to Hunt Box' }, nextId: 'corr_p4_roll', tone: 'no' },
    ],
  },
  corr_p4_roll: {
    id: 'corr_p4_roll',
    chart: 'corr_p1_4',
    type: 'step',
    title: { pt: 'Fase 4: Rolar Action Dice Restantes', en: 'Phase 4: Roll Remaining Action Dice' },
    body: {
      pt: 'Role os Action Dice restantes na aba Dados & Hunt. Todos os resultados Eye vão automaticamente para a Hunt Box.',
      en: 'Roll remaining Action Dice in the Dice & Hunt tab. All Eye results move automatically to the Hunt Box.',
    },
    options: [{ label: { pt: 'Ir para Corrupção — Fase 5', en: 'Proceed to Corruption — Phase 5' }, nextId: 'corr_p5_start', tone: 'primary' }],
  },

  // =========================================================================
  // 2. CORRUPTION STRATEGY — PHASE 5 (Page 6)
  // =========================================================================
  corr_p5_start: {
    id: 'corr_p5_start',
    chart: 'corr_p5',
    type: 'decision',
    ringRecommended: true,
    title: { pt: 'Sombra sob Threat OU Povos Livres Exposed?', en: 'Shadow under Threat OR Free Peoples Exposed?' },
    body: {
      pt: 'Negrito = se a condição for atendida e o dado necessário não estiver disponível, use um Anel Élfico da Sombra!',
      en: 'Bold condition = use a Shadow Elven Ring if the condition is met and the required die is unavailable!',
    },
    options: [
      { label: { pt: 'Sim (Threat / Exposed)', en: 'Yes (Threat / Exposed)' }, nextId: 'threat_1', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'corr_p5_char_cards', tone: 'no' },
    ],
  },
  corr_p5_char_cards: {
    id: 'corr_p5_char_cards',
    chart: 'corr_p5',
    type: 'decision',
    ringRecommended: true,
    dieHint: 'character',
    autoHintKey: 'fsp_on_mordor_or_revealed',
    title: { pt: 'Sombra tem Character cards > 0 E Sociedade está em Mordor ou Revelada?', en: 'Character cards > 0 AND Fellowship on Mordor Track or Revealed?' },
    body: {
      pt: 'Se Sim → Tente Event 2 (com dado Character), senão Event 2 (com dado Event). Use Elven Ring se precisar!',
      en: 'If Yes → Try Event 2 (using Character die), else Event 2 (using Event die). Use Elven Ring if needed!',
    },
    options: [
      { label: { pt: 'Sim → Ir para Event 2 (Character / Event)', en: 'Yes → Go to Event 2 (Character / Event)' }, nextId: 'event_2', tone: 'yes' },
      { label: { pt: 'Não (ou sem carta aplicável)', en: 'No (or no playable card)' }, nextId: 'corr_p5_fsp_no_nazgul', tone: 'no' },
    ],
  },
  corr_p5_fsp_no_nazgul: {
    id: 'corr_p5_fsp_no_nazgul',
    chart: 'corr_p5',
    type: 'decision',
    dieHint: 'character',
    title: { pt: 'Sociedade está em região onde Nazgûl podem mover e NÃO há Nazgûl lá?', en: 'Fellowship in region Nazgûl can move to and contains NO Nazgûl?' },
    options: [
      { label: { pt: 'Sim → Ir para Character 2', en: 'Yes → Go to Character 2' }, nextId: 'char_2', tone: 'yes' },
      { label: { pt: 'Não (ou sem dado Character)', en: 'No (or no Character die)' }, nextId: 'corr_p5_wk_not_mobile', tone: 'no' },
    ],
  },
  corr_p5_wk_not_mobile: {
    id: 'corr_p5_wk_not_mobile',
    chart: 'corr_p5',
    type: 'decision',
    ringRecommended: true,
    dieHint: 'character',
    autoHintKey: 'wk_in_play',
    title: { pt: 'Rei-Bruxo (Witch-king) está em jogo e NÃO está em um exército Mobile?', en: 'Witch-king is in play and NOT in a Mobile army?' },
    options: [
      { label: { pt: 'Sim → Ir para Character 2', en: 'Yes → Go to Character 2' }, nextId: 'char_2', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'corr_p5_minion_southrons', tone: 'no' },
    ],
  },
  corr_p5_minion_southrons: {
    id: 'corr_p5_minion_southrons',
    chart: 'corr_p5',
    type: 'decision',
    ringRecommended: true,
    dieHint: 'muster',
    autoHintKey: 'minion_eligible_or_southrons',
    title: {
      pt: 'Condições para recrutar um Minion atendidas OU Sulistas & Orientais não At War OU nenhuma Facção (WoME) recrutada?',
      en: 'Conditions to muster a Minion met OR Southrons & Easterlings not At War OR no Faction (WoME) recruited?',
    },
    options: [
      { label: { pt: 'Sim → Ir para Muster 2', en: 'Yes → Go to Muster 2' }, nextId: 'muster_2', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'corr_p5_mobile_adj', tone: 'no' },
    ],
  },
  corr_p5_mobile_adj: {
    id: 'corr_p5_mobile_adj',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: 'Exército Mobile adjacente a um Target?', en: 'Mobile army adjacent to Target?' },
    options: [
      { label: { pt: 'Sim', en: 'Yes' }, nextId: 'corr_p5_mordor_or_win', tone: 'yes' },
      { label: { pt: 'Não → Passar (se elegível) ou seguir cadeia', en: 'No → Pass (if eligible) or continue chain' }, nextId: 'corr_p5_pass_check', tone: 'no' },
    ],
  },
  corr_p5_mordor_or_win: {
    id: 'corr_p5_mordor_or_win',
    chart: 'corr_p5',
    type: 'decision',
    ringRecommended: true,
    title: {
      pt: 'Sociedade na Trilha de Mordor OU Target venceria o jogo OU Target não cercado em nação At War?',
      en: 'Fellowship on Mordor Track OR Target would win the game OR Target not under siege in a nation At War?',
    },
    options: [
      { label: { pt: 'Sim (usar Character) → Character', en: 'Yes (use Character) → Character' }, nextId: 'char_start', tone: 'yes' },
      { label: { pt: 'Sim (sem Character, usar Army) → Army 4', en: 'Yes (no Character, use Army) → Army 4' }, nextId: 'army_4', tone: 'primary' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'corr_p5_pass_check', tone: 'no' },
    ],
  },
  corr_p5_pass_check: {
    id: 'corr_p5_pass_check',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: 'A Sombra tem MENOS Action Dice restantes que os Povos Livres?', en: 'Does Shadow have FEWER remaining Action Dice than Free Peoples?' },
    options: [
      { label: { pt: 'Sim → PASSAR o turno (Pass)', en: 'Yes → PASS action' }, nextId: 'action_pass', tone: 'yes' },
      { label: { pt: 'Não (não pode passar) → Seguir prioridades', en: 'No (cannot pass) → Continue priorities' }, nextId: 'corr_p5_playable_char', tone: 'no' },
    ],
  },
  corr_p5_playable_char: {
    id: 'corr_p5_playable_char',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: 'Há Character cards jogáveis na mão (> 0)?', en: 'Playable Character cards > 0?' },
    options: [
      { label: { pt: 'Sim (com dado Character) → Event', en: 'Yes (Character die) → Event' }, nextId: 'event_start', tone: 'yes' },
      { label: { pt: 'Sim (com dado Event) → Event', en: 'Yes (Event die) → Event' }, nextId: 'event_start', tone: 'primary' },
      { label: { pt: 'Não (ou sem dado)', en: 'No (or no die)' }, nextId: 'corr_p5_mobile_not_siege', tone: 'no' },
    ],
  },
  corr_p5_mobile_not_siege: {
    id: 'corr_p5_mobile_not_siege',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: 'Exército Mobile adjacente a um Target que NÃO está sob cerco?', en: 'Mobile army adjacent to Target NOT under siege?' },
    options: [
      { label: { pt: 'Sim (dado Character) → Character', en: 'Yes (Character die) → Character' }, nextId: 'char_start', tone: 'yes' },
      { label: { pt: 'Sim (dado Army) → Army 2', en: 'Yes (Army die) → Army 2' }, nextId: 'army_2', tone: 'primary' },
      { label: { pt: 'Não (ou sem dado)', en: 'No (or no die)' }, nextId: 'corr_p5_fallback_chain', tone: 'no' },
    ],
  },
  corr_p5_fallback_chain: {
    id: 'corr_p5_fallback_chain',
    chart: 'corr_p5',
    type: 'priority',
    title: { pt: 'Cadeia de Fallback — Corrupção Fase 5', en: 'Fallback Action Chain — Corruption Phase 5' },
    body: {
      pt: 'Execute o PRIMEIRO passo abaixo para o qual a Sombra possua um dado válido disponível:',
      en: 'Execute the FIRST step below for which Shadow has a valid available die:',
    },
    priorityItems: [
      { pt: 'Event (jogar/comprar carta Preferred)', en: 'Event (play/draw Preferred card)' },
      { pt: 'Army 3 (mover p/ região da Sociedade / formar Mobile / avançar)', en: 'Army 3 (move to Fellowship / merge / advance)' },
      { pt: 'Character (atacar / reposicionar Witch-king, Nazgûl, Boca)', en: 'Character (attack / reposition Witch-king, Nazgûl, Mouth)' },
      { pt: '[WoME] Recruit / Play / Draw Faction Event', en: '[WoME] Recruit / Play / Draw Faction Event' },
      { pt: 'Muster (recrutar / avançar política)', en: 'Muster (recruit / advance politics)' },
      { pt: 'Fase 5 usando Anel Élfico para qualquer condição possível', en: 'Phase 5 using an Elven Ring for any possible condition' },
      { pt: 'Descartar dado injogável → Usar dado Muster guardado para Minion', en: 'Discard unplayable die → Use Muster die set aside for Minion' },
    ],
    options: [
      { label: { pt: 'Ir p/ Event', en: 'Go Event' }, nextId: 'event_start', tone: 'secondary' },
      { label: { pt: 'Ir p/ Army 3', en: 'Go Army 3' }, nextId: 'army_3', tone: 'secondary' },
      { label: { pt: 'Ir p/ Character', en: 'Go Character' }, nextId: 'char_start', tone: 'secondary' },
      { label: { pt: 'Ir p/ Muster', en: 'Go Muster' }, nextId: 'muster_start', tone: 'secondary' },
      { label: { pt: 'Finalizar / Descartar', en: 'End / Discard' }, nextId: 'action_end', tone: 'primary' },
    ],
  },

  // =========================================================================
  // 3. MILITARY STRATEGY — PHASES 1–4 (Page 7)
  // =========================================================================
  mil_p1_start: {
    id: 'mil_p1_start',
    chart: 'mil_p1_4',
    type: 'step',
    title: { pt: 'Militar — Fase 1: Recuperar & Comprar', en: 'Military — Phase 1: Recover & Draw' },
    body: {
      pt: 'Recupere todos os Action Dice da Sombra e compre 1 carta Character + 1 carta Strategy (e Faction Event se WoME).',
      en: 'Recover all Shadow Action Dice and draw 1 Character + 1 Strategy Event card (plus Faction Event if WoME).',
    },
    options: [{ label: { pt: 'Verificar troca de estratégia', en: 'Check strategy switch' }, nextId: 'mil_p1_switch', tone: 'primary' }],
  },
  mil_p1_switch: {
    id: 'mil_p1_switch',
    chart: 'mil_p1_4',
    type: 'decision',
    title: { pt: 'Shadow Victory Points < Pontos de Corrupção?', en: 'Shadow Victory Points lower than Corruption points?' },
    autoHintKey: 'mil_switch_to_corr',
    options: [
      { label: { pt: 'Sim → Trocar para Corrupção (Fases 1–4)', en: 'Yes → Switch to Corruption (Phases 1–4)' }, nextId: 'corr_p1_hand6', tone: 'warning' },
      { label: { pt: 'Não → Manter Militar', en: 'No → Stay Military' }, nextId: 'mil_p1_hand6', tone: 'no' },
    ],
  },
  mil_p1_hand6: {
    id: 'mil_p1_hand6',
    chart: 'mil_p1_4',
    type: 'decision',
    autoHintKey: 'shadow_hand_over_6',
    title: { pt: 'Mais de 6 Event Cards na mão da Sombra?', en: 'More than 6 Event cards in hand?' },
    options: [
      { label: { pt: 'Sim → Ver Discard Priority (Militar)', en: 'Yes → Discard Priority (Military)' }, nextId: 'mil_p1_discard', tone: 'yes' },
      { label: { pt: 'Não (≤ 6 cartas)', en: 'No (≤ 6 cards)' }, nextId: 'mil_p3_start', tone: 'no' },
    ],
  },
  mil_p1_discard: {
    id: 'mil_p1_discard',
    chart: 'mil_p1_4',
    type: 'priority',
    title: { pt: 'Descarte excedente — Prioridade (Militar)', en: 'Discard Priority (Military Strategy)' },
    priorityItems: [
      { pt: 'Não usa o termo "Fellowship revealed"', en: 'Doesn’t use the term "Fellowship revealed"' },
      { pt: 'Character card', en: 'Character card' },
      { pt: 'Strategy card', en: 'Strategy card' },
      { pt: 'Ordem decrescente de iniciativa', en: 'Descending order of initiative' },
      { pt: 'Não coloca Hunt tile', en: 'Doesn’t place a tile' },
    ],
    options: [{ label: { pt: 'Ir para Fase 3 (Hunt)', en: 'Go to Phase 3 (Hunt)' }, nextId: 'mil_p3_start', tone: 'primary' }],
  },
  mil_p3_start: {
    id: 'mil_p3_start',
    chart: 'mil_p1_4',
    type: 'decision',
    autoHintKey: 'mil_hunt_alloc',
    title: { pt: 'Fase 3 (Hunt — Militar): A Sociedade está na Trilha de Mordor?', en: 'Phase 3 (Hunt — Military): Is the Fellowship on the Mordor Track?' },
    options: [
      { label: { pt: 'Sim → Aloque o MÁXIMO de dados permitido na Hunt Box', en: 'Yes → Assign MAXIMUM allowed dice to Hunt Box' }, nextId: 'mil_p4_roll', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'mil_p3_prog5', tone: 'no' },
    ],
  },
  mil_p3_prog5: {
    id: 'mil_p3_prog5',
    chart: 'mil_p1_4',
    type: 'decision',
    title: { pt: 'Progresso da Sociedade > 5?', en: 'Fellowship Progress counter > 5?' },
    options: [
      { label: { pt: 'Sim → Aloque 2 dados na Hunt Box', en: 'Yes → Assign 2 dice to Hunt Box' }, nextId: 'mil_p4_roll', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'mil_p3_start_loc', tone: 'no' },
    ],
  },
  mil_p3_start_loc: {
    id: 'mil_p3_start_loc',
    chart: 'mil_p1_4',
    type: 'decision',
    title: { pt: 'Sociedade em Rivendell (início) e Progresso = 0?', en: 'Fellowship at starting location and Progress = 0?' },
    options: [
      { label: { pt: 'Sim → Aloque 0 dados na Hunt Box (mín. 1 se regra obrigar)', en: 'Yes → Assign 0 dice to Hunt Box (min 1 if required)' }, nextId: 'mil_p4_roll', tone: 'yes' },
      { label: { pt: 'Não → Aloque 1 dado na Hunt Box', en: 'No → Assign 1 die to Hunt Box' }, nextId: 'mil_p4_roll', tone: 'no' },
    ],
  },
  mil_p4_roll: {
    id: 'mil_p4_roll',
    chart: 'mil_p1_4',
    type: 'step',
    title: { pt: 'Fase 4: Rolar Action Dice Restantes', en: 'Phase 4: Roll Remaining Action Dice' },
    body: {
      pt: 'Role os Action Dice restantes na aba Dados & Hunt. Todos os resultados Eye vão para a Hunt Box.',
      en: 'Roll remaining Action Dice in the Dice & Hunt tab. All Eye results go to the Hunt Box.',
    },
    options: [{ label: { pt: 'Ir para Militar — Fase 5', en: 'Proceed to Military — Phase 5' }, nextId: 'mil_p5_start', tone: 'primary' }],
  },

  // =========================================================================
  // 4. MILITARY STRATEGY — PHASE 5 (Page 8)
  // =========================================================================
  mil_p5_start: {
    id: 'mil_p5_start',
    chart: 'mil_p5',
    type: 'decision',
    ringRecommended: true,
    title: { pt: 'Sombra sob Threat OU Povos Livres Exposed?', en: 'Shadow under Threat OR Free Peoples Exposed?' },
    body: {
      pt: 'Negrito = use um Anel Élfico da Sombra se a condição for verdadeira e faltar o dado necessário!',
      en: 'Bold = use a Shadow Elven Ring if the condition is met and the required die is unavailable!',
    },
    options: [
      { label: { pt: 'Sim (Threat / Exposed)', en: 'Yes (Threat / Exposed)' }, nextId: 'threat_1', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'mil_p5_wk', tone: 'no' },
    ],
  },
  mil_p5_wk: {
    id: 'mil_p5_wk',
    chart: 'mil_p5',
    type: 'decision',
    ringRecommended: true,
    dieHint: 'character',
    autoHintKey: 'wk_in_play',
    title: { pt: 'Rei-Bruxo (Witch-king) está em jogo e NÃO está em um exército Mobile?', en: 'Witch-king is in play and NOT in a Mobile army?' },
    options: [
      { label: { pt: 'Sim → Ir para Character 2', en: 'Yes → Go to Character 2' }, nextId: 'char_2', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'mil_p5_minion', tone: 'no' },
    ],
  },
  mil_p5_minion: {
    id: 'mil_p5_minion',
    chart: 'mil_p5',
    type: 'decision',
    ringRecommended: true,
    dieHint: 'muster',
    autoHintKey: 'minion_eligible_or_southrons',
    title: {
      pt: 'Condições para recrutar Minion atendidas OU Sulistas & Orientais não At War OU nenhuma Facção (WoME) recrutada?',
      en: 'Conditions to muster a Minion met OR Southrons & Easterlings not At War OR no Faction (WoME) recruited?',
    },
    options: [
      { label: { pt: 'Sim → Ir para Muster 2', en: 'Yes → Go to Muster 2' }, nextId: 'muster_2', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'mil_p5_char_cards', tone: 'no' },
    ],
  },
  mil_p5_char_cards: {
    id: 'mil_p5_char_cards',
    chart: 'mil_p5',
    type: 'decision',
    ringRecommended: true,
    autoHintKey: 'fsp_on_mordor_or_revealed',
    title: { pt: 'Character cards > 0 E Sociedade em Mordor ou Revelada?', en: 'Character cards > 0 AND Fellowship on Mordor Track or Revealed?' },
    options: [
      { label: { pt: 'Sim → Verificar carta "Fellowship revealed"', en: 'Yes → Check "Fellowship revealed" card' }, nextId: 'mil_p5_fsp_rev_card', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'mil_p5_mobile_adj', tone: 'no' },
    ],
  },
  mil_p5_fsp_rev_card: {
    id: 'mil_p5_fsp_rev_card',
    chart: 'mil_p5',
    type: 'decision',
    title: { pt: 'A Sombra possui uma carta Character que exige "Fellowship revealed"?', en: 'Holding a "Fellowship revealed" Character card?' },
    options: [
      { label: { pt: 'Sim → Jogar carta com Character (ou Event) die!', en: 'Yes → Play card using Character (or Event) die!' }, nextId: 'action_play_fsp_card', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'mil_p5_mobile_adj', tone: 'no' },
    ],
  },
  action_play_fsp_card: {
    id: 'action_play_fsp_card',
    chart: 'mil_p5',
    type: 'action',
    isTerminal: true,
    title: { pt: 'Ação: Jogar Carta de "Fellowship Revealed"', en: 'Action: Play "Fellowship Revealed" Character Card' },
    body: {
      pt: 'Jogue a carta usando um dado Character (preferencial) ou um dado Event. Use um Anel Élfico se necessário e disponível.',
      en: 'Play the card using a Character die (preferred) or an Event die. Use an Elven Ring if required and available.',
    },
  },
  mil_p5_mobile_adj: {
    id: 'mil_p5_mobile_adj',
    chart: 'mil_p5',
    type: 'decision',
    ringRecommended: true,
    title: { pt: 'Exército Mobile adjacente a Target OU a um exército bloqueando a rota para o Target?', en: 'Mobile army adjacent to Target OR an army blocking the route to Target?' },
    options: [
      { label: { pt: 'Sim', en: 'Yes' }, nextId: 'mil_p5_any_cond', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'mil_p5_muster_cards', tone: 'no' },
    ],
  },
  mil_p5_any_cond: {
    id: 'mil_p5_any_cond',
    chart: 'mil_p5',
    type: 'decision',
    title: { pt: 'ALGUMA condição abaixo é verdadeira?', en: 'Is ANY condition true?' },
    priorityItems: [
      { pt: 'O Target garante pontos de vitória suficientes para vencer o jogo', en: 'Target provides enough victory points to win' },
      { pt: 'O Target está em uma nação At War e NÃO está sob cerco', en: 'Target is in a nation At War and not under siege' },
      { pt: 'A Sociedade está em Mordor', en: 'Fellowship is in Mordor' },
    ],
    options: [
      { label: { pt: 'Sim (com dado Character) → Army 4 (Character)', en: 'Yes (Character die) → Army 4 (Character)' }, nextId: 'army_4', tone: 'yes' },
      { label: { pt: 'Sim (com dado Army) → Army 4', en: 'Yes (Army die) → Army 4' }, nextId: 'army_4', tone: 'primary' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'mil_p5_muster_cards', tone: 'no' },
    ],
  },
  mil_p5_muster_cards: {
    id: 'mil_p5_muster_cards',
    chart: 'mil_p5',
    type: 'decision',
    dieHint: 'muster',
    title: { pt: 'Há cartas Muster Strategy jogáveis na mão (> 0)?', en: 'Playable Muster Strategy cards > 0?' },
    options: [
      { label: { pt: 'Sim → Ir para Muster 3', en: 'Yes → Go to Muster 3' }, nextId: 'muster_3', tone: 'yes' },
      { label: { pt: 'Não → Passar (se elegível) ou Cadeia Militar', en: 'No → Pass (if eligible) or Military Chain' }, nextId: 'mil_p5_pass_check', tone: 'no' },
    ],
  },
  mil_p5_pass_check: {
    id: 'mil_p5_pass_check',
    chart: 'mil_p5',
    type: 'decision',
    title: { pt: 'A Sombra tem MENOS Action Dice restantes que os Povos Livres?', en: 'Does Shadow have FEWER remaining Action Dice than Free Peoples?' },
    options: [
      { label: { pt: 'Sim → PASSAR o turno (Pass)', en: 'Yes → PASS action' }, nextId: 'action_pass', tone: 'yes' },
      { label: { pt: 'Não → Cadeia de Fallback Militar', en: 'No → Military Fallback Chain' }, nextId: 'mil_p5_fallback_chain', tone: 'no' },
    ],
  },
  mil_p5_fallback_chain: {
    id: 'mil_p5_fallback_chain',
    chart: 'mil_p5',
    type: 'priority',
    title: { pt: 'Cadeia de Fallback — Militar Fase 5', en: 'Fallback Action Chain — Military Phase 5' },
    body: {
      pt: 'Execute o PRIMEIRO passo abaixo para o qual a Sombra possua um dado válido:',
      en: 'Execute the FIRST step below for which Shadow has a valid available die:',
    },
    priorityItems: [
      { pt: '[WoME] Play Faction Event', en: '[WoME] Play Faction Event' },
      { pt: 'Event (jogar/comprar carta Strategy Preferred)', en: 'Event (play/draw Strategy Preferred card)' },
      { pt: 'Se Mobile adjacente a Target → Army 4 (com Character ou Army die)', en: 'If Mobile adjacent to Target → Army 4 (Character or Army die)' },
      { pt: 'Army 3 (mover / fundir exércitos / avançar)', en: 'Army 3 (move / merge armies / advance)' },
      { pt: 'Character (atacar / reposicionar Witch-king, Nazgûl, Boca)', en: 'Character (attack / reposition Witch-king, Nazgûl, Mouth)' },
      { pt: '[WoME] Recruit Faction', en: '[WoME] Recruit Faction' },
      { pt: 'Muster (recrutar / avançar política)', en: 'Muster (recruit / advance politics)' },
      { pt: '[WoME] Draw Faction Event → Descartar dado injogável → Usar Muster reservado p/ Minion', en: '[WoME] Draw Faction Event → Discard unplayable die → Use Muster set aside for Minion' },
    ],
    options: [
      { label: { pt: 'Event', en: 'Event' }, nextId: 'event_start', tone: 'secondary' },
      { label: { pt: 'Army 4', en: 'Army 4' }, nextId: 'army_4', tone: 'secondary' },
      { label: { pt: 'Army 3', en: 'Army 3' }, nextId: 'army_3', tone: 'secondary' },
      { label: { pt: 'Character', en: 'Character' }, nextId: 'char_start', tone: 'secondary' },
      { label: { pt: 'Muster', en: 'Muster' }, nextId: 'muster_start', tone: 'secondary' },
      { label: { pt: 'Finalizar', en: 'End' }, nextId: 'action_end', tone: 'primary' },
    ],
  },

  // =========================================================================
  // SHARED THREAT & EXPOSED BRANCH (Left Column of Pages 6 & 8)
  // =========================================================================
  threat_1: {
    id: 'threat_1',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: '[Threat] Exército Mobile adjacente à Threat?', en: '[Threat] Mobile army adjacent to Threat?' },
    options: [
      { label: { pt: 'Sim → Atacar com dado Character (ou Army)', en: 'Yes → Attack using Character (or Army) die' }, nextId: 'action_attack_threat', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'threat_2', tone: 'no' },
    ],
  },
  action_attack_threat: {
    id: 'action_attack_threat',
    chart: 'corr_p5',
    type: 'action',
    isTerminal: true,
    title: { pt: 'Ação: Atacar a Threat!', en: 'Action: Attack the Threat!' },
    body: {
      pt: 'Ataque a Threat usando dado Character (preferencial) ou dado Army. Use um Anel Élfico se necessário! Em seguida, abra o Battle Resolver.',
      en: 'Attack the Threat using a Character die (preferred) or Army die. Use an Elven Ring if needed! Then open the Battle Resolver.',
    },
    options: [{ label: { pt: 'Abrir Battle Resolver', en: 'Open Battle Resolver' }, nextId: 'battle_start', tone: 'primary' }],
  },
  threat_2: {
    id: 'threat_2',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: '[Threat] Um movimento pode CRIAR um exército Mobile adjacente à Threat?', en: '[Threat] Can a move create a Mobile army adjacent to Threat?' },
    options: [
      { label: { pt: 'Sim → Mover usando dado Character (ou ir para Army)', en: 'Yes → Move using Character die (or go to Army)' }, nextId: 'action_move_threat', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'threat_3', tone: 'no' },
    ],
  },
  threat_3: {
    id: 'threat_3',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: '[Threat] Um movimento pode aumentar o número de tropas no Stronghold sob Threat?', en: '[Threat] Can a move increase troop numbers in the Stronghold under Threat?' },
    options: [
      { label: { pt: 'Sim → Mover com Character die (ou Army)', en: 'Yes → Move using Character die (or Army)' }, nextId: 'action_move_threat', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'threat_4', tone: 'no' },
    ],
  },
  threat_4: {
    id: 'threat_4',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: '[Threat] A rota de um exército Mobile até seu Target mais próximo o leva em direção à Threat?', en: '[Threat] Does a Mobile army’s route to closest Target take it towards Threat?' },
    options: [
      { label: { pt: 'Sim → Mover com Character die (ou Army)', en: 'Yes → Move using Character die (or Army)' }, nextId: 'action_move_threat', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'threat_5', tone: 'no' },
    ],
  },
  action_move_threat: {
    id: 'action_move_threat',
    chart: 'corr_p5',
    type: 'action',
    isTerminal: true,
    title: { pt: 'Ação: Mover para Responder à Threat', en: 'Action: Move to Respond to Threat' },
    body: {
      pt: 'Mova usando dado Character (se o exército tiver Líder/Minion) ou vá para o fluxo Army (dado Army). Use Anel Élfico se precisar.',
      en: 'Move using a Character die (if army has a Leader/Minion) or follow the Army flowchart (Army die). Use an Elven Ring if needed.',
    },
    options: [{ label: { pt: 'Abrir Fluxo Army', en: 'Open Army Flowchart' }, nextId: 'army_start', tone: 'secondary' }],
  },
  threat_5: {
    id: 'threat_5',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: '[Threat] O Stronghold sob Threat é válido para Muster?', en: '[Threat] Is the Stronghold under Threat valid for Muster?' },
    options: [
      { label: { pt: 'Sim → Ir para Muster', en: 'Yes → Go to Muster' }, nextId: 'muster_start', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'threat_6', tone: 'no' },
    ],
  },
  threat_6: {
    id: 'threat_6',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: '[Threat] A Threat está cercando um Shadow Stronghold que pode usar mais Liderança?', en: '[Threat] Is Threat sieging a Shadow Stronghold that can use more Leadership?' },
    options: [
      { label: { pt: 'Sim → Ir para Character 3', en: 'Yes → Go to Character 3' }, nextId: 'char_3_wk', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'threat_exposed', tone: 'no' },
    ],
  },
  threat_exposed: {
    id: 'threat_exposed',
    chart: 'corr_p5',
    type: 'decision',
    title: { pt: '[Exposed] Um exército pode mover-se em direção a um Target Exposed?', en: '[Exposed] Can an army move towards an Exposed Target?' },
    options: [
      { label: { pt: 'Sim → Ir para Army', en: 'Yes → Go to Army' }, nextId: 'army_start', tone: 'yes' },
      { label: { pt: 'Não → Retornar à Fase 5', en: 'No → Continue Phase 5' }, nextId: 'corr_p5_char_cards', tone: 'no' },
    ],
  },

  // =========================================================================
  // 5. CHARACTER FLOWCHART (Page 9)
  // =========================================================================
  char_start: {
    id: 'char_start',
    chart: 'character',
    type: 'decision',
    dieHint: 'character',
    title: { pt: 'Character: Há exército Aggressive adjacente a Target contendo Witch-king OU liderança máxima possível?', en: 'Character: Army Aggressive against adjacent Target with Witch-king OR max possible leadership?' },
    options: [
      { label: { pt: 'Sim → ATACAR com dado Character!', en: 'Yes → ATTACK with Character die!' }, nextId: 'action_char_attack', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'char_mobile_move', tone: 'no' },
    ],
  },
  action_char_attack: {
    id: 'action_char_attack',
    chart: 'character',
    type: 'action',
    isTerminal: true,
    title: { pt: 'Ação: Atacar com Exército + Líder (Character Die)', en: 'Action: Attack with Army + Leader (Character Die)' },
    body: {
      pt: 'Conduza o ataque com o exército Aggressive selecionado usando o dado Character.',
      en: 'Conduct the attack with the selected Aggressive army using the Character die.',
    },
    options: [{ label: { pt: 'Abrir Battle Resolver', en: 'Open Battle Resolver' }, nextId: 'battle_start', tone: 'primary' }],
  },
  char_mobile_move: {
    id: 'char_mobile_move',
    chart: 'character',
    type: 'decision',
    title: { pt: 'Existe exército Mobile com liderança que tenha movimento/ataque válido para o Target mais próximo?', en: 'Mobile army with leadership and a valid move/attack towards nearest available Target?' },
    options: [
      { label: { pt: 'Sim → Ir para Army 4 (usando dado Character)', en: 'Yes → Go to Army 4 (using Character die)' }, nextId: 'army_4', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'char_2', tone: 'no' },
    ],
  },
  char_2: {
    id: 'char_2',
    chart: 'character',
    type: 'decision',
    title: { pt: 'Character 2: Há Nazgûl ou Witch-king em jogo?', en: 'Character 2: Is any Nazgûl or Witch-king in play?' },
    options: [
      { label: { pt: 'Sim → Checar movimento de Minions/Nazgûl', en: 'Yes → Check Minion/Nazgûl placement' }, nextId: 'char_wk_check', tone: 'yes' },
      { label: { pt: 'Não → Ir para Event (usando Character die)', en: 'No → Go to Event (using Character die)' }, nextId: 'event_start', tone: 'no' },
    ],
  },
  char_wk_check: {
    id: 'char_wk_check',
    chart: 'character',
    type: 'decision',
    title: { pt: 'Witch-king NÃO está em um exército Mobile e pode juntar-se a ou criar um?', en: 'Witch-king NOT in a Mobile army and able to join or create one?' },
    options: [
      { label: { pt: 'Sim → Posicionar Witch-king (Prioridade)', en: 'Yes → Place Witch-king (Priority)' }, nextId: 'char_3_wk', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'char_nazgul_fsp', tone: 'no' },
    ],
  },
  char_3_wk: {
    id: 'char_3_wk',
    chart: 'character',
    type: 'priority',
    title: { pt: 'Prioridade de Posicionamento — Witch-king (Character 3 / Muster WK)', en: 'Witch-king Placement Priority (Character 3 / Muster WK)' },
    priorityItems: [
      { pt: 'Adjacente a Threat cercando', en: 'Adjacent to sieging Threat' },
      { pt: 'Exército é Mobile', en: 'Army is Mobile' },
      { pt: 'Nação do Target está At War', en: 'Target nation is At War' },
      { pt: 'Exército torna-se Mobile ao adicionar o Witch-king', en: 'Army becomes Mobile when Witch-king added' },
      { pt: 'Exército inimigo NÃO contém Gandalf, o Branco', en: 'Opposing army does NOT contain Gandalf the White' },
      { pt: 'Exército inimigo NÃO contém Hobbits', en: 'Opposing army does NOT contain Hobbits' },
      { pt: 'Adjacente a Threat', en: 'Adjacent to Threat' },
      { pt: 'Cercando (Sieging)', en: 'Sieging' },
      { pt: 'Adjacente a Target', en: 'Adjacent to Target' },
      { pt: 'Exército da Sombra de maior Value', en: 'Highest Value Shadow army' },
    ],
    options: [
      { label: { pt: 'Foi recrutado (Muster WK) → Fim da Ação', en: 'Was Mustered (WK) → End Action' }, nextId: 'action_end', tone: 'primary' },
      { label: { pt: 'Foi movido (Character die) → Mover Nazgûl juntos!', en: 'Moved (Character die) → Also place Nazgûl!' }, nextId: 'char_nazgul_priority', tone: 'yes' },
    ],
  },
  char_nazgul_fsp: {
    id: 'char_nazgul_fsp',
    chart: 'character',
    type: 'decision',
    title: { pt: 'Nazgûl NÃO está na região da Sociedade e pode mover para lá? OU Nazgûl fora de exército Mobile pode juntar-se/criar um?', en: 'Nazgûl NOT in Fellowship region and can move there? OR Nazgûl not in Mobile army and can join/create one?' },
    options: [
      { label: { pt: 'Sim → Reposicionar TODOS os Nazgûl (Prioridade)', en: 'Yes → Reposition ALL Nazgûl (Priority)' }, nextId: 'char_nazgul_priority', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'char_mouth_check', tone: 'no' },
    ],
  },
  char_nazgul_priority: {
    id: 'char_nazgul_priority',
    chart: 'character',
    type: 'priority',
    title: { pt: 'Prioridade de Posicionamento — Nazgûl (Reúna todos antes de distribuir)', en: 'Nazgûl Placement Priority (Gather all Nazgûl prior to placement)' },
    priorityItems: [
      { pt: '1 Nazgûl na região contendo a Sociedade', en: 'One in region containing the Fellowship' },
      { pt: 'Adjacente a Threat cercando', en: 'Adjacent to sieging Threat' },
      { pt: 'Liderança menor que número de unidades do exército e menor que 5', en: 'Leadership value less than number of army units and 5' },
      { pt: 'Contém o Witch-king', en: 'Contains Witch-king' },
      { pt: 'Shadow Stronghold sob cerco', en: 'Shadow Stronghold under siege' },
      { pt: 'Exército Mobile', en: 'Mobile army' },
      { pt: 'Adjacente a Threat', en: 'Adjacent to Threat' },
      { pt: 'Nação do Target está Active', en: 'Target nation is Active' },
      { pt: 'Exército torna-se Mobile com Nazgûl', en: 'Army becomes Mobile with Nazgûl' },
      { pt: 'Não está cercando', en: 'Not sieging' },
      { pt: 'Adjacente a Target', en: 'Adjacent to Target' },
      { pt: 'Exército da Sombra de maior Value', en: 'Highest Value Shadow army' },
    ],
    options: [{ label: { pt: 'Nazgûl movidos → Checar Boca de Sauron', en: 'Nazgûl moved → Check Mouth of Sauron' }, nextId: 'char_mouth_check', tone: 'primary' }],
  },
  char_mouth_check: {
    id: 'char_mouth_check',
    chart: 'character',
    type: 'decision',
    title: { pt: 'Boca de Sauron (Mouth of Sauron) está em jogo e NÃO está em um exército Mobile?', en: 'Is Mouth of Sauron in play and NOT in a Mobile army?' },
    options: [
      { label: { pt: 'Sim → Mover Boca de Sauron (até 3 regiões)', en: 'Yes → Move Mouth of Sauron (up to 3 regions)' }, nextId: 'char_mouth_priority', tone: 'yes' },
      { label: { pt: 'Não → Se o dado foi usado, Fim; senão Event', en: 'No → If die used, End; else Event' }, nextId: 'char_die_used', tone: 'no' },
    ],
  },
  char_mouth_priority: {
    id: 'char_mouth_priority',
    chart: 'character',
    type: 'priority',
    title: { pt: 'Prioridade de Movimento — Boca de Sauron (até 3 regiões)', en: 'Mouth of Sauron Movement Priority (up to 3 regions)' },
    priorityItems: [
      { pt: 'Exército com liderança < número de unidades e < 5', en: 'Leadership value less than army units and 5' },
      { pt: 'Exército Mobile', en: 'Mobile army' },
      { pt: 'Exército adjacente a Target', en: 'Army adjacent to Target' },
      { pt: 'Alcançável com este dado (≤ 3 regiões)', en: 'Can be reached on this die (≤ 3 regions)' },
      { pt: 'Exército mais próximo', en: 'Closest army' },
    ],
    options: [{ label: { pt: 'Boca de Sauron movido → Fim da Ação', en: 'Mouth of Sauron moved → End Action' }, nextId: 'action_end', tone: 'primary' }],
  },
  char_die_used: {
    id: 'char_die_used',
    chart: 'character',
    type: 'decision',
    title: { pt: 'O dado Character já foi utilizado neste fluxo?', en: 'Has the Character die been used in this flow?' },
    options: [
      { label: { pt: 'Sim → Fim da Ação', en: 'Yes → End Action' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não → Ir para Event (usando Character die)', en: 'No → Go to Event (using Character die)' }, nextId: 'event_start', tone: 'no' },
    ],
  },

  // =========================================================================
  // 6. ARMY FLOWCHART (Page 10)
  // =========================================================================
  army_start: {
    id: 'army_start',
    chart: 'army',
    type: 'decision',
    dieHint: 'army',
    title: { pt: 'Army: Existe alguma Threat no tabuleiro?', en: 'Army: Does a Threat exist?' },
    body: {
      pt: 'Lembrete: Um dado Army permite 2 movimentos diferentes — navegue duas vezes se ambos os movimentos não forem consumidos pela mesma condição!',
      en: 'Note: Navigate twice for an Army die move if both moves are not consumed by a single condition!',
    },
    options: [
      { label: { pt: 'Sim (Threat existe)', en: 'Yes (Threat exists)' }, nextId: 'army_threat_eval', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'army_exposed', tone: 'no' },
    ],
  },
  army_threat_eval: {
    id: 'army_threat_eval',
    chart: 'army',
    type: 'priority',
    title: { pt: 'Army — Resposta à Threat (em ordem)', en: 'Army — Threat Response (in order)' },
    priorityItems: [
      { pt: 'Exército Mobile adjacente à Threat → ATACAR!', en: 'Mobile army adjacent to Threat → ATTACK!' },
      { pt: 'Possível formar um exército Mobile adjacente à Threat → MOVER!', en: 'Possible to form a Mobile army adjacent to Threat → MOVE!' },
      { pt: 'Possível mover exército para aumentar Value no Stronghold ameaçado → MOVER!', en: 'Possible to move army to increase Value at threatened Stronghold → MOVE!' },
      { pt: 'Target mais próximo de um Mobile leva-o na direção da Threat → MOVER!', en: 'Mobile army’s closest Target takes it towards cause of Threat → MOVE!' },
    ],
    options: [
      { label: { pt: 'Executado (Ataque) → Battle', en: 'Executed (Attack) → Battle' }, nextId: 'battle_start', tone: 'yes' },
      { label: { pt: 'Executado (Movimento) → Fim', en: 'Executed (Move) → End' }, nextId: 'action_end', tone: 'primary' },
      { label: { pt: 'Nenhuma opção possível → Checar Exposed', en: 'None possible → Check Exposed' }, nextId: 'army_exposed', tone: 'no' },
    ],
  },
  army_exposed: {
    id: 'army_exposed',
    chart: 'army',
    type: 'decision',
    title: { pt: 'Existe um Target Exposed (vazio com rota limpa)?', en: 'Does an Exposed Target exist?' },
    options: [
      { label: { pt: 'Sim → Mova o exército mais próximo em direção ao Exposed!', en: 'Yes → Move nearest army towards Exposed!' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'army_2', tone: 'no' },
    ],
  },
  army_2: {
    id: 'army_2',
    chart: 'army',
    type: 'decision',
    title: { pt: 'Army 2: Exército Mobile adjacente a um Target que NÃO está sob cerco?', en: 'Army 2: Mobile army adjacent to a Target NOT under siege?' },
    options: [
      { label: { pt: 'Sim → Atacar seguindo Prioridade de Alvo', en: 'Yes → Attack by Target Priority' }, nextId: 'army_2_priority', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'army_3', tone: 'no' },
    ],
  },
  army_2_priority: {
    id: 'army_2_priority',
    chart: 'army',
    type: 'priority',
    title: { pt: 'Prioridade de Ataque — Target sem Cerco', en: 'Attack Priority — Target Not Under Siege' },
    priorityItems: [
      { pt: 'Target é de nação At War', en: 'Target is nation At War' },
      { pt: 'Ataque NÃO moveria a nação para At War', en: 'Attack would not move nation to At War' },
      { pt: 'Target está em nação Active', en: 'Target in Active nation' },
      { pt: 'Exército da Sombra de maior Value', en: 'Highest Value Shadow army' },
    ],
    options: [{ label: { pt: 'ATACAR! → Abrir Battle Resolver', en: 'ATTACK! → Open Battle Resolver' }, nextId: 'battle_start', tone: 'primary' }],
  },
  army_3: {
    id: 'army_3',
    chart: 'army',
    type: 'decision',
    title: { pt: 'Army 3: Um exército pode mover para a região da Sociedade sem aumentar a distância até o Target?', en: 'Army 3: Can an army move into Fellowship region without increasing distance to Target?' },
    body: {
      pt: 'Apenas se houver dados na Hunt Box, o Progresso colocar a Sociedade fora de Mordor, e ainda não houver exército da Sombra na região.',
      en: 'Only if dice are in the Hunt Box, Fellowship Progress places them outside Mordor, and no Shadow army is currently in the region.',
    },
    options: [
      { label: { pt: 'Sim → Mover exército para a região da Sociedade!', en: 'Yes → Move army into Fellowship region!' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'army_event', tone: 'no' },
    ],
  },
  army_event: {
    id: 'army_event',
    chart: 'army',
    type: 'decision',
    title: { pt: 'Army Event: Um exército pode entrar em um Assentamento vazio de uma nação At War?', en: 'Army Event: Can an army move into an empty Settlement of a nation At War?' },
    options: [
      { label: { pt: 'Sim (NÃO aumenta distância ao Target) → Mover exército inteiro', en: 'Yes (does NOT increase distance to Target) → Move whole army' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Sim (aumenta distância ao Target) → Destacar apenas 1 unidade', en: 'Yes (increases distance to Target) → Move 1 unit into region' }, nextId: 'action_end', tone: 'primary' },
      { label: { pt: 'Não → Ir para Army 4', en: 'No → Go to Army 4' }, nextId: 'army_4', tone: 'no' },
    ],
  },
  army_4: {
    id: 'army_4',
    chart: 'army',
    type: 'decision',
    title: { pt: 'Army 4: Um exército Mobile pode mover ou atacar em direção ao seu Target mais próximo?', en: 'Army 4: Can a Mobile army move or attack towards closest Target?' },
    options: [
      { label: { pt: 'Sim → Mover/Atacar (Prioridade Mobile)', en: 'Yes → Move/Attack (Mobile Priority)' }, nextId: 'army_4_mobile_prio', tone: 'yes' },
      { label: { pt: 'Não → Verificar fusão de 2 exércitos', en: 'No → Check merging 2 Shadow armies' }, nextId: 'army_merge_check', tone: 'no' },
    ],
  },
  army_4_mobile_prio: {
    id: 'army_4_mobile_prio',
    chart: 'army',
    type: 'priority',
    title: { pt: 'Prioridade — Mover / Atacar Exército Mobile', en: 'Priority — Move / Attack Mobile Army' },
    priorityItems: [
      { pt: 'Exército da Sombra adjacente ao Target', en: 'Shadow army adjacent to Target' },
      { pt: 'Nação do Target está At War', en: 'Target nation At War' },
      { pt: 'Não ativa uma nação Passive', en: 'Doesn’t make Passive nation Active' },
      { pt: 'Não muda nação para At War', en: 'Doesn’t change nation to At War' },
      { pt: 'Pela ordem de prioridade de Target (ver Glossário)', en: 'By order of Target priority (see Glossary)' },
      { pt: 'Exército da Sombra de maior Value', en: 'Highest Value Shadow army' },
      { pt: 'Não bloqueia a rota mais curta de outro Mobile', en: 'Doesn’t block another Mobile army’s shortest route' },
      { pt: 'Região contém a Sociedade', en: 'Region contains Fellowship' },
    ],
    options: [
      { label: { pt: 'Atacar → Battle Resolver', en: 'Attack → Battle Resolver' }, nextId: 'battle_start', tone: 'yes' },
      { label: { pt: 'Mover → Fim da Ação', en: 'Move → End Action' }, nextId: 'action_end', tone: 'primary' },
    ],
  },
  army_merge_check: {
    id: 'army_merge_check',
    chart: 'army',
    type: 'decision',
    title: { pt: 'Dois exércitos da Sombra podem se fundir (pelo menos 1 não é Mobile) aumentando o nº de Mobiles ou criando Value maior que ambos?', en: 'Can two Shadow armies merge (at least one not Mobile) to increase Mobile count or create higher Value than either?' },
    options: [
      { label: { pt: 'Sim → Fundir exércitos (Prioridade)', en: 'Yes → Merge armies (Priority)' }, nextId: 'army_merge_prio', tone: 'yes' },
      { label: { pt: 'Não → Mover qualquer exército no tabuleiro', en: 'No → Move any Shadow army on board' }, nextId: 'army_any_prio', tone: 'no' },
    ],
  },
  army_merge_prio: {
    id: 'army_merge_prio',
    chart: 'army',
    type: 'priority',
    title: { pt: 'Prioridade de Fusão de Exércitos', en: 'Army Merge Priority' },
    priorityItems: [
      { pt: 'Diminui distância até o Target', en: 'Decrease distance to Target' },
      { pt: 'Cria o maior Value de exército possível', en: 'Creates the highest army Value possible' },
      { pt: 'Move o exército mais distante do Target mais próximo', en: 'Moves furthest army from closest Target' },
      { pt: 'Menos unidades deixadas para trás (limite 10)', en: 'Least left-over units (stacking limit 10)' },
      { pt: 'Destino contém Stronghold', en: 'Destination contains Stronghold' },
    ],
    options: [{ label: { pt: 'Fusão concluída → Fim', en: 'Merge done → End' }, nextId: 'action_end', tone: 'primary' }],
  },
  army_any_prio: {
    id: 'army_any_prio',
    chart: 'army',
    type: 'priority',
    title: { pt: 'Prioridade — Mover Qualquer Exército no Tabuleiro', en: 'Priority — Move Any Army on Board' },
    priorityItems: [
      { pt: 'Não coloca nação em At War', en: 'Doesn’t change nation to At War' },
      { pt: 'Cria o maior army Value possível', en: 'Create highest army Value possible' },
      { pt: 'Target mais próximo tem exército Passive adjacente', en: 'Closest Target has Passive army adjacent' },
      { pt: 'Movimento termina adjacente a outro exército da Sombra', en: 'Movement ends adjacent to another Shadow army' },
      { pt: 'Diminui distância até o Target mais próximo', en: 'Decreases distance to closest Target' },
      { pt: 'Exército da Sombra de maior Value', en: 'Highest Value Shadow army' },
    ],
    options: [{ label: { pt: 'Movido → Fim (ou voltar à Fase 5 se impossível)', en: 'Moved → End (or return to Phase 5 if unable)' }, nextId: 'action_end', tone: 'primary' }],
  },

  // =========================================================================
  // 7. MUSTER FLOWCHART (Page 11)
  // =========================================================================
  muster_start: {
    id: 'muster_start',
    chart: 'muster',
    type: 'decision',
    dieHint: 'muster',
    title: { pt: 'Muster: Um Shadow Stronghold está sob Threat e pode recrutar?', en: 'Muster: Is a Shadow Stronghold under Threat and able to muster?' },
    options: [
      { label: { pt: 'Sim → Primary: Elite / Secondary: Regular', en: 'Yes → Primary: Elite / Secondary: Regular' }, nextId: 'action_muster_threat', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'muster_2', tone: 'no' },
    ],
  },
  action_muster_threat: {
    id: 'action_muster_threat',
    chart: 'muster',
    type: 'action',
    isTerminal: true,
    title: { pt: 'Ação: Recrutar em Defesa contra Threat', en: 'Action: Muster to Defend Against Threat' },
    body: {
      pt: 'Primary: 1 Elite no Stronghold ameaçado (ou Voice of Saruman: upgrade 2 Regulares em Orthanc!). Secondary: 1 Regular na região de muster mais próxima.',
      en: 'Primary: 1 Elite in threatened Stronghold (or Voice of Saruman: upgrade 2 Regulars in Orthanc!). Secondary: 1 Regular in closest muster region.',
    },
  },
  muster_2: {
    id: 'muster_2',
    chart: 'muster',
    type: 'decision',
    title: { pt: 'Muster 2: A Sombra pode recrutar um Minion (Saruman / Witch-king / Boca de Sauron)?', en: 'Muster 2: Able to recruit a Minion (Saruman / Witch-king / Mouth of Sauron)?' },
    options: [
      { label: { pt: 'Sim → Checar Will of the West', en: 'Yes → Check Will of the West' }, nextId: 'muster_wotw_check', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'muster_nation_not_war', tone: 'no' },
    ],
  },
  muster_wotw_check: {
    id: 'muster_wotw_check',
    chart: 'muster',
    type: 'decision',
    autoHintKey: 'fp_has_wotw_no_minions',
    title: { pt: 'Povos Livres têm um dado Will of the West disponível, Gandalf o Branco ainda não entrou E nenhum Minion está em jogo?', en: 'Free Peoples have a Will of the West die, Gandalf the White not recruited, and NO Minions recruited?' },
    options: [
      { label: { pt: 'Sim → GUARDE 1 dado Muster para o último dado do turno e volte à Fase 5!', en: 'Yes → SAVE Muster die for last die of turn and return to Phase 5!' }, nextId: 'action_save_muster', tone: 'warning' },
      { label: { pt: 'Não → Recrutar Minion por Prioridade!', en: 'No → Muster Minion by Priority!' }, nextId: 'muster_minion_prio', tone: 'no' },
    ],
  },
  action_save_muster: {
    id: 'action_save_muster',
    chart: 'muster',
    type: 'action',
    isTerminal: true,
    title: { pt: 'Guardar Dado Muster para o Final do Turno', en: 'Save Muster Die for Last Die of Turn' },
    body: {
      pt: 'Para atrasar Gandalf, o Branco, reserve 1 dado Muster para usar como o último dado da Sombra neste turno e continue na Fase 5!',
      en: 'To delay Gandalf the White, set aside 1 Muster die to use as Shadow’s last die this turn and return to Phase 5!',
    },
  },
  muster_minion_prio: {
    id: 'muster_minion_prio',
    chart: 'muster',
    type: 'priority',
    title: { pt: 'Prioridade de Recrutamento de Minions', en: 'Minion Recruitment Priority' },
    priorityItems: [
      { pt: '1. Saruman (em Orthanc — Isengard At War)', en: '1. Saruman (in Orthanc — Isengard At War)' },
      { pt: '2. Witch-king (posicione via Character 3 / Muster WK — ativa todas Nações FP!)', en: '2. Witch-king (place via Character 3 / Muster WK — activates all FP Nations!)' },
      { pt: '3. Mouth of Sauron (posicione via Muster Mouth of Sauron)', en: '3. Mouth of Sauron (place via Muster Mouth of Sauron)' },
    ],
    options: [
      { label: { pt: 'Recrutou Saruman → Fim', en: 'Mustered Saruman → End' }, nextId: 'action_end', tone: 'primary' },
      { label: { pt: 'Recrutou Witch-king → Escolher local', en: 'Mustered Witch-king → Pick location' }, nextId: 'char_3_wk', tone: 'secondary' },
      { label: { pt: 'Recrutou Boca de Sauron → Escolher local', en: 'Mustered Mouth → Pick location' }, nextId: 'muster_mouth', tone: 'secondary' },
    ],
  },
  muster_nation_not_war: {
    id: 'muster_nation_not_war',
    chart: 'muster',
    type: 'decision',
    title: { pt: 'Alguma nação da Sombra NÃO está At War (ou nenhuma Facção WoME em jogo)?', en: 'Is any Shadow nation NOT At War (or no WoME Faction in play)?' },
    options: [
      { label: { pt: 'Sim → Avançar Trilha Política (Prioridade)', en: 'Yes → Advance Political Track (Priority)' }, nextId: 'muster_politics_prio', tone: 'yes' },
      { label: { pt: 'Não (todas At War)', en: 'No (all At War)' }, nextId: 'muster_3', tone: 'no' },
    ],
  },
  muster_politics_prio: {
    id: 'muster_politics_prio',
    chart: 'muster',
    type: 'priority',
    title: { pt: 'Prioridade Política / Facção', en: 'Political Track / Faction Priority' },
    priorityItems: [
      { pt: '1. Isengard', en: '1. Isengard' },
      { pt: '2. [WoME] Faction (se usar WoME → Recruit Faction)', en: '2. [WoME] Faction (if WoME → Recruit Faction)' },
      { pt: '3. Sauron', en: '3. Sauron' },
      { pt: '4. Sulistas & Orientais (Southrons & Easterlings)', en: '4. Southrons & Easterlings' },
    ],
    options: [{ label: { pt: 'Avançado 1 passo na Trilha → Fim', en: 'Moved nation 1 step down track → End' }, nextId: 'action_end', tone: 'primary' }],
  },
  muster_3: {
    id: 'muster_3',
    chart: 'muster',
    type: 'decision',
    title: { pt: 'Muster 3: Possui uma carta de Evento Muster jogável?', en: 'Muster 3: Holding a playable Muster Event card?' },
    options: [
      { label: { pt: 'Sim (local fixo) → Jogar carta!', en: 'Yes (fixed location) → Play card!' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Sim (permite escolher local) → Escolher local abaixo', en: 'Yes (allows location choice) → Pick location below' }, nextId: 'muster_exposed_check', tone: 'primary' },
      { label: { pt: 'Não → Recrutar unidades normalmente', en: 'No → Normal Muster' }, nextId: 'muster_exposed_check', tone: 'no' },
    ],
  },
  muster_exposed_check: {
    id: 'muster_exposed_check',
    chart: 'muster',
    type: 'decision',
    title: { pt: 'Recrutar consegue criar um Target Exposed?', en: 'Able to create an Exposed Target by mustering?' },
    options: [
      { label: { pt: 'Sim → Primary: Elite / Secondary: Regular', en: 'Yes → Primary: Elite / Secondary: Regular' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'muster_fsp_adj', tone: 'no' },
    ],
  },
  muster_fsp_adj: {
    id: 'muster_fsp_adj',
    chart: 'muster',
    type: 'decision',
    title: { pt: 'Sociedade adjacente a Shadow Settlement (Progresso fora de Mordor) e nenhum exército na região dela ou adjacente?', en: 'Fellowship adjacent to Shadow Settlement (Progress outside Mordor) and no Shadow army in or adjacent to its region?' },
    options: [
      { label: { pt: 'Sim → Primary: Regular / Secondary: Nazgûl', en: 'Yes → Primary: Regular / Secondary: Nazgûl' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'muster_mouth', tone: 'no' },
    ],
  },
  muster_mouth: {
    id: 'muster_mouth',
    chart: 'muster',
    type: 'decision',
    title: { pt: 'É possível recrutar em uma região que já contém um Exército da Sombra?', en: 'Is Muster possible in a region containing a Shadow army?' },
    options: [
      { label: { pt: 'Sim → Prioridade de Região com Exército', en: 'Yes → Army Region Priority' }, nextId: 'muster_army_region_prio', tone: 'yes' },
      { label: { pt: 'Não → Assentamento mais próximo + Checar Nazgûl', en: 'No → Closest Settlement + Check Nazgûl' }, nextId: 'muster_closest_settlement', tone: 'no' },
    ],
  },
  muster_army_region_prio: {
    id: 'muster_army_region_prio',
    chart: 'muster',
    type: 'priority',
    title: { pt: 'Prioridade — Muster em Região com Exército (Primary: Elite / Secondary: Regular)', en: 'Priority — Muster in Army Region (Primary: Elite / Secondary: Regular)' },
    priorityItems: [
      { pt: 'Conduzindo um cerco', en: 'Conducting a siege' },
      { pt: 'Exército Mobile', en: 'Mobile army' },
      { pt: 'Tornaria-se Mobile', en: 'Would become Mobile' },
      { pt: 'Contém Saruman (use Voice of Saruman!)', en: 'Contains Saruman (use Voice of Saruman!)' },
      { pt: 'Maior Value', en: 'Highest Value' },
    ],
    options: [{ label: { pt: 'Recrutamento concluído → Fim', en: 'Muster complete → End' }, nextId: 'action_end', tone: 'primary' }],
  },
  muster_closest_settlement: {
    id: 'muster_closest_settlement',
    chart: 'muster',
    type: 'priority',
    title: { pt: 'Assentamento mais próximo de:', en: 'Settlement Closest To:' },
    body: {
      pt: 'Se houver MENOS de 6 Nazgûl em jogo: Primary = Nazgûl, Secondary = Nazgûl. Se 6+ Nazgûl em jogo: Primary = Elite, Secondary = Nazgûl. (Rotacione Elite → Regular → Nazgûl → Elite se faltar figura.)',
      en: 'If < 6 Nazgûl in play: Primary = Nazgûl, Secondary = Nazgûl. If 6+ Nazgûl in play: Primary = Elite, Secondary = Nazgûl. (Rotate Elite → Regular → Nazgûl → Elite if short.)',
    },
    priorityItems: [
      { pt: '1. Target em nação At War', en: '1. Target in nation At War' },
      { pt: '2. Target em nação Active', en: '2. Target in Active nation' },
      { pt: '3. Exército Mobile', en: '3. Mobile army' },
      { pt: '4. Target em nação Passive', en: '4. Target in Passive nation' },
    ],
    options: [{ label: { pt: 'Recrutamento concluído → Fim', en: 'Muster complete → End' }, nextId: 'action_end', tone: 'primary' }],
  },

  // =========================================================================
  // 8. EVENT FLOWCHART (Page 12)
  // =========================================================================
  event_start: {
    id: 'event_start',
    chart: 'event',
    type: 'decision',
    dieHint: 'event',
    title: { pt: 'Event: A Sombra tem uma carta Preferred jogável?', en: 'Event: Holding a playable Preferred card?' },
    body: {
      pt: 'Preferred: Character card na Corruption Strategy; Army ou Muster card na Military Strategy.',
      en: 'Preferred: Character card in Corruption Strategy; Army or Muster card in Military Strategy.',
    },
    options: [
      { label: { pt: 'Sim → Jogar carta Preferred (Prioridade)', en: 'Yes → Play Preferred card (Priority)' }, nextId: 'event_play_pref', tone: 'yes' },
      { label: { pt: 'Não → Estamos usando um dado Event?', en: 'No → Using an Event die?' }, nextId: 'event_using_die', tone: 'no' },
    ],
  },
  event_play_pref: {
    id: 'event_play_pref',
    chart: 'event',
    type: 'priority',
    title: { pt: 'Prioridade — Jogar Carta Preferred', en: 'Priority — Play Preferred Card' },
    priorityItems: [
      { pt: '1. Mão cheia (Full hand)', en: '1. Full hand' },
      { pt: '2. Preferred Event card', en: '2. Preferred Event card' },
      { pt: '3. [WoME] Preferred Faction Event card', en: '3. [WoME] Preferred Faction Event card' },
      { pt: '4. Ordem crescente de iniciativa (número menor primeiro)', en: '4. Ascending order of initiative (lowest number first)' },
    ],
    options: [{ label: { pt: 'Carta jogada → Fim', en: 'Card played → End' }, nextId: 'action_end', tone: 'primary' }],
  },
  event_using_die: {
    id: 'event_using_die',
    chart: 'event',
    type: 'decision',
    title: { pt: 'Está usando um dado Event (Palantír)?', en: 'Are you using an Event die (Palantír)?' },
    options: [
      { label: { pt: 'Sim', en: 'Yes' }, nextId: 'event_less_than_4', tone: 'yes' },
      { label: { pt: 'Não → Retornar à Fase 5', en: 'No → Return to Phase 5' }, nextId: 'action_end', tone: 'no' },
    ],
  },
  event_less_than_4: {
    id: 'event_less_than_4',
    chart: 'event',
    type: 'decision',
    title: { pt: 'Menos de 4 Event cards na mão (excluindo Faction)?', en: 'Holding fewer than 4 Event cards (excluding Faction)?' },
    options: [
      { label: { pt: 'Sim → Comprar 1 Preferred Event Card!', en: 'Yes → Draw a Preferred Event Card!' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não (4+ cartas) → Checar carta jogável', en: 'No (4+ cards) → Check any playable card' }, nextId: 'event_any_playable', tone: 'no' },
    ],
  },
  event_any_playable: {
    id: 'event_any_playable',
    chart: 'event',
    type: 'decision',
    title: { pt: 'Possui QUALQUER Event (ou Faction) card jogável na mão?', en: 'Holding ANY playable Event or Faction Event card?' },
    options: [
      { label: { pt: 'Sim → Jogar carta (Full hand > Event > Faction > Menor iniciativa)', en: 'Yes → Play card (Full hand > Event > Faction > Lowest initiative)' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não → Comprar 1 Preferred Event Card (se >6, descartar)', en: 'No → Draw a Preferred Event Card (if >6, discard)' }, nextId: 'event_discard', tone: 'no' },
    ],
  },
  event_discard: {
    id: 'event_discard',
    chart: 'event',
    type: 'priority',
    title: { pt: 'Event Card Discard (se acima de 6 cartas)', en: 'Event Card Discard (if above 6 cards)' },
    priorityItems: [
      { pt: '1. Carta NÃO Preferred', en: '1. Not Preferred card' },
      { pt: '2. Não usa o termo "Fellowship revealed"', en: '2. Doesn’t use the term "Fellowship revealed"' },
      { pt: '3. Não coloca Hunt tile', en: '3. Doesn’t place a tile' },
      { pt: '4. Ordem decrescente de iniciativa', en: '4. Descending order of initiative' },
    ],
    options: [{ label: { pt: 'Descartado (ou ≤ 6) → Fim', en: 'Discarded (or ≤ 6) → End' }, nextId: 'action_end', tone: 'primary' }],
  },
  event_2: {
    id: 'event_2',
    chart: 'event',
    type: 'decision',
    title: { pt: 'Event 2: Possui carta com "if Fellowship revealed"?', en: 'Event 2: Holding an "if Fellowship revealed" card?' },
    options: [
      { label: { pt: 'Sim → Jogar carta de Evento!', en: 'Yes → Play Event/Faction card!' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'event_2_corr', tone: 'no' },
    ],
  },
  event_2_corr: {
    id: 'event_2_corr',
    chart: 'event',
    type: 'decision',
    title: { pt: 'Possui carta que adiciona Corruption à Sociedade OU adiciona uma Hunt Tile?', en: 'Holding a card that adds Corruption to Fellowship OR adds a Hunt tile?' },
    options: [
      { label: { pt: 'Sim → Jogar carta de Evento!', en: 'Yes → Play Event/Faction card!' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não (< 4 cartas? Compre Character Event; senão volte à Fase 5)', en: 'No (< 4 cards? Draw Character Event; else return to Phase 5)' }, nextId: 'action_end', tone: 'no' },
    ],
  },

  // =========================================================================
  // 9. BATTLE FLOWCHART (Page 14)
  // =========================================================================
  battle_start: {
    id: 'battle_start',
    chart: 'battle',
    type: 'step',
    title: { pt: 'Batalha — Preparação da Rodada', en: 'Battle — Round Preparation' },
    body: {
      pt: '1) Se necessário para continuar um cerco, rebaixe 1 Elite para Regular. 2) Tropas de nações NÃO At War formam a retaguarda (rear-guard). 3) Jogador humano escolhe sua Combat Card ANTES do Queller!',
      en: '1) Downgrade 1 Elite to Regular to continue siege if necessary. 2) Troops from nations not At War form rear-guard. 3) Human player selects Combat Card BEFORE Queller!',
    },
    options: [{ label: { pt: 'Avaliar posição da Sombra', en: 'Evaluate Shadow role' }, nextId: 'battle_defending_sh', tone: 'primary' }],
  },
  battle_defending_sh: {
    id: 'battle_defending_sh',
    chart: 'battle',
    type: 'decision',
    title: { pt: 'A Sombra está DEFENDENDO em uma região de Stronghold (e ainda não está sob cerco)?', en: 'Shadow army defending in a Stronghold region and NOT under siege?' },
    options: [
      { label: { pt: 'Sim → Value Sombra ≤ Value Inimigo E menos de 8 unidades?', en: 'Yes → Shadow Value ≤ Enemy AND < 8 Army units?' }, nextId: 'battle_retreat_sh_check', tone: 'yes' },
      { label: { pt: 'Não', en: 'No' }, nextId: 'battle_attacking', tone: 'no' },
    ],
  },
  battle_retreat_sh_check: {
    id: 'battle_retreat_sh_check',
    chart: 'battle',
    type: 'decision',
    title: { pt: 'Army Value da Sombra ≤ Value Inimigo E menos de 8 unidades de Exército?', en: 'Shadow Army Value ≤ Enemy Value AND fewer than 8 Army units?' },
    options: [
      { label: { pt: 'Sim → RECUAR PARA O STRONGHOLD (Retreat into Stronghold)!', en: 'Yes → RETREAT INTO STRONGHOLD!' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não → Lutar em campo aberto', en: 'No → Fight field battle' }, nextId: 'battle_attacking', tone: 'no' },
    ],
  },
  battle_attacking: {
    id: 'battle_attacking',
    chart: 'battle',
    type: 'decision',
    title: { pt: 'A Sombra está ATACANDO nesta batalha?', en: 'Is the Shadow army ATTACKING?' },
    options: [
      { label: { pt: 'Sim (Atacando)', en: 'Yes (Attacking)' }, nextId: 'battle_atk_card_check', tone: 'yes' },
      { label: { pt: 'Não (Defendendo)', en: 'No (Defending)' }, nextId: 'battle_def_siege_or_r1', tone: 'no' },
    ],
  },
  battle_def_siege_or_r1: {
    id: 'battle_def_siege_or_r1',
    chart: 'battle',
    type: 'decision',
    title: { pt: 'Defendendo: Está sob cerco, lutando em região de Stronghold, OU é a Rodada 1 de combate?', en: 'Defending: Besieged, fighting in Stronghold region, OR Round 1 of combat?' },
    options: [
      { label: { pt: 'Sim → Escolher Combat Card de Defesa', en: 'Yes → Select Defense Combat Card' }, nextId: 'battle_def_card_prio', tone: 'yes' },
      { label: { pt: 'Não (Rodada 2+ em campo) → RECUAR (Retreat Priority)', en: 'No (Round 2+ field) → RETREAT (Region Priority)' }, nextId: 'battle_retreat_prio', tone: 'no' },
    ],
  },
  battle_retreat_prio: {
    id: 'battle_retreat_prio',
    chart: 'battle',
    type: 'priority',
    title: { pt: 'Prioridade de Região para Recuo (Retreat)', en: 'Retreat Region Priority' },
    priorityItems: [
      { pt: '1. Não cria Threat', en: '1. Doesn’t create Threat' },
      { pt: '2. Reduz distância até Target ou Exposed mais próximo', en: '2. Reduces distance to closest Target or Exposed' },
      { pt: '3. Região que aumenta nº de exércitos Mobile', en: '3. Region increasing number of Mobile armies' },
      { pt: '4. Região que aumenta nº de exércitos Aggressive', en: '4. Region increasing number of Aggressive armies' },
      { pt: '5. Assentamento', en: '5. Settlement' },
      { pt: '6. Região contendo maior Value da Sombra possível', en: '6. Region containing highest Value Shadow army' },
      { pt: '7. Região adjacente ao maior Value da Sombra', en: '7. Region adjacent to highest Value Shadow army' },
    ],
    options: [{ label: { pt: 'Recuo concluído → Fim da Batalha', en: 'Retreat done → End Battle' }, nextId: 'action_end', tone: 'primary' }],
  },
  battle_def_card_prio: {
    id: 'battle_def_card_prio',
    chart: 'battle',
    type: 'priority',
    title: { pt: 'Combat Card — Sombra Defendendo', en: 'Combat Card — Shadow Defending' },
    priorityItems: [
      { pt: '1. Strategy card que cancela a Combat Card dos Povos Livres', en: '1. Strategy card that cancels the Free Peoples card' },
      { pt: '2. Não usa o termo "Fellowship revealed"', en: '2. Doesn’t use the term "Fellowship revealed"' },
      { pt: '3. Não coloca Hunt tile nem adiciona Corruption', en: '3. Doesn’t place a tile or add Corruption' },
      { pt: '4. Ordem crescente de iniciativa em Character cards', en: '4. Ascending order of initiative on Character cards' },
    ],
    options: [{ label: { pt: 'Jogar carta & Rolar Combate', en: 'Play card & Roll Combat' }, nextId: 'battle_resolve_round', tone: 'primary' }],
  },
  battle_atk_card_check: {
    id: 'battle_atk_card_check',
    chart: 'battle',
    type: 'decision',
    title: { pt: 'Sombra Atacando — Escolha a situação aplicável para Combat Card:', en: 'Shadow Attacking — Choose applicable Combat Card situation:' },
    options: [
      { label: { pt: 'É um Sortie (com Character card jogável)', en: 'Sortie (holding playable Character card)' }, nextId: 'battle_atk_sortie_prio', tone: 'secondary' },
      { label: { pt: 'Contém o Witch-king E é a 1ª Rodada', en: 'Includes Witch-king AND Round 1' }, nextId: 'battle_atk_wk_prio', tone: 'yes' },
      { label: { pt: 'Sombra cercando OU >4 Event cards OU Call to Battle (WoME)', en: 'Shadow laying siege OR >4 Event cards OR Call to Battle' }, nextId: 'battle_atk_siege_prio', tone: 'primary' },
      { label: { pt: 'Nenhuma das acima → Não joga Combat Card', en: 'None of the above → No Combat Card' }, nextId: 'battle_resolve_round', tone: 'no' },
    ],
  },
  battle_atk_sortie_prio: {
    id: 'battle_atk_sortie_prio',
    chart: 'battle',
    type: 'priority',
    title: { pt: 'Combat Card — Sortie', en: 'Combat Card — Sortie' },
    priorityItems: [
      { pt: '1. Não usa "Fellowship revealed"', en: '1. Doesn’t use "Fellowship revealed"' },
      { pt: '2. Não coloca Hunt tile nem adiciona Corruption', en: '2. Doesn’t place a tile or add Corruption' },
      { pt: '3. Ordem crescente de iniciativa', en: '3. Ascending order of initiative' },
    ],
    options: [{ label: { pt: 'Jogar carta & Rolar Combate', en: 'Play card & Roll Combat' }, nextId: 'battle_resolve_round', tone: 'primary' }],
  },
  battle_atk_wk_prio: {
    id: 'battle_atk_wk_prio',
    chart: 'battle',
    type: 'priority',
    title: { pt: 'Combat Card — Witch-king (1ª Rodada — compra carta igual!)', en: 'Combat Card — Witch-king (Round 1 — draws matching card!)' },
    priorityItems: [
      { pt: '1. Strategy card', en: '1. Strategy card' },
      { pt: '2. Durin’s Bane', en: '2. Durin’s Bane' },
      { pt: '3. Character card', en: '3. Character card' },
      { pt: '4. Não usa "Fellowship revealed"', en: '4. Doesn’t use "Fellowship revealed"' },
      { pt: '5. Não coloca Hunt tile nem adiciona Corruption', en: '5. Doesn’t place a tile or add Corruption' },
      { pt: '6. Ordem crescente de iniciativa', en: '6. Ascending order of initiative' },
    ],
    options: [{ label: { pt: 'Jogar carta & Rolar Combate', en: 'Play card & Roll Combat' }, nextId: 'battle_resolve_round', tone: 'primary' }],
  },
  battle_atk_siege_prio: {
    id: 'battle_atk_siege_prio',
    chart: 'battle',
    type: 'priority',
    title: { pt: 'Combat Card — Cerco / Mão > 4 / Call to Battle', en: 'Combat Card — Siege / >4 Cards / Call to Battle' },
    priorityItems: [
      { pt: '1. Durin’s Bane', en: '1. Durin’s Bane' },
      { pt: '2. [WoME] Call to Battle card', en: '2. [WoME] Call to Battle card' },
      { pt: '3. Strategy card', en: '3. Strategy card' },
      { pt: '4. Character card', en: '4. Character card' },
      { pt: '5. Não usa "Fellowship revealed"', en: '5. Doesn’t use "Fellowship revealed"' },
      { pt: '6. Não coloca Hunt tile nem adiciona Corruption', en: '6. Doesn’t place a tile or add Corruption' },
      { pt: '7. Ordem crescente de iniciativa', en: '7. Ascending order of initiative' },
    ],
    options: [{ label: { pt: 'Jogar carta & Rolar Combate', en: 'Play card & Roll Combat' }, nextId: 'battle_resolve_round', tone: 'primary' }],
  },
  battle_resolve_round: {
    id: 'battle_resolve_round',
    chart: 'battle',
    type: 'priority',
    title: { pt: 'Resolver Combate & Remover Baixas da Sombra', en: 'Roll Combat & Remove Shadow Casualties' },
    body: {
      pt: '1) Role Combat Dice (máx. 5) • 2) Re-role erros por Liderança (máx. 5) • 3) Remova baixas da Sombra nesta ordem:',
      en: '1) Roll Combat Dice (max 5) • 2) Re-roll misses by Leadership (max 5) • 3) Remove Shadow casualties in this order:',
    },
    priorityItems: [
      { pt: '1. Maximize os efeitos de quaisquer Combat Cards jogadas', en: '1. Maximise the effects of any cards played' },
      { pt: '2. Mantenha o MAIOR Army Value com o menor número de unidades', en: '2. Maintain the HIGHEST Army Value with the lowest number of units' },
      { pt: '3. Mantenha pelo menos 1 unidade de cada nação presente', en: '3. Keep at least one unit of each nation' },
    ],
    options: [
      { label: { pt: 'Povos Livres ainda restam na batalha', en: 'Free Peoples remain in battle' }, nextId: 'battle_continue_check', tone: 'yes' },
      { label: { pt: 'Povos Livres eliminados / recuaram!', en: 'Free Peoples eliminated / retreated!' }, nextId: 'battle_advance_check', tone: 'primary' },
    ],
  },
  battle_continue_check: {
    id: 'battle_continue_check',
    chart: 'battle',
    type: 'decision',
    title: { pt: 'É Batalha em Campo OU Estratégia Militar OU Sociedade em Mordor — E a Sombra segue Aggressive (ou está defendendo)?', en: 'Field battle OR Military strategy OR Fellowship on Mordor Track — AND Shadow remains Aggressive (or defending)?' },
    options: [
      { label: { pt: 'Sim → Continuar para Próxima Rodada!', en: 'Yes → Continue to Next Round!' }, nextId: 'battle_start', tone: 'yes' },
      { label: { pt: 'Não → Encerrar Ataque / Batalha', en: 'No → Cease Attack / End Battle' }, nextId: 'action_end', tone: 'no' },
    ],
  },
  battle_advance_check: {
    id: 'battle_advance_check',
    chart: 'battle',
    type: 'decision',
    title: { pt: 'Avançar para a região conquistada? ALGUMA condição verdadeira: Vence o jogo / Diminui distância ao Target / Elimina Threat?', en: 'Advance into conquered region? ANY true: Wins the game / Decreases distance to closest Target / Negates Threat?' },
    options: [
      { label: { pt: 'Sim → MOVER MÁXIMO VALUE possível para a região!', en: 'Yes → MOVE MAXIMUM VALUE into region!' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não → Manter posição e Encerrar', en: 'No → Hold position and End' }, nextId: 'action_end', tone: 'no' },
    ],
  },

  // =========================================================================
  // 10. WARRIORS OF MIDDLE-EARTH (WoME) FACTION FLOWCHART (Page 13)
  // =========================================================================
  faction_play_start: {
    id: 'faction_play_start',
    chart: 'faction',
    type: 'decision',
    womeOnly: true,
    title: { pt: '[WoME] Possui Faction Event Card jogável na mão?', en: '[WoME] Holding a playable Faction Event card?' },
    options: [
      { label: { pt: 'Sim → Jogar (Preferred > Mobile ataca Target > Move Mobile > Muster)', en: 'Yes → Play (Preferred > Mobile attacks Target > Moves Mobile > Muster)' }, nextId: 'action_end', tone: 'yes' },
      { label: { pt: 'Não → Mover / Recrutar / Comprar Faction', en: 'No → Move / Recruit / Draw Faction' }, nextId: 'faction_recruit', tone: 'no' },
    ],
  },
  faction_recruit: {
    id: 'faction_recruit',
    chart: 'faction',
    type: 'priority',
    womeOnly: true,
    title: { pt: '[WoME] Recrutar ou Mover Facção', en: '[WoME] Recruit or Move Faction' },
    priorityItems: [
      { pt: 'Recrutar: Facção com mais Faction Event cards Preferred na mão/jogo → Trazer facção ou recrutar figuras', en: 'Recruit: Faction with most Preferred Faction Event cards → Bring faction into play or muster figures' },
      { pt: 'Mover: Priorize região da Sociedade (1 figura mais próxima) → Exército Mobile mais próximo → Maior Value', en: 'Move: Prioritize Fellowship region (nearest figure) → Nearest Mobile army → Highest Value army' },
      { pt: 'Black Sails + Corsairs: Mova para Cerco > Exército de maior Value', en: 'Black Sails + Corsairs: Move to Siege > Highest Value army' },
    ],
    options: [{ label: { pt: 'Ação de Facção concluída → Fim', en: 'Faction action complete → End' }, nextId: 'action_end', tone: 'primary' }],
  },

  // =========================================================================
  // TERMINAL OUTCOMES
  // =========================================================================
  action_pass: {
    id: 'action_pass',
    chart: 'corr_p5',
    type: 'action',
    isTerminal: true,
    title: { pt: 'Ação da Sombra: PASSAR (Pass)', en: 'Shadow Action: PASS' },
    body: {
      pt: 'A Sombra passa a vez sem gastar nenhum Action Die (permitido porque possui menos dados restantes que os Povos Livres).',
      en: 'Shadow passes its turn without spending an Action Die (legal because Shadow has fewer unused dice than Free Peoples).',
    },
  },
  action_end: {
    id: 'action_end',
    chart: 'corr_p5',
    type: 'action',
    isTerminal: true,
    title: { pt: 'Ação da Sombra Concluída!', en: 'Shadow Action Complete!' },
    body: {
      pt: 'Marque o dado gasto na aba Dados & Hunt, registre na Crônica se desejar e passe a vez de volta para os Povos Livres.',
      en: 'Mark the spent die in the Dice & Hunt tab, log to Chronicle if desired, and return play to the Free Peoples.',
    },
  },
};
