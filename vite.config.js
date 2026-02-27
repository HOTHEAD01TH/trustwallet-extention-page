import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
  define: {
    global: 'globalThis',
    'process.browser': true,
    'process.version': JSON.stringify('v18.0.0'),
    'process.env': {},
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis',
        'process.browser': 'true',
        'process.version': JSON.stringify('v18.0.0'),
      },
    },
  },
})
