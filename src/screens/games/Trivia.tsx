import { useState } from 'react';
import { useLeaveGuard, useRouter } from '../../app/router';
import { useStore } from '../../state/store';
import { createRng } from '../../domain/random';
import {
  answerTrivia,
  createTrivia,
  currentQuestion,
  nextTrivia,
  triviaFinished,
  STREAK_THRESHOLD,
  TRIVIA_SECONDS,
  type TriviaConfig,
  type TriviaDifficulty,
  type TriviaState,
} from '../../domain/trivia';
import { CATEGORY_LABELS, formatSource } from '../../content/questions';
import type { TriviaCategory } from '../../content/types';
import { hapticResult, hapticTap } from '../../platform/native';
import {
  Feedback,
  OptionButton,
  ProgressBar,
  ResultView,
  Segmented,
  SwitchRow,
  TimerRing,
  TopBar,
  encouragement,
  useCountdown,
  type OptionState,
} from '../../ui/components';
import { StarMark } from '../../ui/icons';
import { useRecordOnce } from '../../ui/hooks';
import { GameIntro } from './GameIntro';

const QUESTIONS_PER_GAME = 10;

export default function Trivia() {
  const { navigate } = useRouter();
  const { progress, saveGame } = useStore();
  const [config, setConfig] = useState<TriviaConfig>({
    difficulty: 'mixta',
    category: 'todas',
    count: QUESTIONS_PER_GAME,
    timer: progress.settings.triviaTimer,
  });
  const [state, setState] = useState<TriviaState | null>(null);
  const [session, setSession] = useState(0);

  const finished = state !== null && triviaFinished(state);
  useLeaveGuard(state !== null && !finished);
  useRecordOnce(finished, session, () => {
    if (!state) return;
    saveGame({
      game: 'trivia',
      score: state.score,
      extra: {
        triviaBestStreak: state.bestStreak,
        triviaHardHigh: state.config.difficulty === 'dificil' && state.questions.length >= 10 && state.correct >= 8,
        seenQuestions: state.questions.map((q) => q.question.id),
      },
    });
  });

  const q = state ? currentQuestion(state) : undefined;
  const timerRunning = !!state && !!q && state.config.timer && !state.answered;
  const remaining = useCountdown(
    TRIVIA_SECONDS,
    timerRunning,
    () => {
      setState((s) => (s && !s.answered ? answerTrivia(s, null) : s));
      hapticResult(false);
    },
    `${session}-${state?.index ?? 0}`,
  );

  const start = () => {
    setSession((s) => s + 1);
    setState(createTrivia(config, createRng(), progress.seenQuestions));
  };

  if (!state) {
    const categories: (TriviaCategory | 'todas')[] = ['todas', ...(Object.keys(CATEGORY_LABELS) as TriviaCategory[])];
    return (
      <GameIntro
        gameId="trivia"
        rules={[
          `${QUESTIONS_PER_GAME} preguntas de opción múltiple sobre la Navidad católica.`,
          'Fácil vale 10, media 15 y difícil 20 puntos.',
          `Desde ${STREAK_THRESHOLD} aciertos seguidos, cada acierto suma 5 puntos extra.`,
          'Después de cada respuesta verás la explicación y la fuente.',
        ]}
        best={progress.games.trivia.best}
        onStart={start}
      >
        <span className="field-label">Dificultad</span>
        <Segmented<TriviaDifficulty>
          label="Dificultad"
          value={config.difficulty}
          options={[
            { value: 'facil', label: 'Fácil' },
            { value: 'media', label: 'Media' },
            { value: 'dificil', label: 'Difícil' },
            { value: 'mixta', label: 'Mixta' },
          ]}
          onChange={(v) => setConfig({ ...config, difficulty: v })}
        />
        <p className="field-help">Mixta va de fácil a difícil.</p>
        <span className="field-label mt-24">Tema</span>
        <div className="chips">
          {categories.map((c) => (
            <button
              key={c}
              className="chip"
              aria-pressed={config.category === c}
              onClick={() => setConfig({ ...config, category: c })}
            >
              {c === 'todas' ? 'Todos' : CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
        <div className="list mt-24">
          <SwitchRow
            label="Temporizador"
            description={`${TRIVIA_SECONDS} segundos por pregunta.`}
            checked={config.timer}
            onChange={(v) => setConfig({ ...config, timer: v })}
          />
        </div>
      </GameIntro>
    );
  }

  if (finished || !q) {
    const total = state.questions.length;
    return (
      <div className="screen screen--plain">
        <TopBar title="Trivia navideña" onBack={() => navigate({ name: 'games' })} />
        <ResultView
          title="Trivia terminada"
          score={state.score}
          summary={`Acertaste ${state.correct} de ${total}. Tu mejor racha fue de ${state.bestStreak}. ${encouragement(state.correct / total)}`}
          onReplay={start}
          onExit={() => navigate({ name: 'games' })}
        >
          <button className="btn btn--text btn--block" onClick={() => setState(null)}>
            Cambiar dificultad o tema
          </button>
        </ResultView>
      </div>
    );
  }

  const answered = state.answered;
  const optionState = (i: number): OptionState => {
    if (!answered) return 'idle';
    if (i === q.correctIndex) return 'correct';
    if (i === answered.chosen) return 'wrong';
    return 'dim';
  };
  const isLast = state.index === state.questions.length - 1;

  return (
    <div className="screen screen--plain">
      <TopBar
        title={`Pregunta ${state.index + 1} de ${state.questions.length}`}
        right={<span className="score-pill">{state.score} pts</span>}
      />
      <div className="game-meter">
        <ProgressBar value={state.index + (answered ? 1 : 0)} max={state.questions.length} label="Avance de la trivia" />
        {state.streak >= 2 && (
          <span className="streak" aria-label={`Racha de ${state.streak} aciertos`}>
            <StarMark size={16} /> {state.streak}
          </span>
        )}
      </div>
      <div className="wrap mt-16">
        <div className="question-head">
          <span className="question-cat">{CATEGORY_LABELS[q.question.category]}</span>
          {state.config.timer && !answered && <TimerRing remaining={remaining} total={TRIVIA_SECONDS} />}
        </div>
        <h1 className="question">{q.question.prompt}</h1>
        <div className="options mt-16" role="group" aria-label="Opciones de respuesta">
          {q.options.map((o, i) => (
            <OptionButton
              key={o}
              label={o}
              state={optionState(i)}
              disabled={!!answered}
              onClick={() => {
                hapticTap();
                const next = answerTrivia(state, i);
                hapticResult(next.answered?.correct ?? false);
                setState(next);
              }}
            />
          ))}
        </div>
        {answered && (
          <Feedback
            correct={answered.correct}
            title={
              answered.correct
                ? `¡Correcto! +${answered.points}`
                : answered.chosen === null
                  ? 'Se acabó el tiempo'
                  : 'No esta vez'
            }
          >
            <p className="body">{q.question.explanation}</p>
            <p className="ref mt-8">{formatSource(q.question.source)}</p>
          </Feedback>
        )}
      </div>
      {answered && (
        <div className="sticky-action">
          <button className="btn btn--primary btn--block" onClick={() => setState(nextTrivia(state))}>
            {isLast ? 'Ver resultado' : 'Siguiente pregunta'}
          </button>
        </div>
      )}
    </div>
  );
}
