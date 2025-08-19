/**
 * Componente DataTable
 * 
 *  Descripción:
 * - Renderiza una tabla de datos con filtros dinámicos, traducciones y paginación controlada.
 * 
 *  Funcionalidades:
 * 1. **Filtros**:
 *    - Por nombre (texto).
 *    - Por género (select con opciones únicas).
 *    - Por país (select con opciones únicas).
 *    - Botón "Limpiar filtros" que restablece todos los criterios y vuelve a la página 1.
 * 
 * 2. **Paginación**:
 *    - Control de página actual.
 *    - Selección del tamaño de página (10, 20, 50, 100).
 *    - Navegación entre primera, anterior, siguiente y última página.
 * 
 * 3. **Traducciones dinámicas**:
 *    - Usa `react-i18next` para traducir:
 *       - Etiquetas de la interfaz.
 *       - Valores de género.
 *       - Países.
 * 
 * 4. **Optimización con useMemo**:
 *    - Cálculo de géneros y países únicos.
 *    - Aplicación de filtros.
 *    - Cálculo del "slice" de datos según la página actual y el tamaño de página.
 * 
 *  Props:
 * - `data: UserRow[]` → Lista de usuarios a mostrar en la tabla.
 */

import React, { useMemo, useState } from 'react'
import type { UserRow } from '@/hooks/useApi'
import { useTranslation } from 'react-i18next'

/*
 * Función auxiliar para obtener valores únicos de un array, eliminando nulos o undefined.
 */ 
const unique = (arr: (string | undefined | null)[]) => 
  Array.from(new Set(arr.filter(Boolean))) as string[]

type Props = { data: UserRow[] }

const DataTable: React.FC<Props> = ({ data }) => {
  /*
   * Hook de traducción
   */
  const { t } = useTranslation();

  /*
   * Estados locales de filtros y paginación
   */

  /*
   * Filtro por texto (nombre)
   */
  const [q, setQ] = useState('');

  /**
   * Filtro por género
   */
  const [gender, setGender] = useState('');

  /**
   * Filtro por país
   */
  const [nat, setNat] = useState('');

  /**
   * Página actual
   */
  const [page, setPage] = useState(1);

  /**
   * Tamaño de página
   */
  const [pageSize, setPageSize] = useState(20);

 /**
  *  Obtención de géneros y países únicos (solo se recalcula cuando cambia `data`)
  */
  const genders = useMemo(() => unique(data.map(d => d.gender)), [data])
  const countries = useMemo(() => unique(data.map(d => d.country)), [data])

  /**
   * Aplicación de filtros
   */
  const filtered = useMemo(() => {
    let out = data
    if (q) out = out.filter(d => d.name.toLowerCase().includes(q.toLowerCase()))
    if (gender) out = out.filter(d => d.gender === gender)
    if (nat) out = out.filter(d => d.country === nat)
    return out
  }, [data, q, gender, nat])

  /**
   * Cálculo de páginas
   */
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, totalPages)

  /**
   * Datos visibles en la página actual
   */
  const slice = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, currentPage, pageSize])

  /**
   * Limpia filtros y vuelve a la primera página
   */
  const clearFilters = () => { 
    setQ(''); 
    setGender(''); 
    setNat(''); 
    setPage(1) 
  }

  /**
   * Traducciones específicas
   */
  const { t: tt } = useTranslation()
  const translateGender = (g: string) => tt(`gender.${g}`, g)
  const translateCountry = (c: string) => tt(`countries.${c}`, c)

  return (
    <div className="space-y-4">
      {/* Panel de filtros */}
      <div className="card">
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-end">
          
          {/* Filtro por nombre */}
          <div>
            <label className="label">{t('home.search')}</label>
            <input 
              className="input" 
              value={q} 
              onChange={e => setQ(e.target.value)} 
              placeholder="Jane Doe" 
            />
          </div>

          {/* Filtro por género */}
          <div>
            <label className="label">{t('home.gender')}</label>
            <select 
              className="input" 
              value={gender} 
              onChange={e => setGender(e.target.value)}
            >
              <option value="">--</option>
              {genders.map(g => 
                <option key={g} value={g}>{translateGender(g)}</option>
              )}
            </select>
          </div>

          {/* Filtro por país */}
          <div>
            <label className="label">{t('home.nationality')}</label>
            <select 
              className="input" 
              value={nat} 
              onChange={e => setNat(e.target.value)}
            >
              <option value="">--</option>
              {countries.map(c => 
                <option key={c} value={c}>{translateCountry(c)}</option>
              )}
            </select>
          </div>

          {/* Selector de tamaño de página y botón limpiar filtros */}
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="label">{t('home.pageSize')}</label>
              <select 
                className="input" 
                value={pageSize} 
                onChange={e => setPageSize(Number(e.target.value))}
              >
                {[10,20,50,100].map(n => 
                  <option key={n} value={n}>{n}</option>
                )}
              </select>
            </div>
            <button onClick={clearFilters} className="btn-outline h-10 mt-6">
              {t('home.clearFilters')}
            </button>
          </div>
        </div>
      </div>

      {/* Tabla de datos */}
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-gray-600 dark:text-gray-300">
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="py-3 pr-6">{t('home.columns.name')}</th>
              <th className="py-3 pr-6">{t('home.columns.email')}</th>
              <th className="py-3 pr-6">{t('home.columns.gender')}</th>
              <th className="py-3 pr-6">{t('home.columns.country')}</th>
            </tr>
          </thead>
          <tbody className="text-gray-900 dark:text-gray-100">
            {slice.map(row => (
              <tr 
                key={row.id} 
                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/50"
              >
                <td className="py-3 pr-6 font-medium">{row.name}</td>
                <td className="py-3 pr-6">{row.email}</td>
                <td className="py-3 pr-6 capitalize">{translateGender(row.gender)}</td>
                <td className="py-3 pr-6">{translateCountry(row.country)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Controles de paginación */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {filtered.length} items • Página {currentPage} / {totalPages}
          </div>
          <div className="flex items-center gap-2">
            <button 
              className="btn-outline" 
              onClick={() => setPage(1)} 
              disabled={currentPage===1}
            >
              ≪
            </button>
            <button 
              className="btn-outline" 
              onClick={() => setPage(p => Math.max(1, p-1))} 
              disabled={currentPage===1}
            >
              ‹
            </button>
            <span className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800">
              {currentPage}
            </span>
            <button 
              className="btn-outline" 
              onClick={() => setPage(p => Math.min(totalPages, p+1))} 
              disabled={currentPage===totalPages}
            >
              ›
            </button>
            <button 
              className="btn-outline" 
              onClick={() => setPage(totalPages)} 
              disabled={currentPage===totalPages}
            >
              ≫
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DataTable
