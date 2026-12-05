import type { StoryEvent, StoryLevel } from '../content/types';
import { shuffle, type Rng } from './random';

/** Juego 3: Ordena la historia de Navidad. Lógica pura. */

export const POINTS_PER_EVENT = 10;
export const PERFECT_BONUS = 20;

/** Baraja los eventos asegurando que no queden ya en el orden correcto. */
export function shuffleEvents(level: StoryLevel, rng: Rng): StoryEvent[] {
  const correct = level.events.map((e) => e.id).join('|');
  for (let i = 0; i < 20; i++) {
    const s = shuffle(level.events, rng);
    if (s.map((e) => e.id).join('|') !== correct) return s;
  }
  // Respaldo determinista: invertir el orden.
  return level.events.slice().reverse();
}

export function moveItem<T>(items: readonly T[], from: number, to: number): T[] {
  const out = items.slice();
  if (from < 0 || from >= out.length || to < 0 || to >= out.length) return out;
  const [item] = out.splice(from, 1);
  out.splice(to, 0, item);
  return out;
}

export interface StoryResult {
  /** Para cada posición del orden del jugador, si el evento está en su lugar correcto. */
  placement: boolean[];
  correctCount: number;
  perfect: boolean;
  score: number;
}

export function scoreOrder(level: StoryLevel, order: readonly StoryEvent[]): StoryResult {
  const placement = order.map((e, i) => level.events[i]?.id === e.id);
  const correctCount = placement.filter(Boolean).length;
  const perfect = correctCount === level.events.length;
  return {
    placement,
    correctCount,
    perfect,
    score: correctCount * POINTS_PER_EVENT + (perfect ? PERFECT_BONUS : 0),
  };
}

export function maxStoryScore(level: StoryLevel): number {
  return level.events.length * POINTS_PER_EVENT + PERFECT_BONUS;
}

/** Posición correcta (base 1) de un evento dentro del nivel. */
export function correctPosition(level: StoryLevel, eventId: string): number {
  return level.events.findIndex((e) => e.id === eventId) + 1;
}
