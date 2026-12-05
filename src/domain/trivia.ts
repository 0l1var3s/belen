import type { Difficulty, TriviaCategory } from '../content/types';
import { QUESTIONS } from '../content/questions';
import { DIFFICULTY_ORDER, filterQuestions, pickFresh, prepareQuestion, type PreparedQuestion } from './questions';
import type { Rng } from './random';

/** Juego 2: Trivia navideña católica. Lógica pura. */

export type TriviaDifficulty = Difficulty | 'mixta';

export interface TriviaConfig {
  difficulty: TriviaDifficulty;
  category: TriviaCategory | 'todas';
  count: number;
  timer: boolean;
}

export const TRIVIA_SECONDS = 20;
export const BASE_POINTS: Record<Difficulty, number> = { facil: 10, media: 15, dificil: 20 };
export const STREAK_BONUS = 5;
export const STREAK_THRESHOLD = 3;

export interface TriviaState {
  config: TriviaConfig;
  questions: PreparedQuestion[];
  index: number;
  score: number;
  streak: number;
  bestStreak: number;
  correct: number;
  /** Respuesta de la pregunta actual: índice elegido, o null si se acabó el tiempo. */
  answered?: { chosen: number | null; correct: boolean; points: number };
}

export function createTrivia(config: TriviaConfig, rng: Rng, seen: readonly string[] = []): TriviaState {
  const category = config.category === 'todas' ? undefined : config.category;
  let picked;
  if (config.difficulty === 'mixta') {
    const pool = filterQuestions({ category }, QUESTIONS);
    picked = pickFresh(pool, config.count, seen, rng).sort(
      (a, b) => DIFFICULTY_ORDER.indexOf(a.difficulty) - DIFFICULTY_ORDER.indexOf(b.difficulty),
    );
  } else {
    let pool = filterQuestions({ category, difficulty: config.difficulty }, QUESTIONS);
    // Si la categoría elegida tiene pocas preguntas de esa dificultad, se completa con otras dificultades.
    if (pool.length < config.count) {
      const extra = filterQuestions({ category }, QUESTIONS).filter((q) => !pool.includes(q));
      pool = [...pool, ...extra];
    }
    picked = pickFresh(pool, config.count, seen, rng);
  }
  return {
    config,
    questions: picked.map((q) => prepareQuestion(q, rng)),
    index: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correct: 0,
  };
}

export function currentQuestion(state: TriviaState): PreparedQuestion | undefined {
  return state.questions[state.index];
}

/** Registra la respuesta (o null si se agotó el tiempo). */
export function answerTrivia(state: TriviaState, chosen: number | null): TriviaState {
  const q = currentQuestion(state);
  if (!q || state.answered) return state;
  const isCorrect = chosen !== null && chosen === q.correctIndex;
  const streak = isCorrect ? state.streak + 1 : 0;
  const points = isCorrect
    ? BASE_POINTS[q.question.difficulty] + (streak >= STREAK_THRESHOLD ? STREAK_BONUS : 0)
    : 0;
  return {
    ...state,
    score: state.score + points,
    streak,
    bestStreak: Math.max(state.bestStreak, streak),
    correct: state.correct + (isCorrect ? 1 : 0),
    answered: { chosen, correct: isCorrect, points },
  };
}

export function nextTrivia(state: TriviaState): TriviaState {
  if (!state.answered) return state;
  return { ...state, index: state.index + 1, answered: undefined };
}

export function triviaFinished(state: TriviaState): boolean {
  return state.index >= state.questions.length;
}
