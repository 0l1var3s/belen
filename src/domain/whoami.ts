import type { CharacterCard, Difficulty } from '../content/types';
import { CHARACTERS } from '../content/characters';
import { shuffle, type Rng } from './random';

/** Juego 1: ¿Quién soy en el pesebre? Lógica pura. */

export const ROUNDS_PER_TIER = 2;
/** Puntos según cuántas pistas se mostraron al acertar (1, 2, 3 o 4). */
export const POINTS_BY_CLUES = [40, 30, 20, 10] as const;

export interface WhoAmIRound {
  card: CharacterCard;
  options: string[];
  cluesShown: number;
  eliminated: string[];
  status: 'playing' | 'correct' | 'failed';
  points: number;
}

export interface WhoAmIGame {
  rounds: WhoAmIRound[];
  index: number;
}

const TIERS: Difficulty[] = ['facil', 'media', 'dificil'];

/** Crea una partida de 6 personajes con dificultad progresiva (2 fáciles, 2 medios, 2 difíciles). */
export function createWhoAmIGame(rng: Rng, cards: CharacterCard[] = CHARACTERS): WhoAmIGame {
  const rounds: WhoAmIRound[] = [];
  for (const tier of TIERS) {
    const pool = cards.filter((c) => c.difficulty === tier);
    const chosen = shuffle(pool, rng).slice(0, ROUNDS_PER_TIER);
    for (const card of chosen) {
      const others = shuffle(
        pool.filter((c) => c.id !== card.id).map((c) => c.name),
        rng,
      ).slice(0, 3);
      rounds.push({
        card,
        options: shuffle([card.name, ...others], rng),
        cluesShown: 1,
        eliminated: [],
        status: 'playing',
        points: 0,
      });
    }
  }
  return { rounds, index: 0 };
}

export function potentialPoints(round: WhoAmIRound): number {
  return POINTS_BY_CLUES[Math.min(round.cluesShown, 4) - 1];
}

export function revealClue(round: WhoAmIRound): WhoAmIRound {
  if (round.status !== 'playing' || round.cluesShown >= 4) return round;
  return { ...round, cluesShown: round.cluesShown + 1 };
}

/**
 * Responde con un nombre. Si acierta, suma los puntos según las pistas vistas.
 * Si falla, se descarta la opción y se revela otra pista; si solo queda una opción, la ronda se pierde.
 */
export function guess(round: WhoAmIRound, name: string): WhoAmIRound {
  if (round.status !== 'playing' || round.eliminated.includes(name)) return round;
  if (name === round.card.name) {
    return { ...round, status: 'correct', points: potentialPoints(round) };
  }
  const eliminated = [...round.eliminated, name];
  const remaining = round.options.filter((o) => !eliminated.includes(o));
  if (remaining.length <= 1) {
    return { ...round, eliminated, status: 'failed', points: 0, cluesShown: 4 };
  }
  return { ...round, eliminated, cluesShown: Math.min(4, round.cluesShown + 1) };
}

export function updateRound(game: WhoAmIGame, round: WhoAmIRound): WhoAmIGame {
  const rounds = game.rounds.slice();
  rounds[game.index] = round;
  return { ...game, rounds };
}

export function nextRound(game: WhoAmIGame): WhoAmIGame {
  return { ...game, index: Math.min(game.index + 1, game.rounds.length) };
}

export function isFinished(game: WhoAmIGame): boolean {
  return game.index >= game.rounds.length;
}

export function totalScore(game: WhoAmIGame): number {
  return game.rounds.reduce((sum, r) => sum + r.points, 0);
}

export function maxScore(game: WhoAmIGame): number {
  return game.rounds.length * POINTS_BY_CLUES[0];
}
