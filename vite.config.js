// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';   // ✅ correct import

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({   // ✅ use VitePWA, not definePWA
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt', 'icons/apple-touch-icon.png'],
      manifest: {
        name: 'Tulasi Dhan',
        short_name: 'TulasiDhan',
        description: '🌿 Tulasi Dhan — Helping you track the way your money flows, with peace of mind.',
        theme_color: '#1d4ed8',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/?utm_source=pwa',
        icons: [
          {
            src: 'icons/pwa-192x192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: 'icons/pwa-512x512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },

      navigateFallback: 'index.html',

      devOptions: {
        enabled: true,
      },

      injectRegister: 'auto'
    }),
  ],
});
