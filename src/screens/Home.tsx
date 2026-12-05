import { useRouter, type Route } from '../app/router';
import { useStore } from '../state/store';
import { dayIndex, getLiturgicalDay, greetingFor } from '../domain/liturgical';
import { DAILY_VERSES, SPECIAL_DAY_VERSES } from '../content/verses';
import { TEACHINGS } from '../content/teachings';
import { GAMES } from '../content/games';
import { ACHIEVEMENTS } from '../domain/achievements';
import { teachingsRead, type GameId } from '../domain/progress';
import { AdventWreath } from '../ui/AdventWreath';
import { GameIcon } from '../ui/gameIcons';
import { IconChevron, IconSettings, IconUsers, StarMark } from '../ui/icons';

function routeForGame(id: GameId): Route {
  return id === 'mision-belen' || id === 'quien-conoce' ? { name: 'group', id } : { name: 'game', id };
}

export default function Home() {
  const { progress } = useStore();
  const { navigate } = useRouter();
  const now = new Date();
  const day = getLiturgicalDay(now);

  const pool = day.season === 'ordinario' ? DAILY_VERSES : DAILY_VERSES.filter((v) => v.season === day.season);
  const special = SPECIAL_DAY_VERSES[`${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`];
  const verse = DAILY_VERSES.find((v) => v.ref === special) ?? pool[dayIndex(now) % pool.length];

  const read = teachingsRead(progress);
  const nextTeaching = TEACHINGS.find((t) => !progress.teachings[t.id]?.read) ?? TEACHINGS[0];
  const soloGames = GAMES.filter((g) => !g.group);
  // Sugerimos primero el juego individual que menos se ha jugado.
  const featured = soloGames.slice().sort((a, b) => progress.games[a.id].played - progress.games[b.id].played)[0];
  const otherSolo = soloGames.filter((g) => g.id !== featured.id);
  const groupGames = GAMES.filter((g) => g.group);
  const unlocked = Object.keys(progress.achievements).length;

  const countdown =
    day.season === 'adviento' && day.daysToChristmas !== undefined
      ? day.daysToChristmas === 1
        ? 'Mañana es Navidad'
        : `Faltan ${day.daysToChristmas} días para Navidad`
      : day.season === 'navidad'
        ? '¡Feliz Navidad! El Señor está con nosotros'
        : day.daysToAdvent !== undefined
          ? `Faltan ${day.daysToAdvent} días para el Adviento`
          : '';

  return (
    <div className="home">
      <section className="hero" aria-labelledby="hero-day">
        <div className="hero__bar">
          <span className="hero__brand">
            <StarMark size={22} />
            Belén
          </span>
          <button className="icon-btn icon-btn--on-dark" aria-label="Ajustes" onClick={() => navigate({ name: 'settings' })}>
            <IconSettings />
          </button>
        </div>
        <p className="hero__greeting">
          {greetingFor(now)}
          {progress.name ? `, ${progress.name}` : ''}
        </p>
        <h1 id="hero-day" className="hero__day">
          {day.title}
        </h1>
        {day.feast && <p className="hero__feast">{day.feast}</p>}
        <div className="hero__wreath">
          <AdventWreath season={day.season} week={day.adventWeek} />
          <p className="hero__countdown">{countdown}</p>
        </div>
        <figure className="hero__verse">
          <blockquote className="scripture hero__scripture">{verse.text}</blockquote>
          <figcaption className="hero__ref">{verse.ref}</figcaption>
        </figure>
      </section>

      <div className="wrap">
        <button className="progress-strip" onClick={() => navigate({ name: 'progress' })}>
          <span className="progress-strip__item">
            <strong>{progress.points}</strong>
            <span>puntos</span>
          </span>
          <span className="progress-strip__item">
            <strong>
              {read}/{TEACHINGS.length}
            </strong>
            <span>enseñanzas</span>
          </span>
          <span className="progress-strip__item">
            <strong>
              {unlocked}/{ACHIEVEMENTS.length}
            </strong>
            <span>logros</span>
          </span>
          <IconChevron size={18} className="progress-strip__chev" />
        </button>

        <section className="section" aria-labelledby="play-now">
          <div className="section__head">
            <h2 id="play-now" className="h3">
              Para jugar ahora
            </h2>
            <button className="link" onClick={() => navigate({ name: 'games' })}>
              Todos los juegos
            </button>
          </div>
          <button className="feature" onClick={() => navigate(routeForGame(featured.id))}>
            <span className="feature__icon">
              <GameIcon id={featured.id} size={28} />
            </span>
            <span className="feature__title">{featured.title}</span>
            <span className="feature__desc">{featured.description}</span>
            <span className="feature__meta">
              {featured.minutes}
              {progress.games[featured.id].best > 0 ? `, tu mejor marca: ${progress.games[featured.id].best}` : ''}
            </span>
          </button>
          <div className="list mt-12">
            {otherSolo.map((g) => (
              <button key={g.id} className="row" onClick={() => navigate(routeForGame(g.id))}>
                <span className="row__icon">
                  <GameIcon id={g.id} />
                </span>
                <span>
                  <span className="row__title">{g.title}</span>
                  <span className="row__desc" style={{ display: 'block' }}>
                    {g.minutes}
                  </span>
                </span>
                <span className="row__end">
                  <IconChevron size={18} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="with-friends">
          <div className="section__head">
            <h2 id="with-friends" className="h3">
              Con amigos
            </h2>
          </div>
          <div className="friends">
            <p className="friends__note">
              <IconUsers size={20} />
              De 3 a 5 personas, en un solo teléfono y sin internet.
            </p>
            {groupGames.map((g) => (
              <button key={g.id} className="friends__game" onClick={() => navigate(routeForGame(g.id))}>
                <span className="friends__icon">
                  <GameIcon id={g.id} />
                </span>
                <span>
                  <span className="friends__title">{g.title}</span>
                  <span className="friends__desc">{g.description}</span>
                </span>
                <IconChevron size={18} />
              </button>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="learn-next">
          <div className="section__head">
            <h2 id="learn-next" className="h3">
              {read === 0 ? 'Empieza a aprender' : read >= TEACHINGS.length ? 'Vuelve a leer' : 'Sigue aprendiendo'}
            </h2>
            <button className="link" onClick={() => navigate({ name: 'learn' })}>
              Las {TEACHINGS.length} enseñanzas
            </button>
          </div>
          <button className="teaching-card" onClick={() => navigate({ name: 'teaching', id: nextTeaching.id })}>
            <span className="teaching-card__kicker">{nextTeaching.kicker}</span>
            <span className="teaching-card__title">{nextTeaching.title}</span>
            <span className="teaching-card__intro">{nextTeaching.intro}</span>
            <span className="teaching-card__meta">Lectura de {nextTeaching.minutes} minutos</span>
          </button>
        </section>
      </div>
    </div>
  );
}
