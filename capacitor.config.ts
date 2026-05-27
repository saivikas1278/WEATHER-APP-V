import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Unique reverse-domain app identifier — used by Play Store & App Store
  appId: 'com.skyglass.weather',
  appName: 'SkyGlass Weather',

  // Points to your Vite production build output
  webDir: 'dist',

  // ── Plugin Configuration ─────────────────────────────────────────────────
  plugins: {
    SplashScreen: {
      launchShowDuration: 1800,
      launchAutoHide: true,
      backgroundColor: '#0f172a',       // Deep slate — matches our gradient
      androidSplashResourceName: 'splash',
      showSpinner: false,
      iosSpinnerStyle: 'small',
      spinnerColor: '#ffffff',
    },
    StatusBar: {
      style: 'Dark',                    // Light text on dark background
      backgroundColor: '#0f172a',
      overlaysWebView: true,            // Status bar blends with gradient
    },
  },

  // ── Android Config ───────────────────────────────────────────────────────
  android: {
    allowMixedContent: false,           // Force HTTPS only (required for OWM API)
    backgroundColor: '#0f172a',
    buildOptions: {
      keystorePath: undefined,          // Set this when building for Play Store
      keystoreAlias: undefined,
    },
  },

  // ── iOS Config ───────────────────────────────────────────────────────────
  ios: {
    contentInset: 'always',
    backgroundColor: '#0f172a',
    scrollEnabled: false,               // App handles its own scroll internally
  },

  // ── Server (dev live-reload via USB — optional) ──────────────────────────
  // Uncomment the block below to point the native app at your local dev server
  // while developing (live reload on device without rebuilding each time):
  //
  // server: {
  //   url: 'http://192.168.x.x:5173',  // Replace with your machine's local IP
  //   cleartext: true,
  // },
};

export default config;
