import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  // GitHub Pages hosts this project below the repository-name path.
  base: command === 'build' ? '/-Prottasha-and-Jahid-s-wedding-invitition/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
    watch: {
      ignored: ['**/public/images/**', '**/*.mp4'],
    },
  },
}))
