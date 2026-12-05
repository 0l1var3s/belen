import { describe, expect, it } from 'vitest';
import { createRng } from '../src/domain/random';
import {
  createMission,
  nextTurn,
  passChallenge,
  ranking,
  resolveChallenge,
  revealChallenge,
  validatePlayers,
  winners,
  type MissionState,
} from '../src/domain/mission';
import { advanceQuiz, answerQuiz, createQuiz, currentPlayer, difficultyForRound, showQuestion, type QuizState } from '../src/domain/quizGroup';

const PLAYERS = ['Ana', 'Luis', 'Sofía'];

describe('validación de jugadores', () => {
  it('exige de 3 a 5 nombres distintos', () => {
    expect(validatePlayers(['A', 'B'])).toMatch(/al menos 3/);
    expect(validatePlayers(['A', 'B', 'C', 'D', 'E', 'F'])).toMatch(/máximo/);
    expect(validatePlayers(['A', 'B', ' '])).toMatch(/nombre/);
    expect(validatePlayers(['Ana', 'ana', 'B'])).toMatch(/repetidos/);
    expect(validatePlayers(PLAYERS)).toBeNull();
  });
});

function playMissionTurn(s: MissionState, success: boolean): MissionState {
  s = revealChallenge(s);
  s = resolveChallenge(s, success);
  return nextTurn(s);
}

describe('Misión Belén', () => {
  it('rota turnos automáticamente y avanza de ronda', () => {
    let s = createMission({ players: PLAYERS, mode: 'rondas', target: 2, kinds: [] }, createRng(1));
    expect(s.turn).toBe(0);
    s = playMissionTurn(s, true);
    expect(s.turn).toBe(1);
    s = playMissionTurn(s, false);
    s = playMissionTurn(s, false);
    expect(s.round).toBe(2);
    expect(s.turn).toBe(0);
  });

  it('no repite el mismo tipo de reto dos turnos seguidos', () => {
    const s = createMission({ players: PLAYERS, mode: 'rondas', target: 5, kinds: [] }, createRng(2));
    for (let i = 1; i < 100; i++) expect(s.kindSequence[i]).not.toBe(s.kindSequence[i - 1]);
  });

  it('solo usa los tipos de reto elegidos', () => {
    let s = createMission({ players: PLAYERS, mode: 'rondas', target: 3, kinds: ['adivinanza', 'memoria'] }, createRng(3));
    for (let i = 0; i < 9; i++) {
      s = revealChallenge(s);
      expect(['adivinanza', 'memoria']).toContain(s.current?.kind);
      s = nextTurn(resolveChallenge(s, true));
    }
    expect(s.phase).toBe('finished');
  });

  it('termina al completar las rondas y declara ganador', () => {
    let s = createMission({ players: PLAYERS, mode: 'rondas', target: 1, kinds: ['adivinanza'] }, createRng(4));
    s = playMissionTurn(s, true); // Ana +2
    s = playMissionTurn(s, false);
    s = playMissionTurn(s, false);
    expect(s.phase).toBe('finished');
    expect(winners(s)).toEqual([0]);
    expect(ranking(s.scores)[0]).toBe(0);
  });

  it('en modo puntos, termina al final de la ronda en que alguien llega a la meta', () => {
    let s = createMission({ players: PLAYERS, mode: 'puntos', target: 2, kinds: ['adivinanza'] }, createRng(5));
    s = playMissionTurn(s, true); // Ana llega a 2, pero la ronda continúa
    expect(s.phase).toBe('handoff');
    s = playMissionTurn(s, true); // Luis también llega a 2
    s = playMissionTurn(s, false);
    expect(s.phase).toBe('finished');
    expect(winners(s)).toEqual([0, 1]);
  });

  it('pasar un reto no suma ni resta', () => {
    let s = createMission({ players: PLAYERS, mode: 'rondas', target: 1, kinds: [] }, createRng(6));
    s = passChallenge(revealChallenge(s));
    expect(s.lastOutcome?.passed).toBe(true);
    expect(s.scores).toEqual([0, 0, 0]);
  });

  it('en mímica, quien adivina gana 1 punto extra (no el propio actor)', () => {
    let s = createMission({ players: PLAYERS, mode: 'rondas', target: 1, kinds: ['mimica'] }, createRng(7));
    s = revealChallenge(s);
    const pts = s.current!.challenge!.points;
    s = resolveChallenge(s, true, 2);
    expect(s.scores).toEqual([pts, 0, 1]);
    let t = revealChallenge(createMission({ players: PLAYERS, mode: 'rondas', target: 1, kinds: ['mimica'] }, createRng(7)));
    t = resolveChallenge(t, true, 0);
    expect(t.scores[0]).toBe(pts);
  });

  it('las preguntas bíblicas traen opciones barajadas con la correcta', () => {
    let s = createMission({ players: PLAYERS, mode: 'rondas', target: 1, kinds: ['pregunta'] }, createRng(8));
    s = revealChallenge(s);
    const q = s.current!.question!;
    expect(q.options[q.correctIndex]).toBe(q.question.options[q.question.answer]);
  });
});

function answerCurrent(s: QuizState, right: boolean): QuizState {
  s = showQuestion(s);
  const c = s.current!.correctIndex;
  return answerQuiz(s, right ? c : (c + 1) % 4);
}

describe('¿Quién conoce más la Navidad?', () => {
  it('la dificultad sube por rondas', () => {
    expect([1, 2, 3].map((r) => difficultyForRound(r, 3))).toEqual(['facil', 'media', 'dificil']);
    expect([1, 2, 3, 4, 5].map((r) => difficultyForRound(r, 5))).toEqual(['facil', 'facil', 'media', 'dificil', 'dificil']);
  });

  it('cada jugador responde por turnos y gana quien tiene más puntos', () => {
    let s = createQuiz({ players: PLAYERS, rounds: 1, categories: [], seconds: 0 }, createRng(1));
    s = advanceQuiz(answerCurrent(s, true));
    expect(currentPlayer(s)).toBe(1);
    s = advanceQuiz(answerCurrent(s, false));
    s = advanceQuiz(answerCurrent(s, false));
    expect(s.phase).toBe('finished');
    expect(s.winners).toEqual([0]);
  });

  it('no repite preguntas dentro de la partida', () => {
    let s = createQuiz({ players: ['A', 'B', 'C', 'D', 'E'], rounds: 5, categories: [], seconds: 0 }, createRng(2));
    const ids: string[] = [];
    while (s.phase !== 'finished' && s.phase !== 'tiebreak-intro') {
      if (s.phase === 'round-summary') {
        s = advanceQuiz(s);
        continue;
      }
      s = showQuestion(s);
      ids.push(s.current!.question.id);
      s = advanceQuiz(answerQuiz(s, 0));
    }
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('resuelve el empate con muerte súbita', () => {
    let s = createQuiz({ players: PLAYERS, rounds: 1, categories: [], seconds: 0 }, createRng(3));
    s = advanceQuiz(answerCurrent(s, true));
    s = advanceQuiz(answerCurrent(s, true));
    s = advanceQuiz(answerCurrent(s, false));
    expect(s.phase).toBe('tiebreak-intro');
    expect(s.tiebreak?.players).toEqual([0, 1]);
    s = advanceQuiz(s); // a handoff
    expect(currentPlayer(s)).toBe(0);
    s = answerCurrent(s, true);
    expect(s.current?.question.difficulty).toBe('dificil');
    s = advanceQuiz(s);
    expect(currentPlayer(s)).toBe(1);
    s = advanceQuiz(answerCurrent(s, false));
    expect(s.phase).toBe('finished');
    expect(s.winners).toEqual([0]);
  });

  it('si ambos fallan el desempate, se repite con los mismos jugadores', () => {
    let s = createQuiz({ players: PLAYERS, rounds: 1, categories: [], seconds: 0 }, createRng(4));
    s = advanceQuiz(answerCurrent(s, true));
    s = advanceQuiz(answerCurrent(s, true));
    s = advanceQuiz(answerCurrent(s, false));
    s = advanceQuiz(s);
    s = advanceQuiz(answerCurrent(s, false));
    s = advanceQuiz(answerCurrent(s, false));
    expect(s.phase).toBe('tiebreak-intro');
    expect(s.tiebreak?.round).toBe(2);
    expect(s.tiebreak?.players).toEqual([0, 1]);
  });

  it('el tiempo agotado cuenta como respuesta incorrecta', () => {
    let s = createQuiz({ players: PLAYERS, rounds: 1, categories: ['liturgica'], seconds: 15 }, createRng(5));
    s = answerQuiz(showQuestion(s), null);
    expect(s.answer?.correct).toBe(false);
    expect(s.current?.question.group).toBe('liturgica');
  });
});
