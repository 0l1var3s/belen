import { describe, expect, it } from 'vitest';
import { CHARACTERS } from '../src/content/characters';
import { QUESTIONS } from '../src/content/questions';
import { STORY_LEVELS } from '../src/content/story';
import { VERSE_GAPS } from '../src/content/quotes';
import { CHALLENGES } from '../src/content/challenges';
import { TEACHINGS } from '../src/content/teachings';
import { DAILY_VERSES, SPECIAL_DAY_VERSES } from '../src/content/verses';

const unique = (ids: string[]) => new Set(ids).size === ids.length;

describe('integridad del contenido', () => {
  it('personajes: ids únicos, 4 pistas y al menos 4 por dificultad', () => {
    expect(unique(CHARACTERS.map((c) => c.id))).toBe(true);
    for (const c of CHARACTERS) {
      expect(c.clues).toHaveLength(4);
      expect(c.refs.length).toBeGreaterThan(0);
      // Las tres primeras pistas no revelan el nombre del personaje.
      const key = c.name.replace(/^(El|La|Los|Las) /, '').replace(/ \(.*\)$/, '').toLowerCase();
      for (const clue of c.clues.slice(0, 3)) expect(clue.toLowerCase()).not.toContain(key);
    }
    for (const d of ['facil', 'media', 'dificil'] as const) {
      expect(CHARACTERS.filter((c) => c.difficulty === d).length).toBeGreaterThanOrEqual(4);
    }
  });

  it('preguntas: ids únicos, 4 opciones distintas y respuesta válida', () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(80);
    expect(unique(QUESTIONS.map((q) => q.id))).toBe(true);
    for (const q of QUESTIONS) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(q.explanation.length).toBeGreaterThan(10);
      expect(q.source.length).toBeGreaterThan(2);
    }
  });

  it('hay preguntas suficientes de cada categoría grupal y dificultad', () => {
    for (const g of ['biblica', 'liturgica', 'historica'] as const) {
      for (const d of ['facil', 'media', 'dificil'] as const) {
        expect(QUESTIONS.filter((q) => q.group === g && q.difficulty === d).length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('historias: ids únicos dentro de cada nivel', () => {
    for (const level of STORY_LEVELS) {
      expect(level.events.length).toBeGreaterThanOrEqual(5);
      expect(unique(level.events.map((e) => e.id))).toBe(true);
    }
  });

  it('citas: un solo hueco y opciones distintas', () => {
    expect(unique(VERSE_GAPS.map((g) => g.id))).toBe(true);
    for (const g of VERSE_GAPS) {
      expect(g.text.split('___')).toHaveLength(2);
      expect(new Set([g.answer, ...g.distractors]).size).toBe(4);
    }
  });

  it('retos grupales: ids únicos y datos según el tipo', () => {
    expect(unique(CHALLENGES.map((c) => c.id))).toBe(true);
    for (const c of CHALLENGES) {
      if (c.kind === 'mimica') expect(c.secret).toBeTruthy();
      if (c.kind === 'adivinanza') expect(c.answer).toBeTruthy();
      if (c.kind === 'memoria') expect(c.items?.length).toBeGreaterThanOrEqual(4);
      expect(c.points).toBeGreaterThan(0);
    }
  });

  it('enseñanzas: 12 módulos completos con las 8 partes', () => {
    expect(TEACHINGS).toHaveLength(12);
    expect(unique(TEACHINGS.map((t) => t.id))).toBe(true);
    for (const t of TEACHINGS) {
      expect(t.title).toBeTruthy();
      expect(t.intro.length).toBeGreaterThan(40);
      expect(t.doctrine.length).toBeGreaterThanOrEqual(2);
      expect(t.verses.length).toBeGreaterThanOrEqual(1);
      expect(t.practice.length).toBeGreaterThanOrEqual(2);
      expect(t.question).toMatch(/\?$/);
      expect(t.challenge).toBeTruthy();
      expect(t.prayer).toMatch(/Amén\.$/);
      expect(t.sources.length).toBeGreaterThan(0);
    }
  });

  it('los versículos de días especiales existen en la lista', () => {
    for (const ref of Object.values(SPECIAL_DAY_VERSES)) {
      expect(DAILY_VERSES.some((v) => v.ref === ref)).toBe(true);
    }
  });

  it('frases del día cubren Adviento y Navidad', () => {
    expect(DAILY_VERSES.filter((v) => v.season === 'adviento').length).toBeGreaterThanOrEqual(10);
    expect(DAILY_VERSES.filter((v) => v.season === 'navidad').length).toBeGreaterThanOrEqual(10);
  });
});
