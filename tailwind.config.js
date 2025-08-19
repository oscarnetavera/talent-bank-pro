
/**
 * Configuración de TailwindCSS.
 * - Modo oscuro por clase (usa 'dark' en <html>).
 * - Purga estilos escaneando archivos TS/TSX/HTML.
 */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: '#2563eb' } },
      boxShadow: { soft: '0 8px 30px rgba(0,0,0,0.06)' },
      borderRadius: { '2xl': '1rem' }
    }
  },
  plugins: []
}
