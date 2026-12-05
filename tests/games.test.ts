import { describe, expect, it } from 'vitest';
import { createRng } from '../src/domain/random';
import { createWhoAmIGame, guess, revealClue, totalScore, updateRound, nextRound, isFinished, POINTS_BY_CLUES } from '../src/domain/whoami';
import { createTrivia, answerTrivia, nextTrivia, triviaFinished, BASE_POINTS, STREAK_BONUS } from '../src/domain/trivia';
import { STORY_LEVELS } from '../src/content/story';
import { shuffleEvents, scoreOrder, moveItem, maxStoryScore } from '../src/domain/story';
import { createQuoteGame, answerQuote, nextQuote, quotesFinished, splitGap } from '../src/domain/quotes';
import { DIFFICULTY_ORDER } from '../src/domain/questions';

describe('¿Quién soy en el pesebre?', () => {
  it('crea 6 rondas con dificultad progresiva y la respuesta entre 4 opciones', () => {
    const game = createWhoAmIGame(createRng(1));
    expect(game.rounds).toHaveLength(6);
    expect(game.rounds.map((r) => r.card.difficulty)).toEqual(['facil', 'facil', 'media', 'media', 'dificil', 'dificil']);
    for (const r of game.rounds) {
      expect(r.options).toHaveLength(4);
      expect(r.options).toContain(r.card.name);
      expect(new Set(r.options).size).toBe(4);
    }
  });

  it('acertar con la primera pista da el máximo; cada pista extra resta', () => {
    const round = createWhoAmIGame(createRng(2)).rounds[0];
    expect(guess(round, round.card.name).points).toBe(POINTS_BY_CLUES[0]);
    const twoClues = revealClue(round);
    expect(guess(twoClues, round.card.name).points).toBe(POINTS_BY_CLUES[1]);
  });

  it('un error descarta la opción y muestra otra pista; quedarse con una sola opción pierde la ronda', () => {
    let round = createWhoAmIGame(createRng(3)).rounds[0];
    const wrong = round.options.filter((o) => o !== round.card.name);
    round = guess(round, wrong[0]);
    expect(round.status).toBe('playing');
    expect(round.cluesShown).toBe(2);
    expect(round.eliminated).toEqual([wrong[0]]);
    // Repetir una opción descartada no cambia nada.
    expect(guess(round, wrong[0])).toBe(round);
    round = guess(round, wrong[1]);
    expect(round.status).toBe('playing');
    round = guess(round, wrong[2]);
    expect(round.status).toBe('failed');
    expect(round.points).toBe(0);
  });

  it('suma la puntuación total y termina tras 6 rondas', () => {
    let game = createWhoAmIGame(createRng(4));
    while (!isFinished(game)) {
      const r = game.rounds[game.index];
      game = nextRound(updateRound(game, guess(r, r.card.name)));
    }
    expect(totalScore(game)).toBe(6 * POINTS_BY_CLUES[0]);
  });
});

describe('Trivia', () => {
  it('respeta el número de preguntas y la dificultad elegida', () => {
    const s = createTrivia({ difficulty: 'facil', category: 'todas', count: 10, timer: false }, createRng(5));
    expect(s.questions).toHaveLength(10);
    expect(s.questions.every((q) => q.question.difficulty === 'facil')).toBe(true);
  });

  it('mixta ordena de fácil a difícil', () => {
    const s = createTrivia({ difficulty: 'mixta', category: 'todas', count: 10, timer: false }, createRng(6));
    const idx = s.questions.map((q) => DIFFICULTY_ORDER.indexOf(q.question.difficulty));
    expect(idx).toEqual([...idx].sort((a, b) => a - b));
  });

  it('prioriza preguntas no vistas', () => {
    const first = createTrivia({ difficulty: 'facil', category: 'todas', count: 5, timer: false }, createRng(7));
    const seen = first.questions.map((q) => q.question.id);
    const second = createTrivia({ difficulty: 'facil', category: 'todas', count: 5, timer: false }, createRng(7), seen);
    expect(second.questions.some((q) => seen.includes(q.question.id))).toBe(false);
  });

  it('calcula puntos, racha y bonificación', () => {
    let s = createTrivia({ difficulty: 'media', category: 'todas', count: 5, timer: false }, createRng(8));
    for (let i = 0; i < 3; i++) {
      s = answerTrivia(s, s.questions[s.index].correctIndex);
      s = nextTrivia(s);
    }
    expect(s.streak).toBe(3);
    expect(s.score).toBe(BASE_POINTS.media * 3 + STREAK_BONUS);
    s = answerTrivia(s, null); // tiempo agotado
    expect(s.answered?.correct).toBe(false);
    expect(s.streak).toBe(0);
    expect(s.bestStreak).toBe(3);
    // No se puede responder dos veces la misma pregunta.
    expect(answerTrivia(s, 0)).toBe(s);
    s = nextTrivia(s);
    s = nextTrivia(answerTrivia(s, (s.questions[s.index].correctIndex + 1) % 4));
    expect(triviaFinished(s)).toBe(true);
    expect(s.correct).toBe(3);
  });

  it('una categoría con pocas preguntas se completa con otras dificultades', () => {
    const s = createTrivia({ difficulty: 'dificil', category: 'sagrada-familia', count: 10, timer: false }, createRng(9));
    expect(s.questions.length).toBe(10);
    expect(s.questions.every((q) => q.question.category === 'sagrada-familia')).toBe(true);
  });
});

describe('Ordena la historia', () => {
  it('nunca empieza ya ordenada', () => {
    for (const level of STORY_LEVELS) {
      for (let seed = 0; seed < 30; seed++) {
        const s = shuffleEvents(level, createRng(seed));
        expect(s.map((e) => e.id)).not.toEqual(level.events.map((e) => e.id));
        expect(s).toHaveLength(level.events.length);
      }
    }
  });

  it('puntúa posiciones correctas y bonifica el orden perfecto', () => {
    const level = STORY_LEVELS[0];
    expect(scoreOrder(level, level.events).score).toBe(maxStoryScore(level));
    expect(scoreOrder(level, level.events).perfect).toBe(true);
    const swapped = moveItem(level.events, 0, 1);
    const r = scoreOrder(level, swapped);
    expect(r.perfect).toBe(false);
    expect(r.correctCount).toBe(level.events.length - 2);
    expect(r.placement.slice(0, 2)).toEqual([false, false]);
  });

  it('moveItem ignora índices fuera de rango', () => {
    expect(moveItem([1, 2, 3], 0, 5)).toEqual([1, 2, 3]);
    expect(moveItem([1, 2, 3], 2, 0)).toEqual([3, 1, 2]);
  });
});

describe('Completa la cita', () => {
  it('cada ítem tiene la respuesta entre sus opciones', () => {
    const s = createQuoteGame('mixta', createRng(10));
    expect(s.items).toHaveLength(8);
    for (const it of s.items) expect(it.options[it.correctIndex]).toBe(it.gap.answer);
  });

  it('puntúa y avanza hasta terminar', () => {
    let s = createQuoteGame('dificil', createRng(11));
    expect(s.items.every((i) => i.gap.difficulty === 'dificil')).toBe(true);
    while (!quotesFinished(s)) {
      s = nextQuote(answerQuote(s, s.items[s.index].correctIndex));
    }
    expect(s.correct).toBe(8);
    expect(s.score).toBe(8 * 20);
  });

  it('separa el texto alrededor del hueco', () => {
    expect(splitGap('a ___ b')).toEqual(['a ', ' b']);
  });
});
