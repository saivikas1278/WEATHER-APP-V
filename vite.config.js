import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const repoName = process.env.GITHUB_REPOSITORY ? process.env.GITHUB_REPOSITORY.split('/')[1] : '';
const base = isGithubActions ? `/${repoName}/` : '/';

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),

    // Tailwind CSS v4 — native Vite plugin (replaces postcss integration)
    tailwindcss(),

    VitePWA({
      // ── Registration ─────────────────────────────────────────────────────────
      registerType: 'autoUpdate',
      injectRegister: false,

      // ── Static assets included alongside hashed build files ──────────────────
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'pwa-192.png', 'pwa-512.png'],

      // ── Web App Manifest ─────────────────────────────────────────────────────
      manifest: {
        name: 'SkyGlass Weather',
        short_name: 'LiveWeather',
        description: 'Real-time weather with a beautiful glassmorphism design. Check current conditions, hourly, and 5-day forecasts instantly.',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone',
        orientation: 'portrait',
        scope: base,
        start_url: base,
        id: base,
        icons: [
          {
            src: 'pwa-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: 'apple-touch-icon.png',
            sizes: '180x180',
            type: 'image/png',
          },
        ],
      },

      // ── Workbox Service Worker Configuration ─────────────────────────────────
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff2,ico,png}'],
        runtimeCaching: [
          // OpenWeatherMap API — NetworkFirst with Cache Fallback
          {
            urlPattern: /^https:\/\/api\.openweathermap\.org\//,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'owm-api-cache',
              networkTimeoutSeconds: 8,
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 2,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          // Google Fonts stylesheets
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\//,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: { maxEntries: 5, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          // Google Fonts webfonts (binary files — CacheFirst)
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\//,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },

      devOptions: {
        enabled: true,
        type: 'module',
      },
    }),
  ],
});
