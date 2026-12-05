import type { ReactNode } from 'react';
import { useRouter } from '../../app/router';
import { gameInfo } from '../../content/games';
import type { GameId } from '../../domain/progress';
import { GameIcon } from '../../ui/gameIcons';
import { TopBar } from '../../ui/components';

/** Pantalla de presentación de cada juego: reglas, opciones y botón para empezar. */
export function GameIntro({
  gameId,
  rules,
  best,
  children,
  onStart,
  startLabel = 'Empezar',
  canStart = true,
  error,
}: {
  gameId: GameId;
  rules: string[];
  best?: number;
  children?: ReactNode;
  onStart: () => void;
  startLabel?: string;
  canStart?: boolean;
  error?: string | null;
}) {
  const info = gameInfo(gameId);
  const { navigate } = useRouter();
  return (
    <div className="screen screen--plain">
      <TopBar onBack={() => navigate({ name: 'games' })} />
      <div className="wrap">
        <div className="intro">
          <span className="intro__icon">
            <GameIcon id={gameId} size={30} />
          </span>
          <h1 className="display mt-16">{info.title}</h1>
          <p className="meta mt-8">
            {info.minutes}
            {info.group ? '. De 3 a 5 jugadores' : ''}
            {best ? `. Tu mejor marca: ${best} puntos` : ''}
          </p>
          <h2 className="h3 mt-24">Cómo se juega</h2>
          <ul className="rules">
            {rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        {children && <div className="intro__options">{children}</div>}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="sticky-action">
        <button className="btn btn--primary btn--block" disabled={!canStart} onClick={onStart}>
          {startLabel}
        </button>
      </div>
    </div>
  );
}
