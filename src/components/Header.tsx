/**
 * Componente Header
 * 
 * Descripción:
 * - Cabecera profesional y responsive que incluye:
 *   - Marca/logo.
 *   - Selector de idioma (i18n con `react-i18next`).
 *   - Interruptor de tema (modo claro/oscuro con persistencia en `localStorage`).
 *   - Botón de logout.
 * - Usa transparencias y estilos "sticky" para mantenerse fijo en la parte superior.
 * 
 * Funcionalidades:
 * 1. **Selector de idioma**:
 *    - Cambia el idioma de la aplicación usando `i18n.changeLanguage`.
 *    - Guarda la preferencia en `localStorage`.
 * 
 * 2. **Interruptor de tema**:
 *    - Alterna entre modo "dark" y "light".
 *    - Aplica la clase `dark` al elemento `<html>`.
 *    - Guarda la preferencia en `localStorage`.
 *    - Por defecto, detecta el tema del sistema operativo (dark/light).
 * 
 * 3. **Logout**:
 *    - Llama a la función `logout()` desde el contexto de autenticación.
 * 
 * 4. **Responsive y accesible**:
 *    - Diseñado con `flex` y `gap` para buena adaptación en pantallas pequeñas.
 *    - Usa `backdrop-blur` y `bg-white/80` para dar un efecto translúcido.
 */

import React from 'react'
import { useAuth } from '@/context/AuthContext'
import { useTranslation } from 'react-i18next'

const Header: React.FC = () => {
  /**
   * Hook de autenticación
   */
  const { logout } = useAuth()

  /**
   * Traducción e internacionalización
   */
  const { i18n, t } = useTranslation()

  /**
   * Alterna el tema claro/oscuro
   * - Cambia la clase `dark` en el elemento raíz <html>.
   * - Guarda la preferencia en localStorage.
   */
  const toggleTheme = () => {
    const html = document.documentElement
    const isDark = html.classList.toggle('dark')
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }

  /**
   * Cambia el idioma seleccionado
   * - Actualiza el idioma en i18n.
   * - Persiste la selección en localStorage.
   */
  const onChangeLng = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lng = e.target.value
    i18n.changeLanguage(lng)
    localStorage.setItem('lng', lng)
  }

  /**
   * Efecto inicial:
   * - Recupera el tema guardado en localStorage.
   * - Si no existe, toma la preferencia del sistema operativo.
   */
  React.useEffect(() => {
    const saved = localStorage.getItem('theme') 
      || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    
    if (saved === 'dark') document.documentElement.classList.add('dark')
  }, [])

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">

        {/* Marca / Logo */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-brand text-white grid place-items-center font-bold">
            TB
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {t('appName')}
          </div>
        </div>

        {/* Acciones (idioma, tema, logout) */}
        <div className="flex items-center gap-2">
          {/* Selector de idioma */}
          <select 
            className="input h-9 w-36" 
            defaultValue={i18n.language} 
            onChange={onChangeLng}
          >
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>

          {/* Botón cambiar tema */}
          <button 
            className="btn-outline h-9" 
            onClick={toggleTheme}
          >
            🌗
          </button>

          {/* Botón logout */}
          <button 
            className="btn-primary h-9" 
            onClick={logout}
          >
            {t('header.logout')}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
