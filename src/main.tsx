
/**
 * Punto de entrada de la aplicación.
 * - Inyecta i18n, estilos, enrutador y contexto de autenticación.
 * - Recupera el modo oscuro si fue guardado.
 */
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import '@/services/i18n'
import '@/styles.css'
import { AuthProvider } from '@/context/AuthContext'

const saved = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
if (saved === 'dark') document.documentElement.classList.add('dark')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
