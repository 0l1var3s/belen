import type { GameId } from '../domain/progress';

export interface GameInfo {
  id: GameId;
  title: string;
  description: string;
  minutes: string;
  group: boolean;
}

export const GAMES: GameInfo[] = [
  {
    id: 'quien-soy',
    title: '¿Quién soy en el pesebre?',
    description: 'Adivina el personaje con el menor número de pistas.',
    minutes: '5 min',
    group: false,
  },
  {
    id: 'trivia',
    title: 'Trivia navideña',
    description: 'Preguntas sobre la Biblia, el Adviento y la liturgia.',
    minutes: '4-6 min',
    group: false,
  },
  {
    id: 'ordena',
    title: 'Ordena la historia',
    description: 'Pon en orden lo que cuentan Mateo y Lucas.',
    minutes: '3 min',
    group: false,
  },
  {
    id: 'cita',
    title: 'Completa la cita',
    description: 'Encuentra la palabra que falta en el versículo.',
    minutes: '4 min',
    group: false,
  },
  {
    id: 'mision-belen',
    title: 'Misión Belén',
    description: 'Mímica, adivinanzas, memoria y retos creativos por turnos.',
    minutes: '15-30 min',
    group: true,
  },
  {
    id: 'quien-conoce',
    title: '¿Quién conoce más la Navidad?',
    description: 'Rondas rápidas de preguntas para ver quién sabe más.',
    minutes: '10-20 min',
    group: true,
  },
];

export function gameInfo(id: GameId): GameInfo {
  return GAMES.find((g) => g.id === id)!;
}
