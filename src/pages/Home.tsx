
/**
 * Página principal (interna)
 * - Carga 2000 registros via useApi.getUsers.
 * - Muestra cabecera y la tabla con filtros/paginación.
 */
import React from 'react'
import Header from '@/components/Header'
import DataTable from '@/components/DataTable'
import { useApi } from '@/hooks/useApi'
import { useTranslation } from 'react-i18next'

const Home: React.FC = () => {
  const { getUsers } = useApi()
  const { t } = useTranslation()
  const [data, setData] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let mounted = true
    setLoading(true)
    getUsers()
      .then(rows => { if (mounted) setData(rows) })
      .catch(() => setError('Failed to load data'))
      .finally(() => setLoading(false))
    return () => { mounted = false }
  }, [getUsers])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-4">
          <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{t('home.title')}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('home.subtitle')}</p>
        </div>
        {loading && <div className="card">Cargando...</div>}
        {error && <div className="card text-red-500">{error}</div>}
        {!loading && !error && <DataTable data={data} />}
      </main>
    </div>
  )
}

export default Home
