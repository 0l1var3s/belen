/** Modelo del progreso guardado en el teléfono y sus transformaciones puras. */

export type GameId = 'quien-soy' | 'trivia' | 'ordena' | 'cita' | 'mision-belen' | 'quien-conoce';

export const GAME_IDS: GameId[] = ['quien-soy', 'trivia', 'ordena', 'cita', 'mision-belen', 'quien-conoce'];

export type ChallengeStatus = 'none' | 'accepted' | 'done';

export interface TeachingProgress {
  read: boolean;
  challenge: ChallengeStatus;
  note: string;
}

export interface GameStats {
  played: number;
  best: number;
}

export interface Settings {
  textSize: 'normal' | 'grande';
  reduceMotion: boolean;
  haptics: boolean;
  triviaTimer: boolean;
}

export interface Progress {
  version: 1;
  onboarded: boolean;
  name: string;
  points: number;
  games: Record<GameId, GameStats>;
  stats: {
    triviaBestStreak: number;
    triviaHardHigh: boolean;
    perfectStories: string[];
    versesCorrect: number;
    groupMaxPlayers: number;
    whoAmIBest: number;
  };
  teachings: Record<string, TeachingProgress>;
  achievements: Record<string, string>;
  days: string[];
  seenQuestions: string[];
  lastGroup: string[];
  settings: Settings;
}

export const TEACHING_READ_POINTS = 20;
export const CHALLENGE_DONE_POINTS = 30;
export const GROUP_GAME_POINTS = 25;
const MAX_SEEN = 60;
const MAX_DAYS = 90;

export function createProgress(): Progress {
  const games = {} as Record<GameId, GameStats>;
  for (const id of GAME_IDS) games[id] = { played: 0, best: 0 };
  return {
    version: 1,
    onboarded: false,
    name: '',
    points: 0,
    games,
    stats: {
      triviaBestStreak: 0,
      triviaHardHigh: false,
      perfectStories: [],
      versesCorrect: 0,
      groupMaxPlayers: 0,
      whoAmIBest: 0,
    },
    teachings: {},
    achievements: {},
    days: [],
    seenQuestions: [],
    lastGroup: [],
    settings: { textSize: 'normal', reduceMotion: false, haptics: true, triviaTimer: false },
  };
}

/**
 * Normaliza datos guardados (posiblemente de una versión anterior o dañados) a un Progress válido.
 * Nunca lanza: los campos inválidos se reemplazan por valores por defecto.
 */
export function migrateProgress(raw: unknown): Progress {
  const base = createProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<Progress>;
  const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : d);
  const str = (v: unknown, d: string) => (typeof v === 'string' ? v : d);
  const strArr = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

  const games = { ...base.games };
  if (r.games && typeof r.games === 'object') {
    for (const id of GAME_IDS) {
      const g = (r.games as Record<string, Partial<GameStats>>)[id];
      if (g) games[id] = { played: num(g.played, 0), best: num(g.best, 0) };
    }
  }
  const teachings: Record<string, TeachingProgress> = {};
  if (r.teachings && typeof r.teachings === 'object') {
    for (const [id, t] of Object.entries(r.teachings as Record<string, Partial<TeachingProgress>>)) {
      if (!t || typeof t !== 'object') continue;
      teachings[id] = {
        read: t.read === true,
        challenge: t.challenge === 'accepted' || t.challenge === 'done' ? t.challenge : 'none',
        note: str(t.note, '').slice(0, 2000),
      };
    }
  }
  const achievements: Record<string, string> = {};
  if (r.achievements && typeof r.achievements === 'object') {
    for (const [id, at] of Object.entries(r.achievements as Record<string, unknown>)) {
      if (typeof at === 'string') achievements[id] = at;
    }
  }
  const s = (r.stats ?? {}) as Partial<Progress['stats']>;
  const st = (r.settings ?? {}) as Partial<Settings>;
  return {
    version: 1,
    onboarded: r.onboarded === true,
    name: str(r.name, '').slice(0, 24),
    points: num(r.points, 0),
    games,
    stats: {
      triviaBestStreak: num(s.triviaBestStreak, 0),
      triviaHardHigh: s.triviaHardHigh === true,
      perfectStories: strArr(s.perfectStories),
      versesCorrect: num(s.versesCorrect, 0),
      groupMaxPlayers: num(s.groupMaxPlayers, 0),
      whoAmIBest: num(s.whoAmIBest, 0),
    },
    teachings,
    achievements,
    days: strArr(r.days).slice(-MAX_DAYS),
    seenQuestions: strArr(r.seenQuestions).slice(-MAX_SEEN),
    lastGroup: strArr(r.lastGroup).slice(0, 5),
    settings: {
      textSize: st.textSize === 'grande' ? 'grande' : 'normal',
      reduceMotion: st.reduceMotion === true,
      haptics: st.haptics !== false,
      triviaTimer: st.triviaTimer === true,
    },
  };
}

export interface GameResult {
  game: GameId;
  score: number;
  extra?: {
    triviaBestStreak?: number;
    triviaHardHigh?: boolean;
    perfectStory?: string;
    versesCorrect?: number;
    groupPlayers?: string[];
    seenQuestions?: string[];
  };
}

export function recordGame(p: Progress, result: GameResult): Progress {
  const prev = p.games[result.game];
  const isGroup = result.game === 'mision-belen' || result.game === 'quien-conoce';
  // En los juegos grupales, el puntaje es de cada jugador; al dueño del teléfono
  // se le suma una cantidad fija por organizar la partida.
  const earned = isGroup ? GROUP_GAME_POINTS : result.score;
  const e = result.extra ?? {};
  return {
    ...p,
    points: p.points + earned,
    games: {
      ...p.games,
      [result.game]: { played: prev.played + 1, best: Math.max(prev.best, isGroup ? 0 : result.score) },
    },
    stats: {
      ...p.stats,
      triviaBestStreak: Math.max(p.stats.triviaBestStreak, e.triviaBestStreak ?? 0),
      triviaHardHigh: p.stats.triviaHardHigh || e.triviaHardHigh === true,
      perfectStories:
        e.perfectStory && !p.stats.perfectStories.includes(e.perfectStory)
          ? [...p.stats.perfectStories, e.perfectStory]
          : p.stats.perfectStories,
      versesCorrect: p.stats.versesCorrect + (e.versesCorrect ?? 0),
      groupMaxPlayers: Math.max(p.stats.groupMaxPlayers, e.groupPlayers?.length ?? 0),
      whoAmIBest: result.game === 'quien-soy' ? Math.max(p.stats.whoAmIBest, result.score) : p.stats.whoAmIBest,
    },
    seenQuestions: e.seenQuestions ? [...p.seenQuestions, ...e.seenQuestions].slice(-MAX_SEEN) : p.seenQuestions,
    lastGroup: e.groupPlayers ? e.groupPlayers.slice(0, 5) : p.lastGroup,
  };
}

function teachingOf(p: Progress, id: string): TeachingProgress {
  return p.teachings[id] ?? { read: false, challenge: 'none', note: '' };
}

export function markTeachingRead(p: Progress, id: string): Progress {
  const t = teachingOf(p, id);
  if (t.read) return p;
  return { ...p, points: p.points + TEACHING_READ_POINTS, teachings: { ...p.teachings, [id]: { ...t, read: true } } };
}

export function setChallenge(p: Progress, id: string, status: ChallengeStatus): Progress {
  const t = teachingOf(p, id);
  if (t.challenge === status) return p;
  const bonus = status === 'done' && t.challenge !== 'done' ? CHALLENGE_DONE_POINTS : 0;
  const penalty = t.challenge === 'done' && status !== 'done' ? CHALLENGE_DONE_POINTS : 0;
  return {
    ...p,
    points: Math.max(0, p.points + bonus - penalty),
    teachings: { ...p.teachings, [id]: { ...t, challenge: status } },
  };
}

export function setNote(p: Progress, id: string, note: string): Progress {
  const t = teachingOf(p, id);
  return { ...p, teachings: { ...p.teachings, [id]: { ...t, note: note.slice(0, 2000) } } };
}

export function registerVisit(p: Progress, isoDay: string): Progress {
  if (p.days.includes(isoDay)) return p;
  return { ...p, days: [...p.days, isoDay].slice(-MAX_DAYS) };
}

export function teachingsRead(p: Progress): number {
  return Object.values(p.teachings).filter((t) => t.read).length;
}

export function challengesDone(p: Progress): number {
  return Object.values(p.teachings).filter((t) => t.challenge === 'done').length;
}

export function totalGamesPlayed(p: Progress): number {
  return GAME_IDS.reduce((sum, id) => sum + p.games[id].played, 0);
}
