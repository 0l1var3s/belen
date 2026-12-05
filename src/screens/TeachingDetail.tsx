import { useEffect, useState } from 'react';
import { useRouter } from '../app/router';
import { useStore } from '../state/store';
import { TEACHINGS } from '../content/teachings';
import { CHALLENGE_DONE_POINTS, TEACHING_READ_POINTS } from '../domain/progress';
import { TopBar } from '../ui/components';
import { IconCheck, IconPrayer } from '../ui/icons';

export default function TeachingDetail({ id }: { id: string }) {
  const { navigate } = useRouter();
  const { progress, readTeaching, updateChallenge, updateNote } = useStore();
  const teaching = TEACHINGS.find((t) => t.id === id);
  const tp = progress.teachings[id];
  const [note, setNote] = useState(tp?.note ?? '');
  const [showPrayer, setShowPrayer] = useState(false);

  // Guardar la nota con una pequeña espera mientras se escribe.
  useEffect(() => {
    if (!teaching) return;
    if (note === (tp?.note ?? '')) return;
    const t = window.setTimeout(() => updateNote(id, note), 500);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note]);

  if (!teaching) {
    return (
      <div className="screen screen--plain">
        <TopBar title="Enseñanza" />
        <div className="wrap mt-24">
          <h1 className="h2">No encontramos esta enseñanza</h1>
          <p className="body muted mt-12">Puede que el enlace esté incompleto. Vuelve a la biblioteca para elegir otra.</p>
          <button className="btn btn--primary btn--block mt-24" onClick={() => navigate({ name: 'learn' })}>
            Ir a la biblioteca
          </button>
        </div>
      </div>
    );
  }

  const index = TEACHINGS.indexOf(teaching);
  const next = TEACHINGS[index + 1];
  const challenge = tp?.challenge ?? 'none';

  return (
    <div className="screen screen--plain">
      <TopBar title={`Enseñanza ${teaching.order} de ${TEACHINGS.length}`} />
      <article className="article wrap">
        <p className="article__kicker">{teaching.kicker}</p>
        <h1 className="display article__title">{teaching.title}</h1>
        <p className="meta">Lectura de {teaching.minutes} minutos</p>
        <p className="lead article__intro">{teaching.intro}</p>

        <section className="article__section" aria-labelledby="doctrina">
          <h2 id="doctrina" className="h3">
            Lo que enseña la Iglesia
          </h2>
          {teaching.doctrine.map((p, i) => (
            <p key={i} className="body article__p">
              {p}
            </p>
          ))}
        </section>

        <section className="article__section" aria-labelledby="biblia">
          <h2 id="biblia" className="h3">
            En la Biblia
          </h2>
          {teaching.verses.map((v) => (
            <figure key={v.ref} className="verse">
              <blockquote className="scripture">{v.text}</blockquote>
              <figcaption className="ref">{v.ref}</figcaption>
            </figure>
          ))}
        </section>

        <section className="article__section" aria-labelledby="vida">
          <h2 id="vida" className="h3">
            Para tu vida
          </h2>
          <ul className="practice">
            {teaching.practice.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="article__section reflect" aria-labelledby="pensar">
          <h2 id="pensar" className="h3">
            Para pensar
          </h2>
          <p className="reflect__question">{teaching.question}</p>
          <label className="field-label mt-16" htmlFor="note">
            Tu respuesta (opcional)
          </label>
          <textarea
            id="note"
            className="textarea"
            value={note}
            maxLength={2000}
            placeholder="Escribe lo que quieras recordar…"
            onChange={(e) => setNote(e.target.value)}
          />
          <p className="field-help">Se guarda solo en este teléfono. Nadie más la ve.</p>
        </section>

        <section className="article__section challenge" aria-labelledby="reto">
          <h2 id="reto" className="h3">
            Reto de la semana
          </h2>
          <p className="body mt-8">{teaching.challenge}</p>
          {challenge === 'none' && (
            <button className="btn btn--wine btn--block mt-16" onClick={() => updateChallenge(id, 'accepted')}>
              Acepto el reto
            </button>
          )}
          {challenge === 'accepted' && (
            <>
              <p className="small muted mt-12">Reto aceptado. Márcalo cuando lo cumplas (+{CHALLENGE_DONE_POINTS} puntos).</p>
              <button className="btn btn--wine btn--block mt-12" onClick={() => updateChallenge(id, 'done')}>
                Marcar como cumplido
              </button>
              <button className="btn btn--text btn--block mt-8" onClick={() => updateChallenge(id, 'none')}>
                Dejarlo para otro momento
              </button>
            </>
          )}
          {challenge === 'done' && (
            <div className="challenge__done mt-16">
              <IconCheck size={18} />
              <span>¡Reto cumplido! Que se vuelva costumbre.</span>
              <button className="btn btn--text btn--sm" onClick={() => updateChallenge(id, 'accepted')}>
                Deshacer
              </button>
            </div>
          )}
        </section>

        <section className="article__section" aria-labelledby="oracion">
          <h2 id="oracion" className="h3">
            Oración
          </h2>
          {!showPrayer ? (
            <button className="btn btn--secondary btn--block mt-12" onClick={() => setShowPrayer(true)}>
              <IconPrayer size={20} /> Rezar ahora
            </button>
          ) : (
            <p className="prayer mt-12">{teaching.prayer}</p>
          )}
        </section>

        <section className="article__section sources" aria-labelledby="fuentes">
          <h2 id="fuentes" className="h3">
            Fuentes
          </h2>
          <ul>
            {teaching.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="meta mt-8">CEC: Catecismo de la Iglesia Católica. Citas bíblicas de la traducción Torres Amat.</p>
        </section>
      </article>

      <div className="sticky-action">
        {!tp?.read ? (
          <button className="btn btn--primary btn--block" onClick={() => readTeaching(id)}>
            Marcar como leída (+{TEACHING_READ_POINTS} puntos)
          </button>
        ) : next ? (
          <button className="btn btn--primary btn--block" onClick={() => navigate({ name: 'teaching', id: next.id }, { replace: true })}>
            Siguiente: {next.title}
          </button>
        ) : (
          <button className="btn btn--primary btn--block" onClick={() => navigate({ name: 'learn' })}>
            Volver a la biblioteca
          </button>
        )}
      </div>
    </div>
  );
}
