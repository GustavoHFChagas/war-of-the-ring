import type { LocalizedText } from '../i18n';
import type { FreePeoplesDieFace, ShadowDieFace } from '../icons/LotrIcons';

export interface GamePhaseInfo {
  id: number;
  name: LocalizedText;
  shortName: LocalizedText;
  summary: LocalizedText;
  quellerHint: LocalizedText;
}

export const GAME_PHASES: GamePhaseInfo[] = [
  {
    id: 1,
    name: { pt: '1. Recuperar Dados & Comprar Cartas', en: '1. Recover Action Dice & Draw Event Cards' },
    shortName: { pt: 'Recuperar', en: 'Recover' },
    summary: {
      pt: 'Recupere todos os Action Dice (ajuste por Personagens/Minions em jogo). Cada lado compra 1 carta de Character e 1 de Strategy (limite de 6 cartas na mão).',
      en: 'Recover all Action Dice (adjust for Characters/Minions in play). Both sides draw 1 Character and 1 Strategy Event card (hand limit 6).',
    },
    quellerHint: {
      pt: 'No Queller Bot, verifique se Corruption < Shadow VP (ou vice-versa) e descarte excedente usando a Discard Priority da estratégia atual.',
      en: 'In Queller Bot, check strategy switch condition and discard excess cards using the current strategy Discard Priority.',
    },
  },
  {
    id: 2,
    name: { pt: '2. Fase da Sociedade (Fellowship)', en: '2. Fellowship Phase' },
    shortName: { pt: 'Sociedade', en: 'Fellowship' },
    summary: {
      pt: 'Você pode Declarar a Sociedade (mover até o Progress, zerar para 0, ativar Nação e curar -1 Corruption em City/Stronghold livre), trocar o Guia ou Entrar em Mordor (em Morannon ou Minas Morgul).',
      en: 'You may Declare the Fellowship (move up to Progress, reset to 0, activate Nation & heal -1 Corruption in friendly City/Stronghold), change Guide, or Enter Mordor (from Morannon or Minas Morgul).',
    },
    quellerHint: {
      pt: 'Na Corruption Strategy, o Queller checa na Fase 2 se Corruption < Shadow VP para migrar para Military Strategy.',
      en: 'In Corruption Strategy, Queller checks in Phase 2 whether Corruption < Shadow VP to switch to Military Strategy.',
    },
  },
  {
    id: 3,
    name: { pt: '3. Alocação da Caçada (Hunt Allocation)', en: '3. Hunt Allocation' },
    shortName: { pt: 'Hunt Box', en: 'Hunt Box' },
    summary: {
      pt: 'A Sombra aloca Action Dice na Hunt Box (máx. = nº de Companions na Sociedade; mín. 1 se você colocou dado FP na Hunt Box no turno anterior).',
      en: 'Shadow allocates Action Dice to the Hunt Box (max = Companions in Fellowship; min 1 if FP placed a die in the Hunt Box last turn).',
    },
    quellerHint: {
      pt: 'Use o recomendador automático do Queller na Fase 3 para alocar exatamente o número de dados exigido pela estratégia.',
      en: 'Use Queller automatic Phase 3 allocator to assign the exact number of dice dictated by its current strategy.',
    },
  },
  {
    id: 4,
    name: { pt: '4. Rolagem de Ação (Action Roll)', en: '4. Action Roll' },
    shortName: { pt: 'Rolagem', en: 'Action Roll' },
    summary: {
      pt: 'Role todos os Action Dice restantes de Povos Livres e Sombra. Todos os resultados Eye da Sombra vão imediatamente para a Hunt Box.',
      en: 'Roll all remaining Free Peoples and Shadow Action Dice. All Shadow Eye results are immediately placed in the Hunt Box.',
    },
    quellerHint: {
      pt: 'A bandeja de dados do app já move automaticamente os Eyes da Sombra para a Hunt Box.',
      en: 'The app Dice Tray automatically moves rolled Shadow Eyes straight into the Hunt Box.',
    },
  },
  {
    id: 5,
    name: { pt: '5. Resolução de Ações (Action Resolution)', en: '5. Action Resolution' },
    shortName: { pt: 'Ações', en: 'Actions' },
    summary: {
      pt: 'Povos Livres agem primeiro; depois alternam ações até acabarem os dados. Quem tiver menos dados restantes pode Passar. Ao mover a Sociedade, resolva o Hunt Roll!',
      en: 'Free Peoples act first; then alternate spending Action Dice. The player with fewer unused dice may Pass. Whenever Fellowship moves, resolve the Hunt!',
    },
    quellerHint: {
      pt: 'Na vez da Sombra, siga o Queller Bot Phase 5 (ou compre uma carta do Baralho Solo) para escolher dado, Elven Ring e ação exata.',
      en: 'On Shadow turns, follow Queller Bot Phase 5 (or draw a Solo Card) to determine die selection, Elven Ring use, and exact action.',
    },
  },
  {
    id: 6,
    name: { pt: '6. Verificação de Vitória (Victory Check)', en: '6. Victory Check' },
    shortName: { pt: 'Vitória', en: 'Victory' },
    summary: {
      pt: 'Verifique Vitória Militar: Sombra ≥ 10 VP ou Povos Livres ≥ 4 VP. (Vitória do Anel / Corrupção 12 ocorre imediatamente durante o turno.)',
      en: 'Check Military Victory: Shadow ≥ 10 VP or Free Peoples ≥ 4 VP. (Ring / Corruption 12 victories happen immediately during the turn.)',
    },
    quellerHint: {
      pt: 'Em Mordor, se a Sociedade não tentou mover nem se esconder no turno inteiro, adicione +1 Corruption!',
      en: 'In Mordor, if the Fellowship neither attempted to move nor hid all turn, increase Corruption by +1!',
    },
  },
];

/** Exact 6 faces on official War of the Ring 2nd Edition Action Dice */
export const FREE_PEOPLES_DIE_FACES: FreePeoplesDieFace[] = [
  'character',
  'character',
  'muster',
  'muster_army',
  'event',
  'will_of_the_west',
];

export const SHADOW_DIE_FACES: ShadowDieFace[] = [
  'character',
  'army',
  'muster',
  'muster_army',
  'event',
  'eye',
];

export const DIE_FACE_LABELS: Record<ShadowDieFace | FreePeoplesDieFace, LocalizedText> = {
  character: { pt: 'Personagem (Character)', en: 'Character' },
  army: { pt: 'Exército (Army)', en: 'Army' },
  muster: { pt: 'Recrutar (Muster)', en: 'Muster' },
  muster_army: { pt: 'Muster / Army', en: 'Muster / Army' },
  event: { pt: 'Evento (Event)', en: 'Event' },
  eye: { pt: 'Olho de Sauron (Eye)', en: 'Eye of Sauron' },
  will_of_the_west: { pt: 'Vontade do Oeste (Will of the West)', en: 'Will of the West' },
};

export type FactionSide = 'fp' | 'shadow';

export interface NationDef {
  id: string;
  side: FactionSide;
  name: LocalizedText;
  startTrack: number; // 3 = top box (3 steps from At War), 2 = 2nd, 1 = 3rd, 0 = At War
  startActive: boolean;
  accentColor: string;
  strongholds: string[];
  cities: string[];
}

export const INITIAL_NATIONS: NationDef[] = [
  {
    id: 'elves',
    side: 'fp',
    name: { pt: 'Elfos', en: 'Elves' },
    startTrack: 3,
    startActive: true,
    accentColor: '#38bdf8',
    strongholds: ['Rivendell', 'Grey Havens', 'Woodland Realm', 'Lórien'],
    cities: [],
  },
  {
    id: 'dwarves',
    side: 'fp',
    name: { pt: 'Anões', en: 'Dwarves' },
    startTrack: 3,
    startActive: false,
    accentColor: '#d97706',
    strongholds: ['Erebor'],
    cities: [],
  },
  {
    id: 'north',
    side: 'fp',
    name: { pt: 'O Norte', en: 'The North' },
    startTrack: 3,
    startActive: false,
    accentColor: '#60a5fa',
    strongholds: [],
    cities: ['Bree', 'Carrock', 'Dale'],
  },
  {
    id: 'rohan',
    side: 'fp',
    name: { pt: 'Rohan', en: 'Rohan' },
    startTrack: 3,
    startActive: false,
    accentColor: '#34d399',
    strongholds: ["Helm's Deep"],
    cities: ['Edoras'],
  },
  {
    id: 'gondor',
    side: 'fp',
    name: { pt: 'Gondor', en: 'Gondor' },
    startTrack: 2,
    startActive: false,
    accentColor: '#93c5fd',
    strongholds: ['Minas Tirith', 'Dol Amroth'],
    cities: ['Pelargir'],
  },
  {
    id: 'sauron',
    side: 'shadow',
    name: { pt: 'Sauron', en: 'Sauron' },
    startTrack: 1,
    startActive: true,
    accentColor: '#ef4444',
    strongholds: ['Barad-dûr', 'Minas Morgul', 'Morannon', 'Dol Guldur', 'Mount Gundabad', 'Moria'],
    cities: [],
  },
  {
    id: 'isengard',
    side: 'shadow',
    name: { pt: 'Isengard', en: 'Isengard' },
    startTrack: 1,
    startActive: true,
    accentColor: '#f59e0b',
    strongholds: ['Orthanc'],
    cities: [],
  },
  {
    id: 'southrons',
    side: 'shadow',
    name: { pt: 'Sulistas & Orientais', en: 'Southrons & Easterlings' },
    startTrack: 2,
    startActive: true,
    accentColor: '#ea580c',
    strongholds: ['Umbar'],
    cities: [],
  },
];

export type CompanionStatus = 'fellowship' | 'separated' | 'eliminated' | 'promoted';

export interface CompanionDef {
  id: string;
  name: LocalizedText;
  level: number;
  leadership: number;
  guideAbility: LocalizedText;
  fieldAbility: LocalizedText;
  nationActivation?: string;
}

export const COMPANIONS_DATA: CompanionDef[] = [
  {
    id: 'gandalf_grey',
    name: { pt: 'Gandalf, o Cinzento', en: 'Gandalf the Grey' },
    level: 3,
    leadership: 1,
    guideAbility: {
      pt: 'Guia: Ao usar um dado Event para jogar uma Carta de Evento, compre outra carta do mesmo baralho.',
      en: 'Guide: When using an Event die to play an Event card, immediately draw another card of the same type.',
    },
    fieldAbility: {
      pt: 'Capitão do Oeste (+1 força de combate). Se sair da Sociedade ou morrer e houver Minion em jogo, pode promover para Gandalf, o Branco com Will of the West (+1 dado FP).',
      en: 'Captain of the West (+1 combat strength). If separated or eliminated while a Shadow Minion is in play, promotes to Gandalf the White via Will of the West (+1 FP die).',
    },
  },
  {
    id: 'strider',
    name: { pt: 'Passolargo (Strider)', en: 'Strider' },
    level: 3,
    leadership: 1,
    guideAbility: {
      pt: 'Guia: Pode usar QUALQUER Action Die (não apenas Character) para Esconder (Hide) a Sociedade.',
      en: 'Guide: May use ANY Action Die (not just Character) to Hide the Fellowship.',
    },
    fieldAbility: {
      pt: 'Capitão do Oeste. Em Minas Tirith, Dol Amroth ou Pelargir (sob controle FP), use Will of the West para promover a Aragorn – Herdeiro de Isildur (+1 dado FP).',
      en: 'Captain of the West. In friendly Minas Tirith, Dol Amroth, or Pelargir, use Will of the West to promote to Aragorn – Heir to Isildur (+1 FP die).',
    },
  },
  {
    id: 'boromir',
    name: { pt: 'Boromir', en: 'Boromir' },
    level: 2,
    leadership: 1,
    guideAbility: {
      pt: 'Sem habilidade especial de Guia (absorve 2 de dano de Caçada se sacrificado).',
      en: 'No Guide ability (absorbs 2 Hunt damage if taken as casualty).',
    },
    fieldAbility: {
      pt: 'Capitão do Oeste. Em Cidade ou Stronghold de Gondor, ativa Gondor e pode usar qualquer Action Die para avançar Gondor 1 espaço na trilha política.',
      en: 'Captain of the West. In a Gondor City/Stronghold, activates Gondor and may use any Action Die to advance Gondor 1 box on the Political Track.',
    },
    nationActivation: 'Gondor',
  },
  {
    id: 'legolas',
    name: { pt: 'Legolas', en: 'Legolas' },
    level: 2,
    leadership: 1,
    guideAbility: {
      pt: 'Sem habilidade especial de Guia (absorve 2 de dano de Caçada).',
      en: 'No Guide ability (absorbs 2 Hunt damage).',
    },
    fieldAbility: {
      pt: 'Em Stronghold Élfico, pode usar qualquer Action Die para avançar Elfos 1 espaço na trilha política.',
      en: 'In an Elven Stronghold, may use any Action Die to advance Elves 1 box on the Political Track.',
    },
    nationActivation: 'Elves',
  },
  {
    id: 'gimli',
    name: { pt: 'Gimli', en: 'Gimli' },
    level: 2,
    leadership: 1,
    guideAbility: {
      pt: 'Sem habilidade especial de Guia (absorve 2 de dano de Caçada).',
      en: 'No Guide ability (absorbs 2 Hunt damage).',
    },
    fieldAbility: {
      pt: 'Em Erebor, ativa os Anões e pode usar qualquer Action Die para avançar Anões 1 espaço na trilha política.',
      en: 'In Erebor, activates Dwarves and may use any Action Die to advance Dwarves 1 box on the Political Track.',
    },
    nationActivation: 'Dwarves',
  },
  {
    id: 'merry',
    name: { pt: 'Meriadoc (Merry)', en: 'Meriadoc (Merry)' },
    level: 1,
    leadership: 1,
    guideAbility: {
      pt: 'Guia (fora de Mordor): Se o Hunt Damage ≥ 1, pode separar-se para reduzir em 1. Se eliminado na Sociedade, volta em jogo como se tivesse separado.',
      en: 'Guide (outside Mordor): If Hunt Damage ≥ 1, separate to reduce by 1. If eliminated in Fellowship, immediately put in play as if separated.',
    },
    fieldAbility: {
      pt: 'Ativa Rohan em Edoras ou Helm’s Deep. Liderança 1.',
      en: 'Activates Rohan in Edoras or Helm’s Deep. Leadership 1.',
    },
    nationActivation: 'Rohan',
  },
  {
    id: 'pippin',
    name: { pt: 'Peregrin (Pippin)', en: 'Peregrin (Pippin)' },
    level: 1,
    leadership: 1,
    guideAbility: {
      pt: 'Guia (fora de Mordor): Se o Hunt Damage ≥ 1, pode separar-se para reduzir em 1. Se eliminado na Sociedade, volta em jogo como se tivesse separado.',
      en: 'Guide (outside Mordor): If Hunt Damage ≥ 1, separate to reduce by 1. If eliminated in Fellowship, immediately put in play as if separated.',
    },
    fieldAbility: {
      pt: 'Ativa Gondor em Minas Tirith, Dol Amroth ou Pelargir. Liderança 1.',
      en: 'Activates Gondor in Minas Tirith, Dol Amroth, or Pelargir. Leadership 1.',
    },
    nationActivation: 'Gondor',
  },
];

export interface MinionDef {
  id: 'saruman' | 'witch_king' | 'mouth_of_sauron';
  name: LocalizedText;
  level: string;
  leadership: number;
  prerequisite: LocalizedText;
  ability: LocalizedText;
}

export const SHADOW_MINIONS: MinionDef[] = [
  {
    id: 'saruman',
    name: { pt: 'Saruman', en: 'Saruman' },
    level: '0',
    leadership: 1,
    prerequisite: {
      pt: 'Isengard "At War". Recrute em Orthanc com 1 dado Muster (+1 dado Sombra no próximo turno).',
      en: 'Isengard "At War". Muster in Orthanc with 1 Muster die (+1 Shadow die next turn).',
    },
    ability: {
      pt: 'Não sai de Orthanc. Elites de Isengard contam como Líderes. Voz de Saruman (Muster): 1 Regular em cada assentamento de Isengard OU promove 2 Regulares em Orthanc a 2 Elites.',
      en: 'Cannot leave Orthanc. Isengard Elites count as Leaders. Voice of Saruman (Muster): 1 Regular in every Isengard settlement OR upgrade 2 Regulars in Orthanc to 2 Elites.',
    },
  },
  {
    id: 'witch_king',
    name: { pt: 'O Rei-Bruxo (Witch-king)', en: 'The Witch-king' },
    level: '∞',
    leadership: 2,
    prerequisite: {
      pt: 'Sauron "At War" E qualquer Nação dos Povos Livres "At War". Coloque em qualquer região com unidade de Sauron (+1 dado Sombra). Ativa TODAS as Nações FP.',
      en: 'Sauron "At War" AND any Free Peoples Nation "At War". Place in any region with a Sauron unit (+1 Shadow die). Immediately Activates all FP Nations.',
    },
    ability: {
      pt: 'Move com Nazgûl (alcance ilimitado). Se jogar Combat Card na 1ª rodada de batalha, compra imediatamente uma carta do mesmo tipo.',
      en: 'Moves with Nazgûl (unlimited range). If playing a Combat Card in round 1 of battle, immediately draw a matching Event card.',
    },
  },
  {
    id: 'mouth_of_sauron',
    name: { pt: 'Boca de Sauron (Mouth of Sauron)', en: 'The Mouth of Sauron' },
    level: '3',
    leadership: 2,
    prerequisite: {
      pt: 'Sociedade em Mordor OU todas as Nações FP "At War". Coloque em qualquer Stronghold de Sauron com 1 dado Muster (+1 dado Sombra).',
      en: 'Fellowship in Mordor OR all FP Nations "At War". Place in any Sauron Stronghold with 1 Muster die (+1 Shadow die).',
    },
    ability: {
      pt: 'Move até 3 regiões sozinho. Mensageiro da Torre Negra: pode converter 1 dado Muster em Army por turno. Liderança não é anulada por Gandalf, o Branco.',
      en: 'Moves up to 3 regions alone. Messenger of the Dark Tower: may convert 1 Muster die to Army each turn. Leadership is not cancelled by Gandalf the White.',
    },
  },
];

export type HuntTileKind = 'standard' | 'special_fp' | 'special_shadow';
export type HuntTileValueType = 'number' | 'eye' | 'die';

export interface HuntTile {
  id: string;
  kind: HuntTileKind;
  valueType: HuntTileValueType;
  value: number; // numeric damage (negative heals Corruption)
  reveal: boolean;
  stop: boolean;
  label: string;
  cardSource?: LocalizedText;
}

/**
 * 16 Official Standard Hunt Tiles (Beige) + 8 Special Hunt Tiles (4 Blue FP + 4 Red Shadow)
 */
export function createStandardHuntTiles(): HuntTile[] {
  const specs: Array<{ count: number; valueType: HuntTileValueType; value: number; reveal: boolean; label: string }> = [
    { count: 1, valueType: 'number', value: 3, reveal: false, label: '3' },
    { count: 3, valueType: 'number', value: 2, reveal: false, label: '2' },
    { count: 3, valueType: 'number', value: 1, reveal: false, label: '1' },
    { count: 1, valueType: 'number', value: 2, reveal: true, label: '2 + Reveal' },
    { count: 2, valueType: 'number', value: 1, reveal: true, label: '1 + Reveal' },
    { count: 2, valueType: 'number', value: 0, reveal: true, label: '0 + Reveal' },
    { count: 4, valueType: 'eye', value: 0, reveal: true, label: 'Eye + Reveal' },
  ];

  const tiles: HuntTile[] = [];
  let idx = 1;
  for (const s of specs) {
    for (let i = 0; i < s.count; i++) {
      tiles.push({
        id: `std-${idx++}`,
        kind: 'standard',
        valueType: s.valueType,
        value: s.value,
        reveal: s.reveal,
        stop: false,
        label: s.label,
      });
    }
  }
  return tiles;
}

export const SPECIAL_HUNT_TILES: HuntTile[] = [
  {
    id: 'spec-fp-cloaks',
    kind: 'special_fp',
    valueType: 'number',
    value: 0,
    reveal: false,
    stop: false,
    label: '0 (Elven Cloaks)',
    cardSource: { pt: 'Mantos Élficos (Elven Cloaks)', en: 'Elven Cloaks' },
  },
  {
    id: 'spec-fp-rope',
    kind: 'special_fp',
    valueType: 'number',
    value: 0,
    reveal: false,
    stop: false,
    label: '0 (Elven Rope)',
    cardSource: { pt: 'Corda Élfica (Elven Rope)', en: 'Elven Rope' },
  },
  {
    id: 'spec-fp-smeagol',
    kind: 'special_fp',
    valueType: 'number',
    value: -1,
    reveal: false,
    stop: false,
    label: '-1 (Sméagol)',
    cardSource: { pt: 'Sméagol Ajuda o Bom Mestre', en: 'Sméagol Helps Nice Master' },
  },
  {
    id: 'spec-fp-phial',
    kind: 'special_fp',
    valueType: 'number',
    value: -2,
    reveal: false,
    stop: false,
    label: '-2 (Phial of Galadriel)',
    cardSource: { pt: 'Frasco de Galadriel (Phial)', en: 'Phial of Galadriel' },
  },
  {
    id: 'spec-sh-3stop',
    kind: 'special_shadow',
    valueType: 'number',
    value: 3,
    reveal: false,
    stop: true,
    label: '3 + Stop',
    cardSource: { pt: 'Avante, Avante! (On, On They Went)', en: 'On, On They Went' },
  },
  {
    id: 'spec-sh-shelob',
    kind: 'special_shadow',
    valueType: 'die',
    value: 0,
    reveal: false,
    stop: true,
    label: 'Die + Stop (Shelob)',
    cardSource: { pt: 'Covil de Laracna (Shelob’s Lair)', en: "Shelob's Lair" },
  },
  {
    id: 'spec-sh-ringmine',
    kind: 'special_shadow',
    valueType: 'eye',
    value: 0,
    reveal: true,
    stop: true,
    label: 'Eye + Reveal + Stop',
    cardSource: { pt: 'O Anel é Meu! (The Ring is Mine!)', en: 'The Ring is Mine!' },
  },
  {
    id: 'spec-sh-giveit',
    kind: 'special_shadow',
    valueType: 'number',
    value: 1,
    reveal: true,
    stop: true,
    label: '1 + Reveal + Stop',
    cardSource: { pt: 'Dê para Nóss! (Give It to Uss!)', en: 'Give It to Uss!' },
  },
];

/** Queller Bot v3.2 Starting Cheat Sheet (Page 4 of Queller 3.2 PDF) */
export interface CheatSheetTarget {
  target: string;
  valueForMobile: number;
  closestFor: string[];
  startingMobileArmy?: string;
}

export const QUELLER_CHEAT_SHEET_TARGETS: CheatSheetTarget[] = [
  { target: 'Rivendell', valueForMobile: 10, closestFor: ['Mount Gundabad', 'North Dunland'] },
  { target: 'Lórien', valueForMobile: 13, closestFor: ['Dol Guldur', 'Moria', 'North Dunland'], startingMobileArmy: 'Dol Guldur (13)' },
  { target: 'Woodland Realm', valueForMobile: 9, closestFor: ['Dol Guldur', 'Mount Gundabad'] },
  { target: 'Erebor', valueForMobile: 13, closestFor: ['North Rhûn', 'Easterlings'] },
  { target: "Helm's Deep", valueForMobile: 3, closestFor: ['Orthanc', 'South Dunland'], startingMobileArmy: 'Orthanc (11)' },
  { target: 'Grey Havens', valueForMobile: 9, closestFor: ['Mount Gundabad', 'North Dunland'] },
  { target: 'Minas Tirith', valueForMobile: 15, closestFor: ['Mordor', 'Southrons'] },
  { target: 'Dol Amroth', valueForMobile: 9, closestFor: ['Umbar / Southrons'] },
];

export const QUELLER_INITIAL_MOVES = [
  { die: 1, sources: ['Barad-dûr', 'Núrn'], destination: 'Gorgoroth', mobileResult: 'Sim — Minas Tirith' },
  { die: 2, sources: ['Gorgoroth', 'Morannon'], destination: 'Minas Morgul', mobileResult: 'Sim — Minas Tirith' },
  {
    die: 3,
    sources: ['Far Harad', 'Umbar (deixar 1)'],
    destination: 'Near Harad',
    mobileResult: 'Sim — Minas Tirith (não Pelargir pois Gondor está inativa)',
  },
];

export interface GlossaryEntry {
  term: string;
  definition: LocalizedText;
}

export const QUELLER_GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Aggressive',
    definition: {
      pt: 'Exército de uma nação ativa cujo Value ≥ Value do exército inimigo; OU exército no limite de empilhamento (10) contendo o Witch-king ou 5 de liderança.',
      en: 'An army of an active nation whose Value ≥ opposing army Value; OR an army at stacking limit containing the Witch-king or 5 leadership.',
    },
  },
  {
    term: 'Exposed',
    definition: {
      pt: 'Um Target vazio cujo caminho mais curto a partir de um exército da Sombra esteja livre de exércitos inimigos.',
      en: "An empty target whose shortest path from a Shadow army is clear of enemy armies.",
    },
  },
  {
    term: 'Garrison',
    definition: {
      pt: 'Um exército dentro de um Stronghold ou em uma região de Stronghold.',
      en: 'An army inside a Stronghold or in a Stronghold region.',
    },
  },
  {
    term: 'Mobile',
    definition: {
      pt: 'Exército que pode mover-se em direção ao Target sem criar Threat E: (a) é Aggressive contra seu Target mais próximo (ou dentro da mesma fronteira nacional) e todos os exércitos na rota mais curta; OU (b) tornaria um cerco passivo em Aggressive; OU (c) atingiu o limite de empilhamento.',
      en: 'An army that can move towards its target without creating threat AND: is aggressive against its closest target (or one within the same national border) and all armies on the shortest route; OR would turn a passive siege aggressive; OR has hit stacking limit.',
    },
  },
  {
    term: 'Passive',
    definition: {
      pt: 'Qualquer exército que não seja Aggressive.',
      en: 'An army that is not aggressive.',
    },
  },
  {
    term: 'Preferred',
    definition: {
      pt: 'Corruption Strategy = cartas com símbolo Character. Military Strategy = cartas com símbolo Army ou Muster.',
      en: 'Corruption strategy = cards with a Character symbol. Military strategy = cards with an Army or Muster symbol.',
    },
  },
  {
    term: 'Primary / Secondary',
    definition: {
      pt: 'Primary: região de recrutamento (muster) mais próxima do Target ou exército definido. Secondary: região de muster mais próxima da Primary.',
      en: 'Primary: muster region closest to the defined target or army. Secondary: muster region closest to the Primary.',
    },
  },
  {
    term: 'Target (Ordem de desempate por distância)',
    definition: {
      pt: '1. Stronghold da Sombra conquistado • 2. Exército FP criando Threat • 3. Stronghold não cercado por exército Mobile (At War > Active > Passive) • 4. Cidade FP não conquistada (At War > Active) • 5. Garrison de menor Value.',
      en: '1. Conquered Shadow Stronghold • 2. FP army creating Threat • 3. Stronghold not besieged by a Mobile Shadow army (At War > Active > Passive) • 4. Unconquered FP city (At War > Active) • 5. Lowest Value garrison.',
    },
  },
  {
    term: 'Threat',
    definition: {
      pt: 'Região contendo: (a) exército FP de nação ativa a até 2 regiões de um Stronghold não conquistado da Sombra com Value maior que a guarnição da Sombra (exclui garrisons FP); OU (b) < 4 HP de unidades Sombra na guarnição de Orthanc com Saruman e Ents em jogo (ou sem WoME, Gandalf the White em jogo + Companion em Fangorn).',
      en: 'Region containing: active FP army within 2 regions of an unconquered Shadow Stronghold with higher Value than the Shadow garrison (exclude FP garrisons); OR <4 HP Shadow units in Orthanc with Saruman while Ents are in play (or without WoME, Gandalf the White in play and a Companion in Fangorn).',
    },
  },
  {
    term: 'Value',
    definition: {
      pt: '+1 por HP • +1 por dado de combate incl. Captain of the West (máx. 5) • +1 por liderança (máx. menor entre 5 e total de unidades) • +1 por Captain of the West • +1 defendendo em Fortificação/Cidade • ×1.5 (arredondado p/ baixo) defendendo em Stronghold (HP multiplicado só para as 5 unidades mais fortes) • ×0.5 em Sortie • Exclua Saruman ao avaliar Mobile.',
      en: '+1 per HP • +1 per combat die incl. Captain of the West (max 5) • +1 per leadership (capped at min(5, total units)) • +1 per Captain of the West • +1 defending in Fortification/City • ×1.5 (rounded down) defending in Stronghold (only top 5 units HP multiplied) • ×0.5 for Sorties • Exclude Saruman when checking Mobile.',
    },
  },
];

export const QUELLER_GENERAL_RULES: Array<{ num: number; category: LocalizedText; text: LocalizedText }> = [
  {
    num: 1,
    category: { pt: 'Ações', en: 'Actions' },
    text: {
      pt: 'As regras do jogo prevalecem sobre o Queller (ex.: ele nunca executa uma ação sem o dado necessário).',
      en: "Game rules override Queller's actions (e.g. it won't execute an action it doesn't have a die for).",
    },
  },
  {
    num: 2,
    category: { pt: 'Ações', en: 'Actions' },
    text: {
      pt: 'Nunca execute uma ação que faça o Queller perder ou desperdiçar uma vitória imediata.',
      en: 'Never carry out an action that would cause Queller to lose or miss an immediate win.',
    },
  },
  {
    num: 3,
    category: { pt: 'Ações', en: 'Actions' },
    text: {
      pt: 'Em empates entre opções igualmente válidas, role um dado para decidir aleatoriamente.',
      en: 'Where Queller has multiple equally valid options, roll a die to select one at random.',
    },
  },
  {
    num: 4,
    category: { pt: 'Exércitos', en: 'Armies' },
    text: {
      pt: 'Nunca mova de forma a criar uma Threat, salvo se o movimento diminuir a distância até ela. Divida o exército se a força dividida ainda atender aos critérios.',
      en: 'Never move in a way that creates Threat unless it decreases distance to it. Split an army if the split force still meets the requirements.',
    },
  },
  {
    num: 5,
    category: { pt: 'Exércitos', en: 'Armies' },
    text: {
      pt: 'Ao mover de uma região contendo a Sociedade, deixe 1 Nazgûl, 1 Regular e 1 figura de Faction (se houver dados na Hunt Box, Progresso fora de Mordor e o critério ainda for atendido). Ignore ao atacar.',
      en: 'When leaving the Fellowship region, leave a Nazgûl, Regular, and Faction figure if Eyes are in the Hunt Box and Progress places them outside Mordor (if move criteria are still met). Ignore when attacking.',
    },
  },
  {
    num: 6,
    category: { pt: 'Exércitos', en: 'Armies' },
    text: {
      pt: 'Considere AMBOS os movimentos ao avaliar um dado Army. Se os 2 movimentos combinados atenderem a condição, ela é verdadeira.',
      en: 'Consider BOTH moves when evaluating true/false and priorities for an Army die. If two moves combined meet a condition, it is true.',
    },
  },
  {
    num: 7,
    category: { pt: 'Batalhas', en: 'Battles' },
    text: {
      pt: 'O jogador humano escolhe e revela sua Combat Card ANTES do Queller. Só exércitos Aggressive atacam. Remova unidades para suportar cartas até o exército ficar Passive.',
      en: 'The human player must select and play their Combat Card BEFORE Queller. Only Aggressive armies attack. Remove units to support cards until the army would become Passive.',
    },
  },
  {
    num: 8,
    category: { pt: 'Cartas', en: 'Cards' },
    text: {
      pt: 'Não jogue uma carta se qualquer parágrafo for inelegível, não tiver efeito, fizer o mesmo que o dado usado faria, ou exigir ataque de exército Passive. Use cartas "em jogo" na primeira oportunidade.',
      en: 'Do not play a card if any paragraph is ineligible, would have no effect, achieves the same thing the die used would, or requires a Passive army to attack. Use "in play" cards at the first opportunity.',
    },
  },
  {
    num: 9,
    category: { pt: 'Dados', en: 'Dice' },
    text: {
      pt: 'Use Muster/Army quando não houver Army ou Muster puro. Sem isso, use Messenger of the Dark Tower (Boca de Sauron) se possível. Ao descartar dados, escolha aleatoriamente entre os não-Preferred.',
      en: 'Use Muster/Army when unable to play pure Army or Muster. If none, use Messenger of the Dark Tower if possible. When discarding dice, pick randomly from non-preferred dice.',
    },
  },
  {
    num: 10,
    category: { pt: 'Recrutamento', en: 'Muster' },
    text: {
      pt: 'Se não puder recrutar a unidade especificada, rotacione: Elite → Regular → Nazgûl → Elite. Em Isengard com Saruman em jogo, use Voice of Saruman (upgrade se Orthanc sob Threat; senão muster se houver 3 Regulares).',
      en: 'If unable to muster the specified unit, rotate: Elite → Regular → Nazgûl → Elite. If Primary is Isengard with Saruman in play, use Voice of Saruman (upgrade if Orthanc under Threat; else muster if 3 Regulars available).',
    },
  },
];

export const SETUP_CHECKLIST: Array<{ id: string; text: LocalizedText }> = [
  {
    id: 'board',
    text: {
      pt: 'Posicione o tabuleiro, Marcadores de VP no 0, Progresso da Sociedade (Hidden) e Corrupção no 0.',
      en: 'Set up the board, Victory Point markers at 0, Fellowship Progress (Hidden) and Corruption at 0.',
    },
  },
  {
    id: 'fellowship',
    text: {
      pt: 'Coloque Frodo & Sam em Rivendell, os 7 Companions na Fellowship Box com Gandalf o Cinzento como Guia. Separe Aragorn, Gandalf o Branco e Gollum.',
      en: 'Place Ring-bearers in Rivendell, all 7 Companions in Fellowship Box with Gandalf the Grey as Guide. Set aside Aragorn, Gandalf the White, and Gollum.',
    },
  },
  {
    id: 'rings',
    text: {
      pt: 'Coloque os 3 Anéis Élficos (lado azul do Anel para cima) na caixa dos Povos Livres.',
      en: 'Place the 3 Elven Ring counters (Ring side up) in the Free Peoples Elven Rings box.',
    },
  },
  {
    id: 'minions',
    text: {
      pt: 'Separe os 3 Minions da Sombra (Saruman, Rei-Bruxo, Boca de Sauron) e seus 3 Action Dice extras.',
      en: 'Set aside the 3 Shadow Minions (Saruman, Witch-king, Mouth of Sauron) and their 3 extra Action Dice.',
    },
  },
  {
    id: 'decks',
    text: {
      pt: 'Embaralhe os 4 baralhos de Event Cards (24 cartas cada: FP Character/Strategy, Shadow Character/Strategy).',
      en: 'Shuffle all 4 Event Card decks (24 cards each: FP Character/Strategy, Shadow Character/Strategy).',
    },
  },
  {
    id: 'hunt',
    text: {
      pt: 'Coloque as 16 Standard Hunt Tiles (bege) no Hunt Pool (ou use o Hunt Bag digital aqui!). Separe as 8 Special Tiles (4 azuis, 4 vermelhas).',
      en: 'Place the 16 Standard Hunt Tiles (beige) in the Hunt Pool (or use the digital Hunt Bag here!). Set aside the 8 Special Tiles (4 blue, 4 red).',
    },
  },
  {
    id: 'dice',
    text: {
      pt: 'Entregue 4 Action Dice azuis aos Povos Livres e 7 Action Dice vermelhos à Sombra.',
      en: 'Give 4 blue Action Dice to Free Peoples and 7 red Action Dice to Shadow.',
    },
  },
  {
    id: 'politics',
    text: {
      pt: 'Trilha Política: Topo (3) = Elfos (Ativo), Anões, Norte, Rohan (Passivos); Meio (2) = Gondor (Passivo), Sulistas & Orientais (Ativo); Base (1) = Sauron & Isengard (Ativos).',
      en: 'Political Track: Top (3) = Elves (Active), Dwarves, North, Rohan (Passive); Middle (2) = Gondor (Passive), Southrons & Easterlings (Active); Bottom (1) = Sauron & Isengard (Active).',
    },
  },
  {
    id: 'queller',
    text: {
      pt: 'Queller Bot: Role 1 dado para definir a estratégia inicial da Sombra (1–3 Corruption / 4–6 Military).',
      en: 'Queller Bot: Roll 1 die to pick initial Shadow strategy (1–3 Corruption / 4–6 Military).',
    },
  },
];

export const OFFICIAL_FAQ_HIGHLIGHTS: Array<{ title: LocalizedText; text: LocalizedText }> = [
  {
    title: { pt: 'Sociedade Revelada pela Caçada', en: 'Fellowship Revealed by a Hunt' },
    text: {
      pt: 'Ao ser revelada por uma Hunt Tile, a Sociedade NÃO pode terminar o movimento em uma Cidade ou Stronghold controlado pelos Povos Livres.',
      en: 'When revealed by a Hunt Tile, the Fellowship can NEVER end its movement in a Free Peoples City or Stronghold controlled by the Free Peoples.',
    },
  },
  {
    title: { pt: 'Declarando em Stronghold/Cidade FP', en: 'Declaring in Friendly Stronghold/City' },
    text: {
      pt: 'Se a Sociedade for declarada em uma Cidade/Stronghold FP e um efeito forçar comprar uma Hunt Tile, ignore o ícone Reveal da tile.',
      en: 'If declared in a friendly FP City/Stronghold and forced to draw a Hunt Tile, ignore any Reveal icon on the drawn tile.',
    },
  },
  {
    title: { pt: 'Passando por Strongholds da Sombra', en: 'Passing Through Shadow Strongholds' },
    text: {
      pt: 'Ao ser revelada pela Sombra, se a rota traçada atravessar, sair ou entrar em Strongholds da Sombra, compre 1 Hunt Tile extra para CADA Stronghold (além do Hunt principal; Eye vale 0 nesses draws extras).',
      en: 'When revealed by Shadow, if the traced path moves through, from, or into Shadow Strongholds, draw 1 extra Hunt Tile per Stronghold (Eye counts as 0 on these extra draws).',
    },
  },
  {
    title: { pt: 'Limite de Mão ao Comprar Cartas', en: 'Hand Limit When Drawing Cards' },
    text: {
      pt: 'Complete TODAS as compras da fase/ação antes de descartar até o limite de 6 cartas (ex.: com 6 cartas, compre 2 e depois descarte 2).',
      en: 'Complete ALL draws of the phase/action before discarding down to the 6-card hand limit (e.g., holding 6, draw 2 then discard 2).',
    },
  },
  {
    title: { pt: 'Múltiplos Movimentos no Mesmo Turno', en: 'Multiple Moves in One Turn' },
    text: {
      pt: 'Um mesmo Exército pode se mover várias vezes no mesmo turno, desde que utilize um Action Die diferente para cada movimento.',
      en: 'An Army may move multiple times in the same turn, provided it uses a different Action Die for each movement.',
    },
  },
  {
    title: { pt: 'Mordor: Sem Movimento no Turno', en: 'Mordor: Stationary Turn Penalty' },
    text: {
      pt: 'Na Trilha de Mordor, se os Povos Livres não tentarem mover nem esconder a Sociedade durante um turno inteiro, aumente Corruption em +1 no fim do turno.',
      en: 'On the Mordor Track, if the Free Peoples fail to attempt to move or hide during an entire game turn, increase Corruption by +1.',
    },
  },
];
