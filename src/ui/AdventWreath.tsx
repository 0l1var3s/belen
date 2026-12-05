import type { SeasonKind } from '../domain/liturgical';

/**
 * Corona de Adviento minimalista: cuatro velas de línea fina que se encienden según la semana
 * real de Adviento. La tercera vela (Gaudete) tiene un tono rosado. En Navidad, las cuatro
 * están encendidas y aparece la estrella.
 */
export function AdventWreath({ season, week = 0 }: { season: SeasonKind; week?: number }) {
  const lit = season === 'navidad' ? 4 : season === 'adviento' ? week : 0;
  const xs = [52, 84, 116, 148];
  const label =
    season === 'navidad'
      ? 'Corona de Adviento con las cuatro velas encendidas y la estrella de Navidad'
      : season === 'adviento'
        ? `Corona de Adviento: ${lit} de 4 velas encendidas`
        : 'Corona de Adviento con las velas apagadas';
  return (
    <svg className="wreath" viewBox={season === 'navidad' ? '0 0 200 96' : '0 22 200 74'} role="img" aria-label={label}>
      {season === 'navidad' && (
        <path
          className="wreath__star"
          d="M100 2 L101.6 12.4 L112 14 L101.6 15.6 L100 30 L98.4 15.6 L88 14 L98.4 12.4 Z"
          fill="var(--gold-light)"
        />
      )}
      <ellipse cx="100" cy="80" rx="86" ry="11" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.25" />
      <ellipse cx="100" cy="80" rx="70" ry="6.5" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      {xs.map((x, i) => {
        const on = i < lit;
        const gaudete = i === 2;
        const top = 46;
        return (
          <g key={x}>
            <rect
              x={x - 5.5}
              y={top}
              width="11"
              height={80 - top}
              rx="2"
              fill={gaudete ? 'rgba(201,154,162,0.22)' : 'rgba(255,255,255,0.06)'}
              stroke={gaudete ? 'var(--rose)' : 'rgba(255,255,255,0.62)'}
              strokeWidth="1.25"
            />
            <line x1={x} y1={top} x2={x} y2={top - 4} stroke="rgba(255,255,255,0.7)" strokeWidth="1.25" strokeLinecap="round" />
            {on && (
              <path
                className="wreath__flame"
                style={{ animationDelay: `${i * 0.37}s`, transformOrigin: `${x}px ${top - 3}px` }}
                d={`M${x} ${top - 19} C ${x + 5} ${top - 11}, ${x + 4.5} ${top - 4}, ${x} ${top - 3} C ${x - 4.5} ${top - 4}, ${x - 5} ${top - 11}, ${x} ${top - 19} Z`}
                fill="var(--gold-light)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
