import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { RouterProvider, tabOf, useRouter, type Route } from './app/router';
import { ProgressProvider, useStore } from './state/store';
import { hideNativeSplash, prepareNativeShell, setDarkBars } from './platform/native';
import { ErrorBoundary, LeaveDialog, LoadingView, TabBar, Toasts } from './ui/components';
import { StarMark } from './ui/icons';
import Home from './screens/Home';
import Games from './screens/Games';
import Learn from './screens/Learn';
import ProgressScreen from './screens/ProgressScreen';
import Onboarding from './screens/Onboarding';

// Las pantallas de juego se cargan bajo demanda.
const TeachingDetail = lazy(() => import('./screens/TeachingDetail'));
const Settings = lazy(() => import('./screens/Settings'));
const About = lazy(() => import('./screens/About'));
const WhoAmI = lazy(() => import('./screens/games/WhoAmI'));
const Trivia = lazy(() => import('./screens/games/Trivia'));
const StoryOrder = lazy(() => import('./screens/games/StoryOrder'));
const CompleteVerse = lazy(() => import('./screens/games/CompleteVerse'));
const MissionBelen = lazy(() => import('./screens/group/MissionBelen'));
const QuienConoce = lazy(() => import('./screens/group/QuienConoce'));

function screenFor(route: Route) {
  switch (route.name) {
    case 'home':
      return <Home />;
    case 'games':
      return <Games />;
    case 'learn':
      return <Learn />;
    case 'progress':
      return <ProgressScreen />;
    case 'settings':
      return <Settings />;
    case 'about':
      return <About />;
    case 'teaching':
      return <TeachingDetail key={route.id} id={route.id} />;
    case 'game':
      switch (route.id) {
        case 'quien-soy':
          return <WhoAmI />;
        case 'trivia':
          return <Trivia />;
        case 'ordena':
          return <StoryOrder />;
        case 'cita':
          return <CompleteVerse />;
      }
      break;
    case 'group':
      return route.id === 'mision-belen' ? <MissionBelen /> : <QuienConoce />;
  }
  return <Home />;
}

function routeKey(route: Route): string {
  return 'id' in route ? `${route.name}/${route.id}` : route.name;
}

function Splash({ leaving }: { leaving: boolean }) {
  return (
    <div className={`splash${leaving ? ' splash--leaving' : ''}`} aria-hidden={leaving}>
      <div>
        <StarMark size={72} className="splash__mark" />
        <p className="splash__name">Belén</p>
        <p className="splash__tag">Navidad católica para jóvenes</p>
      </div>
    </div>
  );
}

function Shell() {
  const { status, progress, recovered, notify } = useStore();
  const { route, direction, navigate, handleHardwareBack } = useRouter();
  const [splash, setSplash] = useState<'on' | 'leaving' | 'off'>('on');
  const backRef = useRef(handleHardwareBack);
  backRef.current = handleHardwareBack;

  useEffect(() => {
    prepareNativeShell(() => backRef.current());
  }, []);

  useEffect(() => {
    if (status !== 'ready') return;
    hideNativeSplash();
    const t1 = window.setTimeout(() => setSplash('leaving'), 900);
    const t2 = window.setTimeout(() => setSplash('off'), 1160);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [status]);

  useEffect(() => {
    if (recovered) {
      notify({
        kind: 'error',
        title: 'No pudimos leer tu progreso anterior',
        body: 'Los datos guardados estaban dañados. Empezamos de nuevo.',
      });
    }
  }, [recovered, notify]);

  const tab = tabOf(route);

  // La barra de estado usa iconos claros sobre las pantallas verdes y oscuros sobre las claras.
  useEffect(() => {
    setDarkBars(splash !== 'off' || !progress.onboarded || route.name === 'home');
  }, [splash, progress.onboarded, route.name]);

  let content;
  if (status === 'loading') {
    content = null;
  } else if (!progress.onboarded) {
    content = <Onboarding />;
  } else {
    content = (
      <>
        <main
          key={routeKey(route)}
          className={`${tab ? 'screen' : ''} screen-enter-${direction}`}
          id="contenido"
        >
          <ErrorBoundary onReset={() => navigate({ name: 'home' })}>
            <Suspense fallback={<LoadingView />}>{screenFor(route)}</Suspense>
          </ErrorBoundary>
        </main>
        {tab && <TabBar current={tab} />}
      </>
    );
  }

  return (
    <div className="app">
      {content}
      <Toasts />
      <LeaveDialog />
      {splash !== 'off' && <Splash leaving={splash === 'leaving'} />}
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <RouterProvider>
        <Shell />
      </RouterProvider>
    </ProgressProvider>
  );
}
