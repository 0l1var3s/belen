import type { Teaching } from './types';

/**
 * Enseñanzas navideñas para jóvenes.
 * Fuentes: Biblia (Torres Amat, dominio público), Catecismo de la Iglesia Católica (CEC)
 * y documentos oficiales de la Iglesia. Las explicaciones parafrasean; no se atribuyen
 * frases a santos ni al Magisterio que no estén en las fuentes citadas.
 * Las oraciones, salvo el Ave María tradicional, son textos breves escritos para la app.
 */
export const TEACHINGS: Teaching[] = [
  {
    id: 'que-celebramos',
    order: 1,
    title: 'Más que luces y regalos',
    kicker: '¿Qué celebramos realmente en Navidad?',
    minutes: 4,
    intro:
      'Luces, comida, vacaciones, regalos. Nada de eso es malo, pero ninguna de esas cosas es el centro. Si las quitas todas, la Navidad sigue en pie, porque celebra algo que ya ocurrió.',
    doctrine: [
      'En Navidad la Iglesia celebra la Natividad del Señor: el Hijo eterno de Dios nació como hombre de la Virgen María, en Belén. No es un mito bonito ni solo un símbolo de buenos deseos. Lucas sitúa el nacimiento en la historia concreta, bajo el emperador César Augusto, para dejar claro que Dios entró en nuestro tiempo.',
      'El Catecismo destaca cómo ocurrió: Jesús nació en la humildad de un establo, en una familia pobre, y sus primeros testigos fueron unos pastores sencillos. En esa pobreza se manifiesta la gloria de Dios (CEC 525).',
      'Para la Iglesia, después de la Pascua, nada es tan importante como celebrar el nacimiento del Señor y sus primeras manifestaciones. Por eso la Navidad no dura un día: tiene una octava y todo un tiempo litúrgico que llega hasta el Bautismo del Señor.',
    ],
    verses: [
      {
        ref: 'Lucas 2, 10-11',
        text: 'Díjoles entonces el ángel: No tenéis que temer: pues vengo a daros una nueva de grandísimo gozo para todo el pueblo: y es, que hoy os ha nacido en la ciudad de David, el salvador, que es el Cristo, el Señor nuestro.',
      },
      {
        ref: 'Mateo 1, 23',
        text: 'Sabed que una virgen concebirá y dará a luz un hijo: a quien pondrán por nombre Emmanuel, que traducido, significa: ¡Dios con nosotros!',
      },
    ],
    practice: [
      'Antes de abrir los regalos, lean juntos Lucas 2, 1-20.',
      'Participa en la Misa de Navidad: es día de precepto.',
      'Cuando digas «Feliz Navidad», piensa en lo que estás anunciando.',
    ],
    question: 'Si quitaras las luces y los regalos, ¿qué quedaría de tu Navidad?',
    challenge:
      'Esta semana, cuéntale a alguien, sin sermones, por qué para ti la Navidad es más que una fiesta.',
    prayer:
      'Señor Jesús, que naciste en Belén para estar con nosotros: que esta Navidad no me distraiga lo que brilla, sino que me alegre tu presencia. Amén.',
    sources: [
      'CEC 525-526',
      'Normas universales sobre el año litúrgico y el calendario, 32-35',
      'Código de Derecho Canónico, c. 1246-1247',
    ],
  },
  {
    id: 'encarnacion',
    order: 2,
    title: 'Dios se hizo uno de nosotros',
    kicker: 'El misterio de la Encarnación',
    minutes: 5,
    intro:
      'Dios podía salvarnos desde lejos. Eligió hacerse cercano: tener un cuerpo, una familia, un pueblo y una historia. A eso la Iglesia lo llama Encarnación.',
    doctrine: [
      'Encarnación significa que el Hijo de Dios asumió una naturaleza humana para realizar en ella nuestra salvación (CEC 461). No se «disfrazó» de hombre ni fingió serlo: se hizo hombre de verdad, sin dejar de ser Dios.',
      'El Catecismo explica por qué: el Verbo se hizo carne para salvarnos reconciliándonos con Dios, para que conociéramos su amor, para ser nuestro modelo de santidad y para hacernos partícipes de la naturaleza divina (CEC 456-460).',
      'El Concilio Vaticano II lo dice con imágenes muy concretas: el Hijo de Dios trabajó con manos de hombre, pensó con inteligencia de hombre, actuó con voluntad de hombre y amó con corazón de hombre (Gaudium et spes 22, citado en CEC 470). Nada de tu vida cotidiana le es indiferente.',
      'Por eso, en la Misa, al decir en el Credo «y por obra del Espíritu Santo se encarnó», todos se inclinan; y en Navidad y en la Anunciación, se arrodillan.',
    ],
    verses: [
      {
        ref: 'Juan 1, 14',
        text: 'Y para eso el Verbo se hizo carne, y habitó en medio de nosotros: y nosotros hemos visto su gloria, gloria cual el unigénito debía recibir del Padre, lleno de gracia y de verdad.',
      },
      {
        ref: 'Gálatas 4, 4-5',
        text: 'Mas cumplido que fue el tiempo, envió Dios a su hijo, formado de una mujer, y sujeto a la Ley, para redimir a los que estaban debajo de la Ley, y a fin de que recibiésemos la adopción de hijos.',
      },
    ],
    practice: [
      'Ofrece a Dios lo ordinario: estudiar, trabajar, descansar, convivir.',
      'Cuida tu cuerpo y el de los demás: Dios lo tomó en serio.',
      'Lee despacio Juan 1, 1-14 una noche de esta semana.',
    ],
    question:
      '¿Qué cambia saber que Dios conoce desde dentro lo que es estudiar, cansarse, tener amigos y sufrir?',
    challenge:
      'En tu próxima Misa, cuando en el Credo digas «se encarnó», haz la inclinación con atención. En Navidad, arrodíllate.',
    prayer:
      'Hijo de Dios hecho hombre, gracias por compartir mi vida entera. Entra en lo ordinario de mis días y hazlo lugar de encuentro contigo. Amén.',
    sources: ['CEC 456-463', 'CEC 470', 'Concilio Vaticano II, Gaudium et spes 22', 'Ordenación General del Misal Romano, 137'],
  },
  {
    id: 'adviento',
    order: 3,
    title: 'Esperar sin quedarse quieto',
    kicker: 'El significado del Adviento',
    minutes: 4,
    intro:
      'Vivimos acostumbrados a tenerlo todo ya: descargas, entregas en el día, respuestas inmediatas. El Adviento entrena algo que casi hemos olvidado: esperar bien.',
    doctrine: [
      '«Adviento» significa «venida». Es el tiempo con el que empieza el año litúrgico y tiene un doble carácter: prepara la celebración de la primera venida del Hijo de Dios en Belén y, al mismo tiempo, dirige la mirada a su segunda venida al final de los tiempos.',
      'Comienza con el domingo más cercano al 30 de noviembre y tiene cuatro domingos. Desde el 17 de diciembre, la liturgia se centra más directamente en la preparación de la Navidad.',
      'El Catecismo explica que, al celebrar cada año el Adviento, la Iglesia actualiza la larga espera del Mesías: participando en esa preparación, los fieles renuevan el deseo ardiente de su segunda venida (CEC 524). Las grandes figuras de este tiempo son Isaías, Juan el Bautista y la Virgen María.',
      'El color es el morado, que invita a la conversión. El tercer domingo, llamado Gaudete («alegraos»), puede usarse el rosa: la espera cristiana no es triste, porque el Señor está cerca.',
    ],
    verses: [
      {
        ref: 'Isaías 40, 3',
        text: 'Voz del que clama en el desierto: Aparejad el camino del Señor; enderezad en la soledad las sendas de nuestro Dios.',
      },
      {
        ref: 'Romanos 13, 12',
        text: 'La noche está ya muy avanzada, y va a llegar el día de la eternidad. Dejemos, pues, las obras de las tinieblas, y revistámonos de las armas de la luz.',
      },
      {
        ref: 'Filipenses 4, 4-5',
        text: 'Vivid siempre alegres en el Señor; vivid alegres, repito. Sea vuestra modestia patente a todos los hombres, el Señor está cerca.',
      },
    ],
    practice: [
      'Regálate cinco minutos de silencio al día, sin pantalla.',
      'Busca la confesión antes de Navidad.',
      'Si tienen corona de Adviento en casa, ofrécete a encenderla y a leer una oración.',
    ],
    question: '¿Qué estás esperando de verdad estas semanas? ¿Y qué crees que espera Dios de ti?',
    challenge:
      'Elige un «camino torcido» de tu vida, una costumbre o una relación, y da un paso concreto para enderezarlo antes del 24 de diciembre.',
    prayer:
      'Ven, Señor Jesús. Despiértame cuando me duerma en lo de siempre y enséñame a esperarte con alegría y con las manos ocupadas en el bien. Amén.',
    sources: [
      'CEC 522-524',
      'Normas universales sobre el año litúrgico y el calendario, 39-42',
      'Ordenación General del Misal Romano, 346',
      'Pablo VI, Marialis cultus, 3-4',
    ],
  },
  {
    id: 'maria',
    order: 4,
    title: 'El sí que cambió la historia',
    kicker: 'María: modelo de fe y esperanza',
    minutes: 5,
    intro:
      'Una joven de un pueblo pequeño recibe la noticia más grande de la historia. No lo entiende todo, pregunta, y aun así dice que sí. Ese «sí» abrió la puerta a la Navidad.',
    doctrine: [
      'Cuando el ángel le anuncia que será la madre del Hijo del Altísimo, María pregunta cómo será posible. Preguntar no es desconfiar: es buscar entender. Después responde con una confianza total: «hágase en mí según tu palabra». El Catecismo dice que María realiza de la manera más perfecta la obediencia de la fe (CEC 148).',
      'Al dar su consentimiento, María se convirtió en Madre de Jesús y se entregó por completo a la persona y a la obra de su Hijo (CEC 494). Como Jesús es una sola persona divina, María es verdaderamente Madre de Dios: así lo proclamó el Concilio de Éfeso en el año 431 (CEC 495).',
      'Dios la preparó para esa misión preservándola del pecado original desde su concepción, por los méritos de Cristo: es la Inmaculada Concepción, que celebramos el 8 de diciembre (CEC 490-492).',
      'María también es modelo de esperanza. En el Magníficat canta que Dios cumple sus promesas, derriba a los soberbios y levanta a los humildes. Y ante lo que no comprende, guarda y medita en su corazón.',
    ],
    verses: [
      {
        ref: 'Lucas 1, 38',
        text: 'Entonces dijo María: He aquí la esclava del Señor, hágase en mí según tu palabra.',
      },
      {
        ref: 'Lucas 1, 45',
        text: 'Bienaventurada tú que creíste: que se cumplirán las cosas que se te han dicho de parte del Señor.',
      },
      {
        ref: 'Lucas 2, 19',
        text: 'María conservaba todas estas cosas dentro de sí, ponderándolas en su corazón.',
      },
    ],
    practice: [
      'Reza el Ángelus al mediodía.',
      'Lee el Magníficat (Lucas 1, 46-55) y subraya una frase.',
      'Ten un cuaderno o una nota para «guardar en el corazón» lo que Dios te muestra.',
    ],
    question: '¿A qué te está pidiendo Dios que digas «sí», aunque no lo tengas todo claro?',
    challenge: 'Reza el Ángelus al mediodía al menos tres días de esta semana.',
    prayer:
      'Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.',
    sources: ['CEC 148', 'CEC 487-495', 'CEC 2617-2619', 'Concilio Vaticano II, Lumen gentium 56'],
  },
  {
    id: 'jose',
    order: 5,
    title: 'El que no dijo ni una palabra',
    kicker: 'San José: obediencia y confianza en Dios',
    minutes: 4,
    intro:
      'En los Evangelios, José no pronuncia ni una sola frase. Y, sin embargo, sin él la historia de la Navidad no se entiende. Su fuerza está en lo que hace.',
    doctrine: [
      'Mateo lo llama «justo». Al saber que María esperaba un hijo, decidió no exponerla y separarse en secreto. Entonces Dios le habló en sueños, y José obedeció: recibió a María, huyó a Egipto para proteger al Niño, volvió a Israel y se estableció en Nazaret. Cuatro veces Dios le habla y cuatro veces actúa.',
      'José le puso el nombre a Jesús. Con ese gesto de padre lo insertó en la descendencia de David, de la que debía nacer el Mesías (CEC 437). En Nazaret, Jesús vivió sujeto a María y a José (CEC 532).',
      'El papa Francisco, en la carta Patris corde (2020), lo presenta como padre amado, tierno, obediente, acogedor, de valentía creativa, trabajador y «en la sombra». Desde 1870 es patrono de la Iglesia universal.',
    ],
    verses: [
      {
        ref: 'Mateo 1, 20',
        text: 'Estando él en este pensamiento, he aquí que un ángel del Señor se le apareció en sueños, diciendo: José, hijo de David, no tengas recelo en recibir a María, tu esposa, en tu casa: porque lo que se ha engendrado en su vientre es obra del Espíritu Santo.',
      },
      {
        ref: 'Mateo 1, 24',
        text: 'Con eso José, al despertarse, hizo lo que le mandó el ángel del Señor, y recibió a su esposa.',
      },
      {
        ref: 'Mateo 2, 14',
        text: 'Levantándose, José tomó al niño y a su madre de noche: y se retiró a Egipto,',
      },
    ],
    practice: [
      'Haz bien tu trabajo o tu estudio aunque nadie lo vea.',
      'Cuida a alguien más pequeño o más frágil que tú.',
      'Cuando cambien tus planes, pregúntate qué te pide Dios en lo nuevo.',
    ],
    question: '¿En qué situación te cuesta confiar en Dios cuando tus planes cambian?',
    challenge:
      'Haz esta semana un servicio en casa que nadie te pida y que nadie note. No lo cuentes.',
    prayer:
      'San José, custodio de Jesús y de María: enséñame a escuchar a Dios, a obedecer sin miedo y a cuidar en silencio a los que me han sido confiados. Amén.',
    sources: ['CEC 437', 'CEC 497', 'CEC 532', 'Francisco, Patris corde (2020)', 'Juan Pablo II, Redemptoris custos (1989)'],
  },
  {
    id: 'dios-y-hombre',
    order: 6,
    title: 'Ni medio Dios ni medio hombre',
    kicker: 'Jesús, verdadero Dios y verdadero hombre',
    minutes: 5,
    intro:
      'Algunos ven a Jesús solo como un gran maestro. Otros, como un Dios tan lejano que no pudo sufrir de verdad. La fe de la Iglesia dice algo más sorprendente.',
    doctrine: [
      'El Catecismo enseña que la Encarnación no significa que Jesús sea en parte Dios y en parte hombre, ni el resultado de una mezcla confusa. Se hizo verdaderamente hombre sin dejar de ser verdaderamente Dios (CEC 464).',
      'En los primeros siglos, la Iglesia tuvo que defender esta verdad. Unos negaban que Jesús tuviera un cuerpo real; otros negaban que fuera Dios como el Padre. El Concilio de Nicea (325) confesó que el Hijo es de la misma naturaleza que el Padre, y el Concilio de Calcedonia (451) que en Cristo hay dos naturalezas, divina y humana, en una sola persona, «sin confusión, sin cambio, sin división, sin separación» (CEC 465-467).',
      'Jesús tuvo un alma y una inteligencia humanas, aprendió, creció y amó con un corazón humano (CEC 470-478). Por eso puede ser nuestro amigo y, a la vez, merecer nuestra adoración.',
    ],
    verses: [
      {
        ref: 'Juan 1, 1',
        text: 'En el principio era ya el Verbo, y el Verbo estaba con Dios, y el Verbo era Dios.',
      },
      {
        ref: 'Juan 1, 14',
        text: 'Y para eso el Verbo se hizo carne, y habitó en medio de nosotros: y nosotros hemos visto su gloria, gloria cual el unigénito debía recibir del Padre, lleno de gracia y de verdad.',
      },
      {
        ref: 'Lucas 2, 52',
        text: 'Jesús entretanto crecía en sabiduría, en edad y en gracia delante de Dios y de los hombres.',
      },
    ],
    practice: [
      'Háblale a Jesús con confianza, como a un amigo.',
      'Adóralo con reverencia, como a tu Dios: frente al Sagrario, en silencio.',
      'Cuando leas el Evangelio, fíjate en sus gestos humanos: cansancio, alegría, lágrimas.',
    ],
    question:
      '¿Tiendes a ver a Jesús más como un ejemplo humano o como un Dios lejano? ¿Qué te falta descubrir de Él?',
    challenge: 'Visita a Jesús en el Santísimo diez minutos esta semana.',
    prayer:
      'Jesús, verdadero Dios y verdadero hombre: te adoro y te doy gracias por hacerte cercano. Que te conozca mejor para amarte más. Amén.',
    sources: ['CEC 464-478', 'Concilio de Nicea (325)', 'Concilio de Calcedonia (451)'],
  },
  {
    id: 'pesebre',
    order: 7,
    title: 'Lo que dice un pesebre',
    kicker: 'El significado del pesebre',
    minutes: 4,
    intro:
      'Un pesebre es un comedero de animales. Nadie lo elegiría para su hijo. Dios lo eligió, y eso dice mucho de Él.',
    doctrine: [
      'Lucas repite tres veces que el Niño fue recostado en un pesebre, porque no hubo lugar para ellos en el mesón. El Catecismo ve en ello la humildad con que Dios quiso venir: en un establo, en una familia pobre, anunciado primero a pastores (CEC 525).',
      'La costumbre de representar el nacimiento viene de san Francisco de Asís, que en la Navidad de 1223, en Greccio, preparó un pesebre para ver con sus propios ojos la pobreza del Niño. El papa Francisco, en la carta Admirabile signum (2019), dice que el pesebre es como un Evangelio vivo que brota de la Escritura.',
      'El buey y la mula no aparecen en el Evangelio: la tradición los añadió inspirándose en Isaías. Su presencia recuerda que toda la creación reconoce a su Señor.',
      'Belén significa «casa del pan». El Niño recostado en un comedero es el mismo que se dará como pan de vida en la Eucaristía.',
    ],
    verses: [
      {
        ref: 'Lucas 2, 7',
        text: 'Y dio a luz a su hijo primogénito, y envolvióle en pañales, y recostóle en un pesebre: porque no hubo lugar para ellos en el mesón.',
      },
      {
        ref: 'Lucas 2, 12',
        text: 'Y sírvaos de señal, que hallaréis al Niño envuelto en pañales, y reclinado en un pesebre.',
      },
      {
        ref: 'Isaías 1, 3',
        text: 'El buey reconoce a su dueño, y el asno el pesebre de su amo: pero Israel no me reconoce, y mi pueblo no entiende mi voz.',
      },
    ],
    practice: [
      'Arma el pesebre en familia y deja vacío el lugar del Niño hasta la Nochebuena.',
      'Acerca a los Magos un poco cada día, hasta el 6 de enero.',
      'Detente un minuto frente al pesebre antes de dormir.',
    ],
    question:
      'Si Dios eligió nacer en el lugar más sencillo, ¿qué rincón sencillo de tu vida quiere habitar?',
    challenge:
      'Arma o mejora un pesebre en casa, en tu cuarto o en tu grupo, y explícale a alguien el sentido de una de sus figuras.',
    prayer:
      'Niño Jesús, que no encontraste lugar en el mesón: encuentra lugar en mi corazón. Hazme sencillo para reconocerte. Amén.',
    sources: ['CEC 525-526', 'Francisco, Admirabile signum (2019)', 'Directorio sobre la piedad popular y la liturgia, 104'],
  },
  {
    id: 'magos',
    order: 8,
    title: 'Seguir una estrella',
    kicker: 'Los Reyes Magos y la Epifanía',
    minutes: 5,
    intro:
      'Unos sabios extranjeros dejan su tierra y siguen una luz sin saber muy bien adónde los lleva. Llegan, se arrodillan ante un niño y vuelven a casa por otro camino. Su viaje también puede ser el tuyo.',
    doctrine: [
      'Mateo cuenta que unos magos vinieron de Oriente guiados por una estrella. El Evangelio no dice que fueran reyes ni cuántos eran: la tradición supuso tres por los regalos y les dio los nombres de Melchor, Gaspar y Baltasar.',
      '«Epifanía» significa «manifestación». El Catecismo enseña que es la manifestación de Jesús como Mesías de Israel, Hijo de Dios y Salvador del mundo. En los Magos, que no pertenecían al pueblo de Israel, el Evangelio ve las primicias de todas las naciones que acogen la Buena Nueva (CEC 528).',
      'Desde el siglo II, san Ireneo vio en los dones un retrato de Jesús: oro, porque es Rey; incienso, porque es Dios; mirra, porque es hombre que moriría por nosotros.',
      'Los Magos se postran y adoran. Adorar es reconocer a Dios como Dios, Creador y Salvador, y no poner nada por encima de Él (CEC 2096-2097). Herodes, en cambio, ve en el Niño una amenaza a su poder.',
    ],
    verses: [
      {
        ref: 'Mateo 2, 2',
        text: '¿Dónde está el nacido rey de los judíos? Porque vimos en oriente su estrella, y hemos venido con el fin de adorarle.',
      },
      {
        ref: 'Mateo 2, 10-11',
        text: 'A la vista de la estrella se regocijaron por extremo. Y entrando en la casa, hallaron al niño con María, su madre, y postrándose le adoraron, y abiertos sus cofres, le ofrecieron presentes de oro, incienso y mirra.',
      },
      {
        ref: 'Isaías 60, 3',
        text: 'Y a tu luz caminarán las gentes, y los reyes al resplandor de tu nacimiento.',
      },
    ],
    practice: [
      'Busca a Dios también en tus estudios, en la ciencia y en la belleza: todo puede ser estrella.',
      'Regala algo valioso de verdad: tu tiempo y tu atención.',
      'Pregúntate qué «camino de regreso» debe cambiar después de encontrarte con Jesús.',
    ],
    question:
      '¿Qué «estrella» te ha acercado a Dios? ¿Y qué «Herodes», como el miedo o el orgullo, te aleja de Él?',
    challenge:
      'Ofrece tres regalos a Jesús esta semana: algo de tu tiempo a otra persona (oro), un rato de oración (incienso) y un pequeño sacrificio (mirra).',
    prayer:
      'Señor, como a los Magos, guíame con tu luz. Que al encontrarte me arrodille con alegría y vuelva a mi vida por un camino nuevo. Amén.',
    sources: ['CEC 528', 'CEC 2096-2097', 'San Ireneo de Lyon, Contra las herejías III, 9, 2'],
  },
  {
    id: 'familia',
    order: 9,
    title: 'Familia: escuela de amor',
    kicker: 'La importancia de la familia',
    minutes: 5,
    intro:
      'Dios pudo aparecer adulto y de repente. Prefirió nacer en una familia y crecer en ella durante treinta años. Eso dice cuánto valora lo que pasa en una casa.',
    doctrine: [
      'Jesús vivió la mayor parte de su vida en Nazaret, en el trabajo y la vida sencilla de una familia, obedeciendo a María y a José. El Catecismo dice que esa vida oculta permite a todos encontrarse con Jesús en los caminos más ordinarios de la vida (CEC 531-534).',
      'La familia cristiana es llamada «Iglesia doméstica»: es la primera comunidad donde se aprende a creer, a rezar, a perdonar y a servir (CEC 1655-1657, 2204). El cuarto mandamiento pide a los hijos respeto, gratitud y ayuda a sus padres, y a los padres, cuidado y educación de sus hijos (CEC 2214-2231).',
      'La Sagrada Familia no fue una familia sin problemas: vivió la pobreza, la persecución y el exilio en Egipto. Dios está presente también en las familias que sufren o están heridas. Si en tu casa hay dificultades serias, no estás solo: habla con un adulto de confianza, un sacerdote o tu parroquia.',
    ],
    verses: [
      {
        ref: 'Lucas 2, 51',
        text: 'En seguida se fue con ellos, y vino a Nazaret: y les estaba sujeto. Y su madre conservaba todas estas cosas en su corazón.',
      },
      {
        ref: 'Colosenses 3, 13-14',
        text: 'Sufriéndoos los unos a los otros, y perdonándoos mutuamente, si alguno tiene queja contra otro: así como el Señor os ha perdonado, así lo habéis de hacer también vosotros. Pero sobre todo, mantened la caridad, la cual es el vínculo de la perfección,',
      },
    ],
    practice: [
      'Propón una comida familiar sin celulares.',
      'Pide perdón primero, aunque cueste.',
      'Sugiere una oración breve en familia antes de la cena de Navidad.',
    ],
    question: '¿Qué pequeño gesto podría hacer tu casa un poco más parecida a Nazaret?',
    challenge:
      'Propón en casa una comida o una cena sin celulares y agradece algo concreto a cada persona.',
    prayer:
      'Jesús, María y José: bendigan a mi familia. Den paz donde hay tensión, paciencia donde hay cansancio y alegría donde hay soledad. Amén.',
    sources: ['CEC 531-534', 'CEC 1655-1658', 'CEC 2204-2206', 'CEC 2214-2231'],
  },
  {
    id: 'centrada-en-cristo',
    order: 10,
    title: 'Con el centro en su sitio',
    kicker: 'Cómo vivir una Navidad centrada en Cristo',
    minutes: 4,
    intro:
      'Es fácil llegar al 25 de diciembre agotado de compras, fiestas y pendientes, y darse cuenta de que el cumpleañero quedó en un rincón. Con un poco de intención, puede ser distinto.',
    doctrine: [
      'Vivir la Navidad con Cristo en el centro no es rechazar la fiesta, sino darle su sentido. Los regalos, la comida y la reunión familiar son buenos cuando expresan el regalo más grande: Dios que nos da a su Hijo.',
      'La Iglesia pide participar en la Misa los domingos y las fiestas de precepto, y la Navidad lo es (Código de Derecho Canónico, c. 1246-1247). También recomienda recibir la comunión en estas fiestas, bien preparados, y confesarse al menos una vez al año (CEC 1389, 2042). Antes de Navidad, muchas parroquias organizan celebraciones de la Reconciliación.',
      'El tiempo de Navidad no termina el 25: continúa con la octava, Santa María Madre de Dios, la Epifanía y el Bautismo del Señor. Hay varias semanas para seguir celebrando.',
    ],
    verses: [
      {
        ref: 'Juan 3, 16',
        text: 'Pues amó tanto Dios al mundo, que no paró hasta dar a su Hijo unigénito: a fin de que todos los que creen en Él no perezcan, sino que vivan vida eterna.',
      },
      {
        ref: 'Tito 2, 11-12',
        text: 'Porque la gracia del Dios, salvador nuestro, ha iluminado a todos los hombres, enseñándonos, que renunciando a la impiedad, y a las pasiones mundanas, vivamos sobria, justa y religiosamente en este siglo,',
      },
    ],
    practice: [
      'Haz tu plan: un sacramento, un servicio y un momento de oración.',
      'Pon el pesebre en un lugar donde se vea.',
      'Sigue celebrando después del 25: el tiempo de Navidad dura varias semanas.',
    ],
    question: 'Si miras con honestidad, ¿qué ocupa el centro de tu Navidad?',
    challenge:
      'Escribe tu «plan de Navidad» con tres compromisos: un sacramento, un servicio y un momento de oración. Márcalo cuando lo cumplas.',
    prayer:
      'Jesús, tú eres el centro de esta fiesta. Ordena mi corazón y mi agenda para que nada te deje fuera. Amén.',
    sources: ['CEC 1389', 'CEC 2042', 'Código de Derecho Canónico, c. 1246-1247', 'Normas universales sobre el año litúrgico y el calendario, 33-35'],
  },
  {
    id: 'caridad',
    order: 11,
    title: 'Hacer lugar en el mesón',
    kicker: 'La caridad y el servicio durante Navidad',
    minutes: 4,
    intro:
      'En Belén no hubo lugar para ellos. Hoy hay personas que tampoco encuentran lugar: solas, enfermas, lejos de casa o sin recursos. La Navidad es una oportunidad para abrir la puerta.',
    doctrine: [
      'La caridad es la virtud teologal por la que amamos a Dios sobre todas las cosas y al prójimo como a nosotros mismos, por amor de Dios (CEC 1822). No nace de nosotros: es respuesta a un Dios que nos amó primero.',
      'El Catecismo propone las obras de misericordia. Espirituales: enseñar, aconsejar, consolar, confortar, perdonar y soportar con paciencia. Corporales: dar de comer al hambriento, dar techo a quien no lo tiene, vestir al desnudo, visitar a los enfermos y a los presos, y enterrar a los muertos (CEC 2447).',
      'Jesús se identifica con los más pequeños: lo que hacemos por ellos, lo hacemos por Él. Servir no es hacer un favor desde arriba, sino encontrarse con Cristo en el otro. Para actividades fuera de casa, organízalas con tu familia, tu parroquia o tu grupo.',
    ],
    verses: [
      {
        ref: 'Mateo 25, 40',
        text: 'Y el rey, en respuesta, les dirá: En verdad os digo, siempre que lo hicisteis con alguno de estos mis más pequeños hermanos, conmigo lo hicisteis.',
      },
      {
        ref: '1 Juan 4, 19',
        text: 'Amemos, pues, a Dios, ya que Dios nos amó el primero.',
      },
    ],
    practice: [
      'Visita o llama a una persona mayor que esté sola.',
      'Dona ropa o juguetes en buen estado a través de tu parroquia.',
      'Perdona a alguien antes de Navidad: también es obra de misericordia.',
    ],
    question: '¿Quién a tu alrededor está «sin lugar en el mesón» esta Navidad?',
    challenge:
      'Elige una obra de misericordia y hazla antes de que termine el tiempo de Navidad, de preferencia con tu familia o tu grupo.',
    prayer:
      'Señor, que te reconozca en quien necesita algo de mí. Dame un corazón abierto y manos dispuestas, sin buscar aplausos. Amén.',
    sources: ['CEC 1822-1829', 'CEC 2443-2449'],
  },
  {
    id: 'eucaristia',
    order: 12,
    title: 'Belén, casa del pan',
    kicker: 'La Navidad y la Eucaristía',
    minutes: 5,
    intro:
      'El Niño nació en un pueblo cuyo nombre significa «casa del pan» y fue recostado en un comedero. Años después diría: «Yo soy el pan vivo». No parece casualidad.',
    doctrine: [
      'Belén viene del hebreo Bet Léjem, «casa del pan». Muchos autores cristianos han visto en ese detalle un anuncio de la Eucaristía: el Niño del pesebre es el mismo que se da como alimento.',
      'La Eucaristía es fuente y culmen de toda la vida cristiana (CEC 1324). En ella, Cristo está presente verdadera, real y sustancialmente, con su cuerpo, su sangre, su alma y su divinidad (CEC 1374). Por eso la Iglesia la adora (CEC 1378).',
      'En Belén, Dios se escondió en la pequeñez de un niño; en la Eucaristía, bajo las apariencias del pan y del vino. Los pastores necesitaron fe para reconocerlo, y nosotros también.',
      'Para comulgar hay que estar en gracia de Dios (si hay pecado grave, primero confesarse) y guardar el ayuno de una hora (CEC 1385; Código de Derecho Canónico, c. 919). La comunión nos une a Cristo y nos compromete con los más pobres (CEC 1391, 1397).',
    ],
    verses: [
      {
        ref: 'Juan 6, 51',
        text: 'Yo soy el pan vivo, que he descendido del cielo.',
      },
      {
        ref: 'Juan 6, 35',
        text: 'A lo que Jesús respondió: Yo soy el pan de vida: el que viene a Mí no tendrá hambre: y el que cree en Mí no tendrá sed jamás.',
      },
    ],
    practice: [
      'Llega a Misa unos minutos antes para prepararte en silencio.',
      'Después de comulgar, quédate un momento hablando con Jesús.',
      'Visita el Santísimo en algún momento del tiempo de Navidad.',
    ],
    question:
      'Si Jesús está realmente presente en la Eucaristía, ¿cómo cambiaría tu manera de llegar a Misa?',
    challenge:
      'En la Misa de Navidad, después de comulgar, quédate dos minutos en silencio hablando con Jesús, como los pastores frente al pesebre.',
    prayer:
      'Jesús, pan vivo bajado del cielo: así como te dejaste encontrar en Belén, déjate encontrar en cada Misa. Aumenta mi fe para reconocerte. Amén.',
    sources: ['CEC 1324', 'CEC 1374', 'CEC 1378', 'CEC 1385', 'CEC 1391', 'CEC 1397', 'Código de Derecho Canónico, c. 919'],
  },
];
