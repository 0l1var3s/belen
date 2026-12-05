import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { readValue, removeValue, setHapticsEnabled, writeValue } from '../platform/native';
import {
  createProgress,
  markTeachingRead,
  migrateProgress,
  recordGame,
  registerVisit,
  setChallenge,
  setNote,
  type ChallengeStatus,
  type GameResult,
  type Progress,
  type Settings,
} from '../domain/progress';
import { unlockAchievements } from '../domain/achievements';
import { isoDay } from '../domain/liturgical';

const STORAGE_KEY = 'belen.progress.v1';

export interface Toast {
  id: number;
  kind: 'achievement' | 'info' | 'error';
  title: string;
  body?: string;
}

interface StoreValue {
  status: 'loading' | 'ready';
  progress: Progress;
  /** Se cargaron datos dañados y se reiniciaron. */
  recovered: boolean;
  toasts: Toast[];
  dismissToast: (id: number) => void;
  notify: (t: Omit<Toast, 'id'>) => void;
  finishOnboarding: (name: string) => void;
  setName: (name: string) => void;
  saveGame: (result: GameResult) => void;
  readTeaching: (id: string) => void;
  updateChallenge: (id: string, status: ChallengeStatus) => void;
  updateNote: (id: string, note: string) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  replayOnboarding: () => void;
  resetProgress: () => Promise<void>;
}

const StoreContext = createContext<StoreValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(createProgress);
  const [status, setStatus] = useState<'loading' | 'ready'>('loading');
  const [recovered, setRecovered] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);
  const saveTimer = useRef<number | undefined>(undefined);
  const saveFailedShown = useRef(false);

  const notify = useCallback((t: Omit<Toast, 'id'>) => {
    toastId.current += 1;
    const toast = { ...t, id: toastId.current };
    setToasts((list) => [...list.slice(-2), toast]);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  // Carga inicial
  useEffect(() => {
    let cancelled = false;
    (async () => {
      let loaded = createProgress();
      let wasRecovered = false;
      try {
        const raw = await readValue(STORAGE_KEY);
        if (raw) {
          try {
            loaded = migrateProgress(JSON.parse(raw));
          } catch {
            wasRecovered = true;
          }
        }
      } catch {
        wasRecovered = true;
      }
      loaded = registerVisit(loaded, isoDay(new Date()));
      loaded = unlockAchievements(loaded, new Date().toISOString()).progress;
      if (!cancelled) {
        latest.current = loaded;
        setProgress(loaded);
        setRecovered(wasRecovered);
        setStatus('ready');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Guardado con pequeña espera para agrupar cambios
  useEffect(() => {
    if (status !== 'ready') return;
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      writeValue(STORAGE_KEY, JSON.stringify(progress)).catch(() => {
        if (!saveFailedShown.current) {
          saveFailedShown.current = true;
          notify({
            kind: 'error',
            title: 'No se pudo guardar tu progreso',
            body: 'Revisa que el teléfono tenga espacio libre. Seguiremos intentándolo.',
          });
        }
      });
    }, 250);
    return () => window.clearTimeout(saveTimer.current);
  }, [progress, status, notify]);

  useEffect(() => {
    setHapticsEnabled(progress.settings.haptics);
    const root = document.documentElement;
    root.dataset.textSize = progress.settings.textSize;
    root.dataset.reduceMotion = String(progress.settings.reduceMotion);
  }, [progress.settings]);

  // Referencia al estado más reciente para calcular cambios de forma síncrona.
  const latest = useRef(progress);
  latest.current = progress;

  /** Aplica un cambio, desbloquea logros y los anuncia. */
  const apply = useCallback(
    (fn: (p: Progress) => Progress) => {
      const res = unlockAchievements(fn(latest.current), new Date().toISOString());
      latest.current = res.progress;
      setProgress(res.progress);
      for (const a of res.unlocked) notify({ kind: 'achievement', title: a.title, body: a.description });
    },
    [notify],
  );

  const value = useMemo<StoreValue>(
    () => ({
      status,
      progress,
      recovered,
      toasts,
      dismissToast,
      notify,
      finishOnboarding: (name) => apply((p) => ({ ...p, onboarded: true, name: name.trim().slice(0, 24) })),
      setName: (name) => apply((p) => ({ ...p, name: name.trim().slice(0, 24) })),
      saveGame: (result) => apply((p) => recordGame(p, result)),
      readTeaching: (id) => apply((p) => markTeachingRead(p, id)),
      updateChallenge: (id, s) => apply((p) => setChallenge(p, id, s)),
      updateNote: (id, note) => apply((p) => setNote(p, id, note)),
      updateSettings: (patch) => apply((p) => ({ ...p, settings: { ...p.settings, ...patch } })),
      replayOnboarding: () => apply((p) => ({ ...p, onboarded: false })),
      resetProgress: async () => {
        await removeValue(STORAGE_KEY).catch(() => undefined);
        const fresh = { ...registerVisit(createProgress(), isoDay(new Date())), onboarded: true };
        latest.current = fresh;
        setProgress(fresh);
      },
    }),
    [status, progress, recovered, toasts, dismissToast, notify, apply],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore debe usarse dentro de ProgressProvider');
  return ctx;
}
