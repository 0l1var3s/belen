import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

/**
 * Router mínimo basado en el hash de la URL. Funciona igual en el navegador y dentro de
 * Capacitor, y se integra con el botón «atrás» de Android y del navegador.
 */

export type Route =
  | { name: 'home' }
  | { name: 'games' }
  | { name: 'learn' }
  | { name: 'progress' }
  | { name: 'settings' }
  | { name: 'about' }
  | { name: 'teaching'; id: string }
  | { name: 'game'; id: 'quien-soy' | 'trivia' | 'ordena' | 'cita' }
  | { name: 'group'; id: 'mision-belen' | 'quien-conoce' };

export type TabName = 'home' | 'games' | 'learn' | 'progress';

const GAME_IDS = ['quien-soy', 'trivia', 'ordena', 'cita'] as const;
const GROUP_IDS = ['mision-belen', 'quien-conoce'] as const;

export function routeToHash(r: Route): string {
  switch (r.name) {
    case 'home':
      return '#/';
    case 'games':
      return '#/juegos';
    case 'learn':
      return '#/aprende';
    case 'progress':
      return '#/progreso';
    case 'settings':
      return '#/ajustes';
    case 'about':
      return '#/acerca';
    case 'teaching':
      return `#/aprende/${r.id}`;
    case 'game':
      return `#/juegos/${r.id}`;
    case 'group':
      return `#/grupo/${r.id}`;
  }
}

export function hashToRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [a, b] = parts;
  if (!a) return { name: 'home' };
  if (a === 'juegos' && !b) return { name: 'games' };
  if (a === 'juegos' && (GAME_IDS as readonly string[]).includes(b)) return { name: 'game', id: b as (typeof GAME_IDS)[number] };
  if (a === 'grupo' && (GROUP_IDS as readonly string[]).includes(b)) return { name: 'group', id: b as (typeof GROUP_IDS)[number] };
  if (a === 'aprende' && !b) return { name: 'learn' };
  if (a === 'aprende' && b) return { name: 'teaching', id: b };
  if (a === 'progreso') return { name: 'progress' };
  if (a === 'ajustes') return { name: 'settings' };
  if (a === 'acerca') return { name: 'about' };
  return { name: 'home' };
}

export function tabOf(r: Route): TabName | null {
  if (r.name === 'home' || r.name === 'games' || r.name === 'learn' || r.name === 'progress') return r.name;
  return null;
}

/** Pantalla «padre» a la que vuelve el botón atrás si no hay historial. */
function parentOf(r: Route): Route | null {
  switch (r.name) {
    case 'home':
      return null;
    case 'teaching':
      return { name: 'learn' };
    case 'game':
    case 'group':
      return { name: 'games' };
    case 'about':
      return { name: 'settings' };
    default:
      return { name: 'home' };
  }
}

/** Una pantalla con trabajo sin guardar (p. ej. una partida) puede bloquear la salida. */
export type LeaveGuard = () => { title: string; body: string } | null;

interface RouterValue {
  route: Route;
  /** Dirección de la última navegación, para animar la transición. */
  direction: 'forward' | 'back' | 'tab';
  navigate: (r: Route, opts?: { replace?: boolean }) => void;
  back: () => void;
  setGuard: (g: LeaveGuard | null) => void;
  pendingLeave: { title: string; body: string } | null;
  confirmLeave: () => void;
  cancelLeave: () => void;
  /** Para el botón atrás de Android: devuelve false si ya estamos en el inicio. */
  handleHardwareBack: () => boolean;
}

const RouterContext = createContext<RouterValue | null>(null);

/**
 * Algunos visores web (marcos aislados) no permiten modificar el historial.
 * En ese caso la navegación funciona en memoria y «atrás» vuelve a la pantalla padre.
 */
let historyAvailable = (() => {
  try {
    window.history.replaceState(window.history.state, '', window.location.href);
    return true;
  } catch {
    return false;
  }
})();

function setHash(hash: string, mode: 'push' | 'replace'): boolean {
  if (!historyAvailable) return false;
  try {
    if (mode === 'push') window.history.pushState(null, '', hash);
    else window.history.replaceState(null, '', hash);
    return true;
  } catch {
    historyAvailable = false;
    return false;
  }
}

function initialRoute(): Route {
  try {
    return hashToRoute(window.location.hash);
  } catch {
    return { name: 'home' };
  }
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(initialRoute);
  const [direction, setDirection] = useState<'forward' | 'back' | 'tab'>('tab');
  const [pendingLeave, setPendingLeave] = useState<{ title: string; body: string } | null>(null);
  const guard = useRef<LeaveGuard | null>(null);
  const depth = useRef(0);
  const pendingAction = useRef<(() => void) | null>(null);
  const skipNextPop = useRef(false);
  const routeRef = useRef(route);
  routeRef.current = route;

  useEffect(() => {
    const onPop = () => {
      const next = hashToRoute(window.location.hash);
      if (skipNextPop.current) {
        skipNextPop.current = false;
        setDirection('back');
        setRoute(next);
        return;
      }
      const block = guard.current?.();
      if (block) {
        // Volver a poner la pantalla actual y preguntar.
        setHash(routeToHash(routeRef.current), 'push');
        pendingAction.current = () => {
          guard.current = null;
          skipNextPop.current = true;
          depth.current = Math.max(0, depth.current - 1);
          window.history.back();
        };
        setPendingLeave(block);
        return;
      }
      depth.current = Math.max(0, depth.current - 1);
      setDirection('back');
      setRoute(next);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const doNavigate = useCallback((r: Route, replace?: boolean) => {
    const hash = routeToHash(r);
    const fromTab = tabOf(routeRef.current);
    const toTab = tabOf(r);
    setDirection(fromTab && toTab ? 'tab' : 'forward');
    if (replace || (fromTab && toTab)) {
      setHash(hash, 'replace');
    } else if (setHash(hash, 'push')) {
      depth.current += 1;
    }
    guard.current = null;
    setRoute(r);
    window.scrollTo(0, 0);
  }, []);

  const navigate = useCallback(
    (r: Route, opts?: { replace?: boolean }) => {
      const block = guard.current?.();
      if (block) {
        pendingAction.current = () => doNavigate(r, opts?.replace);
        setPendingLeave(block);
        return;
      }
      doNavigate(r, opts?.replace);
    },
    [doNavigate],
  );

  const back = useCallback(() => {
    const go = () => {
      guard.current = null;
      if (depth.current > 0 && historyAvailable) {
        skipNextPop.current = true;
        depth.current -= 1;
        window.history.back();
      } else {
        const parent = parentOf(routeRef.current) ?? { name: 'home' };
        setDirection('back');
        setHash(routeToHash(parent), 'replace');
        setRoute(parent);
      }
    };
    const block = guard.current?.();
    if (block) {
      pendingAction.current = go;
      setPendingLeave(block);
      return;
    }
    go();
  }, []);

  const handleHardwareBack = useCallback(() => {
    if (pendingLeave) {
      setPendingLeave(null);
      pendingAction.current = null;
      return true;
    }
    if (routeRef.current.name === 'home') return false;
    if (tabOf(routeRef.current)) {
      doNavigate({ name: 'home' });
      return true;
    }
    back();
    return true;
  }, [back, doNavigate, pendingLeave]);

  const value = useMemo<RouterValue>(
    () => ({
      route,
      direction,
      navigate,
      back,
      setGuard: (g) => {
        guard.current = g;
      },
      pendingLeave,
      confirmLeave: () => {
        const action = pendingAction.current;
        pendingAction.current = null;
        setPendingLeave(null);
        action?.();
      },
      cancelLeave: () => {
        pendingAction.current = null;
        setPendingLeave(null);
      },
      handleHardwareBack,
    }),
    [route, direction, navigate, back, pendingLeave, handleHardwareBack],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter debe usarse dentro de RouterProvider');
  return ctx;
}

/** Registra un guardián de salida mientras `active` sea verdadero. */
export function useLeaveGuard(active: boolean, message = { title: '¿Salir de la partida?', body: 'Se perderá el avance de esta partida.' }) {
  const { setGuard } = useRouter();
  const msgRef = useRef(message);
  msgRef.current = message;
  useEffect(() => {
    if (!active) {
      setGuard(null);
      return;
    }
    setGuard(() => msgRef.current);
    return () => setGuard(null);
  }, [active, setGuard]);
}
