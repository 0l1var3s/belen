import type { StoryLevel } from './types';

/**
 * Juego 3: Ordena la historia de Navidad.
 * Solo se incluyen acontecimientos cuyo orden relativo se puede afirmar con los textos.
 * Por ejemplo, no se mezclan la Presentación en el templo (Lucas) y la visita de los Magos
 * (Mateo), porque los Evangelios no permiten fijar con certeza cuál ocurrió primero.
 */
export const STORY_LEVELS: StoryLevel[] = [
  {
    id: 'anuncio',
    title: 'Del anuncio al pesebre',
    subtitle: 'Cinco momentos del Evangelio de Lucas',
    difficulty: 'facil',
    events: [
      {
        id: 'anunciacion',
        text: 'Gabriel anuncia a María que será madre de Jesús',
        gospel: 'Lucas',
        ref: 'Lucas 1, 26-38',
        note: 'En Nazaret, María responde: «hágase en mí según tu palabra».',
      },
      {
        id: 'visitacion',
        text: 'María visita a su parienta Isabel',
        gospel: 'Lucas',
        ref: 'Lucas 1, 39-56',
        note: 'Juan salta de gozo en el vientre de Isabel y María canta el Magníficat.',
      },
      {
        id: 'censo',
        text: 'José y María viajan a Belén para el censo',
        gospel: 'Lucas',
        ref: 'Lucas 2, 1-5',
        note: 'El edicto de César Augusto los lleva a la ciudad de David.',
      },
      {
        id: 'nacimiento',
        text: 'Jesús nace y es recostado en un pesebre',
        gospel: 'Lucas',
        ref: 'Lucas 2, 6-7',
        note: 'No hubo lugar para ellos en el mesón.',
      },
      {
        id: 'pastores',
        text: 'Los pastores reciben el anuncio y van a Belén',
        gospel: 'Lucas',
        ref: 'Lucas 2, 8-20',
        note: 'Los ángeles cantan «Gloria a Dios» y los pastores encuentran al Niño.',
      },
    ],
    closing:
      'Lucas cuenta la infancia de Jesús con la mirada puesta en María: los anuncios, la visita a Isabel, el pesebre y los pastores. Todo este nivel sigue el orden de su relato.',
  },
  {
    id: 'mateo',
    title: 'La Navidad según Mateo',
    subtitle: 'Los sueños de José, los Magos y Egipto',
    difficulty: 'media',
    events: [
      {
        id: 'jose-duda',
        text: 'José, hombre justo, piensa dejar a María en secreto',
        gospel: 'Mateo',
        ref: 'Mateo 1, 18-19',
        note: 'Antes de vivir juntos, María había concebido por obra del Espíritu Santo.',
      },
      {
        id: 'jose-sueno',
        text: 'Un ángel le pide en sueños recibir a María, y José obedece',
        gospel: 'Mateo',
        ref: 'Mateo 1, 20-24',
        note: 'El ángel le indica el nombre: Jesús, porque salvará a su pueblo.',
      },
      {
        id: 'magos-jerusalen',
        text: 'Unos Magos llegan a Jerusalén preguntando por el rey recién nacido',
        gospel: 'Mateo',
        ref: 'Mateo 2, 1-8',
        note: 'Herodes se turba y los envía a Belén.',
      },
      {
        id: 'magos-adoran',
        text: 'La estrella los guía y adoran al Niño en la casa',
        gospel: 'Mateo',
        ref: 'Mateo 2, 9-12',
        note: 'Le ofrecen oro, incienso y mirra y vuelven por otro camino.',
      },
      {
        id: 'egipto',
        text: 'Avisado en sueños, José huye a Egipto con el Niño y su madre',
        gospel: 'Mateo',
        ref: 'Mateo 2, 13-15',
        note: 'Se cumple: «Yo llamé de Egipto a mi hijo».',
      },
      {
        id: 'nazaret',
        text: 'Muerto Herodes, la familia vuelve y se establece en Nazaret',
        gospel: 'Mateo',
        ref: 'Mateo 2, 19-23',
        note: 'Por eso Jesús será llamado Nazareno.',
      },
    ],
    closing:
      'Mateo cuenta la infancia desde José: cuatro veces Dios le habla en sueños y cuatro veces obedece. Su relato muestra que Jesús es el Mesías anunciado por los profetas y que viene también para las naciones, representadas por los Magos.',
  },
  {
    id: 'templo',
    title: 'Jesús en el templo',
    subtitle: 'De los ocho días a los doce años, según Lucas',
    difficulty: 'media',
    events: [
      {
        id: 'circuncision',
        text: 'Al octavo día, le ponen por nombre Jesús',
        gospel: 'Lucas',
        ref: 'Lucas 2, 21',
        note: 'El nombre que el ángel había indicado antes de su concepción.',
      },
      {
        id: 'presentacion',
        text: 'José y María lo presentan al Señor en Jerusalén',
        gospel: 'Lucas',
        ref: 'Lucas 2, 22-24',
        note: 'Ofrecen un par de tórtolas o dos palominos, la ofrenda de los pobres.',
      },
      {
        id: 'simeon',
        text: 'Simeón toma al Niño en brazos y bendice a Dios',
        gospel: 'Lucas',
        ref: 'Lucas 2, 25-35',
        note: 'Lo llama luz de las naciones y anuncia a María una espada de dolor.',
      },
      {
        id: 'ana',
        text: 'La profetisa Ana alaba a Dios y habla del Niño',
        gospel: 'Lucas',
        ref: 'Lucas 2, 36-38',
        note: 'Llega «a la misma hora» y anuncia la redención.',
      },
      {
        id: 'regreso',
        text: 'Vuelven a Nazaret, donde el Niño crece lleno de sabiduría',
        gospel: 'Lucas',
        ref: 'Lucas 2, 39-40',
        note: 'Cumplido lo que mandaba la Ley, regresan a Galilea.',
      },
      {
        id: 'doce',
        text: 'A los doce años, Jesús se queda en el templo entre los doctores',
        gospel: 'Lucas',
        ref: 'Lucas 2, 41-52',
        note: 'Después vuelve a Nazaret y vive sujeto a sus padres.',
      },
    ],
    closing:
      'Lucas empieza y termina la infancia de Jesús en el templo de Jerusalén. Muestra a una familia que cumple la Ley con sencillez y a un Niño que crece «en sabiduría, en edad y en gracia».',
  },
  {
    id: 'completa',
    title: 'Toda la historia',
    subtitle: 'Mateo y Lucas juntos, ocho momentos',
    difficulty: 'dificil',
    events: [
      {
        id: 'zacarias',
        text: 'Gabriel anuncia a Zacarías el nacimiento de Juan',
        gospel: 'Lucas',
        ref: 'Lucas 1, 5-25',
        note: 'Es el primer anuncio: seis meses después, Gabriel visitará a María.',
      },
      {
        id: 'anunciacion-2',
        text: 'Gabriel anuncia a María que será madre de Jesús',
        gospel: 'Lucas',
        ref: 'Lucas 1, 26-38',
        note: '«Estando ya Isabel en su sexto mes».',
      },
      {
        id: 'censo-2',
        text: 'José y María viajan a Belén para el censo',
        gospel: 'Lucas',
        ref: 'Lucas 2, 1-5',
        note: 'María estaba encinta.',
      },
      {
        id: 'nacimiento-2',
        text: 'Jesús nace y es recostado en un pesebre',
        gospel: 'Lucas',
        ref: 'Lucas 2, 6-7',
        note: 'Mateo también sitúa el nacimiento en Belén de Judá (Mateo 2, 1).',
      },
      {
        id: 'pastores-2',
        text: 'Los pastores reciben el anuncio y encuentran al Niño',
        gospel: 'Lucas',
        ref: 'Lucas 2, 8-20',
        note: 'Ocurre esa misma noche: el ángel dice «hoy os ha nacido».',
      },
      {
        id: 'magos-2',
        text: 'Los Magos adoran al Niño y le ofrecen sus dones',
        gospel: 'Mateo',
        ref: 'Mateo 2, 1-12',
        note: 'Mateo dice que fue «habiendo nacido Jesús» y que lo hallaron en una casa: algún tiempo después.',
      },
      {
        id: 'egipto-2',
        text: 'La Sagrada Familia huye a Egipto',
        gospel: 'Mateo',
        ref: 'Mateo 2, 13-15',
        note: 'Sucede después de que los Magos se marchan.',
      },
      {
        id: 'doce-2',
        text: 'A los doce años, Jesús se queda en el templo',
        gospel: 'Lucas',
        ref: 'Lucas 2, 41-52',
        note: 'Para entonces la familia ya vivía en Nazaret.',
      },
    ],
    closing:
      'Mateo y Lucas no escriben un calendario único: cada uno elige y ordena lo que quiere enseñar. Lucas mira la historia desde María y Mateo desde José. Algunos detalles, como cuánto tiempo pasó entre el nacimiento y la llegada de los Magos, no se pueden fijar con certeza; este orden recoge solo lo que ambos textos permiten afirmar.',
  },
];
