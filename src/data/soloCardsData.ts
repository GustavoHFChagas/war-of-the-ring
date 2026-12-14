import type { LocalizedText } from '../i18n';

export type SoloDeckType = 'character' | 'army' | 'muster' | 'event' | 'muster_army';

export interface SoloActionCard {
  id: string;
  deck: SoloDeckType;
  title: LocalizedText;
  ruleReminder: LocalizedText;
  instruction: LocalizedText;
  isDiplomatic?: boolean;
  isElvenRingCard?: boolean;
  subDeckRedirect?: 'muster' | 'army';
}

/**
 * Complete card-driven Solo Action Deck faithfully digitized from War_of_the_Ring_solo_cards.pdf
 */
export const SOLO_CARDS_MASTER: SoloActionCard[] = [
  // === CHARACTER DECK (14 cards: 9 on p2 + 3 on p4 + 2 on p10) ===
  {
    id: 'char-1',
    deck: 'character',
    title: { pt: 'Líder Move / Ataca com Exército', en: 'Leader Moves / Attacks with Armies' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder para região livre adjacente, ou ataque um exército inimigo adjacente.',
      en: 'Move an Army with a Leader to an adjacent free region, or attack an enemy Army in an adjacent region.',
    },
    instruction: {
      pt: 'Mova um exército de SAURON com Líder em direção ao Assentamento mais próximo. Ou ataque (se At War).',
      en: 'Move SAURON army with a Leader toward the closest Settlement. Or attack (if At War).',
    },
  },
  {
    id: 'char-2',
    deck: 'character',
    title: { pt: 'Líder Move / Ataca com Exército', en: 'Leader Moves / Attacks with Armies' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder para região livre adjacente, ou mova todos os Nazgûl.',
      en: 'Move an Army with a Leader to an adjacent free region, or move all Nazgûl.',
    },
    instruction: {
      pt: 'Mova um exército da SOMBRA com Líder em direção ao Assentamento mais próximo. OU mova NAZGÛL.',
      en: 'Move SHADOW army with a Leader toward the closest Settlement. OR move NAZGÛL.',
    },
  },
  {
    id: 'char-3',
    deck: 'character',
    title: { pt: 'Líder Move / Ataca com Exército', en: 'Leader Moves / Attacks with Armies' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder para região livre adjacente, ou ataque um exército inimigo adjacente.',
      en: 'Move an Army with a Leader to an adjacent free region, or attack an enemy Army in an adjacent region.',
    },
    instruction: {
      pt: 'Mova um exército de SAURON com Líder em direção ao Assentamento mais próximo. Ou ataque (se At War).',
      en: 'Move SAURON army with a Leader toward the closest Settlement. Or attack (if At War).',
    },
  },
  {
    id: 'char-4',
    deck: 'character',
    title: { pt: 'Líder Move / Ataca com Exército', en: 'Leader Moves / Attacks with Armies' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder para região livre adjacente, ou ataque um exército inimigo adjacente.',
      en: 'Move an Army with a Leader to an adjacent free region, or attack an enemy Army in an adjacent region.',
    },
    instruction: {
      pt: 'Mova um exército de ISENGARD com Líder em direção ao Assentamento mais próximo. Ou ataque (se At War).',
      en: 'Move ISENGARD army with a Leader toward the closest Settlement. Or attack (if At War).',
    },
  },
  {
    id: 'char-5',
    deck: 'character',
    title: { pt: 'Mover Nazgûl', en: 'Move Nazgûl' },
    ruleReminder: {
      pt: 'Mova todos os Nazgûl (e o Rei-Bruxo, se em jogo) para qualquer região permitida no mapa.',
      en: 'Move all Nazgûl (including Witch-king if in play) anywhere legal on the map.',
    },
    instruction: {
      pt: 'Mova NAZGÛL (priorize a região da Sociedade ou exércitos atacantes sem liderança máxima).',
      en: 'Move NAZGÛL (prioritize the Fellowship region or attacking armies needing leadership).',
    },
  },
  {
    id: 'char-6',
    deck: 'character',
    title: { pt: 'Líder Move / Ataca com Exército', en: 'Leader Moves / Attacks with Armies' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder para região livre adjacente, ou ataque um exército inimigo adjacente.',
      en: 'Move an Army with a Leader to an adjacent free region, or attack an enemy Army in an adjacent region.',
    },
    instruction: {
      pt: 'Mova um exército de ISENGARD com Líder em direção ao Assentamento mais próximo. Ou ataque (se At War).',
      en: 'Move ISENGARD army with a Leader toward the closest Settlement. Or attack (if At War).',
    },
  },
  {
    id: 'char-7',
    deck: 'character',
    title: { pt: 'Líder Move / Ataca com Exército', en: 'Leader Moves / Attacks with Armies' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder para região livre adjacente, ou ataque um exército inimigo adjacente.',
      en: 'Move an Army with a Leader to an adjacent free region, or attack an enemy Army in an adjacent region.',
    },
    instruction: {
      pt: 'Mova um exército de SULISTAS & ORIENTAIS com Líder em direção ao Assentamento mais próximo. Ou ataque (se At War).',
      en: 'Move SOUTHRONS & EASTERLINGS army with a Leader toward the closest Settlement. Or attack (if At War).',
    },
  },
  {
    id: 'char-8',
    deck: 'character',
    title: { pt: 'Mover Nazgûl', en: 'Move Nazgûl' },
    ruleReminder: {
      pt: 'Mova todos os Nazgûl (e o Rei-Bruxo, se em jogo) para qualquer região permitida no mapa.',
      en: 'Move all Nazgûl (including Witch-king if in play) anywhere legal on the map.',
    },
    instruction: {
      pt: 'Mova NAZGÛL (priorize a região da Sociedade ou exércitos prontos para cerco).',
      en: 'Move NAZGÛL (prioritize the Fellowship region or armies preparing a siege).',
    },
  },
  {
    id: 'char-9',
    deck: 'character',
    title: { pt: 'Líder Move / Ataca com Exército', en: 'Leader Moves / Attacks with Armies' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder para região livre adjacente, ou ataque um exército inimigo adjacente.',
      en: 'Move an Army with a Leader to an adjacent free region, or attack an enemy Army in an adjacent region.',
    },
    instruction: {
      pt: 'Mova um exército de SULISTAS & ORIENTAIS com Líder em direção ao Assentamento mais próximo. Ou ataque (se At War).',
      en: 'Move SOUTHRONS & EASTERLINGS army with a Leader toward the closest Settlement. Or attack (if At War).',
    },
  },
  {
    id: 'char-10',
    deck: 'character',
    title: { pt: 'Líder Move / Ataca (Menor Guarnição)', en: 'Leader Moves / Attacks (Least Units)' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder para região livre adjacente, ou ataque.',
      en: 'Move an Army with a Leader to an adjacent free region, or attack.',
    },
    instruction: {
      pt: 'Mova um exército da SOMBRA com Líder em direção ao Assentamento mais próximo com MENOS UNIDADES.',
      en: 'Move SHADOW army with a Leader toward the closest Settlement with the LEAST UNITS.',
    },
  },
  {
    id: 'char-11',
    deck: 'character',
    title: { pt: 'Líder Move / Ataca com Exército', en: 'Leader Moves / Attacks with Armies' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder para região livre adjacente, ou ataque.',
      en: 'Move an Army with a Leader to an adjacent free region, or attack.',
    },
    instruction: {
      pt: 'Mova um exército da SOMBRA com Líder em direção ao Assentamento mais próximo. Ou ataque (se At War).',
      en: 'Move SHADOW army with a Leader toward the closest Settlement. Or attack (if At War).',
    },
  },
  {
    id: 'char-12',
    deck: 'character',
    title: { pt: 'Caçar Companheiro', en: 'Hunt Companion' },
    ruleReminder: {
      pt: 'Mova um Exército com Líder em direção a um Companheiro dos Povos Livres.',
      en: 'Move an Army with a Leader toward a Free Peoples Companion.',
    },
    instruction: {
      pt: 'Mova um exército da SOMBRA com Líder em direção ao COMPANHEIRO (Companion) mais próximo.',
      en: 'Move SHADOW army with a Leader toward the closest COMPANION.',
    },
  },
  {
    id: 'char-13',
    deck: 'character',
    title: { pt: 'Jogar Carta de Evento (Character)', en: 'Play a Character Event Card' },
    ruleReminder: {
      pt: 'Jogue uma Carta de Evento com símbolo de Character da mão da Sombra.',
      en: 'Play a CHARACTER Event Card from the Shadow hand.',
    },
    instruction: {
      pt: 'Jogue uma CARTA DE EVENTO CHARACTER da mão (se não houver jogável, compre outra carta do baralho solo).',
      en: 'Play a CHARACTER Event Card from hand (if none playable, draw another solo card).',
    },
  },
  {
    id: 'char-14',
    deck: 'character',
    title: { pt: 'Jogar Carta de Evento (Character)', en: 'Play a Character Event Card' },
    ruleReminder: {
      pt: 'Jogue uma Carta de Evento com símbolo de Character da mão da Sombra.',
      en: 'Play a CHARACTER Event Card from the Shadow hand.',
    },
    instruction: {
      pt: 'Jogue uma CARTA DE EVENTO CHARACTER da mão (se não houver jogável, compre outra carta do baralho solo).',
      en: 'Play a CHARACTER Event Card from hand (if none playable, draw another solo card).',
    },
  },

  // === ARMY DECK (6 cards from p4) ===
  {
    id: 'army-1',
    deck: 'army',
    title: { pt: 'Mover Dois Exércitos Diferentes', en: 'Move Two Different Armies' },
    ruleReminder: {
      pt: 'Mova até dois Exércitos diferentes para regiões livres adjacentes.',
      en: 'Move up to two different Armies from their regions to adjacent free regions.',
    },
    instruction: {
      pt: 'Mova DOIS exércitos da Sombra DIFERENTES em direção ao Assentamento mais próximo.',
      en: 'Move TWO DIFFERENT Shadow Armies toward the closest Settlement.',
    },
  },
  {
    id: 'army-2',
    deck: 'army',
    title: { pt: 'Mover Dois Exércitos da Mesma Nação', en: 'Move Two of the Same Armies' },
    ruleReminder: {
      pt: 'Mova até dois Exércitos diferentes para regiões livres adjacentes.',
      en: 'Move up to two different Armies from their regions to adjacent free regions.',
    },
    instruction: {
      pt: 'Mova DOIS exércitos da MESMA nação em direção ao Assentamento mais próximo.',
      en: 'Move two of THE SAME nation armies toward the closest Settlement.',
    },
  },
  {
    id: 'army-3',
    deck: 'army',
    title: { pt: 'Atacar Exército Inimigo', en: 'Attack an Enemy Army' },
    ruleReminder: {
      pt: 'Ataque um exército inimigo adjacente (ou conduza batalha de cerco/sortie).',
      en: 'Attack an enemy Army in an adjacent region (or conduct Siege battle or sortie).',
    },
    instruction: {
      pt: 'Se AT WAR, ataque o exército dos POVOS LIVRES mais próximo.',
      en: 'If AT WAR, attack the closest FREE PEOPLES army.',
    },
  },
  {
    id: 'army-4',
    deck: 'army',
    title: { pt: 'Atacar Exército Inimigo', en: 'Attack an Enemy Army' },
    ruleReminder: {
      pt: 'Ataque um exército inimigo adjacente (ou conduza batalha de cerco/sortie).',
      en: 'Attack an enemy Army in an adjacent region (or conduct Siege battle or sortie).',
    },
    instruction: {
      pt: 'Se AT WAR, ataque o exército dos POVOS LIVRES mais próximo.',
      en: 'If AT WAR, attack the closest FREE PEOPLES army.',
    },
  },
  {
    id: 'army-5',
    deck: 'army',
    title: { pt: 'Jogar Carta de Evento (Army)', en: 'Play an Army Event Card' },
    ruleReminder: {
      pt: 'Jogue uma Carta de Evento com símbolo Army da mão da Sombra.',
      en: 'Play an Army Event Card from the Shadow hand.',
    },
    instruction: {
      pt: 'Jogue uma CARTA DE EVENTO ARMY da mão (se não houver jogável, compre outra carta).',
      en: 'Play an ARMY Event Card from hand (if none playable, draw another solo card).',
    },
  },
  {
    id: 'army-6',
    deck: 'army',
    title: { pt: 'Jogar Carta de Evento (Army)', en: 'Play an Army Event Card' },
    ruleReminder: {
      pt: 'Jogue uma Carta de Evento com símbolo Army da mão da Sombra.',
      en: 'Play an Army Event Card from the Shadow hand.',
    },
    instruction: {
      pt: 'Jogue uma CARTA DE EVENTO ARMY da mão (se não houver jogável, compre outra carta).',
      en: 'Play an ARMY Event Card from hand (if none playable, draw another solo card).',
    },
  },

  // === MUSTER DECK (14 cards: 9 on p6 + 3 on p8 + 2 on p10) ===
  {
    id: 'muster-1',
    deck: 'muster',
    title: { pt: 'Ação Diplomática — Sauron', en: 'Diplomatic Action — Sauron' },
    ruleReminder: {
      pt: 'Avance 1 espaço na Trilha Política. Descarte quando toda a Sombra estiver At War.',
      en: 'Advance 1 step toward At War. Discard Diplomatic cards once all Shadow nations are At War.',
    },
    instruction: { pt: 'Avance SAURON na direção de At War.', en: 'Move SAURON toward At War.' },
    isDiplomatic: true,
  },
  {
    id: 'muster-2',
    deck: 'muster',
    title: { pt: 'Ação Diplomática — Isengard', en: 'Diplomatic Action — Isengard' },
    ruleReminder: {
      pt: 'Avance 1 espaço na Trilha Política. Descarte quando toda a Sombra estiver At War.',
      en: 'Advance 1 step toward At War. Discard Diplomatic cards once all Shadow nations are At War.',
    },
    instruction: { pt: 'Avance ISENGARD na direção de At War.', en: 'Move ISENGARD toward At War.' },
    isDiplomatic: true,
  },
  {
    id: 'muster-3',
    deck: 'muster',
    title: { pt: 'Ação Diplomática — Sulistas & Orientais', en: 'Diplomatic Action — Southrons & Easterlings' },
    ruleReminder: {
      pt: 'Avance 1 espaço na Trilha Política. Descarte quando toda a Sombra estiver At War.',
      en: 'Advance 1 step toward At War. Discard Diplomatic cards once all Shadow nations are At War.',
    },
    instruction: {
      pt: 'Avance SULISTAS & ORIENTAIS na direção de At War.',
      en: 'Move SOUTHRONS & EASTERLINGS toward At War.',
    },
    isDiplomatic: true,
  },
  {
    id: 'muster-4',
    deck: 'muster',
    title: { pt: 'Ação Diplomática — Sulistas & Orientais', en: 'Diplomatic Action — Southrons & Easterlings' },
    ruleReminder: {
      pt: 'Avance 1 espaço na Trilha Política. Descarte quando toda a Sombra estiver At War.',
      en: 'Advance 1 step toward At War. Discard Diplomatic cards once all Shadow nations are At War.',
    },
    instruction: {
      pt: 'Avance SULISTAS & ORIENTAIS na direção de At War.',
      en: 'Move SOUTHRONS & EASTERLINGS toward At War.',
    },
    isDiplomatic: true,
  },
  {
    id: 'muster-5',
    deck: 'muster',
    title: { pt: 'Recrutar Reforços (Apenas At War)', en: 'Recruit Reinforcements (At War Only)' },
    ruleReminder: {
      pt: 'Apenas em assentamentos livres de nações da Sombra At War (máx. 1 figura por região).',
      en: 'Only in free settlements of Shadow nations At War (max 1 figure per region).',
    },
    instruction: {
      pt: 'Recrute 1 NAZGÛL (Líder) e 1 REGULAR em dois assentamentos livres diferentes.',
      en: 'Recruit 1 Leader (Nazgûl) and 1 Regular unit in any two different friendly free settlements.',
    },
  },
  {
    id: 'muster-6',
    deck: 'muster',
    title: { pt: 'Jogar Carta de Evento (Muster)', en: 'Play a Muster Event Card' },
    ruleReminder: {
      pt: 'Jogue uma Carta de Evento com símbolo Muster da mão da Sombra.',
      en: 'Play a Muster Event Card from the Shadow hand.',
    },
    instruction: {
      pt: 'Jogue uma CARTA DE EVENTO MUSTER da mão.',
      en: 'Play a MUSTER Event Card from hand.',
    },
  },
  {
    id: 'muster-7',
    deck: 'muster',
    title: { pt: 'Recrutar Elite (Apenas At War)', en: 'Recruit Elite (At War Only)' },
    ruleReminder: {
      pt: 'Apenas em assentamento livre de nação At War.',
      en: 'Only in a friendly free settlement of a nation At War.',
    },
    instruction: {
      pt: 'Recrute 1 unidade ELITE em um assentamento aliado livre.',
      en: 'Recruit 1 ELITE unit in a friendly and free settlement.',
    },
  },
  {
    id: 'muster-8',
    deck: 'muster',
    title: { pt: 'Recrutar 2 Nazgûl (Apenas At War)', en: 'Recruit 2 Leaders / Nazgûl (At War Only)' },
    ruleReminder: {
      pt: 'Apenas em assentamentos livres de Sauron At War.',
      en: 'Only in friendly free Sauron settlements (At War).',
    },
    instruction: {
      pt: 'Recrute 2 NAZGÛL em dois assentamentos livres diferentes.',
      en: 'Recruit 2 Leaders (Nazgûl) in any two different friendly and free settlements.',
    },
  },
  {
    id: 'muster-9',
    deck: 'muster',
    title: { pt: 'Recrutar 2 Regulares (Apenas At War)', en: 'Recruit 2 Regulars (At War Only)' },
    ruleReminder: {
      pt: 'Apenas em assentamentos livres de nações At War.',
      en: 'Only in friendly free settlements of nations At War.',
    },
    instruction: {
      pt: 'Recrute 2 unidades REGULARES em dois assentamentos livres diferentes.',
      en: 'Recruit 2 Regular units in any two different friendly and free settlements.',
    },
  },
  {
    id: 'muster-10',
    deck: 'muster',
    title: { pt: 'Trazer Minion — Boca de Sauron', en: 'Bring out Character — Mouth of Sauron' },
    ruleReminder: {
      pt: 'Pré-requisito: Sociedade em Mordor OU todas as Nações FP At War.',
      en: 'Prerequisite: Fellowship in Mordor OR all FP Nations At War.',
    },
    instruction: {
      pt: 'Traga O BOCA DE SAURON para o jogo (se inelegível ou já em jogo, compre outra carta).',
      en: 'Bring out THE MOUTH OF SAURON (if ineligible or already in play, draw another card).',
    },
  },
  {
    id: 'muster-11',
    deck: 'muster',
    title: { pt: 'Trazer Minion — Saruman', en: 'Bring out Character — Saruman' },
    ruleReminder: {
      pt: 'Pré-requisito: Isengard At War. Coloque em Orthanc.',
      en: 'Prerequisite: Isengard At War. Place in Orthanc.',
    },
    instruction: {
      pt: 'Traga SARUMAN para o jogo (se inelegível ou já em jogo, compre outra carta).',
      en: 'Bring out SARUMAN (if ineligible or already in play, draw another card).',
    },
  },
  {
    id: 'muster-12',
    deck: 'muster',
    title: { pt: 'Trazer Minion — Rei-Bruxo', en: 'Bring out Character — The Witch-king' },
    ruleReminder: {
      pt: 'Pré-requisito: Sauron At War E qualquer Nação FP At War.',
      en: 'Prerequisite: Sauron At War AND any FP Nation At War.',
    },
    instruction: {
      pt: 'Traga O REI-BRUXO (Witch-king) para o jogo (ativa todas as Nações FP!).',
      en: 'Bring out THE WITCH-KING (activates all FP Nations!).',
    },
  },
  {
    id: 'muster-13',
    deck: 'muster',
    title: { pt: 'Jogar Carta de Evento (Muster)', en: 'Play a Muster Event Card' },
    ruleReminder: {
      pt: 'Jogue uma Carta de Evento com símbolo Muster da mão da Sombra.',
      en: 'Play a Muster Event Card from the Shadow hand.',
    },
    instruction: {
      pt: 'Jogue uma CARTA DE EVENTO MUSTER da mão.',
      en: 'Play a MUSTER Event Card from hand.',
    },
  },
  {
    id: 'muster-14',
    deck: 'muster',
    title: { pt: 'Voz de Saruman', en: 'If Saruman Is In Play' },
    ruleReminder: {
      pt: 'Requer Saruman em jogo e Orthanc não cercada (para upgrade).',
      en: 'Requires Saruman in play and Orthanc not under siege (for upgrade).',
    },
    instruction: {
      pt: 'Se SARUMAN estiver em jogo, ative THE VOICE OF SARUMAN e recrute/promova conforme a carta (senão compre outra).',
      en: 'If SARUMAN is in play, implement THE VOICE OF SARUMAN and recruit as the card states (else draw another).',
    },
  },

  // === EVENT DECK (4 cards from p8) ===
  {
    id: 'event-1',
    deck: 'event',
    title: { pt: 'Comprar Carta Character', en: 'Draw an Event Card — Character' },
    ruleReminder: { pt: 'Limite de mão: 6 cartas.', en: 'Hand limit: 6 cards.' },
    instruction: { pt: 'Compre uma CARTA DE EVENTO CHARACTER.', en: 'Draw one CHARACTER Event Card.' },
  },
  {
    id: 'event-2',
    deck: 'event',
    title: { pt: 'Comprar Carta Strategy', en: 'Draw an Event Card — Strategy' },
    ruleReminder: { pt: 'Limite de mão: 6 cartas.', en: 'Hand limit: 6 cards.' },
    instruction: { pt: 'Compre uma CARTA DE EVENTO STRATEGY.', en: 'Draw one STRATEGY Event Card.' },
  },
  {
    id: 'event-3',
    deck: 'event',
    title: { pt: 'Jogar Carta Character', en: 'Play an Event Card — Character' },
    ruleReminder: { pt: 'Jogue uma carta de Character da mão.', en: 'Play a Character card from hand.' },
    instruction: { pt: 'Jogue uma CARTA DE EVENTO CHARACTER da mão.', en: 'Play one CHARACTER Event Card.' },
  },
  {
    id: 'event-4',
    deck: 'event',
    title: { pt: 'Jogar Carta Strategy', en: 'Play an Event Card — Strategy' },
    ruleReminder: { pt: 'Jogue uma carta de Strategy da mão.', en: 'Play a Strategy card from hand.' },
    instruction: { pt: 'Jogue uma CARTA DE EVENTO STRATEGY da mão.', en: 'Play one STRATEGY Event Card.' },
  },

  // === MUSTER / ARMY DECK (2 base cards from p8 + 3 dynamic Elven Ring cards from p10) ===
  {
    id: 'ma-1',
    deck: 'muster_army',
    title: { pt: 'Executar como Muster', en: 'Play as Muster' },
    ruleReminder: {
      pt: 'Resolva este dado usando o baralho de Muster.',
      en: 'Resolve this die using the Muster deck.',
    },
    instruction: {
      pt: 'JOGUE COMO MUSTER — compre uma carta do baralho Muster!',
      en: 'PLAY AS MUSTER — draw a card from the Muster deck!',
    },
    subDeckRedirect: 'muster',
  },
  {
    id: 'ma-2',
    deck: 'muster_army',
    title: { pt: 'Executar como Army', en: 'Play as Army' },
    ruleReminder: {
      pt: 'Resolva este dado usando o baralho de Army.',
      en: 'Resolve this die using the Army deck.',
    },
    instruction: {
      pt: 'JOGUE COMO ARMY — compre uma carta do baralho Army!',
      en: 'PLAY AS ARMY — draw a card from the Army deck!',
    },
    subDeckRedirect: 'army',
  },
  {
    id: 'ma-ring-1',
    deck: 'muster_army',
    title: { pt: 'Anel Élfico da Sombra (I)', en: "Shadow's Elven Ring (I)" },
    ruleReminder: {
      pt: 'Adicionada ao baralho quando os Povos Livres usam um Anel Élfico.',
      en: 'Added into deck when the Free Peoples have used one of their Elven Rings.',
    },
    instruction: {
      pt: 'Role novamente este dado para usar o Anel Élfico da SOMBRA e depois remova esta carta permanentemente!',
      en: "Re-roll this die to use the SHADOW'S Elven Ring, then discard this card permanently!",
    },
    isElvenRingCard: true,
  },
  {
    id: 'ma-ring-2',
    deck: 'muster_army',
    title: { pt: 'Anel Élfico da Sombra (II)', en: "Shadow's Elven Ring (II)" },
    ruleReminder: {
      pt: 'Adicionada ao baralho quando os Povos Livres usam um 2º Anel Élfico.',
      en: 'Added into deck when the Free Peoples have used a 2nd Elven Ring.',
    },
    instruction: {
      pt: 'Role novamente este dado para usar o Anel Élfico da SOMBRA e depois remova esta carta permanentemente!',
      en: "Re-roll this die to use the SHADOW'S Elven Ring, then discard this card permanently!",
    },
    isElvenRingCard: true,
  },
  {
    id: 'ma-ring-3',
    deck: 'muster_army',
    title: { pt: 'Anel Élfico da Sombra (III)', en: "Shadow's Elven Ring (III)" },
    ruleReminder: {
      pt: 'Adicionada ao baralho quando os Povos Livres usam o 3º Anel Élfico.',
      en: 'Added into deck when the Free Peoples have used their 3rd Elven Ring.',
    },
    instruction: {
      pt: 'Role novamente este dado para usar o Anel Élfico da SOMBRA e depois remova esta carta permanentemente!',
      en: "Re-roll this die to use the SHADOW'S Elven Ring, then discard this card permanently!",
    },
    isElvenRingCard: true,
  },
];
