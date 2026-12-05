import type { Challenge, ChallengeKind } from './types';

/**
 * Juego grupal A: Misión Belén.
 * Retos respetuosos y apropiados: nada humillante, peligroso ni que obligue a contar
 * cosas personales. Cualquier jugador puede pasar un reto sin dar explicaciones.
 * Las preguntas bíblicas se toman del banco de preguntas (questions.ts).
 */

const MIME_SECONDS = 60;
const CREATIVE_SECONDS = 60;

function mime(id: string, secret: string, points = 2): Challenge {
  return {
    id,
    kind: 'mimica',
    title: 'Mímica',
    instruction: 'Representa la escena sin hablar ni hacer sonidos. El grupo tiene un minuto para adivinar.',
    secret,
    seconds: MIME_SECONDS,
    points,
  };
}

function riddle(id: string, instruction: string, answer: string, points = 2): Challenge {
  return { id, kind: 'adivinanza', title: 'Adivinanza', instruction, answer, points };
}

function memory(id: string, title: string, items: string[], seconds: number, points = 2): Challenge {
  return {
    id,
    kind: 'memoria',
    title,
    instruction: `Tienes ${seconds} segundos para memorizar la lista. Luego dila en voz alta, en el mismo orden.`,
    items,
    seconds,
    points,
  };
}

function creative(id: string, instruction: string, points = 2): Challenge {
  return {
    id,
    kind: 'creativo',
    title: 'Desafío creativo',
    instruction,
    seconds: CREATIVE_SECONDS,
    points,
  };
}

export const CHALLENGES: Challenge[] = [
  // ——— Mímica ———
  mime('m01', 'Un pastor cuidando sus ovejas de noche'),
  mime('m02', 'Los Magos siguiendo una estrella'),
  mime('m03', 'José pidiendo lugar en un mesón y escuchando que no hay'),
  mime('m04', 'María envolviendo al Niño en pañales'),
  mime('m05', 'Zacarías quedándose mudo frente al ángel', 3),
  mime('m06', 'Simeón tomando al Niño en brazos en el templo', 3),
  mime('m07', 'Herodes enojado al saber que nació un rey'),
  mime('m08', 'La Sagrada Familia huyendo a Egipto de noche'),
  mime('m09', 'Armar el pesebre en casa'),
  mime('m10', 'Encender una vela de la corona de Adviento'),
  mime('m11', 'Cantar villancicos en un coro'),
  mime('m12', 'Envolver un regalo para alguien que lo necesita'),
  mime('m13', 'San Francisco preparando el primer pesebre viviente', 3),
  mime('m14', 'Los pastores corriendo a toda prisa hacia Belén'),
  mime('m15', 'Un ángel anunciando una gran alegría'),
  mime('m16', 'Ofrecer oro, incienso y mirra'),
  mime('m17', 'Preparar tamales para la Nochebuena'),
  mime('m18', 'Llegar con mucho sueño a la Misa de Gallo'),
  mime('m19', 'Jesús, con doce años, conversando con los doctores del templo', 3),
  mime('m20', 'Zacarías escribiendo en una tablilla «Juan es su nombre»', 3),

  // ——— Adivinanzas ———
  riddle('r01', 'Soy de madera y paja; me hicieron para que comieran los animales, pero una noche guardé al Rey del cielo. ¿Qué soy?', 'El pesebre'),
  riddle('r02', 'Brillo en lo alto, me vieron en Oriente; guié a unos sabios hasta un Niño inocente. ¿Qué soy?', 'La estrella de Belén'),
  riddle('r03', 'Soy pequeña entre las ciudades de Judá, pero de mí salió quien a Israel guiará. ¿Quién soy?', 'Belén'),
  riddle('r04', 'Somos cuatro en un círculo verde; cada domingo una más se enciende hasta que llega la Navidad. ¿Qué somos?', 'Las velas de la corona de Adviento'),
  riddle('r05', 'Me quemo despacio y subo como una oración; me ofrecieron al Niño porque Él es Dios. ¿Qué soy?', 'El incienso'),
  riddle('r06', 'Soy perfumada y un poco amarga; servía para ungir a los difuntos, y aun así fui un regalo para un bebé. ¿Qué soy?', 'La mirra'),
  riddle('r07', 'Me quedé sin voz por no creer, y con una tablilla la volví a tener. ¿Quién soy?', 'Zacarías'),
  riddle('r08', 'Nueve noches se pide entrada cantando, se reza y se comparte; la última es Nochebuena. ¿Qué tradición soy?', 'Las Posadas'),
  riddle('r09', 'Vigilábamos de noche nuestra grey; un ángel nos habló y corrimos a ver al Rey. ¿Quiénes somos?', 'Los pastores'),
  riddle('r10', 'Se reza al mediodía y empieza diciendo que el Ángel del Señor anunció a María. ¿Qué oración soy?', 'El Ángelus'),
  riddle('r11', 'Soy la ciudad de Galilea donde Jesús creció obedeciendo a sus padres. ¿Quién soy?', 'Nazaret'),
  riddle('r12', 'Empecé en un campo de pastores, cantado por ángeles, y hoy suena en la Misa del domingo. ¿Qué himno soy?', 'El Gloria'),
  riddle('r13', 'Isaías me anunció y Mateo me tradujo: significo «Dios con nosotros». ¿Qué nombre soy?', 'Emmanuel'),
  riddle('r14', 'Fui la primera en llamar a María «la madre de mi Señor». ¿Quién soy?', 'Isabel'),
  riddle('r15', 'Hoja de plátano por fuera, masa y relleno por dentro; en Nochebuena no puedo faltar en muchas casas de Centroamérica. ¿Qué soy?', 'El tamal'),
  riddle('r16', 'Por un decreto salí de Nazaret hacia Belén con mi esposa encinta. ¿Quién soy?', 'José'),
  riddle('r17', 'Morado en la espera, blanco en la fiesta, rosa en un domingo de alegría. ¿Qué soy en la iglesia?', 'El color litúrgico de las vestiduras'),
  riddle('r18', 'Mi nombre significa «casa del pan» y allí nació el Pan de vida. ¿Qué ciudad soy?', 'Belén'),

  // ——— Memoria ———
  memory('k01', 'Memoria: el pesebre', ['María', 'José', 'Niño Jesús', 'Pastor', 'Ángel', 'Mago'], 10),
  memory('k02', 'Memoria: las antífonas O', ['Sabiduría', 'Adonai', 'Raíz de Jesé', 'Llave de David', 'Sol que nace', 'Rey de las naciones', 'Emmanuel'], 15, 3),
  memory('k03', 'Memoria: la semana de Navidad', ['25: Natividad del Señor', '26: San Esteban', '27: San Juan', '28: Santos Inocentes', '1 de enero: Santa María, Madre de Dios'], 15, 3),
  memory('k04', 'Memoria: Nochebuena', ['Vela', 'Estrella', 'Campana', 'Pesebre', 'Villancico', 'Tamal'], 10),
  memory('k05', 'Memoria: la genealogía', ['Abraham', 'Isaac', 'Jacob', 'Judá', 'Farés'], 10),
  memory('k06', 'Memoria: colores litúrgicos', ['Adviento: morado', 'Gaudete: rosa', 'Navidad: blanco', 'San Esteban: rojo'], 12),
  memory('k07', 'Memoria: los dones', ['Oro', 'Incienso', 'Mirra', 'Pañales', 'Tórtolas', 'Pesebre'], 10),
  memory('k08', 'Memoria: el viaje según Mateo', ['Belén', 'Egipto', 'Tierra de Israel', 'Galilea', 'Nazaret'], 10),
  memory('k09', 'Memoria: Lucas 2, 14', ['Gloria a Dios', 'en lo alto de los cielos,', 'y paz en la tierra', 'a los hombres', 'de buena voluntad.'], 12),
  memory('k10', 'Memoria: personajes del templo', ['Simeón', 'Ana', 'Fanuel', 'Aser', 'Zacarías', 'Abías'], 12, 3),

  // ——— Creativos ———
  creative('c01', 'Inventa en un minuto una estrofa de villancico de cuatro versos que mencione a los pastores. El grupo decide si la cumpliste.'),
  creative('c02', 'Cuenta la historia de la Navidad en 45 segundos como si fueras narrador de un partido de fútbol.'),
  creative('c03', 'Haz un anuncio de radio de 20 segundos invitando a la Misa de Gallo.'),
  creative('c04', 'Propón una buena obra concreta que este grupo pueda hacer junto esta Navidad.', 3),
  creative('c05', 'Inventa el título de una película sobre la huida a Egipto y su frase promocional.'),
  creative('c06', 'Explica en 30 segundos qué significa «Emmanuel», como si hablaras con un niño de siete años.'),
  creative('c07', 'Dedica un saludo navideño original a cada persona del grupo, sin repetir ninguno.', 3),
  creative('c08', 'Describe la Anunciación usando exactamente cinco palabras.'),
  creative('c09', 'Ponle letra navideña a una melodía conocida y canta o recita un verso, como prefieras.'),
  creative('c10', 'Escribe en voz alta el mensaje de 15 palabras que un pastor habría enviado a sus amigos esa noche.'),
  creative('c11', 'Entrevista durante 30 segundos a otro jugador como si fuera un Mago recién llegado de Oriente.'),
  creative('c12', 'Improvisa una oración breve por las familias que pasan la Navidad lejos de casa.', 3),
  creative('c13', 'Inventa un nombre para un grupo de pastores y un lema pacífico para animarse a ir a Belén.'),
  creative('c14', 'Nombra tres cosas buenas y sencillas por las que se puede dar gracias a Dios en Navidad.'),
];

export const KIND_LABELS: Record<ChallengeKind, string> = {
  pregunta: 'Pregunta bíblica',
  mimica: 'Mímica',
  adivinanza: 'Adivinanza',
  memoria: 'Memoria',
  creativo: 'Creativo',
};

export const KIND_DESCRIPTIONS: Record<ChallengeKind, string> = {
  pregunta: 'Responde una pregunta sobre la Biblia o la fe.',
  mimica: 'Representa una escena sin hablar.',
  adivinanza: 'Resuelve un acertijo navideño.',
  memoria: 'Memoriza una lista y repítela.',
  creativo: 'Crea algo en un minuto.',
};
