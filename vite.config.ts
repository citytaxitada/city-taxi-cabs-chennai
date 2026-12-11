import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";
// @ts-ignore — JS plugin, no type declarations
import { prerenderPlugin } from "./scripts/vite-plugin-prerender.mjs";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";
// Perf Recovery Plan v2 · step 10 — continuous bundle analysis
import { visualizer } from "rollup-plugin-visualizer";


// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mcpPlugin(),
    // Minify inline JSON-LD in index.html (identical data, ~5 KB smaller shell
    // so the 45 KB perf budget holds and every prerendered page inherits it).
    {
      name: "minify-inline-jsonld",
      transformIndexHtml: {
        order: "pre" as const,
        handler: (html: string) =>
          html.replace(
            /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,
            (m, a, body, c) => {
              try { return a + JSON.stringify(JSON.parse(body)) + c; } catch { return m; }
            },
          ),
      },
    },
    mode === "development" && componentTagger(),
    // Perf (FCP/LCP): the app stylesheet stays render-blocking (making it
    // async cost CLS 1.16 — the whole document restyles after paint), but the
    // React entry module is promoted out of the critical render path. The
    // homepage ships a fully styled static hero in HTML, so the browser can
    // paint FCP/LCP from HTML + CSS alone; hydration starts on `load`.
    // Chunks are still fetched early via the modulepreload hints Vite emits,
    // so deferring execution costs no extra network round-trip.
    mode !== "development" && {
      name: "defer-entry-hydration",
      enforce: "post" as const,
      transformIndexHtml(html: string) {
        return html.replace(
          /<script type="module"([^>]*?)src="([^"]+)"([^>]*)><\/script>/,
          (_m, _pre, src) =>
            `<script>(function(){var b=function(){var s=document.createElement('script');s.type='module';s.crossOrigin='anonymous';s.src=${JSON.stringify(
              src
            )};document.body.appendChild(s);};var go=function(){('requestAnimationFrame' in window)?requestAnimationFrame(function(){setTimeout(b,0)}):b();};if(document.readyState==='complete'){go()}else{window.addEventListener('load',go,{once:true})}})();</script>`
        );
      },
    },
    mode !== "development" && prerenderPlugin(),
    // Emits dist/stats.html (gzip + brotli) on every production build.
    // Never referenced from HTML, so it adds nothing to the shipped bundle.
    mode !== "development" && visualizer({
      filename: 'dist/stats.html',
      template: 'treemap',
      gzipSize: true,
      brotliSize: true,
    }),
    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: [
        'favicon.ico',
        'apple-touch-icon-180.png',
        'city-cabs-logo-512.png',
        'city-cabs-logo-new.webp',
        'og-image.jpg'
      ],
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,webp,avif,svg,woff2}'],
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/ihgybpoknhzdaqcbaytl\.supabase\.co\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 5 // 5 minutes
              },
              networkTimeoutSeconds: 10,
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp|avif)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'images-cache',
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
              }
            }
          }
        ],
        // Disable navigateFallback to prevent offline page showing in preview
        navigateFallback: null,
        navigateFallbackDenylist: [/^\/api/, /^\/admin/, /^\/auth/, /^\/__/]
      },
      manifest: {
        name: 'City Cabs Chennai - Airport Taxi & Outstation Cabs',
        short_name: 'City Cabs',
        description: 'Book reliable taxi services in Chennai. Airport transfers, outstation cabs & local packages. Available 24/7.',
        theme_color: '#4285F4',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: '/city-cabs-logo-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/apple-touch-icon-180.png',
            sizes: '180x180',
            type: 'image/png'
          },
          {
            src: '/city-cabs-logo-64.webp',
            sizes: '64x64',
            type: 'image/webp'
          }
        ],
        categories: ['travel', 'transportation'],
        shortcuts: [
          {
            name: 'Book Airport Taxi',
            url: '/#home',
            description: 'Book a taxi for airport transfer'
          },
          {
            name: 'View Tariff',
            url: '/tariff',
            description: 'Check our cab rates'
          },
          {
            name: 'Contact Us',
            url: '/contact',
            description: 'Get in touch with us'
          }
        ]
      }
    })
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Code splitting for better performance
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React vendor
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          // All Radix UI primitives in ONE chunk — splitting them across
          // chunks created a ui-forms <-> ui-core cycle that crashed
          // production hydration ("L is not a function").
          'ui-vendor': [
            '@radix-ui/react-slot', '@radix-ui/react-tooltip', '@radix-ui/react-dialog', '@radix-ui/react-label',
            '@radix-ui/react-select', '@radix-ui/react-popover', '@radix-ui/react-checkbox',
            '@radix-ui/react-accordion', '@radix-ui/react-tabs', '@radix-ui/react-progress', '@radix-ui/react-scroll-area',
          ],
          // Form validation
          'forms': ['zod'],
          // Data fetching
          'query': ['@tanstack/react-query'],
          // Backend - loaded when needed
          'supabase': ['@supabase/supabase-js'],
          // Helmet (SEO meta) — split out so home page bundle stays lean
          'helmet': ['react-helmet'],
        },
      },
    },
    // Optimize chunk size
    chunkSizeWarningLimit: 500,
    // Use esbuild for minification (built-in, no extra dependency)
    minify: 'esbuild',
  },
}));
