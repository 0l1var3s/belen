import { useRouter } from '../app/router';
import { useStore } from '../state/store';
import { TEACHINGS } from '../content/teachings';
import { teachingsRead } from '../domain/progress';
import { ProgressBar } from '../ui/components';
import { IconCheck } from '../ui/icons';

export default function Learn() {
  const { navigate } = useRouter();
  const { progress } = useStore();
  const read = teachingsRead(progress);

  return (
    <div className="wrap page-top">
      <h1 className="display">Aprende</h1>
      <p className="lead mt-8">
        Doce enseñanzas breves para entender lo que celebramos, con la Biblia y el Catecismo en la mano.
      </p>
      <div className="learn-progress mt-24">
        <ProgressBar value={read} max={TEACHINGS.length} label="Enseñanzas leídas" />
        <span className="meta">
          {read} de {TEACHINGS.length} leídas
        </span>
      </div>

      <ol className="toc mt-24">
        {TEACHINGS.map((t) => {
          const tp = progress.teachings[t.id];
          return (
            <li key={t.id}>
              <button className="toc__item" onClick={() => navigate({ name: 'teaching', id: t.id })}>
                <span className="toc__num" aria-hidden="true">
                  {t.order}
                </span>
                <span>
                  <span className="toc__title">{t.title}</span>
                  <span className="toc__kicker">{t.kicker}</span>
                  <span className="toc__meta">
                    {t.minutes} min
                    {tp?.challenge === 'done' ? '. Reto cumplido' : tp?.challenge === 'accepted' ? '. Reto aceptado' : ''}
                  </span>
                </span>
                <span className={`toc__state${tp?.read ? ' toc__state--done' : ''}`}>
                  {tp?.read ? <IconCheck size={16} /> : null}
                  <span className="sr-only">{tp?.read ? 'Leída' : 'Sin leer'}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
