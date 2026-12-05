import { useState } from 'react';
import { MAX_PLAYERS, MIN_PLAYERS, ranking } from '../../domain/mission';
import { IconMinus, IconPlus, StarMark } from '../../ui/icons';

/** Editor de nombres de jugadores (3 a 5). */
export function PlayersEditor({
  players,
  onChange,
  lastGroup,
  invalid,
}: {
  players: string[];
  onChange: (p: string[]) => void;
  lastGroup: string[];
  invalid?: boolean;
}) {
  const canUseLast =
    lastGroup.length >= MIN_PLAYERS && lastGroup.join('|') !== players.map((p) => p.trim()).join('|');
  return (
    <div>
      <span className="field-label">Jugadores</span>
      {canUseLast && (
        <button className="chip mb-12" onClick={() => onChange(lastGroup.slice())}>
          Usar el grupo anterior: {lastGroup.join(', ')}
        </button>
      )}
      <ol className="players">
        {players.map((name, i) => (
          <li key={i} className="players__row">
            <span className="players__n" aria-hidden="true">
              {i + 1}
            </span>
            <label className="sr-only" htmlFor={`player-${i}`}>
              Nombre del jugador {i + 1}
            </label>
            <input
              id={`player-${i}`}
              className="input"
              value={name}
              maxLength={16}
              placeholder={`Jugador ${i + 1}`}
              autoComplete="off"
              aria-invalid={invalid && name.trim() === '' ? true : undefined}
              onChange={(e) => {
                const next = players.slice();
                next[i] = e.target.value;
                onChange(next);
              }}
            />
            <button
              className="icon-btn"
              aria-label={`Quitar al jugador ${i + 1}`}
              disabled={players.length <= MIN_PLAYERS}
              onClick={() => onChange(players.filter((_, j) => j !== i))}
            >
              <IconMinus size={20} />
            </button>
          </li>
        ))}
      </ol>
      {players.length < MAX_PLAYERS && (
        <button className="btn btn--text mt-8" onClick={() => onChange([...players, ''])}>
          <IconPlus size={20} /> Agregar jugador
        </button>
      )}
      <p className="field-help">De {MIN_PLAYERS} a {MAX_PLAYERS} personas. Se pasarán este teléfono por turnos.</p>
    </div>
  );
}

/** Tabla de posiciones con empates compartidos. */
export function Scoreboard({
  players,
  scores,
  extra,
  highlight,
}: {
  players: string[];
  scores: number[];
  extra?: (i: number) => string;
  highlight?: number[];
}) {
  const order = ranking(scores);
  let lastScore = Number.NaN;
  let lastPos = 0;
  return (
    <ol className="board">
      {order.map((i, k) => {
        const pos = scores[i] === lastScore ? lastPos : k + 1;
        lastScore = scores[i];
        lastPos = pos;
        const lead = highlight?.includes(i);
        return (
          <li key={i} className={`board__row${lead ? ' board__row--lead' : ''}`}>
            <span className="board__pos">{pos}</span>
            <span className="board__name">
              {players[i]}
              {extra && <span className="board__extra">{extra(i)}</span>}
            </span>
            <span className="board__pts">
              {scores[i]} <span className="board__unit">{scores[i] === 1 ? 'punto' : 'puntos'}</span>
            </span>
            {lead && (
              <span className="board__star" aria-label="Ganador">
                <StarMark size={18} />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function useInitialPlayers(lastGroup: string[]) {
  return useState<string[]>(() => (lastGroup.length >= MIN_PLAYERS ? lastGroup.slice() : ['', '', '']));
}

export function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}`;
}
