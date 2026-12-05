import { useRouter } from '../app/router';
import { useStore } from '../state/store';
import { GAMES } from '../content/games';
import { GameIcon } from '../ui/gameIcons';
import { IconChevron, IconUsers } from '../ui/icons';

export default function Games() {
  const { navigate } = useRouter();
  const { progress } = useStore();
  const solo = GAMES.filter((g) => !g.group);
  const group = GAMES.filter((g) => g.group);

  return (
    <div className="wrap page-top">
      <h1 className="display">Juegos</h1>
      <p className="lead mt-8">Partidas cortas para aprender jugando, solo o con tus amigos.</p>

      <section className="section" aria-labelledby="solo-title">
        <h2 id="solo-title" className="h3 section__title">
          Para jugar solo
        </h2>
        <div className="list">
          {solo.map((g) => {
            const stats = progress.games[g.id];
            return (
              <button key={g.id} className="row" onClick={() => navigate({ name: 'game', id: g.id as 'quien-soy' })}>
                <span className="row__icon">
                  <GameIcon id={g.id} />
                </span>
                <span>
                  <span className="row__title">{g.title}</span>
                  <span className="row__desc" style={{ display: 'block' }}>
                    {g.description}
                  </span>
                  <span className="meta" style={{ display: 'block', marginTop: 4 }}>
                    {g.minutes}
                    {stats.played > 0 ? `. Mejor marca: ${stats.best}` : ''}
                  </span>
                </span>
                <span className="row__end">
                  <IconChevron size={18} />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="group-title">
        <h2 id="group-title" className="h3 section__title">
          Con amigos
        </h2>
        <p className="body muted small group-note">
          <IconUsers size={18} /> De 3 a 5 personas pasándose el mismo teléfono. No necesita internet.
        </p>
        <div className="group-cards">
          {group.map((g) => (
            <button key={g.id} className="group-card" onClick={() => navigate({ name: 'group', id: g.id as 'mision-belen' })}>
              <span className="group-card__icon">
                <GameIcon id={g.id} size={26} />
              </span>
              <span className="group-card__title">{g.title}</span>
              <span className="group-card__desc">{g.description}</span>
              <span className="group-card__meta">
                {g.minutes}
                {progress.games[g.id].played > 0 ? `. Jugado ${progress.games[g.id].played} ${progress.games[g.id].played === 1 ? 'vez' : 'veces'}` : ''}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
