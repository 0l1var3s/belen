import { useState } from 'react';
import { useStore } from '../state/store';
import { IconBook, IconGames, IconUsers, StarMark } from '../ui/icons';

const STEPS = [
  {
    icon: <IconGames size={28} />,
    title: 'Navidad, en serio y en juego',
    body: 'Adivina personajes del pesebre, ordena la historia, completa versículos y pon a prueba lo que sabes. Partidas de 3 a 10 minutos.',
  },
  {
    icon: <IconUsers size={28} />,
    title: 'Mejor con amigos',
    body: 'Dos juegos para 3 a 5 personas en un solo teléfono: retos, mímica y preguntas. Funciona sin internet.',
  },
  {
    icon: <IconBook size={28} />,
    title: 'Para entender lo que celebramos',
    body: 'Doce enseñanzas breves con la Biblia y el Catecismo, una pregunta para pensar y un reto para vivirlo.',
  },
];

export default function Onboarding() {
  const { finishOnboarding, progress } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(progress.name);
  const isLast = step === STEPS.length;

  return (
    <div className="onboarding">
      <div className="onboarding__top">
        <span className="hero__brand">
          <StarMark size={22} />
          Belén
        </span>
        {!isLast && (
          <button className="btn btn--text onboarding__skip" onClick={() => setStep(STEPS.length)}>
            Saltar
          </button>
        )}
      </div>

      <div className="onboarding__body" key={step}>
        {!isLast ? (
          <>
            <span className="onboarding__icon">{STEPS[step].icon}</span>
            <h1 className="onboarding__title">{STEPS[step].title}</h1>
            <p className="onboarding__text">{STEPS[step].body}</p>
          </>
        ) : (
          <>
            <span className="onboarding__icon">
              <StarMark size={30} />
            </span>
            <h1 className="onboarding__title">¿Cómo te llamamos?</h1>
            <p className="onboarding__text">Es opcional y solo se guarda en este teléfono. No necesitas crear una cuenta.</p>
            <label className="sr-only" htmlFor="ob-name">
              Tu nombre
            </label>
            <input
              id="ob-name"
              className="input onboarding__input"
              value={name}
              maxLength={24}
              autoComplete="given-name"
              placeholder="Tu nombre"
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') finishOnboarding(name);
              }}
            />
          </>
        )}
      </div>

      <div className="onboarding__foot">
        <div className="dots" aria-label={`Paso ${step + 1} de ${STEPS.length + 1}`}>
          {[...STEPS, null].map((_, i) => (
            <span key={i} className={`dot${i === step ? ' dot--on' : ''}`} />
          ))}
        </div>
        {!isLast ? (
          <button className="btn btn--light btn--block" onClick={() => setStep(step + 1)}>
            Siguiente
          </button>
        ) : (
          <button className="btn btn--light btn--block" onClick={() => finishOnboarding(name)}>
            Empezar
          </button>
        )}
      </div>
    </div>
  );
}
