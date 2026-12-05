import { useState } from 'react';
import { useLeaveGuard, useRouter } from '../../app/router';
import { useStore } from '../../state/store';
import { createRng } from '../../domain/random';
import {
  createWhoAmIGame,
  guess,
  isFinished,
  maxScore,
  nextRound,
  potentialPoints,
  revealClue,
  totalScore,
  updateRound,
  type WhoAmIGame,
} from '../../domain/whoami';
import { DIFFICULTY_LABELS } from '../../domain/questions';
import { hapticResult, hapticTap } from '../../platform/native';
import { Feedback, OptionButton, ProgressBar, ResultView, TopBar, encouragement, type OptionState } from '../../ui/components';
import { IconLight } from '../../ui/icons';
import { GameIntro } from './GameIntro';
import { useRecordOnce } from '../../ui/hooks';

export default function WhoAmI() {
  const { navigate } = useRouter();
  const { progress, saveGame } = useStore();
  const [game, setGame] = useState<WhoAmIGame | null>(null);
  const [session, setSession] = useState(0);

  const finished = game !== null && isFinished(game);
  useLeaveGuard(game !== null && !finished);
  useRecordOnce(finished, session, () => {
    if (game) saveGame({ game: 'quien-soy', score: totalScore(game) });
  });

  const start = () => {
    setSession((s) => s + 1);
    setGame(createWhoAmIGame(createRng()));
  };

  if (!game) {
    return (
      <GameIntro
        gameId="quien-soy"
        rules={[
          'Seis personajes del nacimiento de Jesús, de los más conocidos a los más difíciles.',
          'Empiezas con una pista. Si aciertas con menos pistas, ganas más puntos (40, 30, 20 o 10).',
          'Si fallas, se descarta esa opción y aparece otra pista.',
          'Después de cada personaje verás lo que dice la Biblia sobre él.',
        ]}
        best={progress.games['quien-soy'].best}
        onStart={start}
      />
    );
  }

  if (isFinished(game)) {
    const score = totalScore(game);
    const correct = game.rounds.filter((r) => r.status === 'correct').length;
    return (
      <div className="screen screen--plain">
        <TopBar title="¿Quién soy en el pesebre?" onBack={() => navigate({ name: 'games' })} />
        <ResultView
          title="Terminaste el recorrido por el pesebre"
          score={score}
          max={maxScore(game)}
          summary={`Reconociste a ${correct} de ${game.rounds.length} personajes. ${encouragement(score / maxScore(game))}`}
          onReplay={start}
          onExit={() => navigate({ name: 'games' })}
        >
          <ul className="recap">
            {game.rounds.map((r) => (
              <li key={r.card.id} className={`recap__item recap__item--${r.status === 'correct' ? 'ok' : 'bad'}`}>
                <span>{r.card.name}</span>
                <span className="recap__pts">{r.points} pts</span>
              </li>
            ))}
          </ul>
        </ResultView>
      </div>
    );
  }

  const round = game.rounds[game.index];
  const done = round.status !== 'playing';
  const isLast = game.index === game.rounds.length - 1;

  const onGuess = (name: string) => {
    hapticTap();
    const next = guess(round, name);
    if (next.status !== 'playing') hapticResult(next.status === 'correct');
    else hapticResult(false);
    setGame(updateRound(game, next));
  };

  const optionState = (name: string): OptionState => {
    if (done) {
      if (name === round.card.name) return 'correct';
      if (round.eliminated.includes(name)) return 'wrong';
      return 'dim';
    }
    return round.eliminated.includes(name) ? 'eliminated' : 'idle';
  };

  return (
    <div className="screen screen--plain">
      <TopBar
        title={`Personaje ${game.index + 1} de ${game.rounds.length}`}
        right={<span className="score-pill">{totalScore(game)} pts</span>}
      />
      <div className="game-meter">
        <ProgressBar value={game.index + (done ? 1 : 0)} max={game.rounds.length} label="Avance de la partida" />
      </div>
      <div className="wrap mt-16">
        <div className="whoami">
          <div className="whoami__head">
            <h1 className="h2">¿Quién soy?</h1>
            <span className={`tag tag--${round.card.difficulty}`}>{DIFFICULTY_LABELS[round.card.difficulty]}</span>
          </div>
          <ol className="clues">
            {round.card.clues.slice(0, round.cluesShown).map((c, i) => (
              <li key={i} className="clue">
                <span className="clue__n" aria-hidden="true">
                  {i + 1}
                </span>
                <span>{c}</span>
              </li>
            ))}
          </ol>
          {!done && (
            <button
              className="btn btn--text clue-more"
              disabled={round.cluesShown >= 4}
              onClick={() => {
                hapticTap();
                setGame(updateRound(game, revealClue(round)));
              }}
            >
              <IconLight size={20} />
              {round.cluesShown >= 4 ? 'Ya viste todas las pistas' : `Ver otra pista (ahora vale ${potentialPoints(round)} pts)`}
            </button>
          )}
        </div>

        <div className="options options--grid mt-16" role="group" aria-label="Elige al personaje">
          {round.options.map((name) => (
            <OptionButton
              key={name}
              label={name}
              state={optionState(name)}
              disabled={done || round.eliminated.includes(name)}
              onClick={() => onGuess(name)}
            />
          ))}
        </div>

        {done && (
          <Feedback
            correct={round.status === 'correct'}
            title={round.status === 'correct' ? `¡Correcto! +${round.points}` : 'Esta vez no'}
          >
            <p className="answer-name">{round.card.name}</p>
            <p className="body mt-8">{round.card.explanation}</p>
            <p className="ref mt-8">{round.card.refs.map((r) => r.replace(/^CEC (\d)/, 'Catecismo, n. $1')).join('. ')}</p>
          </Feedback>
        )}
      </div>
      {done && (
        <div className="sticky-action">
          <button className="btn btn--primary btn--block" onClick={() => setGame(nextRound(game))}>
            {isLast ? 'Ver resultado' : 'Siguiente personaje'}
          </button>
        </div>
      )}
    </div>
  );
}
