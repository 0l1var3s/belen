import type { Challenge, ChallengeKind } from '../content/types';
import { CHALLENGES } from '../content/challenges';
import { QUESTIONS } from '../content/questions';
import { prepareQuestion, type PreparedQuestion } from './questions';
import { createRng, shuffle, type Rng } from './random';

/**
 * Juego grupal A: Misión Belén.
 * Toda la aleatoriedad se resuelve al crear la partida (mazos barajados), así las
 * transiciones son funciones puras y fáciles de probar.
 */

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 5;
export const ALL_KINDS: ChallengeKind[] = ['pregunta', 'mimica', 'adivinanza', 'memoria', 'creativo'];
export const QUESTION_POINTS = 2;
export const GUESSER_BONUS = 1;

export type VictoryMode = 'puntos' | 'rondas';

export interface MissionConfig {
  players: string[];
  mode: VictoryMode;
  /** Puntos a alcanzar (modo puntos) o número de rondas (modo rondas). */
  target: number;
  kinds: ChallengeKind[];
}

export type MissionPhase = 'handoff' | 'challenge' | 'result' | 'finished';

export interface MissionTurn {
  kind: ChallengeKind;
  challenge?: Challenge;
  question?: PreparedQuestion;
}

export interface MissionOutcome {
  player: number;
  kind: ChallengeKind;
  success: boolean;
  passed: boolean;
  points: number;
  guesser?: number;
}

export interface MissionState {
  config: MissionConfig;
  scores: number[];
  round: number;
  turn: number;
  phase: MissionPhase;
  current?: MissionTurn;
  /** Secuencia de tipos de reto ya barajada. */
  kindSequence: ChallengeKind[];
  kindPointer: number;
  decks: Record<ChallengeKind, string[]>;
  pointers: Record<ChallengeKind, number>;
  questionSeed: number;
  history: MissionOutcome[];
  lastOutcome?: MissionOutcome;
}

export function validatePlayers(names: string[]): string | null {
  const clean = names.map((n) => n.trim());
  if (clean.length < MIN_PLAYERS) return `Se necesitan al menos ${MIN_PLAYERS} jugadores.`;
  if (clean.length > MAX_PLAYERS) return `El máximo es ${MAX_PLAYERS} jugadores.`;
  if (clean.some((n) => n.length === 0)) return 'Escribe el nombre de cada jugador.';
  if (clean.some((n) => n.length > 16)) return 'Usa nombres de hasta 16 letras.';
  const lower = clean.map((n) => n.toLocaleLowerCase('es'));
  if (new Set(lower).size !== lower.length) return 'Hay nombres repetidos. Agrega una inicial para distinguirlos.';
  return null;
}

/** Secuencia de tipos sin repetir el mismo tipo dos turnos seguidos. */
function buildKindSequence(kinds: ChallengeKind[], length: number, rng: Rng): ChallengeKind[] {
  const seq: ChallengeKind[] = [];
  while (seq.length < length) {
    const block = shuffle(kinds, rng);
    if (seq.length > 0 && block.length > 1 && block[0] === seq[seq.length - 1]) {
      [block[0], block[1]] = [block[1], block[0]];
    }
    seq.push(...block);
  }
  return seq.slice(0, length);
}

export function createMission(config: MissionConfig, rng: Rng): MissionState {
  const error = validatePlayers(config.players);
  if (error) throw new Error(error);
  const kinds = config.kinds.length > 0 ? config.kinds : ALL_KINDS;
  const decks = {} as Record<ChallengeKind, string[]>;
  const pointers = {} as Record<ChallengeKind, number>;
  for (const kind of ALL_KINDS) {
    const ids =
      kind === 'pregunta'
        ? QUESTIONS.filter((q) => q.difficulty !== 'dificil').map((q) => q.id)
        : CHALLENGES.filter((c) => c.kind === kind).map((c) => c.id);
    decks[kind] = shuffle(ids, rng);
    pointers[kind] = 0;
  }
  return {
    config: { ...config, players: config.players.map((p) => p.trim()), kinds },
    scores: config.players.map(() => 0),
    round: 1,
    turn: 0,
    phase: 'handoff',
    kindSequence: buildKindSequence(kinds, 400, rng),
    kindPointer: 0,
    decks,
    pointers,
    questionSeed: Math.floor(rng() * 1_000_000),
    history: [],
  };
}

/** El jugador en turno descubre su reto. */
export function revealChallenge(state: MissionState): MissionState {
  if (state.phase !== 'handoff') return state;
  const kind = state.kindSequence[state.kindPointer % state.kindSequence.length];
  const deck = state.decks[kind];
  const id = deck[state.pointers[kind] % deck.length];
  const pointers = { ...state.pointers, [kind]: state.pointers[kind] + 1 };
  let current: MissionTurn;
  if (kind === 'pregunta') {
    const q = QUESTIONS.find((x) => x.id === id)!;
    current = { kind, question: prepareQuestion(q, createRng(state.questionSeed + state.kindPointer)) };
  } else {
    current = { kind, challenge: CHALLENGES.find((c) => c.id === id)! };
  }
  return { ...state, phase: 'challenge', current, pointers, kindPointer: state.kindPointer + 1 };
}

export function pointsFor(turn: MissionTurn): number {
  return turn.kind === 'pregunta' ? QUESTION_POINTS : (turn.challenge?.points ?? 2);
}

/**
 * Cierra el reto. `success` indica si se cumplió.
 * En mímica, `guesser` es el jugador que adivinó (gana 1 punto extra).
 */
export function resolveChallenge(state: MissionState, success: boolean, guesser?: number): MissionState {
  if (state.phase !== 'challenge' || !state.current) return state;
  const points = success ? pointsFor(state.current) : 0;
  const scores = state.scores.slice();
  scores[state.turn] += points;
  const validGuesser =
    success && state.current.kind === 'mimica' && guesser !== undefined && guesser !== state.turn && guesser >= 0 && guesser < scores.length
      ? guesser
      : undefined;
  if (validGuesser !== undefined) scores[validGuesser] += GUESSER_BONUS;
  const outcome: MissionOutcome = {
    player: state.turn,
    kind: state.current.kind,
    success,
    passed: false,
    points,
    guesser: validGuesser,
  };
  return { ...state, scores, phase: 'result', lastOutcome: outcome, history: [...state.history, outcome] };
}

/** Pasar el reto: sin puntos y sin penalización. */
export function passChallenge(state: MissionState): MissionState {
  if (state.phase !== 'challenge' || !state.current) return state;
  const outcome: MissionOutcome = { player: state.turn, kind: state.current.kind, success: false, passed: true, points: 0 };
  return { ...state, phase: 'result', lastOutcome: outcome, history: [...state.history, outcome] };
}

/** Pasa al siguiente jugador; al cerrar una ronda comprueba la condición de victoria. */
export function nextTurn(state: MissionState): MissionState {
  if (state.phase !== 'result') return state;
  const lastInRound = state.turn === state.config.players.length - 1;
  if (lastInRound) {
    const finished =
      state.config.mode === 'rondas'
        ? state.round >= state.config.target
        : Math.max(...state.scores) >= state.config.target;
    if (finished) return { ...state, phase: 'finished', current: undefined };
    return { ...state, round: state.round + 1, turn: 0, phase: 'handoff', current: undefined };
  }
  return { ...state, turn: state.turn + 1, phase: 'handoff', current: undefined };
}

export function winners(state: MissionState): number[] {
  const top = Math.max(...state.scores);
  return state.scores.map((s, i) => (s === top ? i : -1)).filter((i) => i >= 0);
}

/** Clasificación: índices de jugadores ordenados por puntos (desc). */
export function ranking(scores: number[]): number[] {
  return scores
    .map((s, i) => ({ s, i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.i);
}

/** Nueva partida con los mismos jugadores y la misma configuración. */
export function rematch(state: MissionState, rng: Rng): MissionState {
  return createMission(state.config, rng);
}
