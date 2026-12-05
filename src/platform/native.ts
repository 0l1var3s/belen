import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { SplashScreen } from '@capacitor/splash-screen';
import { App } from '@capacitor/app';

/** Adaptadores de plataforma: en Android/iOS usan plugins nativos; en el navegador, APIs web. */

export const isNative = Capacitor.isNativePlatform();

// ——— Almacenamiento ———

// En el navegador, si el almacenamiento local no está disponible (modo privado estricto,
// páginas incrustadas), se usa memoria: la app funciona igual durante la sesión.
const memory = new Map<string, string>();
function webStorage(): Storage | null {
  try {
    const s = window.localStorage;
    const probe = '__belen_probe__';
    s.setItem(probe, '1');
    s.removeItem(probe);
    return s;
  } catch {
    return null;
  }
}
const web = isNative ? null : webStorage();

export async function readValue(key: string): Promise<string | null> {
  if (isNative) {
    const { value } = await Preferences.get({ key });
    return value;
  }
  return web ? web.getItem(key) : (memory.get(key) ?? null);
}

export async function writeValue(key: string, value: string): Promise<void> {
  if (isNative) {
    await Preferences.set({ key, value });
    return;
  }
  if (web) web.setItem(key, value);
  else memory.set(key, value);
}

export async function removeValue(key: string): Promise<void> {
  if (isNative) {
    await Preferences.remove({ key });
    return;
  }
  if (web) web.removeItem(key);
  else memory.delete(key);
}

// ——— Vibración ———

let hapticsEnabled = true;
export function setHapticsEnabled(on: boolean) {
  hapticsEnabled = on;
}

export function hapticTap() {
  if (!hapticsEnabled || !isNative) return;
  Haptics.impact({ style: ImpactStyle.Light }).catch(() => undefined);
}

export function hapticResult(correct: boolean) {
  if (!hapticsEnabled) return;
  if (isNative) {
    Haptics.notification({ type: correct ? NotificationType.Success : NotificationType.Warning }).catch(() => undefined);
  } else if ('vibrate' in navigator) {
    try {
      navigator.vibrate(correct ? 18 : [30, 40, 30]);
    } catch {
      /* algunos navegadores bloquean la vibración */
    }
  }
}

// ——— Arranque nativo ———

export async function prepareNativeShell(onBack: () => boolean) {
  if (!isNative) return;
  App.addListener('backButton', () => {
    const handled = onBack();
    if (!handled) App.minimizeApp().catch(() => App.exitApp());
  });
}

export async function hideNativeSplash() {
  if (!isNative) return;
  try {
    await SplashScreen.hide({ fadeOutDuration: 250 });
  } catch {
    /* sin splash nativo */
  }
}

/** Iconos claros sobre fondo oscuro (verde pino) o iconos oscuros sobre fondo claro. */
let lastBars: boolean | null = null;
export function setDarkBars(dark: boolean) {
  if (!isNative || lastBars === dark) return;
  lastBars = dark;
  SystemBars.setStyle({ style: dark ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => undefined);
}
