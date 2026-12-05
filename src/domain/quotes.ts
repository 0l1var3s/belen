import type { Difficulty, VerseGap } from '../content/types';
import { VERSE_GAPS } from '../content/quotes';
import { DIFFICULTY_ORDER } from './questions';
import { shuffle, type Rng } from './random';

/** Juego 4: Completa la cita bíblica. Lógica pura. */

export type QuoteDifficulty = Difficulty | 'mixta';
export const QUOTE_POINTS: Record<Difficulty, number> = { facil: 10, media: 15, dificil: 20 };
export const QUOTES_PER_GAME = 8;
export const BLANK = '___';

export interface QuoteItem {
  gap: VerseGap;
  options: string[];
  correctIndex: number;
}

export interface QuoteState {
  items: QuoteItem[];
  index: number;
  score: number;
  correct: number;
  answered?: { chosen: number; correct: boolean; points: number };
}

export function createQuoteGame(
  difficulty: QuoteDifficulty,
  rng: Rng,
  count: number = QUOTES_PER_GAME,
  bank: VerseGap[] = VERSE_GAPS,
): QuoteState {
  let chosen: VerseGap[];
  if (difficulty === 'mixta') {
    chosen = shuffle(bank, rng)
      .slice(0, count)
      .sort((a, b) => DIFFICULTY_ORDER.indexOf(a.difficulty) - DIFFICULTY_ORDER.indexOf(b.difficulty));
  } else {
    const primary = shuffle(bank.filter((g) => g.difficulty === difficulty), rng);
    const rest = shuffle(bank.filter((g) => g.difficulty !== difficulty), rng);
    chosen = [...primary, ...rest].slice(0, count);
  }
  const items = chosen.map((gap) => {
    const options = shuffle([gap.answer, ...gap.distractors], rng);
    return { gap, options, correctIndex: options.indexOf(gap.answer) };
  });
  return { items, index: 0, score: 0, correct: 0 };
}

export function answerQuote(state: QuoteState, chosen: number): QuoteState {
  const item = state.items[state.index];
  if (!item || state.answered) return state;
  const isCorrect = chosen === item.correctIndex;
  const points = isCorrect ? QUOTE_POINTS[item.gap.difficulty] : 0;
  return {
    ...state,
    score: state.score + points,
    correct: state.correct + (isCorrect ? 1 : 0),
    answered: { chosen, correct: isCorrect, points },
  };
}

export function nextQuote(state: QuoteState): QuoteState {
  if (!state.answered) return state;
  return { ...state, index: state.index + 1, answered: undefined };
}

export function quotesFinished(state: QuoteState): boolean {
  return state.index >= state.items.length;
}

/** Divide el texto en [antes, después] del hueco. */
export function splitGap(text: string): [string, string] {
  const i = text.indexOf(BLANK);
  if (i < 0) return [text, ''];
  return [text.slice(0, i), text.slice(i + BLANK.length)];
}
