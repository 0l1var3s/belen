import { describe, expect, it } from 'vitest';
import {
  createProgress,
  markTeachingRead,
  migrateProgress,
  recordGame,
  registerVisit,
  setChallenge,
  GROUP_GAME_POINTS,
  TEACHING_READ_POINTS,
  CHALLENGE_DONE_POINTS,
} from '../src/domain/progress';
import { unlockAchievements } from '../src/domain/achievements';
import { firstSundayOfAdvent, getLiturgicalDay, baptismOfTheLord, holyFamily } from '../src/domain/liturgical';

describe('progreso', () => {
  it('registra juegos individuales con su mejor puntaje', () => {
    let p = recordGame(createProgress(), { game: 'trivia', score: 120 });
    p = recordGame(p, { game: 'trivia', score: 80 });
    expect(p.games.trivia).toEqual({ played: 2, best: 120 });
    expect(p.points).toBe(200);
  });

  it('los juegos grupales dan puntos fijos y recuerdan el grupo', () => {
    const p = recordGame(createProgress(), { game: 'mision-belen', score: 0, extra: { groupPlayers: ['A', 'B', 'C', 'D', 'E'] } });
    expect(p.points).toBe(GROUP_GAME_POINTS);
    expect(p.lastGroup).toHaveLength(5);
    expect(p.stats.groupMaxPlayers).toBe(5);
  });

  it('leer una enseñanza suma puntos una sola vez', () => {
    let p = markTeachingRead(createProgress(), 'adviento');
    p = markTeachingRead(p, 'adviento');
    expect(p.points).toBe(TEACHING_READ_POINTS);
  });

  it('cumplir un reto suma; desmarcarlo resta', () => {
    let p = setChallenge(createProgress(), 'maria', 'accepted');
    expect(p.points).toBe(0);
    p = setChallenge(p, 'maria', 'done');
    expect(p.points).toBe(CHALLENGE_DONE_POINTS);
    p = setChallenge(p, 'maria', 'accepted');
    expect(p.points).toBe(0);
  });

  it('cuenta días distintos de uso', () => {
    let p = registerVisit(createProgress(), '2026-12-05');
    p = registerVisit(p, '2026-12-05');
    p = registerVisit(p, '2026-12-06');
    expect(p.days).toEqual(['2026-12-05', '2026-12-06']);
  });

  it('migra datos dañados sin fallar', () => {
    expect(migrateProgress(null).version).toBe(1);
    expect(migrateProgress('basura').points).toBe(0);
    const m = migrateProgress({ points: -5, name: 42, games: { trivia: { played: 3, best: 'x' } }, settings: { textSize: 'enorme' } });
    expect(m.points).toBe(0);
    expect(m.name).toBe('');
    expect(m.games.trivia).toEqual({ played: 3, best: 0 });
    expect(m.settings.textSize).toBe('normal');
  });
});

describe('logros', () => {
  it('desbloquea cada logro una sola vez', () => {
    const p = recordGame(createProgress(), { game: 'quien-soy', score: 200 });
    const first = unlockAchievements(p, '2026-12-05T12:00:00Z');
    expect(first.unlocked.map((a) => a.id)).toEqual(expect.arrayContaining(['primer-paso', 'pastor-atento']));
    const second = unlockAchievements(first.progress, '2026-12-05T12:01:00Z');
    expect(second.unlocked).toHaveLength(0);
  });
});

describe('calendario litúrgico', () => {
  it('calcula el primer domingo de Adviento', () => {
    expect(firstSundayOfAdvent(2026).toDateString()).toBe(new Date(2026, 10, 29).toDateString());
    expect(firstSundayOfAdvent(2025).toDateString()).toBe(new Date(2025, 10, 30).toDateString());
    expect(firstSundayOfAdvent(2027).toDateString()).toBe(new Date(2027, 10, 28).toDateString());
    // Navidad en domingo (2022): Adviento empezó el 27 de noviembre.
    expect(firstSundayOfAdvent(2022).toDateString()).toBe(new Date(2022, 10, 27).toDateString());
  });

  it('describe el día de hoy en Adviento', () => {
    const d = getLiturgicalDay(new Date(2026, 11, 5, 12));
    expect(d.season).toBe('adviento');
    expect(d.adventWeek).toBe(1);
    expect(d.title).toBe('Sábado de la 1.ª semana de Adviento');
    expect(d.daysToChristmas).toBe(20);
  });

  it('reconoce Gaudete, la Inmaculada y la Nochebuena', () => {
    expect(getLiturgicalDay(new Date(2026, 11, 13)).title).toBe('Tercer domingo de Adviento (Gaudete)');
    expect(getLiturgicalDay(new Date(2026, 11, 8)).feast).toMatch(/Inmaculada/);
    expect(getLiturgicalDay(new Date(2026, 11, 24)).adventWeek).toBe(4);
    expect(getLiturgicalDay(new Date(2026, 11, 24)).feast).toMatch(/Nochebuena/);
  });

  it('reconoce el tiempo de Navidad y su final', () => {
    expect(getLiturgicalDay(new Date(2026, 11, 25)).feast).toBe('Natividad del Señor');
    expect(holyFamily(2026).toDateString()).toBe(new Date(2026, 11, 27).toDateString());
    expect(getLiturgicalDay(new Date(2026, 11, 27)).feast).toBe('Fiesta de la Sagrada Familia');
    expect(holyFamily(2022).getDate()).toBe(30);
    expect(baptismOfTheLord(2027).toDateString()).toBe(new Date(2027, 0, 10).toDateString());
    expect(getLiturgicalDay(new Date(2027, 0, 10)).season).toBe('navidad');
    expect(getLiturgicalDay(new Date(2027, 0, 11)).season).toBe('ordinario');
    expect(getLiturgicalDay(new Date(2027, 0, 1)).feast).toBe('Santa María, Madre de Dios');
  });

  it('fuera de temporada cuenta los días hasta el Adviento', () => {
    const d = getLiturgicalDay(new Date(2026, 10, 1));
    expect(d.season).toBe('ordinario');
    expect(d.daysToAdvent).toBe(28);
  });
});
