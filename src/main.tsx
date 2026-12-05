import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/figtree/index.css';
import './styles/global.css';
import './styles/screens.css';
import App from './App';

const root = document.getElementById('root');
if (!root) throw new Error('No se encontró el contenedor de la app');

// En la versión web, un service worker permite jugar sin conexión. En Android/iOS no hace falta.
if ('serviceWorker' in navigator && location.protocol === 'https:' && !('Capacitor' in window && (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.())) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => undefined);
  });
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
