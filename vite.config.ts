
/**
 * Configuración de Vite para proyecto React + TS.
 * - Define alias '@' → 'src' para imports limpios.
 * - Fija el puerto de desarrollo (5173).
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: { port: 5173 },
})
