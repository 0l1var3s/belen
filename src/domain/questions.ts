import type { Difficulty, GroupCategory, Question, TriviaCategory } from '../content/types';
import { QUESTIONS } from '../content/questions';
import { shuffle, type Rng } from './random';

/** Pregunta lista para mostrar: opciones barajadas e índice de la correcta. */
export interface PreparedQuestion {
  question: Question;
  options: string[];
  correctIndex: number;
}

export function prepareQuestion(question: Question, rng: Rng): PreparedQuestion {
  const correct = question.options[question.answer];
  const options = shuffle(question.options, rng);
  return { question, options, correctIndex: options.indexOf(correct) };
}

export const DIFFICULTY_ORDER: Difficulty[] = ['facil', 'media', 'dificil'];

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  facil: 'Fácil',
  media: 'Media',
  dificil: 'Difícil',
};

export interface QuestionFilter {
  difficulty?: Difficulty;
  category?: TriviaCategory;
  groups?: GroupCategory[];
}

export function filterQuestions(filter: QuestionFilter, bank: Question[] = QUESTIONS): Question[] {
  return bank.filter(
    (q) =>
      (!filter.difficulty || q.difficulty === filter.difficulty) &&
      (!filter.category || q.category === filter.category) &&
      (!filter.groups || filter.groups.includes(q.group)),
  );
}

/**
 * Elige `count` preguntas priorizando las que el jugador no ha visto recientemente.
 * Si no hay suficientes sin ver, completa con las ya vistas.
 */
export function pickFresh(pool: Question[], count: number, seen: readonly string[], rng: Rng): Question[] {
  const seenSet = new Set(seen);
  const fresh = shuffle(pool.filter((q) => !seenSet.has(q.id)), rng);
  const stale = shuffle(pool.filter((q) => seenSet.has(q.id)), rng);
  return [...fresh, ...stale].slice(0, count);
}
