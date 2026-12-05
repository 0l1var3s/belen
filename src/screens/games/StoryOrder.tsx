import { useState } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useLeaveGuard } from '../../app/router';
import { useStore } from '../../state/store';
import { STORY_LEVELS } from '../../content/story';
import type { StoryEvent, StoryLevel } from '../../content/types';
import { createRng } from '../../domain/random';
import { correctPosition, maxStoryScore, moveItem, scoreOrder, shuffleEvents, type StoryResult } from '../../domain/story';
import { DIFFICULTY_LABELS } from '../../domain/questions';
import { hapticResult, hapticTap } from '../../platform/native';
import { Feedback, TopBar } from '../../ui/components';
import { IconCheck, IconChevron, IconDown, IconGrip, IconUp } from '../../ui/icons';
import { useRecordOnce } from '../../ui/hooks';
import { GameIntro } from './GameIntro';

function SortableRow({
  event,
  index,
  total,
  result,
  onMove,
  level,
}: {
  event: StoryEvent;
  index: number;
  total: number;
  result: StoryResult | null;
  onMove: (from: number, to: number) => void;
  level: StoryLevel;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: event.id,
    disabled: !!result,
  });
  const state = result ? (result.placement[index] ? 'ok' : 'bad') : '';
  return (
    <li
      ref={setNodeRef}
      className={`story-item${isDragging ? ' story-item--dragging' : ''}${state ? ` story-item--${state}` : ''}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <span className="story-item__pos" aria-hidden="true">
        {index + 1}
      </span>
      <span className="story-item__text">
        {event.text}
        {result && !result.placement[index] && (
          <span className="story-item__hint">Va en el lugar {correctPosition(level, event.id)}</span>
        )}
        {result && result.placement[index] && <span className="sr-only">En su lugar</span>}
      </span>
      {!result ? (
        <span className="story-item__tools">
          <button
            className="icon-btn story-item__arrow"
            aria-label={`Subir «${event.text}»`}
            disabled={index === 0}
            onClick={() => onMove(index, index - 1)}
          >
            <IconUp size={20} />
          </button>
          <button
            className="icon-btn story-item__arrow"
            aria-label={`Bajar «${event.text}»`}
            disabled={index === total - 1}
            onClick={() => onMove(index, index + 1)}
          >
            <IconDown size={20} />
          </button>
          <button
            ref={setActivatorNodeRef}
            className="icon-btn story-item__grip"
            aria-label={`Arrastrar «${event.text}»`}
            {...attributes}
            {...listeners}
          >
            <IconGrip size={20} />
          </button>
        </span>
      ) : (
        <span className={`story-item__mark story-item__mark--${state}`} aria-hidden="true">
          {result.placement[index] ? <IconCheck size={18} /> : correctPosition(level, event.id)}
        </span>
      )}
    </li>
  );
}

export default function StoryOrder() {
  const { progress, saveGame } = useStore();
  const [level, setLevel] = useState<StoryLevel | null>(null);
  const [order, setOrder] = useState<StoryEvent[]>([]);
  const [result, setResult] = useState<StoryResult | null>(null);
  const [session, setSession] = useState(0);
  const [showIntro, setShowIntro] = useState(true);

  useLeaveGuard(level !== null && result === null, {
    title: '¿Salir de este nivel?',
    body: 'Se perderá el orden que llevas.',
  });
  useRecordOnce(result !== null, session, () => {
    if (!level || !result) return;
    saveGame({ game: 'ordena', score: result.score, extra: { perfectStory: result.perfect ? level.id : undefined } });
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const startLevel = (l: StoryLevel) => {
    setLevel(l);
    setOrder(shuffleEvents(l, createRng()));
    setResult(null);
    setSession((s) => s + 1);
  };

  if (showIntro && !level) {
    return (
      <GameIntro
        gameId="ordena"
        rules={[
          'Ordena los acontecimientos tal como sucedieron según los Evangelios.',
          'Arrastra cada tarjeta desde el asa, o usa las flechas para subirla o bajarla.',
          'Cada acontecimiento en su lugar vale 10 puntos; el orden perfecto suma 20 extra.',
          'Al terminar verás la explicación de Mateo y Lucas.',
        ]}
        best={progress.games.ordena.best}
        startLabel="Elegir nivel"
        onStart={() => setShowIntro(false)}
      />
    );
  }

  if (!level) {
    return (
      <div className="screen screen--plain">
        <TopBar title="Ordena la historia" onBack={() => setShowIntro(true)} />
        <div className="wrap mt-8">
          <h1 className="h2">Elige un nivel</h1>
          <div className="list mt-16">
            {STORY_LEVELS.map((l) => (
              <button key={l.id} className="row" onClick={() => startLevel(l)}>
                <span className={`tag tag--${l.difficulty}`}>{DIFFICULTY_LABELS[l.difficulty]}</span>
                <span>
                  <span className="row__title">{l.title}</span>
                  <span className="row__desc" style={{ display: 'block' }}>
                    {l.subtitle}
                  </span>
                </span>
                <span className="row__end">
                  {progress.stats.perfectStories.includes(l.id) && (
                    <span className="perfect-mark" aria-label="Completado sin errores">
                      <IconCheck size={16} />
                    </span>
                  )}
                  <IconChevron size={18} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    hapticTap();
    setOrder((items) => {
      const from = items.findIndex((i) => i.id === active.id);
      const to = items.findIndex((i) => i.id === over.id);
      return arrayMove(items, from, to);
    });
  };

  const check = () => {
    const r = scoreOrder(level, order);
    hapticResult(r.perfect);
    setResult(r);
  };

  return (
    <div className="screen screen--plain">
      <TopBar
        title={level.title}
        onBack={() => setLevel(null)}
        right={result ? <span className="score-pill">{result.score} pts</span> : undefined}
      />
      <div className="wrap mt-8">
        <p className="body muted">
          {result ? 'Así quedó tu orden.' : 'Ordena del primero (arriba) al último (abajo).'}
        </p>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <SortableContext items={order.map((e) => e.id)} strategy={verticalListSortingStrategy}>
            <ol className="story-list mt-12">
              {order.map((ev, i) => (
                <SortableRow
                  key={ev.id}
                  event={ev}
                  index={i}
                  total={order.length}
                  result={result}
                  level={level}
                  onMove={(from, to) => {
                    hapticTap();
                    setOrder((items) => moveItem(items, from, to));
                  }}
                />
              ))}
            </ol>
          </SortableContext>
        </DndContext>

        {result && (
          <>
            <Feedback
              correct={result.perfect}
              title={
                result.perfect
                  ? `¡Orden perfecto! +${result.score}`
                  : `${result.correctCount} de ${level.events.length} en su lugar. +${result.score}`
              }
            >
              <p className="body">
                {result.perfect
                  ? 'Conoces bien el relato. Repasa la cronología para ver de qué Evangelio viene cada momento.'
                  : 'Mira el orden correcto y de qué Evangelio viene cada momento.'}
              </p>
            </Feedback>
            <section className="timeline mt-24" aria-labelledby="cronologia">
              <h2 id="cronologia" className="h3">
                El orden de los Evangelios
              </h2>
              <ol className="timeline__list mt-12">
                {level.events.map((ev) => (
                  <li key={ev.id} className="timeline__item">
                    <span className={`gospel gospel--${ev.gospel === 'Mateo' ? 'mt' : 'lc'}`}>{ev.gospel}</span>
                    <p className="timeline__text">{ev.text}</p>
                    <p className="timeline__note">{ev.note}</p>
                    <p className="ref">{ev.ref}</p>
                  </li>
                ))}
              </ol>
              <p className="body closing mt-16">{level.closing}</p>
            </section>
          </>
        )}
      </div>
      <div className="sticky-action">
        {!result ? (
          <button className="btn btn--primary btn--block" onClick={check}>
            Comprobar orden
          </button>
        ) : (
          <div className="btn-row">
            <button className="btn btn--secondary" onClick={() => setLevel(null)}>
              Otro nivel
            </button>
            <button className="btn btn--primary" onClick={() => startLevel(level)}>
              Repetir
            </button>
          </div>
        )}
        {!result && <p className="meta center mt-8">Máximo: {maxStoryScore(level)} puntos</p>}
      </div>
    </div>
  );
}
