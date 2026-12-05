import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.navidadcatolica.belen',
  appName: 'Belén',
  webDir: 'dist',
  backgroundColor: '#1E3B30',
  android: {
    backgroundColor: '#1E3B30',
  },
  ios: {
    backgroundColor: '#1E3B30',
    contentInset: 'never',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 600,
      launchAutoHide: false,
      backgroundColor: '#1E3B30',
      showSpinner: false,
      androidScaleType: 'CENTER_INSIDE',
    },
    SystemBars: {
      insetsHandling: 'native',
      initialViewportFitValueHint: 'cover',
      style: 'DARK',
    },
  },
};

export default config;
