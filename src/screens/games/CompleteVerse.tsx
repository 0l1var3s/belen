import { useState } from 'react';
import { useLeaveGuard, useRouter } from '../../app/router';
import { useStore } from '../../state/store';
import { createRng } from '../../domain/random';
import {
  answerQuote,
  createQuoteGame,
  nextQuote,
  quotesFinished,
  splitGap,
  QUOTE_POINTS,
  type QuoteDifficulty,
  type QuoteState,
} from '../../domain/quotes';
import { DIFFICULTY_LABELS } from '../../domain/questions';
import { hapticResult, hapticTap } from '../../platform/native';
import {
  Feedback,
  OptionButton,
  ProgressBar,
  ResultView,
  Segmented,
  TopBar,
  encouragement,
  type OptionState,
} from '../../ui/components';
import { useRecordOnce } from '../../ui/hooks';
import { GameIntro } from './GameIntro';

export default function CompleteVerse() {
  const { navigate } = useRouter();
  const { progress, saveGame } = useStore();
  const [difficulty, setDifficulty] = useState<QuoteDifficulty>('facil');
  const [state, setState] = useState<QuoteState | null>(null);
  const [session, setSession] = useState(0);

  const finished = state !== null && quotesFinished(state);
  useLeaveGuard(state !== null && !finished);
  useRecordOnce(finished, session, () => {
    if (state) saveGame({ game: 'cita', score: state.score, extra: { versesCorrect: state.correct } });
  });

  const start = () => {
    setSession((s) => s + 1);
    setState(createQuoteGame(difficulty, createRng()));
  };

  if (!state) {
    return (
      <GameIntro
        gameId="cita"
        rules={[
          'Ocho versículos de la Navidad con una palabra que falta.',
          'Verás la referencia bíblica antes de responder.',
          `Fácil vale ${QUOTE_POINTS.facil}, media ${QUOTE_POINTS.media} y difícil ${QUOTE_POINTS.dificil} puntos.`,
          'Las citas son literales de la Biblia Torres Amat, una traducción católica clásica.',
        ]}
        best={progress.games.cita.best}
        onStart={start}
      >
        <span className="field-label">Dificultad</span>
        <Segmented<QuoteDifficulty>
          label="Dificultad"
          value={difficulty}
          options={[
            { value: 'facil', label: 'Fácil' },
            { value: 'media', label: 'Media' },
            { value: 'dificil', label: 'Difícil' },
            { value: 'mixta', label: 'Mixta' },
          ]}
          onChange={setDifficulty}
        />
      </GameIntro>
    );
  }

  if (finished) {
    return (
      <div className="screen screen--plain">
        <TopBar title="Completa la cita" onBack={() => navigate({ name: 'games' })} />
        <ResultView
          title="Citas completadas"
          score={state.score}
          summary={`Completaste bien ${state.correct} de ${state.items.length} versículos. ${encouragement(state.correct / state.items.length)}`}
          onReplay={start}
          onExit={() => navigate({ name: 'games' })}
        >
          <button className="btn btn--text btn--block" onClick={() => setState(null)}>
            Cambiar dificultad
          </button>
        </ResultView>
      </div>
    );
  }

  const item = state.items[state.index];
  const [before, after] = splitGap(item.gap.text);
  const answered = state.answered;
  const optionState = (i: number): OptionState => {
    if (!answered) return 'idle';
    if (i === item.correctIndex) return 'correct';
    if (i === answered.chosen) return 'wrong';
    return 'dim';
  };
  const isLast = state.index === state.items.length - 1;

  return (
    <div className="screen screen--plain">
      <TopBar
        title={`Cita ${state.index + 1} de ${state.items.length}`}
        right={<span className="score-pill">{state.score} pts</span>}
      />
      <div className="game-meter">
        <ProgressBar value={state.index + (answered ? 1 : 0)} max={state.items.length} label="Avance" />
      </div>
      <div className="wrap mt-16">
        <div className="verse-card">
          <div className="verse-card__head">
            <span className="ref">{item.gap.ref}</span>
            <span className={`tag tag--${item.gap.difficulty}`}>{DIFFICULTY_LABELS[item.gap.difficulty]}</span>
          </div>
          <p className="scripture verse-card__text">
            {before}
            <span className={`gap${answered ? (answered.correct ? ' gap--ok' : ' gap--bad') : ''}`}>
              {answered ? item.gap.answer : <span className="sr-only">palabra que falta</span>}
            </span>
            {after}
          </p>
        </div>
        <div className="options options--grid mt-16" role="group" aria-label="Elige la palabra">
          {item.options.map((o, i) => (
            <OptionButton
              key={o}
              label={o}
              state={optionState(i)}
              disabled={!!answered}
              onClick={() => {
                hapticTap();
                const next = answerQuote(state, i);
                hapticResult(next.answered?.correct ?? false);
                setState(next);
              }}
            />
          ))}
        </div>
        {answered && (
          <Feedback
            correct={answered.correct}
            title={answered.correct ? `¡Correcto! +${answered.points}` : `La palabra era «${item.gap.answer}»`}
          >
            <p className="body">{item.gap.explanation}</p>
          </Feedback>
        )}
      </div>
      {answered && (
        <div className="sticky-action">
          <button className="btn btn--primary btn--block" onClick={() => setState(nextQuote(state))}>
            {isLast ? 'Ver resultado' : 'Siguiente cita'}
          </button>
        </div>
      )}
    </div>
  );
}
