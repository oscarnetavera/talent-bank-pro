
/**
 * Pantalla de Login
 * - Modo libre o demo opcional (checkbox) + botón "Rellenar demo".
 * - Diseño profesional y accesible.
 */
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/context/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'

const Login: React.FC = () => {
  const { t } = useTranslation()
  const { login } = useAuth()
  const nav = useNavigate()
  const location = useLocation() as any

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [demoMode, setDemoMode] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const fillDemo = () => { setEmail('demo@demo.com'); setPassword('123456'); setDemoMode(true) }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null); setLoading(true)
    try {
      await login(email, password, remember, demoMode)
      const to = location?.state?.from?.pathname || '/'
      nav(to, { replace: true })
    } catch (err) {
      setError(t('login.error'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-sky-50 to-white dark:from-gray-950 dark:to-gray-900 px-4">
      <div className="w-full max-w-md card">
        <div className="mb-6 text-center">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-brand text-white grid place-items-center text-xl font-bold">TB</div>
          <h1 className="text-2xl font-semibold mt-3 text-gray-900 dark:text-gray-100">{t('login.title')}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('login.hint')}</p>
        </div>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="label">{t('login.email')}</label>
            <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="label">{t('login.password')}</label>
            <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
              {t('login.remember')}
            </label>
            {error && <span className="text-sm text-red-500">{error}</span>}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <input type="checkbox" checked={demoMode} onChange={e => setDemoMode(e.target.checked)} />
              {t('login.demo')}
            </label>
            <button type="button" className="btn-outline" onClick={fillDemo}>{t('login.fillDemo')}</button>
          </div>

          <button type="submit" className="btn-primary w-full h-11" disabled={loading}>
            {loading ? '...' : t('login.submit')}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
