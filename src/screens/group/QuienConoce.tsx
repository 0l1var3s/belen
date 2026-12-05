import { useState } from 'react';
import { useLeaveGuard, useRouter } from '../../app/router';
import { useStore } from '../../state/store';
import { createRng } from '../../domain/random';
import { validatePlayers } from '../../domain/mission';
import {
  advanceQuiz,
  answerQuiz,
  createQuiz,
  currentDifficulty,
  currentPlayer,
  rematchQuiz,
  showQuestion,
  GROUP_POINTS,
  MAX_TIEBREAK_ROUNDS,
  type QuizState,
} from '../../domain/quizGroup';
import { DIFFICULTY_LABELS } from '../../domain/questions';
import { GROUP_CATEGORY_LABELS } from '../../content/questions';
import type { GroupCategory } from '../../content/types';
import { hapticResult, hapticTap } from '../../platform/native';
import { Feedback, OptionButton, Segmented, TimerRing, TopBar, useCountdown, type OptionState } from '../../ui/components';
import { IconEye, StarMark } from '../../ui/icons';
import { useRecordOnce } from '../../ui/hooks';
import { GameIntro } from '../games/GameIntro';
import { PlayersEditor, Scoreboard, joinNames, useInitialPlayers } from './shared';

const ALL_GROUPS: GroupCategory[] = ['biblica', 'liturgica', 'historica'];

export default function QuienConoce() {
  const { navigate } = useRouter();
  const { progress, saveGame } = useStore();
  const [players, setPlayers] = useInitialPlayers(progress.lastGroup);
  const [rounds, setRounds] = useState('3');
  const [seconds, setSeconds] = useState('20');
  const [categories, setCategories] = useState<GroupCategory[]>(ALL_GROUPS);
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState<QuizState | null>(null);
  const [session, setSession] = useState(0);

  const finished = state?.phase === 'finished';
  useLeaveGuard(state !== null && !finished, {
    title: '¿Terminar la partida?',
    body: 'Se perderán los puntos de esta partida.',
  });
  useRecordOnce(finished, session, () => {
    if (state) saveGame({ game: 'quien-conoce', score: Math.max(...state.scores), extra: { groupPlayers: state.config.players } });
  });

  const running = state?.phase === 'question' && state.config.seconds > 0;
  const remaining = useCountdown(
    state?.config.seconds ?? 0,
    !!running,
    () => {
      hapticResult(false);
      setState((s) => (s && s.phase === 'question' ? answerQuiz(s, null) : s));
    },
    state?.draws,
  );

  const start = () => {
    const err = validatePlayers(players);
    if (err) {
      setError(err);
      return;
    }
    if (categories.length === 0) {
      setError('Elige al menos una categoría.');
      return;
    }
    setError(null);
    setSession((s) => s + 1);
    setState(createQuiz({ players, rounds: Number(rounds), categories, seconds: Number(seconds) }, createRng()));
  };

  if (!state) {
    return (
      <GameIntro
        gameId="quien-conoce"
        rules={[
          'En cada ronda, cada jugador responde una pregunta en su turno, pasándose el teléfono.',
          'Las preguntas se vuelven más difíciles: valen 1, 2 o 3 puntos.',
          'Si hay empate al final, se juega un desempate con preguntas difíciles.',
          'Al terminar pueden jugar la revancha con el mismo grupo.',
        ]}
        onStart={start}
        startLabel="Empezar la competencia"
        error={error}
      >
        <PlayersEditor
          players={players}
          onChange={(p) => {
            setPlayers(p);
            setError(null);
          }}
          lastGroup={progress.lastGroup}
          invalid={!!error}
        />
        <span className="field-label mt-24">Rondas</span>
        <Segmented
          label="Número de rondas"
          value={rounds}
          options={[
            { value: '3', label: '3 rondas' },
            { value: '5', label: '5 rondas' },
          ]}
          onChange={setRounds}
        />
        <span className="field-label mt-24">Tiempo por pregunta</span>
        <Segmented
          label="Tiempo por pregunta"
          value={seconds}
          options={[
            { value: '0', label: 'Sin límite' },
            { value: '15', label: '15 s' },
            { value: '20', label: '20 s' },
            { value: '30', label: '30 s' },
          ]}
          onChange={setSeconds}
        />
        <span className="field-label mt-24">Categorías</span>
        <div className="chips">
          {ALL_GROUPS.map((c) => (
            <button
              key={c}
              className="chip"
              aria-pressed={categories.includes(c)}
              onClick={() => {
                setError(null);
                setCategories(categories.includes(c) ? categories.filter((x) => x !== c) : [...categories, c]);
              }}
            >
              {GROUP_CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
      </GameIntro>
    );
  }

  const names = state.config.players;
  const player = currentPlayer(state);
  const difficulty = currentDifficulty(state);

  if (state.phase === 'finished') {
    const w = state.winners ?? [];
    return (
      <div className="screen screen--plain">
        <TopBar title="¿Quién conoce más la Navidad?" onBack={() => navigate({ name: 'games' })} />
        <div className="final">
          <StarMark size={40} className="final__star" />
          <p className="final__label">{w.length > 1 ? 'Empate después del desempate' : 'Quien más conoce la Navidad'}</p>
          <h1 className="final__name">{joinNames(w.map((i) => names[i]))}</h1>
          <p className="final__sub">
            {w.length > 1
              ? `Después de ${MAX_TIEBREAK_ROUNDS} rondas de desempate, comparten el primer lugar.`
              : state.tiebreak
                ? 'Ganó en el desempate.'
                : `Con ${state.scores[w[0]]} ${state.scores[w[0]] === 1 ? 'punto' : 'puntos'} y ${state.correct[w[0]]} ${state.correct[w[0]] === 1 ? 'acierto' : 'aciertos'}.`}
          </p>
        </div>
        <div className="wrap mt-24">
          <Scoreboard
            players={names}
            scores={state.scores}
            highlight={w}
            extra={(i) => `${state.correct[i]} ${state.correct[i] === 1 ? 'acierto' : 'aciertos'}`}
          />
          <div className="stack mt-24" style={{ ['--gap' as string]: '10px' }}>
            <button
              className="btn btn--primary btn--block"
              onClick={() => {
                setSession((s) => s + 1);
                setState(rematchQuiz(state, createRng()));
              }}
            >
              Revancha con las mismas personas
            </button>
            <button className="btn btn--secondary btn--block" onClick={() => setState(null)}>
              Cambiar jugadores u opciones
            </button>
            <button className="btn btn--text btn--block" onClick={() => navigate({ name: 'games' })}>
              Salir
            </button>
          </div>
        </div>
      </div>
    );
  }

  const title = state.tiebreak
    ? `Desempate, ronda ${state.tiebreak.round}`
    : `Ronda ${state.round} de ${state.config.rounds}`;

  const q = state.current;
  const answer = state.answer;
  const optionState = (i: number): OptionState => {
    if (!answer || !q) return 'idle';
    if (i === q.correctIndex) return 'correct';
    if (i === answer.chosen) return 'wrong';
    return 'dim';
  };

  const nextLabel = (() => {
    if (state.tiebreak) {
      const tb = state.tiebreak;
      return tb.position < tb.players.length - 1 ? `Siguiente: ${names[tb.players[tb.position + 1]]}` : 'Ver resultado del desempate';
    }
    if (state.turn < names.length - 1) return `Siguiente: ${names[state.turn + 1]}`;
    return state.round < state.config.rounds ? 'Ver la tabla' : 'Ver resultados';
  })();

  return (
    <div className="screen screen--plain">
      <TopBar title={title} />
      <div className="wrap mt-8">
        {state.phase === 'handoff' && (
          <div className="handoff">
            <p className="handoff__label">Turno de</p>
            <h1 className="handoff__name">{names[player]}</h1>
            <p className="handoff__kind">
              <span className={`tag tag--${difficulty}`}>{DIFFICULTY_LABELS[difficulty]}</span>
              {state.tiebreak
                ? 'Pregunta de desempate.'
                : `Vale ${GROUP_POINTS[difficulty]} ${GROUP_POINTS[difficulty] === 1 ? 'punto' : 'puntos'}.`}
            </p>
            <p className="body muted mt-16">
              Pasa el teléfono a {names[player]}.
              {state.config.seconds > 0 ? ` Tendrá ${state.config.seconds} segundos para responder.` : ''}
            </p>
            <button
              className="btn btn--wine btn--block mt-24"
              onClick={() => {
                hapticTap();
                setState(showQuestion(state));
              }}
            >
              <IconEye size={20} /> Ver la pregunta
            </button>
          </div>
        )}

        {(state.phase === 'question' || state.phase === 'feedback') && q && (
          <>
            <div className="question-head">
              <span className="question-cat">
                Turno de {names[player]}
                <span className="tag tag--cat">{GROUP_CATEGORY_LABELS[q.question.group]}</span>
              </span>
              {state.config.seconds > 0 && state.phase === 'question' && (
                <TimerRing remaining={remaining} total={state.config.seconds} />
              )}
            </div>
            <h1 className="question">{q.question.prompt}</h1>
            <div className="options mt-16" role="group" aria-label="Opciones">
              {q.options.map((o, i) => (
                <OptionButton
                  key={o}
                  label={o}
                  state={optionState(i)}
                  disabled={state.phase !== 'question'}
                  onClick={() => {
                    hapticResult(i === q.correctIndex);
                    setState(answerQuiz(state, i));
                  }}
                />
              ))}
            </div>
            {state.phase === 'feedback' && answer && (
              <Feedback
                correct={answer.correct}
                title={
                  answer.correct
                    ? state.tiebreak
                      ? '¡Correcto!'
                      : `¡Correcto! +${answer.points}`
                    : answer.chosen === null
                      ? 'Se acabó el tiempo'
                      : 'No esta vez'
                }
              >
                <p className="body">{q.question.explanation}</p>
              </Feedback>
            )}
          </>
        )}

        {state.phase === 'round-summary' && (
          <div>
            <h1 className="h2">Fin de la ronda {state.round}</h1>
            <p className="body muted mt-8">
              La siguiente ronda trae preguntas de dificultad{' '}
              {DIFFICULTY_LABELS[currentDifficultyForNext(state)].toLowerCase()}.
            </p>
            <div className="mt-16">
              <Scoreboard
                players={names}
                scores={state.scores}
                extra={(i) => `${state.correct[i]} ${state.correct[i] === 1 ? 'acierto' : 'aciertos'}`}
              />
            </div>
          </div>
        )}

        {state.phase === 'tiebreak-intro' && state.tiebreak && (
          <div className="handoff">
            <p className="handoff__label">{state.tiebreak.round === 1 ? '¡Empate!' : 'Sigue el empate'}</p>
            <h1 className="handoff__name handoff__name--small">{joinNames(state.tiebreak.players.map((i) => names[i]))}</h1>
            <p className="body mt-16">
              Cada uno responde una pregunta difícil. Si solo uno acierta, gana. Si aciertan o fallan varios, se repite con
              quienes sigan empatados.
            </p>
          </div>
        )}
      </div>

      {(state.phase === 'feedback' || state.phase === 'round-summary' || state.phase === 'tiebreak-intro') && (
        <div className="sticky-action">
          <button className="btn btn--primary btn--block" onClick={() => setState(advanceQuiz(state))}>
            {state.phase === 'round-summary'
              ? `Empezar la ronda ${state.round + 1}`
              : state.phase === 'tiebreak-intro'
                ? 'Empezar el desempate'
                : nextLabel}
          </button>
        </div>
      )}
    </div>
  );
}

function currentDifficultyForNext(state: QuizState) {
  return currentDifficulty({ ...state, round: state.round + 1, tiebreak: undefined });
}
