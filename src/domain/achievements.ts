import { GAME_IDS, challengesDone, teachingsRead, totalGamesPlayed, type Progress } from './progress';

/** Logros. Acompañan el aprendizaje y la convivencia; ninguno premia la velocidad sobre la comprensión. */
export interface Achievement {
  id: string;
  title: string;
  description: string;
  test: (p: Progress) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'primer-paso',
    title: 'Primer paso',
    description: 'Termina tu primer juego.',
    test: (p) => totalGamesPlayed(p) >= 1,
  },
  {
    id: 'pastor-atento',
    title: 'Pastor atento',
    description: 'Consigue 160 puntos o más en «¿Quién soy en el pesebre?».',
    test: (p) => p.stats.whoAmIBest >= 160,
  },
  {
    id: 'racha',
    title: 'Racha de estrella',
    description: 'Acierta 5 preguntas seguidas en la Trivia.',
    test: (p) => p.stats.triviaBestStreak >= 5,
  },
  {
    id: 'sabio',
    title: 'Sabio de Oriente',
    description: 'Acierta 8 de 10 en una Trivia de dificultad difícil.',
    test: (p) => p.stats.triviaHardHigh,
  },
  {
    id: 'cronista',
    title: 'Cronista',
    description: 'Ordena una historia sin errores.',
    test: (p) => p.stats.perfectStories.length >= 1,
  },
  {
    id: 'toda-historia',
    title: 'Toda la historia',
    description: 'Ordena sin errores el nivel que une a Mateo y Lucas.',
    test: (p) => p.stats.perfectStories.includes('completa'),
  },
  {
    id: 'corazon',
    title: 'Lo guardaba en su corazón',
    description: 'Completa correctamente 20 citas bíblicas.',
    test: (p) => p.stats.versesCorrect >= 20,
  },
  {
    id: 'peregrino',
    title: 'Peregrino',
    description: 'Juega una partida completa de Misión Belén.',
    test: (p) => p.games['mision-belen'].played >= 1,
  },
  {
    id: 'testigo',
    title: 'Testigo',
    description: 'Termina una partida de «¿Quién conoce más la Navidad?».',
    test: (p) => p.games['quien-conoce'].played >= 1,
  },
  {
    id: 'posada-llena',
    title: 'Posada llena',
    description: 'Juega en grupo con 5 personas.',
    test: (p) => p.stats.groupMaxPlayers >= 5,
  },
  {
    id: 'discipulo',
    title: 'Discípulo',
    description: 'Lee 3 enseñanzas.',
    test: (p) => teachingsRead(p) >= 3,
  },
  {
    id: 'doce',
    title: 'Las doce',
    description: 'Lee todas las enseñanzas.',
    test: (p) => teachingsRead(p) >= 12,
  },
  {
    id: 'manos',
    title: 'Manos a la obra',
    description: 'Cumple 3 retos espirituales.',
    test: (p) => challengesDone(p) >= 3,
  },
  {
    id: 'constancia',
    title: 'Constancia',
    description: 'Abre la app en 4 días distintos.',
    test: (p) => p.days.length >= 4,
  },
  {
    id: 'de-todo',
    title: 'De todo un poco',
    description: 'Juega los seis juegos.',
    test: (p) => GAME_IDS.every((id) => p.games[id].played >= 1),
  },
  {
    id: 'estrella',
    title: 'Estrella de Belén',
    description: 'Reúne 1000 puntos.',
    test: (p) => p.points >= 1000,
  },
];

/** Devuelve el progreso con los logros nuevos desbloqueados y la lista de esos logros. */
export function unlockAchievements(p: Progress, nowIso: string): { progress: Progress; unlocked: Achievement[] } {
  const unlocked = ACHIEVEMENTS.filter((a) => !p.achievements[a.id] && a.test(p));
  if (unlocked.length === 0) return { progress: p, unlocked };
  const achievements = { ...p.achievements };
  for (const a of unlocked) achievements[a.id] = nowIso;
  return { progress: { ...p, achievements }, unlocked };
}
