/**
 * Calendario litúrgico simplificado para Adviento y Navidad (Rito Romano).
 * - El Adviento empieza el domingo más cercano al 30 de noviembre (entre el 27 nov y el 3 dic).
 * - El tiempo de Navidad va del 25 de diciembre al Bautismo del Señor (domingo después del 6 de enero).
 * Algunos países trasladan la Epifanía al domingo; la app lo indica en el texto.
 */

export type SeasonKind = 'adviento' | 'navidad' | 'ordinario';

export interface LiturgicalDay {
  season: SeasonKind;
  /** Semana de Adviento (1-4), solo en Adviento. */
  adventWeek?: number;
  /** Texto principal del día, p. ej. "Sábado de la 1.ª semana de Adviento". */
  title: string;
  /** Fiesta o tradición especial del día, si la hay. */
  feast?: string;
  /** Días que faltan para Navidad (0 el 25 de diciembre). Solo en Adviento. */
  daysToChristmas?: number;
  /** Días que faltan para el próximo Adviento (fuera de Adviento y Navidad). */
  daysToAdvent?: number;
}

const DAY_MS = 86_400_000;
const WEEKDAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const ORDINALS = ['1.ª', '2.ª', '3.ª', '4.ª'];
const SUNDAY_ORDINALS = ['Primer', 'Segundo', 'Tercer', 'Cuarto'];
const O_ANTIPHONS: Record<number, string> = {
  17: 'Oh Sabiduría',
  18: 'Oh Adonai',
  19: 'Oh Raíz de Jesé',
  20: 'Oh Llave de David',
  21: 'Oh Sol que nace',
  22: 'Oh Rey de las naciones',
  23: 'Oh Emmanuel',
};

/** Fecha local a medianoche, sin horas. */
export function dateOnly(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function diffDays(a: Date, b: Date): number {
  return Math.round((dateOnly(a).getTime() - dateOnly(b).getTime()) / DAY_MS);
}

/** Primer domingo de Adviento del año dado. */
export function firstSundayOfAdvent(year: number): Date {
  const christmas = new Date(year, 11, 25);
  const dow = christmas.getDay(); // 0 = domingo
  // Cuarto domingo: el último domingo estrictamente anterior al 25 de diciembre.
  const fourth = new Date(year, 11, 25 - (dow === 0 ? 7 : dow));
  return new Date(year, fourth.getMonth(), fourth.getDate() - 21);
}

/** Bautismo del Señor: domingo después del 6 de enero del año dado. */
export function baptismOfTheLord(year: number): Date {
  const epiphany = new Date(year, 0, 6);
  const dow = epiphany.getDay();
  return new Date(year, 0, 6 + (dow === 0 ? 7 : 7 - dow));
}

/** Sagrada Familia: domingo entre el 26 y el 31 de diciembre, o el 30 si no hay domingo. */
export function holyFamily(year: number): Date {
  for (let d = 26; d <= 31; d++) {
    const date = new Date(year, 11, d);
    if (date.getDay() === 0) return date;
  }
  return new Date(year, 11, 30);
}

function sameDay(a: Date, b: Date): boolean {
  return diffDays(a, b) === 0;
}

function adventFeast(d: Date): string | undefined {
  const day = d.getDate();
  const isSunday = d.getDay() === 0;
  if (d.getMonth() !== 11) return undefined;
  const dec8 = new Date(d.getFullYear(), 11, 8);
  if (day === 8 && !isSunday) return 'Solemnidad de la Inmaculada Concepción';
  if (day === 9 && dec8.getDay() === 0) return 'Inmaculada Concepción (trasladada del domingo)';
  if (day === 12 && !isSunday) return 'Nuestra Señora de Guadalupe, patrona de América';
  if (day === 24) return 'Nochebuena: esta noche se celebra la Misa de Gallo';
  if (O_ANTIPHONS[day]) return `Antífona del día: «${O_ANTIPHONS[day]}, ven»`;
  if (day === 16) return 'Comienzan Las Posadas y la novena de Navidad';
  return undefined;
}

function christmasFeast(d: Date): string | undefined {
  const m = d.getMonth();
  const day = d.getDate();
  const year = m === 11 ? d.getFullYear() : d.getFullYear() - 1;
  if (m === 11 && day === 25) return 'Natividad del Señor';
  if (sameDay(d, holyFamily(year))) return 'Fiesta de la Sagrada Familia';
  if (m === 11 && day === 26) return 'San Esteban, primer mártir';
  if (m === 11 && day === 27) return 'San Juan, apóstol y evangelista';
  if (m === 11 && day === 28) return 'Los Santos Inocentes';
  if (m === 0 && day === 1) return 'Santa María, Madre de Dios';
  if (m === 0 && day === 6) return 'Epifanía del Señor (en muchos países, el domingo entre el 2 y el 8)';
  if (sameDay(d, baptismOfTheLord(d.getFullYear()))) return 'Bautismo del Señor: termina el tiempo de Navidad';
  return undefined;
}

export function getLiturgicalDay(input: Date): LiturgicalDay {
  const d = dateOnly(input);
  const year = d.getFullYear();
  const advent = firstSundayOfAdvent(year);
  const christmas = new Date(year, 11, 25);

  if (d >= advent && d < christmas) {
    const offset = diffDays(d, advent);
    const week = Math.min(4, Math.floor(offset / 7) + 1);
    const isSunday = d.getDay() === 0;
    const title = isSunday
      ? `${SUNDAY_ORDINALS[week - 1]} domingo de Adviento${week === 3 ? ' (Gaudete)' : ''}`
      : `${WEEKDAYS[d.getDay()]} de la ${ORDINALS[week - 1]} semana de Adviento`;
    return {
      season: 'adviento',
      adventWeek: week,
      title,
      feast: adventFeast(d),
      daysToChristmas: diffDays(christmas, d),
    };
  }

  const inLateDecember = d >= christmas;
  const inEarlyJanuary = d.getMonth() === 0 && d <= baptismOfTheLord(year);
  if (inLateDecember || inEarlyJanuary) {
    const inOctave = inLateDecember || (d.getMonth() === 0 && d.getDate() === 1);
    return {
      season: 'navidad',
      title: inOctave ? 'Octava de Navidad' : 'Tiempo de Navidad',
      feast: christmasFeast(d),
    };
  }

  const nextAdvent = d < advent ? advent : firstSundayOfAdvent(year + 1);
  return {
    season: 'ordinario',
    title: 'Fuera del tiempo de Navidad',
    daysToAdvent: diffDays(nextAdvent, d),
  };
}

export function greetingFor(date: Date): string {
  const h = date.getHours();
  if (h < 5) return 'Buenas noches';
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

/** Índice estable por día (para elegir la frase bíblica del día). */
export function dayIndex(date: Date): number {
  const d = dateOnly(date);
  return Math.floor(d.getTime() / DAY_MS);
}

export function isoDay(date: Date): string {
  const d = dateOnly(date);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}
