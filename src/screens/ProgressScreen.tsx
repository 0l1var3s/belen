import { useStore } from '../state/store';
import { ACHIEVEMENTS } from '../domain/achievements';
import { challengesDone, teachingsRead, totalGamesPlayed } from '../domain/progress';
import { GAMES } from '../content/games';
import { TEACHINGS } from '../content/teachings';
import { GameIcon } from '../ui/gameIcons';
import { IconLock, StarMark } from '../ui/icons';

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

export default function ProgressScreen() {
  const { progress } = useStore();
  const read = teachingsRead(progress);
  const done = challengesDone(progress);
  const played = totalGamesPlayed(progress);
  const unlocked = ACHIEVEMENTS.filter((a) => progress.achievements[a.id]);

  return (
    <div className="wrap page-top">
      <h1 className="display">Tu progreso</h1>
      {progress.points === 0 && played === 0 && read === 0 ? (
        <p className="summary">Tu camino a Belén empieza con una partida o una enseñanza. Aquí verás cómo avanzas.</p>
      ) : (
        <p className="summary">
          Llevas <strong>{plural(progress.points, 'punto', 'puntos')}</strong>, {plural(played, 'partida', 'partidas')},{' '}
          {plural(read, 'enseñanza leída', 'enseñanzas leídas')} de {TEACHINGS.length} y{' '}
          {plural(done, 'reto cumplido', 'retos cumplidos')}.
        </p>
      )}
      <p className="body muted mt-12">
        Los puntos acompañan el camino; lo que de verdad cuenta es lo que aprendes y compartes.
      </p>

      <section className="section" aria-labelledby="by-game">
        <h2 id="by-game" className="h3 section__title">
          Por juego
        </h2>
        <div className="list">
          {GAMES.map((g) => {
            const s = progress.games[g.id];
            return (
              <div key={g.id} className="row row--static">
                <span className="row__icon">
                  <GameIcon id={g.id} />
                </span>
                <span>
                  <span className="row__title">{g.title}</span>
                  <span className="row__desc" style={{ display: 'block' }}>
                    {s.played === 0
                      ? 'Aún sin jugar'
                      : g.group
                        ? `${plural(s.played, 'partida', 'partidas')} en grupo`
                        : `${plural(s.played, 'partida', 'partidas')}. Mejor marca: ${s.best}`}
                  </span>
                </span>
                <span />
              </div>
            );
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="logros">
        <div className="section__head">
          <h2 id="logros" className="h3">
            Logros
          </h2>
          <span className="meta">
            {unlocked.length} de {ACHIEVEMENTS.length}
          </span>
        </div>
        <ul className="badges">
          {ACHIEVEMENTS.map((a) => {
            const at = progress.achievements[a.id];
            return (
              <li key={a.id} className={`badge${at ? ' badge--on' : ''}`}>
                <span className="badge__mark" aria-hidden="true">
                  {at ? <StarMark size={24} /> : <IconLock size={18} />}
                </span>
                <span className="badge__title">{a.title}</span>
                <span className="badge__desc">{a.description}</span>
                {at && (
                  <span className="badge__date">
                    {new Date(at).toLocaleDateString('es', { day: 'numeric', month: 'short' })}
                  </span>
                )}
                <span className="sr-only">{at ? 'Desbloqueado' : 'Bloqueado'}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
