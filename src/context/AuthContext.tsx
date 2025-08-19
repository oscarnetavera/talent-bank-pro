/**
 * Contexto de Autenticación
 * 
 *  Descripción:
 * - Proporciona un sistema básico de autenticación basado en tokens falsos (mock).
 * - Permite iniciar sesión en dos modos:
 *    1. **Modo libre** → acepta cualquier combinación de usuario/contraseña.
 *    2. **Modo demo** → requiere credenciales fijas (email: demo@demo.com, password: 123456).
 * - Administra el estado del token en memoria y en `localStorage` si el usuario marca "Recordar".
 * - Expone funciones `login` y `logout` accesibles en toda la app mediante el hook `useAuth`.
 * 
 *  Funcionalidades:
 * 1. **Estado del token**:
 *    - Se inicializa leyendo `localStorage` (persistencia entre recargas).
 *    - Se actualiza al iniciar/cerrar sesión.
 * 
 * 2. **Login**:
 *    - Si `demoMode` es `true`, solo valida credenciales fijas.
 *    - Si `demoMode` es `false`, cualquier usuario/contraseña es válido.
 *    - Guarda el token en memoria y, si corresponde, en `localStorage`.
 * 
 * 3. **Logout**:
 *    - Limpia el token de memoria y de `localStorage`.
 * 
 * 4. **Hook personalizado `useAuth`**:
 *    - Permite acceder al contexto.
 *    - Si se intenta usar fuera de `<AuthProvider>`, lanza un error.
 * 
 *  Tipos:
 * - `AuthContextValue`:
 *    - `token: string | null` → Token actual del usuario.
 *    - `login(...)` → Función para iniciar sesión.
 *    - `logout()` → Función para cerrar sesión.
 */

import React, { createContext, useContext, useMemo, useState } from 'react'

/**
 * Definición del tipo de valor del contexto
 */
type AuthContextValue = {
  token: string | null
  login: (
    email: string, 
    password: string, 
    remember?: boolean, 
    demoMode?: boolean
  ) => Promise<void>
  logout: () => void
}

/**
 * Creación del contexto
 */
const AuthContext = createContext<AuthContextValue | undefined>(undefined)

/**
 * Proveedor de autenticación
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Estado del token → inicializado desde localStorage (si existe)
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem('token') || null
  )

  /**
   * Inicia sesión
   * - Modo demo: requiere credenciales fijas.
   * - Modo libre: acepta cualquier usuario/contraseña.
   * - Opción `remember`: guarda el token en localStorage.
   */
  const login = async (
    email: string, 
    password: string, 
    remember?: boolean, 
    demoMode?: boolean
  ) => {
    if (demoMode) {
      // Validación estricta para modo demo
      if (email === 'demo@demo.com' && password === '123456') {
        const fake = 'fake-token-demo'
        setToken(fake)
        if (remember) localStorage.setItem('token', fake)
        return
      }
      // Error si credenciales no coinciden
      throw new Error('INVALID_CREDENTIALS')
    }

    // Modo libre → cualquier credencial es válida
    const fake = 'fake-token-user'
    setToken(fake)
    if (remember) localStorage.setItem('token', fake)
  }

  /**
   * Cierra sesión
   * - Limpia el token en memoria y localStorage.
   */
  const logout = () => {
    setToken(null)
    localStorage.removeItem('token')
  }

  /**
   * Valor memoizado para evitar renders innecesarios
   */
  const value = useMemo(() => ({ token, login, logout }), [token])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * Hook para usar el contexto en cualquier componente
 */
export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
