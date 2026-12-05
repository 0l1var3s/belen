import { Component, useEffect, useRef, useState, type ErrorInfo, type ReactNode } from 'react';
import { useRouter, type Route, type TabName } from '../app/router';
import { useStore } from '../state/store';
import {
  IconBack,
  IconBook,
  IconCheck,
  IconClose,
  IconGames,
  IconHome,
  IconPath,
  IconWrong,
  StarMark,
} from './icons';

// ——— Barra superior ———

export function TopBar({ title, right, onBack }: { title?: string; right?: ReactNode; onBack?: () => void }) {
  const { back } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`topbar${scrolled ? ' topbar--scrolled' : ''}`}>
      <button className="icon-btn" onClick={onBack ?? back} aria-label="Volver">
        <IconBack />
      </button>
      <div className="topbar__title">{title}</div>
      <div className="topbar__side">{right}</div>
    </header>
  );
}

// ——— Pestañas ———

const TABS: { name: TabName; label: string; icon: ReactNode; route: Route }[] = [
  { name: 'home', label: 'Inicio', icon: <IconHome />, route: { name: 'home' } },
  { name: 'games', label: 'Juegos', icon: <IconGames />, route: { name: 'games' } },
  { name: 'learn', label: 'Aprende', icon: <IconBook />, route: { name: 'learn' } },
  { name: 'progress', label: 'Progreso', icon: <IconPath />, route: { name: 'progress' } },
];

export function TabBar({ current }: { current: TabName }) {
  const { navigate } = useRouter();
  return (
    <nav className="tabbar" aria-label="Secciones">
      <div className="tabbar__inner">
        {TABS.map((t) => (
          <button
            key={t.name}
            className="tab"
            aria-current={current === t.name ? 'page' : undefined}
            onClick={() => navigate(t.route)}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

// ——— Opciones de respuesta ———

export type OptionState = 'idle' | 'correct' | 'wrong' | 'dim' | 'eliminated';

export function OptionButton({
  label,
  state = 'idle',
  disabled,
  onClick,
}: {
  label: string;
  state?: OptionState;
  disabled?: boolean;
  onClick?: () => void;
}) {
  const cls = state === 'idle' ? '' : ` option--${state}`;
  const srState = state === 'correct' ? ' (respuesta correcta)' : state === 'wrong' ? ' (tu respuesta, incorrecta)' : state === 'eliminated' ? ' (descartada)' : '';
  return (
    <button className={`option${cls}`} disabled={disabled} onClick={onClick}>
      <span>
        {label}
        <span className="sr-only">{srState}</span>
      </span>
      {state === 'correct' && <IconCheck size={20} />}
      {state === 'wrong' && <IconWrong size={20} />}
    </button>
  );
}

// ——— Retroalimentación ———

export function Feedback({
  correct,
  title,
  children,
}: {
  correct: boolean;
  title?: string;
  children?: ReactNode;
}) {
  return (
    <div className="feedback" role="status" aria-live="polite">
      <div className={`feedback__verdict feedback__verdict--${correct ? 'ok' : 'bad'}`}>
        <span className="feedback__badge">{correct ? <IconCheck size={18} /> : <IconWrong size={18} />}</span>
        <span>{title ?? (correct ? '¡Correcto!' : 'No esta vez')}</span>
      </div>
      {children && <div className="mt-12">{children}</div>}
    </div>
  );
}

// ——— Segmentos e interruptores ———

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function SwitchRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button className="switch-row" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}>
      <span>
        <span className="row__title">{label}</span>
        {description && <span className="row__desc" style={{ display: 'block' }}>{description}</span>}
      </span>
      <span className="switch" aria-checked={checked} aria-hidden="true" />
    </button>
  );
}

// ——— Barra de progreso ———

export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
      <div className="bar__fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

// ——— Temporizador ———

/** Cuenta regresiva en milisegundos. Llama a onExpire una sola vez al llegar a cero. */
export function useCountdown(seconds: number, running: boolean, onExpire: () => void, resetKey: unknown) {
  const [remaining, setRemaining] = useState(seconds * 1000);
  const expireRef = useRef(onExpire);
  expireRef.current = onExpire;

  useEffect(() => {
    setRemaining(seconds * 1000);
  }, [seconds, resetKey]);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const start = performance.now();
    const startRemaining = remaining;
    let raf = 0;
    let done = false;
    const tick = (now: number) => {
      const left = Math.max(0, startRemaining - (now - start));
      setRemaining(left);
      if (left <= 0 && !done) {
        done = true;
        expireRef.current();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, seconds, resetKey]);

  return remaining;
}

export function TimerRing({ remaining, total, big }: { remaining: number; total: number; big?: boolean }) {
  const size = big ? 148 : 52;
  const stroke = big ? 6 : 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const frac = total > 0 ? remaining / (total * 1000) : 0;
  const secs = Math.ceil(remaining / 1000);
  const low = secs <= 5;
  return (
    <div className={`timer${big ? ' timer--big' : ''}${low ? ' timer--low' : ''}`} role="timer" aria-label={`${secs} segundos`}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--line)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={low ? 'var(--bad)' : 'var(--pine-700)'}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - frac)}
        />
      </svg>
      <span className="timer__label" aria-hidden="true">
        {secs}
      </span>
    </div>
  );
}

// ——— Diálogo ———

export function Dialog({
  title,
  body,
  confirmLabel,
  cancelLabel = 'Cancelar',
  danger,
  onConfirm,
  onCancel,
}: {
  title: string;
  body?: string;
  confirmLabel: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const confirmRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    confirmRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);
  return (
    <div className="scrim" onClick={onCancel}>
      <div
        className="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="dialog-title" className="h3">
          {title}
        </h2>
        {body && <p className="body muted mt-8">{body}</p>}
        <div className="dialog__actions">
          <button ref={confirmRef} className={`btn btn--block ${danger ? 'btn--wine' : 'btn--primary'}`} onClick={onConfirm}>
            {confirmLabel}
          </button>
          <button className="btn btn--block btn--secondary" onClick={onCancel}>
            {cancelLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Diálogo global de «¿salir de la partida?». */
export function LeaveDialog() {
  const { pendingLeave, confirmLeave, cancelLeave } = useRouter();
  if (!pendingLeave) return null;
  return (
    <Dialog
      title={pendingLeave.title}
      body={pendingLeave.body}
      confirmLabel="Salir"
      cancelLabel="Seguir jugando"
      danger
      onConfirm={confirmLeave}
      onCancel={cancelLeave}
    />
  );
}

// ——— Avisos ———

export function Toasts() {
  const { toasts, dismissToast } = useStore();
  useEffect(() => {
    if (toasts.length === 0) return;
    const latest = toasts[toasts.length - 1];
    const t = window.setTimeout(() => dismissToast(latest.id), latest.kind === 'error' ? 6000 : 3800);
    return () => window.clearTimeout(t);
  }, [toasts, dismissToast]);
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast${t.kind === 'error' ? ' toast--error' : ''}`} role="status">
          <span className="toast__mark">{t.kind === 'achievement' ? <StarMark size={26} /> : <StarMark size={20} />}</span>
          <span>
            <span className="toast__title">
              {t.kind === 'achievement' ? `Logro desbloqueado: ${t.title}` : t.title}
            </span>
            {t.body && <span className="toast__body" style={{ display: 'block' }}>{t.body}</span>}
          </span>
          <button className="icon-btn icon-btn--on-dark" aria-label="Cerrar aviso" onClick={() => dismissToast(t.id)}>
            <IconClose size={18} />
          </button>
        </div>
      ))}
    </div>
  );
}

// ——— Cargando y errores ———

export function LoadingView({ label = 'Cargando…' }: { label?: string }) {
  return (
    <div className="loading" role="status">
      <div>
        <div className="spinner" />
        {label}
      </div>
    </div>
  );
}

export class ErrorBoundary extends Component<{ children: ReactNode; onReset: () => void }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error en pantalla', error, info.componentStack);
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="screen screen--plain wrap" style={{ paddingTop: 'calc(var(--safe-top) + 64px)' }}>
        <StarMark size={36} className="muted" />
        <h1 className="h2 mt-16">Esta pantalla no se pudo abrir</h1>
        <p className="body muted mt-12">
          Ocurrió un error inesperado. Tu progreso guardado no se ha perdido. Puedes intentarlo de nuevo o volver al inicio.
        </p>
        <div className="stack mt-24" style={{ ['--gap' as string]: '10px' }}>
          <button className="btn btn--primary btn--block" onClick={() => this.setState({ error: null })}>
            Intentar de nuevo
          </button>
          <button
            className="btn btn--secondary btn--block"
            onClick={() => {
              this.setState({ error: null });
              this.props.onReset();
            }}
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }
}

// ——— Pantalla de resultados común ———

export function ResultView({
  title,
  score,
  max,
  summary,
  children,
  onReplay,
  replayLabel = 'Jugar de nuevo',
  onExit,
  exitLabel = 'Volver a juegos',
}: {
  title: string;
  score: number;
  max?: number;
  summary: string;
  children?: ReactNode;
  onReplay: () => void;
  replayLabel?: string;
  onExit: () => void;
  exitLabel?: string;
}) {
  return (
    <div className="result">
      <div className="result__hero">
        <StarMark size={34} className="result__star" />
        <p className="result__title">{title}</p>
        <p className="result__score">
          {score}
          {max !== undefined && <span className="result__max"> / {max}</span>}
          <span className="result__unit"> puntos</span>
        </p>
        <p className="result__summary">{summary}</p>
      </div>
      <div className="wrap mt-24">
        {children}
        <div className="stack mt-24" style={{ ['--gap' as string]: '10px' }}>
          <button className="btn btn--primary btn--block" onClick={onReplay}>
            {replayLabel}
          </button>
          <button className="btn btn--secondary btn--block" onClick={onExit}>
            {exitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Mensaje de ánimo según el porcentaje logrado. Celebra el aprendizaje, no solo la puntuación. */
export function encouragement(ratio: number): string {
  if (ratio >= 0.9) return 'Conoces muy bien la historia. ¡Compártela con alguien!';
  if (ratio >= 0.65) return 'Muy bien. Revisa las explicaciones para afinar los detalles.';
  if (ratio >= 0.4) return 'Buen camino. Cada respuesta te deja algo nuevo.';
  return 'Lo importante es lo que aprendiste. Vuelve a intentarlo cuando quieras.';
}
