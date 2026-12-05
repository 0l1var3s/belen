import type { CharacterCard } from './types';

/**
 * Juego 1: ¿Quién soy en el pesebre?
 * Cada personaje tiene 4 pistas, de la más difícil a la más evidente.
 * Las referencias son a la Biblia y al Catecismo de la Iglesia Católica (CEC).
 */
export const CHARACTERS: CharacterCard[] = [
  // ——— Fácil ———
  {
    id: 'maria',
    name: 'María',
    difficulty: 'facil',
    clues: [
      'Vivía en Nazaret, una pequeña ciudad de Galilea.',
      'Un ángel me saludó llamándome «llena de gracia».',
      'Respondí: «hágase en mí según tu palabra».',
      'Soy la Madre de Jesús.',
    ],
    explanation:
      'Dios envió al ángel Gabriel a Nazaret, a una virgen desposada con José, llamada María. Su «sí» libre hizo posible que el Hijo de Dios se hiciera hombre. La Iglesia la honra como Madre de Dios desde el Concilio de Éfeso (año 431).',
    refs: ['Lucas 1, 26-38', 'CEC 494-495'],
  },
  {
    id: 'jose',
    name: 'José',
    difficulty: 'facil',
    clues: [
      'Era descendiente del rey David.',
      'Pensé separarme en secreto, sin denunciar a nadie, porque era un hombre justo.',
      'Un ángel me habló en sueños varias veces, y siempre obedecí.',
      'Soy el esposo de María y cuidé de Jesús como padre.',
    ],
    explanation:
      'Mateo llama a José «justo». Un ángel le habló en sueños para que recibiera a María, para huir a Egipto y para volver a Israel, y él obedeció cada vez sin decir palabra. Al ponerle nombre a Jesús, lo insertó en la descendencia de David.',
    refs: ['Mateo 1, 18-25', 'Mateo 2, 13-23', 'CEC 437'],
  },
  {
    id: 'jesus',
    name: 'Jesús',
    difficulty: 'facil',
    clues: [
      'Mi nacimiento se anunció primero a unos pastores.',
      'Me recostaron en un pesebre porque no hubo lugar en el mesón.',
      'Mi nombre significa «Dios salva».',
      'Soy el Hijo de Dios hecho hombre: la Navidad celebra mi nacimiento.',
    ],
    explanation:
      'Jesús nació en Belén y fue recostado en un pesebre. El ángel indicó a José que le pusiera ese nombre «porque salvaría a su pueblo de sus pecados». Es verdadero Dios y verdadero hombre.',
    refs: ['Lucas 2, 1-20', 'Mateo 1, 21', 'CEC 430', 'CEC 464'],
  },
  {
    id: 'pastores',
    name: 'Los pastores',
    difficulty: 'facil',
    clues: [
      'Pasábamos la noche al aire libre en los alrededores de Belén.',
      'Una luz divina nos rodeó y sentimos mucho temor.',
      'Nos dieron como señal un niño envuelto en pañales.',
      'Fuimos a toda prisa y encontramos a María, a José y al Niño en el pesebre.',
    ],
    explanation:
      'Los primeros en recibir la buena noticia no fueron sabios ni poderosos, sino unos pastores sencillos que velaban de noche. Después de ver al Niño, volvieron glorificando y alabando a Dios.',
    refs: ['Lucas 2, 8-20', 'CEC 525'],
  },
  {
    id: 'gabriel',
    name: 'El ángel Gabriel',
    difficulty: 'facil',
    clues: [
      'Me aparecí a un sacerdote mientras ofrecía incienso en el templo.',
      'Dije de mí mismo: «asisto al trono de Dios».',
      'Fui enviado a Nazaret con un mensaje para una joven virgen.',
      'Soy el ángel que anunció a María que sería la madre de Jesús.',
    ],
    explanation:
      'Lucas es quien da el nombre de Gabriel: primero anuncia a Zacarías el nacimiento de Juan y, seis meses después, anuncia a María la concepción de Jesús. Mateo, en cambio, no dice el nombre del ángel que habló a José.',
    refs: ['Lucas 1, 11-20', 'Lucas 1, 26-38'],
  },
  {
    id: 'magos',
    name: 'Los Magos',
    difficulty: 'facil',
    clues: [
      'Vinimos de muy lejos, desde Oriente.',
      'Una estrella fue nuestra guía.',
      'Preguntamos en Jerusalén: «¿Dónde está el nacido rey de los judíos?».',
      'Ofrecimos al Niño oro, incienso y mirra.',
    ],
    explanation:
      'El Evangelio no dice que fueran reyes ni cuántos eran: la tradición supuso tres por los tres regalos y les dio los nombres de Melchor, Gaspar y Baltasar. En ellos la Iglesia ve a todos los pueblos que vienen a adorar a Cristo: eso celebra la Epifanía.',
    refs: ['Mateo 2, 1-12', 'CEC 528'],
  },

  // ——— Media ———
  {
    id: 'isabel',
    name: 'Isabel',
    difficulty: 'media',
    clues: [
      'Era del linaje de Aarón y mi esposo era sacerdote.',
      'Durante años me llamaron estéril.',
      'Cuando oí el saludo de mi parienta, la criatura saltó de gozo en mi vientre.',
      'Dije: «Bendita tú eres entre todas las mujeres y bendito es el fruto de tu vientre».',
    ],
    explanation:
      'Isabel, llena del Espíritu Santo, fue la primera en reconocer a María como «la madre de mi Señor». Sus palabras forman parte del Ave María que rezamos hoy.',
    refs: ['Lucas 1, 5-7', 'Lucas 1, 39-45'],
  },
  {
    id: 'zacarias',
    name: 'Zacarías',
    difficulty: 'media',
    clues: [
      'Era sacerdote del turno de Abías.',
      'Un ángel se me apareció junto al altar del incienso.',
      'Por no creer en el mensaje, quedé mudo.',
      'Escribí en una tablilla: «Juan es su nombre», y recobré el habla.',
    ],
    explanation:
      'Zacarías dudó del anuncio y quedó mudo hasta el nacimiento de su hijo. Al recobrar el habla, bendijo a Dios con el cántico llamado Benedictus, que la Iglesia reza cada mañana en Laudes.',
    refs: ['Lucas 1, 5-25', 'Lucas 1, 57-79'],
  },
  {
    id: 'herodes',
    name: 'Herodes',
    difficulty: 'media',
    clues: [
      'Era rey de Judea cuando nació Jesús.',
      'Me turbé al oír que había nacido un rey de los judíos.',
      'Pedí a unos visitantes que me avisaran dónde estaba el niño, diciendo que yo también iría a adorarlo.',
      'Al verme burlado, mandé matar a los niños de Belén de dos años para abajo.',
    ],
    explanation:
      'Herodes vio en el Niño una amenaza a su poder. La Iglesia recuerda a aquellos niños como los Santos Inocentes el 28 de diciembre. Su figura contrasta con la de los Magos, que buscan para adorar.',
    refs: ['Mateo 2, 1-18'],
  },
  {
    id: 'simeon',
    name: 'Simeón',
    difficulty: 'media',
    clues: [
      'Vivía en Jerusalén y era justo y temeroso de Dios.',
      'El Espíritu Santo me reveló que no moriría sin ver al Cristo.',
      'Tomé al Niño en mis brazos en el templo y bendije a Dios.',
      'Le dije a María: «una espada traspasará tu propia alma».',
    ],
    explanation:
      'Cuando José y María presentaron a Jesús en el templo, Simeón lo reconoció como la luz de las naciones. Su cántico (Nunc dimittis) se reza cada noche en Completas.',
    refs: ['Lucas 2, 25-35'],
  },
  {
    id: 'juan',
    name: 'Juan el Bautista',
    difficulty: 'media',
    clues: [
      'Mi nombre sorprendió a todos, porque nadie en mi familia se llamaba así.',
      'Salté de gozo en el vientre de mi madre cuando llegó María.',
      'Fui llamado profeta del Altísimo para preparar los caminos del Señor.',
      'Soy hijo de Zacarías e Isabel, y años después bauticé en el Jordán.',
    ],
    explanation:
      'Juan es el precursor: nació unos meses antes que Jesús para prepararle el camino. Por eso la liturgia de Adviento lo presenta como una de sus grandes figuras.',
    refs: ['Lucas 1, 13-17', 'Lucas 1, 41-44', 'Lucas 1, 57-66', 'Lucas 1, 76', 'CEC 523'],
  },
  {
    id: 'coro',
    name: 'El ejército celestial',
    difficulty: 'media',
    clues: [
      'Aparecimos de repente, todos juntos, en el campo.',
      'Éramos muchísimos: un ejército numeroso.',
      'Acompañamos al ángel que habló a los pastores.',
      'Cantamos: «Gloria a Dios en lo alto de los cielos, y paz en la tierra a los hombres de buena voluntad».',
    ],
    explanation:
      'Lucas describe una multitud de ángeles alabando a Dios. Su canto es el comienzo del himno Gloria de la Misa. Los ángeles rodean toda la vida de Cristo, desde la Encarnación.',
    refs: ['Lucas 2, 13-14', 'CEC 333'],
  },

  // ——— Difícil ———
  {
    id: 'ana',
    name: 'Ana la profetisa',
    difficulty: 'dificil',
    clues: [
      'Era hija de Fanuel, de la tribu de Aser.',
      'Viví siete años casada y luego quedé viuda.',
      'Con ochenta y cuatro años servía a Dios en el templo, día y noche, con ayunos y oraciones.',
      'Al ver al Niño Jesús en el templo, alabé a Dios y hablé de Él a todos.',
    ],
    explanation:
      'Ana y Simeón representan al pueblo fiel que esperaba la redención de Israel. Ella, anciana y orante, se convirtió en anunciadora del Niño.',
    refs: ['Lucas 2, 36-38'],
  },
  {
    id: 'augusto',
    name: 'César Augusto',
    difficulty: 'dificil',
    clues: [
      'Gobernaba un imperio enorme desde Roma.',
      'Nunca conocí a Jesús.',
      'Promulgué un edicto para empadronar a todo el mundo.',
      'Por mi orden, José y María viajaron de Nazaret a Belén.',
    ],
    explanation:
      'Lucas sitúa el nacimiento de Jesús en la historia real del Imperio romano. Un censo ordenado por el emperador llevó a José y María a Belén, la ciudad de David, donde los profetas habían situado al Mesías.',
    refs: ['Lucas 2, 1-5', 'Miqueas 5, 2'],
  },
  {
    id: 'cirino',
    name: 'Cirino (Quirino)',
    difficulty: 'dificil',
    clues: [
      'Fui un funcionario del Imperio romano.',
      'Lucas me menciona con un cargo en una provincia cercana a Judea.',
      'Era gobernador de Siria.',
      'El evangelista asocia con mi nombre el primer empadronamiento.',
    ],
    explanation:
      'Lucas escribe que aquel fue «el primer empadronamiento hecho por Cirino, gobernador de la Siria». Otras traducciones escriben «Quirino». Con estos datos, el evangelista ancla el nacimiento de Jesús en la historia.',
    refs: ['Lucas 2, 2'],
  },
  {
    id: 'isaias',
    name: 'El profeta Isaías',
    difficulty: 'dificil',
    clues: [
      'Viví siglos antes del nacimiento de Jesús.',
      'Hablé de una voz que clama en el desierto.',
      'Anuncié que un pueblo que andaba en tinieblas vería una gran luz.',
      'Profeticé que una virgen concebiría un hijo llamado Emmanuel.',
    ],
    explanation:
      'Isaías es el profeta del Adviento: su libro se lee mucho en estas semanas. Mateo cita su profecía del Emmanuel al narrar el nacimiento de Jesús.',
    refs: ['Isaías 7, 14', 'Isaías 9, 2.6', 'Isaías 40, 3', 'Mateo 1, 22-23'],
  },
  {
    id: 'miqueas',
    name: 'El profeta Miqueas',
    difficulty: 'dificil',
    clues: [
      'Fui profeta en Judá muchos siglos antes de Cristo.',
      'Dije que una ciudad pequeña tendría un papel enorme.',
      'Anuncié que de ella saldría el que había de ser dominador de Israel.',
      'Profeticé sobre Belén, llamada Efrata.',
    ],
    explanation:
      'Cuando Herodes preguntó dónde había de nacer el Cristo, los sacerdotes y escribas respondieron citando la profecía de Miqueas sobre Belén.',
    refs: ['Miqueas 5, 2', 'Mateo 2, 4-6'],
  },
  {
    id: 'david',
    name: 'El rey David',
    difficulty: 'dificil',
    clues: [
      'Fui pastor antes de ser rey.',
      'Belén era mi ciudad.',
      'Dios prometió que mi descendencia reinaría para siempre.',
      'A Jesús lo llaman «hijo» mío, y José era de mi casa y familia.',
    ],
    explanation:
      'Mateo abre su Evangelio llamando a Jesús «hijo de David», y el ángel anuncia a María que Dios le dará «el trono de su padre David». Por eso Belén es llamada «la ciudad de David».',
    refs: ['Mateo 1, 1', 'Lucas 1, 32', 'Lucas 2, 4.11', '2 Samuel 7, 12-16'],
  },
];
