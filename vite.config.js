import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `vite build --mode preview` makes a copy that runs from any folder.
export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? './' : '/',
  plugins: [react()],
}))
