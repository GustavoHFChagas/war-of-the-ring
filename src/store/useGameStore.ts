import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  COMPANIONS_DATA,
  INITIAL_NATIONS,
  type CompanionStatus,
  type HuntTile,
} from '../data/gameData';
import {
  rollD6,
  rollFreePeoplesDice,
  rollShadowDice,
  type RolledFreeDie,
  type RolledShadowDie,
} from '../engine/diceEngine';
import {
  createInitialHuntPool,
  drawHuntTile,
  permanentlyRemoveDrawnTile,
  resolveHuntRoll,
  toggleSpecialHuntTile,
  transitionHuntPoolToMordor,
  type HuntPoolState,
  type HuntRollInput,
  type HuntRollOutcome,
} from '../engine/huntEngine';
import {
  computeQuellerHuntAllocation,
  type QuellerContextSnapshot,
  type QuellerStrategy,
} from '../engine/quellerEngine';
import {
  createInitialSoloCardsState,
  drawSoloCard,
  injectElvenRingSoloCard,
  removeDiplomaticSoloCards,
  type SoloCardsState,
} from '../engine/soloCardsEngine';
import type { SoloDeckType } from '../data/soloCardsData';
import type { Lang } from '../i18n';
import type { FreePeoplesDieFace, ShadowDieFace } from '../icons/LotrIcons';

export type ElvenRingOwner = 'fp' | 'shadow' | 'discarded';

export interface NationState {
  id: string;
  track: number; // 3 = top, 2, 1, 0 = At War
  active: boolean;
}

export interface ChronicleEntry {
  id: string;
  turn: number;
  phase: number;
  actor: 'fp' | 'shadow' | 'system';
  text: string;
}

export interface GameState {
  turn: number;
  phase: number; // 1..6
  strategy: QuellerStrategy;
  useWome: boolean;
  // Victory & Fellowship
  shadowVP: number;
  fpVP: number;
  corruption: number; // 0..12
  fspProgress: number; // 0..12
  fspRevealed: boolean;
  fspAtStart: boolean;
  fspInMordor: boolean;
  mordorStep: number; // 0..5 (5 = Crack of Doom!)
  // Companions & Promotions
  companionStatuses: Record<string, CompanionStatus>;
  guideId: string; // companion id or 'gollum'
  gandalfWhiteInPlay: boolean;
  aragornInPlay: boolean;
  // Minions
  minionsInPlay: {
    saruman: boolean;
    witch_king: boolean;
    mouth_of_sauron: boolean;
  };
  // Elven Rings
  elvenRings: ElvenRingOwner[];
  fpUsedRingThisTurn: boolean;
  shadowUsedRingThisTurn: boolean;
  // Political Track
  nations: Record<string, NationState>;
  // Action Dice & Hunt
  shadowAllocatedHuntDice: number;
  fpDiceInHuntLastTurn: boolean;
  fpDice: RolledFreeDie[];
  shadowDice: RolledShadowDie[];
  huntPool: HuntPoolState;
  lastHuntRoll: HuntRollOutcome | null;
  // Shadow Hand Counter (for Queller decisions)
  shadowCharCards: number;
  shadowStratCards: number;
  shadowFactionCards: number;
  // Solo Cards
  soloCards: SoloCardsState;
  // Setup checklist completion
  setupChecked: Record<string, boolean>;
  // Chronicle log
  chronicle: ChronicleEntry[];
}

const STORAGE_KEY = 'wotr-solo-companion-state-v1';
const LANG_STORAGE_KEY = 'wotr-solo-companion-lang-v1';

export function createInitialGameState(): GameState {
  const nations: Record<string, NationState> = {};
  for (const n of INITIAL_NATIONS) {
    nations[n.id] = { id: n.id, track: n.startTrack, active: n.startActive };
  }

  const companionStatuses: Record<string, CompanionStatus> = {};
  for (const c of COMPANIONS_DATA) {
    companionStatuses[c.id] = 'fellowship';
  }

  return {
    turn: 1,
    phase: 1,
    strategy: 'corruption',
    useWome: false,
    shadowVP: 0,
    fpVP: 0,
    corruption: 0,
    fspProgress: 0,
    fspRevealed: false,
    fspAtStart: true,
    fspInMordor: false,
    mordorStep: 0,
    companionStatuses,
    guideId: 'gandalf_grey',
    gandalfWhiteInPlay: false,
    aragornInPlay: false,
    minionsInPlay: {
      saruman: false,
      witch_king: false,
      mouth_of_sauron: false,
    },
    elvenRings: ['fp', 'fp', 'fp'],
    fpUsedRingThisTurn: false,
    shadowUsedRingThisTurn: false,
    nations,
    shadowAllocatedHuntDice: 0,
    fpDiceInHuntLastTurn: false,
    fpDice: [],
    shadowDice: [],
    huntPool: createInitialHuntPool(),
    lastHuntRoll: null,
    shadowCharCards: 0,
    shadowStratCards: 0,
    shadowFactionCards: 0,
    soloCards: createInitialSoloCardsState(),
    setupChecked: {},
    chronicle: [
      {
        id: 'init-1',
        turn: 1,
        phase: 1,
        actor: 'system',
        text: 'A Guerra do Anel começou em Rivendell. Role 1d6 no Queller Bot para sortear a estratégia da Sombra.',
      },
    ],
  };
}

function loadSavedState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialGameState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    return { ...createInitialGameState(), ...parsed };
  } catch {
    return createInitialGameState();
  }
}

function loadSavedLang(): Lang {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    return raw === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

function computeNextGuide(statuses: Record<string, CompanionStatus>, currentGuide: string): string {
  const inFsp = COMPANIONS_DATA.filter((c) => statuses[c.id] === 'fellowship');
  if (inFsp.length === 0) return 'gollum';
  const maxLevel = Math.max(...inFsp.map((c) => c.level));
  const current = inFsp.find((c) => c.id === currentGuide);
  if (current && current.level === maxLevel) return current.id;
  return inFsp.find((c) => c.level === maxLevel)!.id;
}

export interface VictoryStatus {
  winner: 'fp' | 'shadow' | null;
  type: 'ring' | 'corruption' | 'fp_military' | 'shadow_military' | null;
}

export function useGameStore() {
  const [state, setState] = useState<GameState>(loadSavedState);
  const [undoStack, setUndoStack] = useState<GameState[]>([]);
  const [lang, setLangState] = useState<Lang>(loadSavedLang);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore
    }
  }, []);

  const update = useCallback((updater: (prev: GameState) => GameState) => {
    setState((prev) => {
      const next = updater(prev);
      if (next === prev) return prev;
      setUndoStack((stack) => [...stack.slice(-29), prev]);
      return next;
    });
  }, []);

  const undo = useCallback(() => {
    setUndoStack((stack) => {
      if (stack.length === 0) return stack;
      const previous = stack[stack.length - 1];
      setState(previous);
      return stack.slice(0, -1);
    });
  }, []);

  const appendLog = (prev: GameState, actor: ChronicleEntry['actor'], text: string): ChronicleEntry[] => [
    {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      turn: prev.turn,
      phase: prev.phase,
      actor,
      text,
    },
    ...prev.chronicle.slice(0, 79),
  ];

  // Derived totals
  const fpDicePoolSize = 4 + (state.gandalfWhiteInPlay ? 1 : 0) + (state.aragornInPlay ? 1 : 0);
  const shadowDicePoolSize =
    7 +
    (state.minionsInPlay.saruman ? 1 : 0) +
    (state.minionsInPlay.witch_king ? 1 : 0) +
    (state.minionsInPlay.mouth_of_sauron ? 1 : 0);

  const companionsInFsp = useMemo(
    () => COMPANIONS_DATA.filter((c) => state.companionStatuses[c.id] === 'fellowship').length,
    [state.companionStatuses]
  );

  const shadowDiceInHuntBox = useMemo(
    () => state.shadowDice.filter((d) => d.inHuntBox).length,
    [state.shadowDice]
  );

  const fpDiceInHuntBox = useMemo(
    () => state.fpDice.filter((d) => d.inHuntBox).length,
    [state.fpDice]
  );

  const quellerContext: QuellerContextSnapshot = useMemo(() => {
    const fpNations = ['elves', 'dwarves', 'north', 'rohan', 'gondor'];
    const anyFpAtWar = fpNations.some((id) => state.nations[id]?.track === 0);
    const allFpAtWar = fpNations.every((id) => state.nations[id]?.track === 0);

    return {
      strategy: state.strategy,
      corruption: state.corruption,
      shadowVP: state.shadowVP,
      fspProgress: state.fspProgress,
      fspRevealed: state.fspRevealed,
      fspInMordor: state.fspInMordor,
      fspAtStart: state.fspAtStart,
      companionsInFsp,
      fpDiceInHuntLastTurn: state.fpDiceInHuntLastTurn,
      shadowTotalDice: shadowDicePoolSize,
      shadowHandTotal: state.shadowCharCards + state.shadowStratCards,
      witchKingInPlay: state.minionsInPlay.witch_king,
      sarumanInPlay: state.minionsInPlay.saruman,
      mouthInPlay: state.minionsInPlay.mouth_of_sauron,
      sauronAtWar: state.nations.sauron?.track === 0,
      isengardAtWar: state.nations.isengard?.track === 0,
      southronsAtWar: state.nations.southrons?.track === 0,
      anyFpAtWar,
      allFpAtWar,
      fpHasWotwUnused: state.fpDice.some((d) => !d.used && d.face === 'will_of_the_west'),
      gandalfWhiteInPlay: state.gandalfWhiteInPlay,
      useWome: state.useWome,
    };
  }, [state, companionsInFsp, shadowDicePoolSize]);

  const huntRecommendation = useMemo(
    () => computeQuellerHuntAllocation(quellerContext),
    [quellerContext]
  );

  // Official Victory precedence: 1. Corruption 12, 2. Ring Destroyed (Mordor 5), 3. Shadow 10 VP, 4. FP 4 VP
  const victory: VictoryStatus = useMemo(() => {
    if (state.corruption >= 12) return { winner: 'shadow', type: 'corruption' };
    if (state.fspInMordor && state.mordorStep >= 5) return { winner: 'fp', type: 'ring' };
    if (state.shadowVP >= 10) return { winner: 'shadow', type: 'shadow_military' };
    if (state.fpVP >= 4) return { winner: 'fp', type: 'fp_military' };
    return { winner: null, type: null };
  }, [state.corruption, state.fspInMordor, state.mordorStep, state.shadowVP, state.fpVP]);

  // Actions
  const actions = {
    resetGame: () => {
      const fresh = createInitialGameState();
      setUndoStack([]);
      setState(fresh);
    },

    importState: (jsonStr: string): boolean => {
      try {
        const parsed = JSON.parse(jsonStr) as Partial<GameState>;
        if (typeof parsed.turn !== 'number' || typeof parsed.corruption !== 'number') return false;
        setUndoStack((s) => [...s.slice(-29), state]);
        setState({ ...createInitialGameState(), ...parsed });
        return true;
      } catch {
        return false;
      }
    },

    setPhase: (phase: number) =>
      update((prev) => ({
        ...prev,
        phase: Math.max(1, Math.min(6, phase)),
      })),

    advancePhase: () =>
      update((prev) => {
        if (prev.phase < 6) {
          return { ...prev, phase: prev.phase + 1 };
        }
        // Start next turn (Phase 1): recover dice, track if FP moved Fellowship last turn, draw 2 Shadow cards
        const fpHadDiceInHunt = prev.fpDice.some((d) => d.inHuntBox);
        return {
          ...prev,
          turn: prev.turn + 1,
          phase: 1,
          fpDiceInHuntLastTurn: fpHadDiceInHunt,
          fpDice: [],
          shadowDice: [],
          shadowAllocatedHuntDice: 0,
          fpUsedRingThisTurn: false,
          shadowUsedRingThisTurn: false,
          lastHuntRoll: null,
          shadowCharCards: prev.shadowCharCards + 1,
          shadowStratCards: prev.shadowStratCards + 1,
          chronicle: appendLog(
            prev,
            'system',
            `Início do Turno ${prev.turn + 1} — Action Dice recuperados e +2 cartas para a Sombra.`
          ),
        };
      }),

    setStrategy: (strategy: QuellerStrategy) =>
      update((prev) => ({
        ...prev,
        strategy,
        chronicle: appendLog(
          prev,
          'shadow',
          `Queller Bot adotou: ${strategy === 'corruption' ? 'Corruption Strategy' : 'Military Strategy'}.`
        ),
      })),

    rollInitialStrategy: () => {
      const roll = rollD6();
      const strategy: QuellerStrategy = roll <= 3 ? 'corruption' : 'military';
      update((prev) => ({
        ...prev,
        strategy,
        chronicle: appendLog(
          prev,
          'shadow',
          `Rolagem de Estratégia Queller: ${roll} → ${strategy === 'corruption' ? 'Corruption Strategy' : 'Military Strategy'}.`
        ),
      }));
      return { roll, strategy };
    },

    toggleWome: () => update((prev) => ({ ...prev, useWome: !prev.useWome })),

    logMessage: (actor: ChronicleEntry['actor'], text: string) =>
      update((prev) => ({ ...prev, chronicle: appendLog(prev, actor, text) })),

    // VP & Tracks
    adjustShadowVP: (delta: number) =>
      update((prev) => ({
        ...prev,
        shadowVP: Math.max(0, Math.min(12, prev.shadowVP + delta)),
      })),

    adjustFpVP: (delta: number) =>
      update((prev) => ({
        ...prev,
        fpVP: Math.max(0, Math.min(6, prev.fpVP + delta)),
      })),

    adjustCorruption: (delta: number) =>
      update((prev) => {
        const nextVal = Math.max(0, Math.min(12, prev.corruption + delta));
        return {
          ...prev,
          corruption: nextVal,
          chronicle: appendLog(
            prev,
            delta > 0 ? 'shadow' : 'fp',
            `Corrupção ${delta > 0 ? `+${delta}` : delta} → ${nextVal}/12.`
          ),
        };
      }),

    adjustProgress: (delta: number) =>
      update((prev) => {
        const nextVal = Math.max(0, Math.min(12, prev.fspProgress + delta));
        return {
          ...prev,
          fspProgress: nextVal,
          fspAtStart: prev.fspAtStart && nextVal === 0,
        };
      }),

    toggleRevealed: () =>
      update((prev) => ({
        ...prev,
        fspRevealed: !prev.fspRevealed,
        chronicle: appendLog(
          prev,
          !prev.fspRevealed ? 'shadow' : 'fp',
          !prev.fspRevealed ? 'A Sociedade foi REVELADA!' : 'A Sociedade voltou a ficar OCULTA (Hidden).'
        ),
      })),

    declareFellowship: (healCorruption: boolean) =>
      update((prev) => {
        const nextCorr = healCorruption ? Math.max(0, prev.corruption - 1) : prev.corruption;
        return {
          ...prev,
          fspProgress: 0,
          fspAtStart: false,
          fspRevealed: false,
          corruption: nextCorr,
          chronicle: appendLog(
            prev,
            'fp',
            `Sociedade Declarada (Progresso zerado${healCorruption ? ', -1 Corrupção em City/Stronghold' : ''}).`
          ),
        };
      }),

    enterMordor: () =>
      update((prev) => {
        if (prev.fspInMordor) return prev;
        const nextPool = transitionHuntPoolToMordor(prev.huntPool);
        return {
          ...prev,
          fspInMordor: true,
          fspAtStart: false,
          fspProgress: 0,
          mordorStep: 0,
          huntPool: nextPool,
          chronicle: appendLog(
            prev,
            'fp',
            'A Sociedade entrou na Trilha de Mordor! Eye tiles retornaram ao Hunt Pool e Special Tiles foram adicionadas.'
          ),
        };
      }),

    adjustMordorStep: (delta: number) =>
      update((prev) => {
        const nextStep = Math.max(0, Math.min(5, prev.mordorStep + delta));
        return {
          ...prev,
          mordorStep: nextStep,
          chronicle: appendLog(
            prev,
            'fp',
            nextStep >= 5
              ? 'FRODO ALCANÇOU AS FENDAS DA PERDIÇÃO! O Um Anel foi destruído!'
              : `Trilha de Mordor: Passo ${nextStep}/5.`
          ),
        };
      }),

    // Companions & Promotions
    setCompanionStatus: (id: string, status: CompanionStatus) =>
      update((prev) => {
        const nextStatuses = { ...prev.companionStatuses, [id]: status };
        const nextGuide = computeNextGuide(nextStatuses, prev.guideId);
        return {
          ...prev,
          companionStatuses: nextStatuses,
          guideId: nextGuide,
        };
      }),

    setGuide: (id: string) => update((prev) => ({ ...prev, guideId: id })),

    eliminateRandomCompanion: (): { name: string; level: number } | null => {
      const candidates = COMPANIONS_DATA.filter((c) => state.companionStatuses[c.id] === 'fellowship');
      if (candidates.length === 0) return null;
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      update((prev) => {
        const nextStatuses = { ...prev.companionStatuses, [picked.id]: 'eliminated' as CompanionStatus };
        const nextGuide = computeNextGuide(nextStatuses, prev.guideId);
        return {
          ...prev,
          companionStatuses: nextStatuses,
          guideId: nextGuide,
          chronicle: appendLog(
            prev,
            'shadow',
            `Baixa aleatória na Caçada: ${picked.name.pt} (Nível ${picked.level}) foi eliminado!`
          ),
        };
      });
      return { name: picked.name[lang], level: picked.level };
    },

    toggleGandalfWhite: () =>
      update((prev) => {
        const nextVal = !prev.gandalfWhiteInPlay;
        const nextStatuses = nextVal
          ? { ...prev.companionStatuses, gandalf_grey: 'promoted' as CompanionStatus }
          : prev.companionStatuses;
        return {
          ...prev,
          gandalfWhiteInPlay: nextVal,
          companionStatuses: nextStatuses,
          guideId: computeNextGuide(nextStatuses, prev.guideId),
          chronicle: appendLog(
            prev,
            'fp',
            nextVal ? 'Gandalf, o Branco entrou em jogo (+1 Action Die FP no próximo turno)!' : 'Gandalf, o Branco removido.'
          ),
        };
      }),

    toggleAragorn: () =>
      update((prev) => {
        const nextVal = !prev.aragornInPlay;
        const nextStatuses = nextVal
          ? { ...prev.companionStatuses, strider: 'promoted' as CompanionStatus }
          : prev.companionStatuses;
        return {
          ...prev,
          aragornInPlay: nextVal,
          companionStatuses: nextStatuses,
          guideId: computeNextGuide(nextStatuses, prev.guideId),
          chronicle: appendLog(
            prev,
            'fp',
            nextVal ? 'Aragorn – Herdeiro de Isildur entrou em jogo (+1 Action Die FP)!' : 'Aragorn removido.'
          ),
        };
      }),

    // Minions
    toggleMinion: (minion: 'saruman' | 'witch_king' | 'mouth_of_sauron') =>
      update((prev) => {
        const nextVal = !prev.minionsInPlay[minion];
        let nextNations = prev.nations;
        // Official rule: When the Witch-king enters play, ALL Free Peoples nations immediately flip to Active!
        if (minion === 'witch_king' && nextVal) {
          nextNations = { ...prev.nations };
          for (const id of ['elves', 'dwarves', 'north', 'rohan', 'gondor']) {
            nextNations[id] = { ...nextNations[id], active: true };
          }
        }
        return {
          ...prev,
          minionsInPlay: { ...prev.minionsInPlay, [minion]: nextVal },
          nations: nextNations,
          chronicle: appendLog(
            prev,
            'shadow',
            nextVal
              ? `${minion === 'saruman' ? 'Saruman' : minion === 'witch_king' ? 'O Rei-Bruxo (ativa todas Nações FP!)' : 'Boca de Sauron'} entrou em jogo (+1 dado Sombra).`
              : `Minion ${minion} saiu de jogo.`
          ),
        };
      }),

    // Elven Rings
    useElvenRing: (index: number) =>
      update((prev) => {
        const current = prev.elvenRings[index];
        if (current === 'discarded') return prev;
        const nextRings = [...prev.elvenRings];
        let nextSoloCards = prev.soloCards;
        let fpUsed = prev.fpUsedRingThisTurn;
        let shUsed = prev.shadowUsedRingThisTurn;

        if (current === 'fp') {
          nextRings[index] = 'shadow';
          fpUsed = true;
          nextSoloCards = injectElvenRingSoloCard(prev.soloCards);
        } else {
          nextRings[index] = 'discarded';
          shUsed = true;
        }

        return {
          ...prev,
          elvenRings: nextRings,
          fpUsedRingThisTurn: fpUsed,
          shadowUsedRingThisTurn: shUsed,
          soloCards: nextSoloCards,
          chronicle: appendLog(
            prev,
            current === 'fp' ? 'fp' : 'shadow',
            current === 'fp'
              ? 'Povos Livres usaram um Anel Élfico → entregue à Sombra (Flaming Eye).'
              : 'A Sombra usou um Flaming Eye → removido permanentemente do jogo.'
          ),
        };
      }),

    // Political Track
    advanceNation: (id: string) =>
      update((prev) => {
        const n = prev.nations[id];
        if (!n) return prev;
        // FP nations cannot enter Box 0 (At War) unless Active!
        if (n.track === 1 && !n.active) return prev;
        const nextTrack = Math.max(0, n.track - 1);
        return {
          ...prev,
          nations: { ...prev.nations, [id]: { ...n, track: nextTrack } },
        };
      }),

    retreatNation: (id: string) =>
      update((prev) => {
        const n = prev.nations[id];
        if (!n) return prev;
        return {
          ...prev,
          nations: { ...prev.nations, [id]: { ...n, track: Math.min(3, n.track + 1) } },
        };
      }),

    toggleNationActive: (id: string) =>
      update((prev) => {
        const n = prev.nations[id];
        if (!n) return prev;
        return {
          ...prev,
          nations: { ...prev.nations, [id]: { ...n, active: !n.active } },
        };
      }),

    // Action Dice
    setShadowHuntAllocation: (count: number) =>
      update((prev) => {
        const maxAllowed = Math.max(1, companionsInFsp);
        const clamped = Math.max(0, Math.min(maxAllowed, shadowDicePoolSize, count));
        return { ...prev, shadowAllocatedHuntDice: clamped };
      }),

    rollAllActionDice: () =>
      update((prev) => {
        const fpRolled = rollFreePeoplesDice(fpDicePoolSize);
        const shRolled = rollShadowDice(shadowDicePoolSize, prev.shadowAllocatedHuntDice);
        const eyesRolled = shRolled.filter((d) => d.inHuntBox && !d.allocatedToHunt).length;
        return {
          ...prev,
          phase: prev.phase < 4 ? 5 : prev.phase,
          fpDice: fpRolled,
          shadowDice: shRolled,
          chronicle: appendLog(
            prev,
            'system',
            `Rolagem de Ação: ${fpRolled.length} dados FP e ${shRolled.length - prev.shadowAllocatedHuntDice} dados Sombra (${eyesRolled} Eye(s) foram à Hunt Box).`
          ),
        };
      }),

    toggleFpDieUsed: (id: string) =>
      update((prev) => ({
        ...prev,
        fpDice: prev.fpDice.map((d) => (d.id === id ? { ...d, used: !d.used, inHuntBox: false } : d)),
      })),

    sendFpDieToHuntBox: (id: string) =>
      update((prev) => ({
        ...prev,
        fpDice: prev.fpDice.map((d) =>
          d.id === id ? { ...d, used: true, inHuntBox: true } : d
        ),
        fspProgress: prev.fspInMordor ? prev.fspProgress : Math.min(12, prev.fspProgress + 1),
        fspAtStart: false,
        chronicle: appendLog(
          prev,
          'fp',
          prev.fspInMordor
            ? 'Dado FP colocado na Hunt Box para tentar avançar em Mordor!'
            : 'Dado FP usado para mover a Sociedade (+1 Progresso, dado foi à Hunt Box).'
        ),
      })),

    convertFpDie: (id: string, newFace: FreePeoplesDieFace) =>
      update((prev) => ({
        ...prev,
        fpDice: prev.fpDice.map((d) =>
          d.id === id ? { ...d, face: newFace, convertedByRing: true } : d
        ),
      })),

    toggleShadowDieUsed: (id: string) =>
      update((prev) => ({
        ...prev,
        shadowDice: prev.shadowDice.map((d) =>
          d.id === id && !d.inHuntBox ? { ...d, used: !d.used } : d
        ),
      })),

    convertShadowDie: (id: string, newFace: ShadowDieFace) =>
      update((prev) => ({
        ...prev,
        shadowDice: prev.shadowDice.map((d) =>
          d.id === id
            ? {
                ...d,
                face: newFace,
                inHuntBox: newFace === 'eye',
                used: newFace === 'eye' ? true : d.used,
                convertedByRing: true,
              }
            : d
        ),
      })),

    // Hunt Roll & Hunt Pool
    runHuntRoll: (opts: Pick<HuntRollInput, 'rerollStronghold' | 'rerollArmy' | 'rerollNazgul'>) => {
      const outcome = resolveHuntRoll({
        shadowDiceInHuntBox,
        fpDiceInHuntBox,
        ...opts,
      });
      update((prev) => ({
        ...prev,
        lastHuntRoll: outcome,
        chronicle: appendLog(
          prev,
          'shadow',
          outcome.huntSucceeded
            ? `Hunt Roll: SUCESSO (${outcome.totalSuccesses} acerto(s), alvo ${outcome.targetThreshold}+) → Compre 1 Hunt Tile!`
            : `Hunt Roll: FALHOU (${outcome.diceRolled} dados, alvo ${outcome.targetThreshold}+). Sociedade segura!`
        ),
      }));
      return outcome;
    },

    drawTileFromHuntPool: (): { tile: HuntTile | null; reshuffled: boolean } => {
      let result: { tile: HuntTile | null; reshuffled: boolean } = { tile: null, reshuffled: false };
      update((prev) => {
        const res = drawHuntTile(prev.huntPool);
        result = { tile: res.tile, reshuffled: res.reshuffled };
        if (!res.tile) return prev;
        const autoReveal = res.tile.reveal ? true : prev.fspRevealed;
        return {
          ...prev,
          huntPool: res.nextState,
          fspRevealed: autoReveal,
          chronicle: appendLog(
            prev,
            'shadow',
            `Hunt Tile comprada: [${res.tile.label}]${res.nextState.lastShelobRoll ? ` (Dado Laracna: ${res.nextState.lastShelobRoll})` : ''}${res.reshuffled ? ' (Standard Pool reembaralhado)' : ''}.`
          ),
        };
      });
      return result;
    },

    toggleSpecialTile: (tileId: string) =>
      update((prev) => ({
        ...prev,
        huntPool: toggleSpecialHuntTile(prev.huntPool, tileId, prev.fspInMordor),
      })),

    permanentlyRemoveTile: (tileId: string) =>
      update((prev) => ({
        ...prev,
        huntPool: permanentlyRemoveDrawnTile(prev.huntPool, tileId),
      })),

    // Shadow hand tracker
    adjustShadowCards: (kind: 'char' | 'strat' | 'faction', delta: number) =>
      update((prev) => ({
        ...prev,
        shadowCharCards: kind === 'char' ? Math.max(0, prev.shadowCharCards + delta) : prev.shadowCharCards,
        shadowStratCards: kind === 'strat' ? Math.max(0, prev.shadowStratCards + delta) : prev.shadowStratCards,
        shadowFactionCards: kind === 'faction' ? Math.max(0, prev.shadowFactionCards + delta) : prev.shadowFactionCards,
      })),

    // Solo Cards Actions
    drawSoloActionCard: (deck: SoloDeckType) =>
      update((prev) => {
        const res = drawSoloCard(prev.soloCards, deck);
        if (!res.card) return prev;
        return {
          ...prev,
          soloCards: res.nextState,
          chronicle: appendLog(prev, 'shadow', `Carta Solo (${deck}): ${res.card.title[lang]}`),
        };
      }),

    injectSoloRingCard: () =>
      update((prev) => ({
        ...prev,
        soloCards: injectElvenRingSoloCard(prev.soloCards),
      })),

    removeDiplomaticCards: () =>
      update((prev) => ({
        ...prev,
        soloCards: removeDiplomaticSoloCards(prev.soloCards),
        chronicle: appendLog(prev, 'system', 'Cartas Diplomáticas removidas do Baralho Solo (toda Sombra At War).'),
      })),

    resetSoloDecks: () =>
      update((prev) => ({
        ...prev,
        soloCards: createInitialSoloCardsState(),
      })),

    toggleSetupItem: (id: string) =>
      update((prev) => ({
        ...prev,
        setupChecked: { ...prev.setupChecked, [id]: !prev.setupChecked[id] },
      })),
  };

  return {
    state,
    lang,
    setLang,
    undo,
    canUndo: undoStack.length > 0,
    fpDicePoolSize,
    shadowDicePoolSize,
    companionsInFsp,
    shadowDiceInHuntBox,
    fpDiceInHuntBox,
    quellerContext,
    huntRecommendation,
    victory,
    actions,
  };
}

export type GameStore = ReturnType<typeof useGameStore>;
