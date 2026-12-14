export type Lang = 'pt' | 'en';

export interface LocalizedText {
  pt: string;
  en: string;
}

export function t(text: LocalizedText, lang: Lang): string {
  return text[lang];
}

export const UI_TEXT = {
  appTitle: { pt: 'War of the Ring', en: 'War of the Ring' },
  appSubtitle: { pt: 'Companion Solo • 2ª Edição', en: 'Solo Companion • 2nd Edition' },
  turn: { pt: 'Turno', en: 'Turn' },
  phase: { pt: 'Fase', en: 'Phase' },
  nextPhase: { pt: 'Próxima Fase', en: 'Next Phase' },
  nextTurn: { pt: 'Próximo Turno', en: 'Next Turn' },
  undo: { pt: 'Desfazer', en: 'Undo' },
  newGame: { pt: 'Nova Partida', en: 'New Game' },
  exportJson: { pt: 'Exportar Save', en: 'Export Save' },
  importJson: { pt: 'Importar Save', en: 'Import Save' },
  confirmReset: {
    pt: 'Reiniciar toda a partida para o setup inicial da 2ª Edição?',
    en: 'Reset the entire game back to 2nd Edition starting setup?',
  },
  tabs: {
    queller: { pt: 'Queller Bot', en: 'Queller Bot' },
    diceHunt: { pt: 'Dados & Hunt', en: 'Dice & Hunt' },
    fellowship: { pt: 'Sociedade', en: 'Fellowship' },
    warBoard: { pt: 'Guerra & Política', en: 'War & Politics' },
    calculator: { pt: 'Calculadora', en: 'Army Calc' },
    soloCards: { pt: 'Baralho Solo', en: 'Solo Cards' },
    codex: { pt: 'Códice & Regras', en: 'Codex & Rules' },
  },
  strategies: {
    corruption: { pt: 'Estratégia: Corrupção', en: 'Strategy: Corruption' },
    military: { pt: 'Estratégia: Militar', en: 'Strategy: Military' },
    rollStrategy: { pt: 'Sortear Estratégia (1-3 Corr / 4-6 Mil)', en: 'Roll Strategy (1-3 Corr / 4-6 Mil)' },
  },
  factions: {
    fp: { pt: 'Povos Livres', en: 'Free Peoples' },
    shadow: { pt: 'Sombra', en: 'Shadow' },
  },
  yes: { pt: 'Sim', en: 'Yes' },
  no: { pt: 'Não', en: 'No' },
  continue: { pt: 'Continuar', en: 'Continue' },
  back: { pt: 'Voltar', en: 'Back' },
  restartChart: { pt: 'Reiniciar Fluxo', en: 'Restart Flow' },
  logToChronicle: { pt: 'Registrar na Crônica', en: 'Log to Chronicle' },
  womeToggle: { pt: 'Expansão WoME (Factions)', en: 'WoME Expansion (Factions)' },
} as const;
