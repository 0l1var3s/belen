import type { Difficulty, GroupCategory, Question } from '../content/types';
import { QUESTIONS } from '../content/questions';
import { validatePlayers } from './mission';
import { prepareQuestion, type PreparedQuestion } from './questions';
import { createRng, shuffle, type Rng } from './random';

/**
 * Juego grupal B: ¿Quién conoce más la Navidad?
 * Cada ronda, cada jugador responde una pregunta. La dificultad sube con las rondas.
 * Si hay empate al final, se juega un desempate a muerte súbita.
 */

export const GROUP_POINTS: Record<Difficulty, number> = { facil: 1, media: 2, dificil: 3 };
export const MAX_TIEBREAK_ROUNDS = 5;

export interface QuizConfig {
  players: string[];
  rounds: number;
  categories: GroupCategory[];
  /** Segundos por pregunta; 0 = sin temporizador. */
  seconds: number;
}

export type QuizPhase = 'handoff' | 'question' | 'feedback' | 'round-summary' | 'tiebreak-intro' | 'finished';

export interface QuizAnswer {
  chosen: number | null;
  correct: boolean;
  points: number;
}

export interface Tiebreak {
  players: number[];
  round: number;
  /** Posición dentro de `players` del jugador en turno. */
  position: number;
  results: boolean[];
}

export interface QuizState {
  config: QuizConfig;
  scores: number[];
  correct: number[];
  round: number;
  turn: number;
  phase: QuizPhase;
  current?: PreparedQuestion;
  answer?: QuizAnswer;
  decks: Record<Difficulty, string[]>;
  used: string[];
  seed: number;
  draws: number;
  tiebreak?: Tiebreak;
  winners?: number[];
}

export function difficultyForRound(round: number, total: number): Difficulty {
  if (total <= 1) return 'media';
  const ratio = (round - 1) / (total - 1);
  if (ratio < 0.34) return 'facil';
  if (ratio < 0.67) return 'media';
  return 'dificil';
}

export function createQuiz(config: QuizConfig, rng: Rng): QuizState {
  const error = validatePlayers(config.players);
  if (error) throw new Error(error);
  const categories = config.categories.length > 0 ? config.categories : (['biblica', 'liturgica', 'historica'] as GroupCategory[]);
  const pool = QUESTIONS.filter((q) => categories.includes(q.group));
  const decks: Record<Difficulty, string[]> = {
    facil: shuffle(pool.filter((q) => q.difficulty === 'facil').map((q) => q.id), rng),
    media: shuffle(pool.filter((q) => q.difficulty === 'media').map((q) => q.id), rng),
    dificil: shuffle(pool.filter((q) => q.difficulty === 'dificil').map((q) => q.id), rng),
  };
  return {
    config: { ...config, players: config.players.map((p) => p.trim()), categories },
    scores: config.players.map(() => 0),
    correct: config.players.map(() => 0),
    round: 1,
    turn: 0,
    phase: 'handoff',
    decks,
    used: [],
    seed: Math.floor(rng() * 1_000_000),
    draws: 0,
  };
}

/** Saca una pregunta de la dificultad pedida sin repetir; si se agota, usa las otras y, al final, repite. */
function drawQuestion(state: QuizState, difficulty: Difficulty): { q: Question; used: string[] } {
  const order: Difficulty[] =
    difficulty === 'facil' ? ['facil', 'media', 'dificil'] : difficulty === 'media' ? ['media', 'facil', 'dificil'] : ['dificil', 'media', 'facil'];
  const usedSet = new Set(state.used);
  for (const d of order) {
    const id = state.decks[d].find((x) => !usedSet.has(x));
    if (id) return { q: QUESTIONS.find((q) => q.id === id)!, used: [...state.used, id] };
  }
  // Todas usadas: se reinicia el registro y se vuelve a empezar por la dificultad pedida.
  const all = [...state.decks[order[0]], ...state.decks[order[1]], ...state.decks[order[2]]];
  const id = all[state.draws % all.length];
  return { q: QUESTIONS.find((q) => q.id === id)!, used: [id] };
}

export function currentPlayer(state: QuizState): number {
  if (state.tiebreak) return state.tiebreak.players[state.tiebreak.position];
  return state.turn;
}

export function currentDifficulty(state: QuizState): Difficulty {
  return state.tiebreak ? 'dificil' : difficultyForRound(state.round, state.config.rounds);
}

export function showQuestion(state: QuizState): QuizState {
  if (state.phase !== 'handoff') return state;
  const { q, used } = drawQuestion(state, currentDifficulty(state));
  const current = prepareQuestion(q, createRng(state.seed + state.draws));
  return { ...state, phase: 'question', current, used, draws: state.draws + 1, answer: undefined };
}

export function answerQuiz(state: QuizState, chosen: number | null): QuizState {
  if (state.phase !== 'question' || !state.current) return state;
  const isCorrect = chosen !== null && chosen === state.current.correctIndex;
  const player = currentPlayer(state);
  if (state.tiebreak) {
    const results = [...state.tiebreak.results, isCorrect];
    return {
      ...state,
      phase: 'feedback',
      answer: { chosen, correct: isCorrect, points: 0 },
      tiebreak: { ...state.tiebreak, results },
    };
  }
  const points = isCorrect ? GROUP_POINTS[state.current.question.difficulty] : 0;
  const scores = state.scores.slice();
  const correct = state.correct.slice();
  scores[player] += points;
  if (isCorrect) correct[player] += 1;
  return { ...state, scores, correct, phase: 'feedback', answer: { chosen, correct: isCorrect, points } };
}

function leaders(scores: number[]): number[] {
  const top = Math.max(...scores);
  return scores.map((s, i) => (s === top ? i : -1)).filter((i) => i >= 0);
}

/** Avanza después del feedback. */
export function advanceQuiz(state: QuizState): QuizState {
  if (state.phase === 'round-summary') {
    return { ...state, round: state.round + 1, turn: 0, phase: 'handoff', current: undefined, answer: undefined };
  }
  if (state.phase === 'tiebreak-intro') {
    return { ...state, phase: 'handoff', current: undefined, answer: undefined };
  }
  if (state.phase !== 'feedback') return state;

  if (state.tiebreak) return advanceTiebreak(state);

  const lastInRound = state.turn === state.config.players.length - 1;
  if (!lastInRound) {
    return { ...state, turn: state.turn + 1, phase: 'handoff', current: undefined, answer: undefined };
  }
  if (state.round < state.config.rounds) {
    return { ...state, phase: 'round-summary', current: undefined, answer: undefined };
  }
  const tied = leaders(state.scores);
  if (tied.length === 1) return { ...state, phase: 'finished', winners: tied, current: undefined, answer: undefined };
  return {
    ...state,
    phase: 'tiebreak-intro',
    current: undefined,
    answer: undefined,
    tiebreak: { players: tied, round: 1, position: 0, results: [] },
  };
}

function advanceTiebreak(state: QuizState): QuizState {
  const tb = state.tiebreak!;
  if (tb.position < tb.players.length - 1) {
    return { ...state, phase: 'handoff', current: undefined, answer: undefined, tiebreak: { ...tb, position: tb.position + 1 } };
  }
  const survivors = tb.players.filter((_, i) => tb.results[i]);
  if (survivors.length === 1) {
    return { ...state, phase: 'finished', winners: survivors, current: undefined, answer: undefined };
  }
  const nextPlayers = survivors.length === 0 ? tb.players : survivors;
  if (tb.round >= MAX_TIEBREAK_ROUNDS) {
    return { ...state, phase: 'finished', winners: nextPlayers, current: undefined, answer: undefined };
  }
  return {
    ...state,
    phase: 'tiebreak-intro',
    current: undefined,
    answer: undefined,
    tiebreak: { players: nextPlayers, round: tb.round + 1, position: 0, results: [] },
  };
}

export function rematchQuiz(state: QuizState, rng: Rng): QuizState {
  return createQuiz(state.config, rng);
}
