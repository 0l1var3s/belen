import { useEffect, useState } from 'react';
import { useLeaveGuard, useRouter } from '../../app/router';
import { useStore } from '../../state/store';
import { createRng } from '../../domain/random';
import {
  ALL_KINDS,
  createMission,
  nextTurn,
  passChallenge,
  pointsFor,
  rematch,
  resolveChallenge,
  revealChallenge,
  validatePlayers,
  winners,
  type MissionState,
  type VictoryMode,
} from '../../domain/mission';
import { KIND_DESCRIPTIONS, KIND_LABELS } from '../../content/challenges';
import { formatSource } from '../../content/questions';
import type { PreparedQuestion } from '../../domain/questions';
import type { ChallengeKind } from '../../content/types';
import { hapticResult, hapticTap } from '../../platform/native';
import { Feedback, OptionButton, Segmented, TimerRing, TopBar, useCountdown, type OptionState } from '../../ui/components';
import { IconEye, StarMark } from '../../ui/icons';
import { useRecordOnce } from '../../ui/hooks';
import { GameIntro } from '../games/GameIntro';
import { PlayersEditor, Scoreboard, joinNames, useInitialPlayers } from './shared';

const ROUND_TARGETS = [3, 5, 7];
const POINT_TARGETS = [10, 15, 20];

export default function MissionBelen() {
  const { navigate } = useRouter();
  const { progress, saveGame } = useStore();
  const [players, setPlayers] = useInitialPlayers(progress.lastGroup);
  const [mode, setMode] = useState<VictoryMode>('rondas');
  const [target, setTarget] = useState(5);
  const [kinds, setKinds] = useState<ChallengeKind[]>(ALL_KINDS);
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState<MissionState | null>(null);
  const [session, setSession] = useState(0);
  const [showBoard, setShowBoard] = useState(false);

  const finished = state?.phase === 'finished';
  useLeaveGuard(state !== null && !finished, {
    title: '¿Terminar la partida?',
    body: 'Se perderán los puntos de esta partida de Misión Belén.',
  });
  useRecordOnce(finished, session, () => {
    if (state) {
      saveGame({ game: 'mision-belen', score: Math.max(...state.scores), extra: { groupPlayers: state.config.players } });
    }
  });

  const start = () => {
    const err = validatePlayers(players);
    if (err) {
      setError(err);
      return;
    }
    if (kinds.length < 2) {
      setError('Elige al menos dos tipos de reto.');
      return;
    }
    setError(null);
    setSession((s) => s + 1);
    setState(createMission({ players, mode, target, kinds }, createRng()));
  };

  if (!state) {
    return (
      <GameIntro
        gameId="mision-belen"
        rules={[
          'Por turnos, cada jugador recibe un reto al azar: pregunta bíblica, mímica, adivinanza, memoria o desafío creativo.',
          'El grupo decide si el reto se cumplió. En la mímica, quien adivina gana 1 punto extra.',
          'Cualquiera puede pasar un reto sin dar explicaciones: no suma ni resta.',
          'Gana quien tenga más puntos al final.',
        ]}
        onStart={start}
        startLabel="Empezar la misión"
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
        <span className="field-label mt-24">Cómo se gana</span>
        <Segmented<VictoryMode>
          label="Condición de victoria"
          value={mode}
          options={[
            { value: 'rondas', label: 'Por rondas' },
            { value: 'puntos', label: 'Por puntos' },
          ]}
          onChange={(m) => {
            setMode(m);
            setTarget(m === 'rondas' ? 5 : 15);
          }}
        />
        <div className="chips mt-12" role="radiogroup" aria-label={mode === 'rondas' ? 'Número de rondas' : 'Puntos para ganar'}>
          {(mode === 'rondas' ? ROUND_TARGETS : POINT_TARGETS).map((t) => (
            <button key={t} className="chip" role="radio" aria-checked={target === t} aria-pressed={target === t} onClick={() => setTarget(t)}>
              {mode === 'rondas' ? `${t} rondas` : `${t} puntos`}
            </button>
          ))}
        </div>
        <p className="field-help">
          {mode === 'rondas'
            ? 'Cada ronda, todos juegan un turno.'
            : 'Cuando alguien llega a la meta, se termina la ronda para que todos tengan los mismos turnos.'}
        </p>
        <span className="field-label mt-24">Tipos de reto</span>
        <div className="chips">
          {ALL_KINDS.map((k) => (
            <button
              key={k}
              className="chip"
              aria-pressed={kinds.includes(k)}
              onClick={() => {
                setError(null);
                setKinds(kinds.includes(k) ? kinds.filter((x) => x !== k) : [...kinds, k]);
              }}
            >
              {KIND_LABELS[k]}
            </button>
          ))}
        </div>
      </GameIntro>
    );
  }

  const names = state.config.players;
  const current = names[state.turn];

  if (state.phase === 'finished') {
    const w = winners(state);
    return (
      <div className="screen screen--plain">
        <TopBar title="Misión Belén" onBack={() => navigate({ name: 'games' })} />
        <div className="final">
          <StarMark size={40} className="final__star" />
          <p className="final__label">{w.length > 1 ? 'Empate en lo más alto' : 'Misión cumplida'}</p>
          <h1 className="final__name">{w.length > 1 ? joinNames(w.map((i) => names[i])) : names[w[0]]}</h1>
          <p className="final__sub">
            {w.length > 1 ? 'Comparten la estrella de Belén.' : `Gana con ${state.scores[w[0]]} puntos.`}
          </p>
        </div>
        <div className="wrap mt-24">
          <Scoreboard players={names} scores={state.scores} highlight={w} />
          <p className="body muted mt-16">
            Gracias por jugar en grupo. Lo mejor de Belén es compartirlo.
          </p>
          <div className="stack mt-24" style={{ ['--gap' as string]: '10px' }}>
            <button
              className="btn btn--primary btn--block"
              onClick={() => {
                setSession((s) => s + 1);
                setState(rematch(state, createRng()));
              }}
            >
              Revancha con el mismo grupo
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

  const roundLabel =
    state.config.mode === 'rondas'
      ? `Ronda ${state.round} de ${state.config.target}`
      : `Ronda ${state.round}. Meta: ${state.config.target} puntos`;

  return (
    <div className="screen screen--plain">
      <TopBar
        title={roundLabel}
        right={
          <button className="btn btn--text btn--sm" onClick={() => setShowBoard((v) => !v)} aria-expanded={showBoard}>
            {showBoard ? 'Ocultar tabla' : 'Tabla'}
          </button>
        }
      />
      <div className="wrap mt-8">
        {showBoard && (
          <div className="mb-16">
            <Scoreboard players={names} scores={state.scores} />
          </div>
        )}

        {state.phase === 'handoff' && (
          <>
            <Handoff
              name={current}
              kind={state.kindSequence[state.kindPointer % state.kindSequence.length]}
              onReveal={() => {
                hapticTap();
                setState(revealChallenge(state));
              }}
            />
            {state.history.length > 0 && !showBoard && (
              <div className="mt-32">
                <h2 className="h3 mb-12">Así va la tabla</h2>
                <Scoreboard players={names} scores={state.scores} />
              </div>
            )}
          </>
        )}

        {state.phase === 'challenge' && state.current && (
          <ChallengeView
            key={state.kindPointer}
            state={state}
            onResolve={(success, guesser) => {
              hapticResult(success);
              setState(resolveChallenge(state, success, guesser));
            }}
            onPass={() => setState(passChallenge(state))}
          />
        )}

        {state.phase === 'result' && state.lastOutcome && (
          <div className="turn-result">
            <p className="turn-result__label">{current}</p>
            <h1 className="h2">
              {state.lastOutcome.passed
                ? 'Reto pasado, sin problema'
                : state.lastOutcome.success
                  ? `+${state.lastOutcome.points} puntos`
                  : 'Sin puntos esta vez'}
            </h1>
            {state.lastOutcome.guesser !== undefined && (
              <p className="body muted mt-8">{names[state.lastOutcome.guesser]} adivinó y gana 1 punto extra.</p>
            )}
            <div className="mt-24">
              <Scoreboard players={names} scores={state.scores} />
            </div>
          </div>
        )}
      </div>
      {state.phase === 'result' && (
        <div className="sticky-action">
          <button className="btn btn--primary btn--block" onClick={() => setState(nextTurn(state))}>
            {state.turn === names.length - 1 &&
            (state.config.mode === 'rondas' ? state.round >= state.config.target : Math.max(...state.scores) >= state.config.target)
              ? 'Ver quién ganó'
              : `Siguiente turno: ${names[(state.turn + 1) % names.length]}`}
          </button>
        </div>
      )}
    </div>
  );
}

function Handoff({ name, kind, onReveal }: { name: string; kind: ChallengeKind; onReveal: () => void }) {
  const secret = kind === 'mimica';
  return (
    <div className="handoff">
      <p className="handoff__label">Turno de</p>
      <h1 className="handoff__name">{name}</h1>
      <p className="handoff__kind">
        <span className="kind-tag">{KIND_LABELS[kind]}</span>
        {KIND_DESCRIPTIONS[kind]}
      </p>
      <p className="body muted mt-16">
        {secret ? `Pasa el teléfono a ${name}. Solo ${name} debe ver la pantalla.` : `Pasa el teléfono a ${name}.`}
      </p>
      <button className="btn btn--wine btn--block mt-24" onClick={onReveal}>
        <IconEye size={20} /> Ver mi reto
      </button>
    </div>
  );
}

function ChallengeView({
  state,
  onResolve,
  onPass,
}: {
  state: MissionState;
  onResolve: (success: boolean, guesser?: number) => void;
  onPass: () => void;
}) {
  const turn = state.current!;
  const points = pointsFor(turn);
  const names = state.config.players;
  return (
    <div className="challenge-card">
      <div className="challenge-card__head">
        <span className="kind-tag">{KIND_LABELS[turn.kind]}</span>
        <span className="meta">
          {points} {points === 1 ? 'punto' : 'puntos'}
        </span>
      </div>
      {turn.kind === 'pregunta' && turn.question && <QuestionChallenge question={turn.question} onDone={onResolve} />}
      {turn.kind === 'mimica' && turn.challenge && (
        <MimeChallenge
          secret={turn.challenge.secret!}
          instruction={turn.challenge.instruction}
          seconds={turn.challenge.seconds ?? 60}
          others={names.map((n, i) => ({ n, i })).filter((x) => x.i !== state.turn)}
          onDone={onResolve}
        />
      )}
      {turn.kind === 'adivinanza' && turn.challenge && (
        <RiddleChallenge text={turn.challenge.instruction} answer={turn.challenge.answer!} onDone={onResolve} />
      )}
      {turn.kind === 'memoria' && turn.challenge && (
        <MemoryChallenge
          title={turn.challenge.title}
          instruction={turn.challenge.instruction}
          items={turn.challenge.items!}
          seconds={turn.challenge.seconds ?? 10}
          onDone={onResolve}
        />
      )}
      {turn.kind === 'creativo' && turn.challenge && (
        <CreativeChallenge text={turn.challenge.instruction} seconds={turn.challenge.seconds ?? 60} onDone={onResolve} />
      )}
      <button className="btn btn--text btn--block mt-16" onClick={onPass}>
        Pasar este reto
      </button>
    </div>
  );
}

function JudgeButtons({ yes, no, onDone }: { yes: string; no: string; onDone: (success: boolean) => void }) {
  return (
    <div className="btn-row mt-16">
      <button className="btn btn--secondary" onClick={() => onDone(false)}>
        {no}
      </button>
      <button className="btn btn--primary" onClick={() => onDone(true)}>
        {yes}
      </button>
    </div>
  );
}

function QuestionChallenge({
  question,
  onDone,
}: {
  question: PreparedQuestion;
  onDone: (success: boolean) => void;
}) {
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  const correct = chosen === question.correctIndex;
  const state = (i: number): OptionState =>
    !answered ? 'idle' : i === question.correctIndex ? 'correct' : i === chosen ? 'wrong' : 'dim';
  return (
    <>
      <h2 className="question mt-12">{question.question.prompt}</h2>
      <div className="options mt-16">
        {question.options.map((o, i) => (
          <OptionButton
            key={o}
            label={o}
            state={state(i)}
            disabled={answered}
            onClick={() => {
              hapticResult(i === question.correctIndex);
              setChosen(i);
            }}
          />
        ))}
      </div>
      {answered && (
        <>
          <Feedback correct={correct}>
            <p className="body">{question.question.explanation}</p>
            <p className="ref mt-8">{formatSource(question.question.source)}</p>
          </Feedback>
          <button className="btn btn--primary btn--block mt-16" onClick={() => onDone(correct)}>
            Continuar
          </button>
        </>
      )}
    </>
  );
}

function MimeChallenge({
  secret,
  instruction,
  seconds,
  others,
  onDone,
}: {
  secret: string;
  instruction: string;
  seconds: number;
  others: { n: string; i: number }[];
  onDone: (success: boolean, guesser?: number) => void;
}) {
  const [stage, setStage] = useState<'secret' | 'acting' | 'who'>('secret');
  const [expired, setExpired] = useState(false);
  const remaining = useCountdown(seconds, stage === 'acting' && !expired, () => {
    setExpired(true);
    hapticResult(false);
  }, stage);

  if (stage === 'secret') {
    return (
      <>
        <p className="body muted mt-12">Lee en silencio. Representa:</p>
        <p className="secret">{secret}</p>
        <p className="small muted">{instruction}</p>
        <button className="btn btn--wine btn--block mt-16" onClick={() => setStage('acting')}>
          Ocultar y empezar ({seconds} s)
        </button>
      </>
    );
  }
  if (stage === 'acting') {
    return (
      <>
        <div className="center mt-16">
          <TimerRing remaining={remaining} total={seconds} big />
          <p className="body mt-12">{expired ? '¡Tiempo!' : 'Representa sin hablar. ¡Que adivinen!'}</p>
        </div>
        <JudgeButtons
          yes="¡Lo adivinaron!"
          no={expired ? 'No lo adivinaron' : 'Nos rendimos'}
          onDone={(ok) => (ok ? setStage('who') : onDone(false))}
        />
      </>
    );
  }
  return (
    <>
      <h2 className="h3 mt-12">¿Quién adivinó?</h2>
      <p className="small muted mt-8">Era: {secret}</p>
      <div className="chips mt-16">
        {others.map((o) => (
          <button key={o.i} className="chip" onClick={() => onDone(true, o.i)}>
            {o.n}
          </button>
        ))}
        <button className="chip" onClick={() => onDone(true)}>
          Varios a la vez
        </button>
      </div>
    </>
  );
}

function RiddleChallenge({ text, answer, onDone }: { text: string; answer: string; onDone: (s: boolean) => void }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <>
      <p className="riddle">{text}</p>
      <p className="small muted">Lee la adivinanza en voz alta y responde.</p>
      {!revealed ? (
        <button className="btn btn--secondary btn--block mt-16" onClick={() => setRevealed(true)}>
          Mostrar la respuesta
        </button>
      ) : (
        <>
          <p className="answer-reveal mt-16">
            Respuesta: <strong>{answer}</strong>
          </p>
          <JudgeButtons yes="Acertó" no="No acertó" onDone={onDone} />
        </>
      )}
    </>
  );
}

function MemoryChallenge({
  title,
  instruction,
  items,
  seconds,
  onDone,
}: {
  title: string;
  instruction: string;
  items: string[];
  seconds: number;
  onDone: (s: boolean) => void;
}) {
  const [stage, setStage] = useState<'ready' | 'memorize' | 'recite' | 'check'>('ready');
  const remaining = useCountdown(seconds, stage === 'memorize', () => setStage('recite'), stage);
  const list = (
    <ol className="memory-list">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ol>
  );
  return (
    <>
      <h2 className="h3 mt-12">{title}</h2>
      {stage === 'ready' && (
        <>
          <p className="body mt-8">{instruction}</p>
          <button className="btn btn--wine btn--block mt-16" onClick={() => setStage('memorize')}>
            Mostrar la lista
          </button>
        </>
      )}
      {stage === 'memorize' && (
        <>
          <div className="memory-head mt-12">
            <span className="small muted">Memoriza…</span>
            <TimerRing remaining={remaining} total={seconds} />
          </div>
          {list}
          <button className="btn btn--text btn--block mt-8" onClick={() => setStage('recite')}>
            Ya la memoricé
          </button>
        </>
      )}
      {stage === 'recite' && (
        <>
          <p className="recite mt-16">Ahora dila en voz alta, en el mismo orden.</p>
          <button className="btn btn--secondary btn--block mt-16" onClick={() => setStage('check')}>
            Ver la lista para comprobar
          </button>
        </>
      )}
      {stage === 'check' && (
        <>
          {list}
          <JudgeButtons yes="La dijo bien" no="No lo logró" onDone={onDone} />
        </>
      )}
    </>
  );
}

function CreativeChallenge({ text, seconds, onDone }: { text: string; seconds: number; onDone: (s: boolean) => void }) {
  const [running, setRunning] = useState(false);
  const [expired, setExpired] = useState(false);
  const remaining = useCountdown(seconds, running && !expired, () => setExpired(true), running);
  useEffect(() => {
    if (expired) hapticResult(false);
  }, [expired]);
  return (
    <>
      <p className="riddle">{text}</p>
      {!running ? (
        <button className="btn btn--wine btn--block mt-16" onClick={() => setRunning(true)}>
          Empezar ({seconds} s)
        </button>
      ) : (
        <div className="center mt-16">
          <TimerRing remaining={remaining} total={seconds} big />
          {expired && <p className="body mt-12">¡Tiempo!</p>}
        </div>
      )}
      <p className="small muted mt-16">El grupo decide si el reto se cumplió.</p>
      <JudgeButtons yes="Lo cumplió" no="No esta vez" onDone={onDone} />
    </>
  );
}
