// Tipos de todo el contenido de la app. El contenido vive en archivos TypeScript
// para que el compilador y las pruebas validen su estructura.

export type Difficulty = 'facil' | 'media' | 'dificil';

/** Un versículo citado literalmente de la Biblia Torres Amat (dominio público). */
export interface Verse {
  /** Referencia legible, p. ej. "Lucas 2, 14". */
  ref: string;
  /** Texto literal de la traducción Torres Amat. */
  text: string;
}

/** Juego 1: ¿Quién soy en el pesebre? */
export interface CharacterCard {
  id: string;
  name: string;
  difficulty: Difficulty;
  /** Pistas de la más difícil a la más evidente. Exactamente 4. */
  clues: [string, string, string, string];
  /** Explicación bíblica que se muestra después de responder. */
  explanation: string;
  refs: string[];
}

export type TriviaCategory =
  | 'nacimiento'
  | 'evangelios'
  | 'adviento'
  | 'sagrada-familia'
  | 'tradiciones'
  | 'liturgia'
  | 'significado';

/** Categoría usada en el juego grupal "¿Quién conoce más la Navidad?". */
export type GroupCategory = 'biblica' | 'liturgica' | 'historica';

export interface Question {
  id: string;
  prompt: string;
  options: string[];
  /** Índice de la opción correcta dentro de options. */
  answer: number;
  difficulty: Difficulty;
  category: TriviaCategory;
  group: GroupCategory;
  explanation: string;
  /** Referencia bíblica, del Catecismo (CEC) o del calendario litúrgico. */
  source: string;
}

/** Juego 3: Ordena la historia. */
export interface StoryEvent {
  id: string;
  text: string;
  gospel: 'Mateo' | 'Lucas';
  ref: string;
  /** Breve comentario para la explicación cronológica final. */
  note: string;
}

export interface StoryLevel {
  id: string;
  title: string;
  subtitle: string;
  difficulty: Difficulty;
  /** Eventos en el orden correcto. */
  events: StoryEvent[];
  /** Nota final sobre cómo se relacionan los relatos de Mateo y Lucas. */
  closing: string;
}

/** Juego 4: Completa la cita bíblica. */
export interface VerseGap {
  id: string;
  ref: string;
  /** Texto literal con la palabra que falta marcada como ___ (una sola vez). */
  text: string;
  answer: string;
  /** Tres opciones incorrectas. */
  distractors: [string, string, string];
  difficulty: Difficulty;
  explanation: string;
}

/** Juego grupal A: Misión Belén. */
export type ChallengeKind = 'pregunta' | 'mimica' | 'adivinanza' | 'memoria' | 'creativo';

export interface Challenge {
  id: string;
  kind: ChallengeKind;
  title: string;
  /** Instrucción que lee el jugador en turno. */
  instruction: string;
  /** Para mímica: lo que se representa (solo lo ve quien actúa). */
  secret?: string;
  /** Para adivinanza y pregunta abierta: respuesta para el grupo. */
  answer?: string;
  /** Para memoria: lista que se muestra unos segundos. */
  items?: string[];
  /** Segundos del temporizador, si el reto lo usa. */
  seconds?: number;
  points: number;
}

/** Enseñanzas. */
export interface Teaching {
  id: string;
  order: number;
  title: string;
  /** Subtítulo corto para la lista. */
  kicker: string;
  minutes: number;
  intro: string;
  /** Explicación doctrinal en párrafos. */
  doctrine: string[];
  /** Citas bíblicas literales (Torres Amat). */
  verses: Verse[];
  practice: string[];
  question: string;
  challenge: string;
  prayer: string;
  /** Fuentes: números del Catecismo y documentos de la Iglesia. */
  sources: string[];
}

export interface DailyVerse extends Verse {
  /** Etiqueta temática opcional para el tiempo litúrgico. */
  season: 'adviento' | 'navidad' | 'siempre';
}
