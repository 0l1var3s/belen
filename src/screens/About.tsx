import { TopBar } from '../ui/components';
import { BIBLE_CREDIT } from '../content/verses';
import { StarMark } from '../ui/icons';

export default function About() {
  return (
    <div className="screen screen--plain">
      <TopBar title="Acerca de" />
      <article className="wrap article mt-8">
        <StarMark size={34} className="about__mark" />
        <h1 className="h2 mt-12">Belén</h1>
        <p className="lead mt-8">Una app para vivir el Adviento y la Navidad con fe, amigos y buen humor.</p>

        <section className="article__section">
          <h2 className="h3">Fuentes del contenido</h2>
          <p className="body article__p">{BIBLE_CREDIT} El texto se tomó del corpus abierto de Biblias en español del Grupo de Ingeniería Lingüística de la UNAM; solo se normalizaron mayúsculas de énfasis y dos erratas de digitalización.</p>
          <p className="body article__p">
            La doctrina se explica a partir del Catecismo de la Iglesia Católica (citado como CEC con el número de párrafo), los documentos del Concilio Vaticano II y del Magisterio pontificio, las Normas universales sobre el año litúrgico y el calendario, la Ordenación General del Misal Romano y el Directorio sobre la piedad popular y la liturgia.
          </p>
          <p className="body article__p">
            Las explicaciones están escritas con palabras propias y citan siempre su fuente. Las oraciones breves de cada enseñanza fueron escritas para esta app, salvo el Ave María tradicional.
          </p>
        </section>

        <section className="article__section">
          <h2 className="h3">Privacidad</h2>
          <p className="body article__p">
            Belén funciona sin internet y sin cuenta. Tu nombre, tus puntos, tus notas y tus retos se guardan solo en este teléfono. La app no recoge ni envía datos.
          </p>
        </section>

        <section className="article__section">
          <h2 className="h3">Para catequistas y grupos</h2>
          <p className="body article__p">
            Los juegos grupales están pensados para encuentros presenciales de 3 a 5 personas. Cualquier jugador puede pasar un reto sin dar explicaciones. Ningún reto pide información personal.
          </p>
        </section>
      </article>
    </div>
  );
}
