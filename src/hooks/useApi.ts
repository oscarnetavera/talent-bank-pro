/**
 * Hook de servicios (API)
 * 
 *  Descripción:
 * - Proporciona funciones para interactuar con una API externa.
 * - Fuente de datos: [DummyJSON Users](https://dummyjson.com/users).
 * - Descarga todos los usuarios disponibles (208 en total) y replica los datos
 *   hasta generar un conjunto de **2000 usuarios con IDs únicas**.
 * 
 *  Funcionalidades principales:
 * 1. **Integración con autenticación**:
 *    - Usa el `token` del `AuthContext` para inicializar un `HttpClient` privado.
 *    - Esto permite que todas las peticiones incluyan el token (si es necesario).
 * 
 * 2. **Descarga de usuarios (`getUsers`)**:
 *    - Realiza una primera petición con `limit = 100`.
 *    - Obtiene el total de registros y calcula las páginas restantes.
 *    - Ejecuta peticiones paralelas (`Promise.all`) para descargar el resto de usuarios.
 *    - Normaliza los datos en objetos `UserRow` con las propiedades:
 *      - `id`, `name`, `email`, `gender`, `country`.
 * 
 * 3. **Replicación hasta 2000 usuarios**:
 *    - Duplica los registros descargados hasta alcanzar 2000.
 *    - Cada réplica recibe un `id` único combinando el original + índice.
 *    - Esto permite probar el sistema con una tabla masiva de datos.
 * 
 *  Tipos:
 * - `UserRow`:
 *    - `id: string` → Identificador único del usuario.
 *    - `name: string` → Nombre completo.
 *    - `email: string` → Correo electrónico.
 *    - `gender: string` → Género en minúsculas.
 *    - `country: string` → País de residencia.
 */

import { useCallback, useMemo } from 'react'
import { HttpClient } from '@/services/HttpClient'
import { useAuth } from '@/context/AuthContext'

/**
 * Tipo de fila de usuario normalizado 
 */ 
export type UserRow = {
  id: string
  name: string
  email: string
  gender: string
  country: string
}

//  Hook principal
export const useApi = () => {
  const { token } = useAuth()

  /**
   * Cliente HTTP, memoizado para reutilizar entre renders
   */
  const client = useMemo(
    () => new HttpClient('', () => token).axios,
    [token]
  )

  /**
   * Obtiene usuarios desde DummyJSON
   * - Descarga todos los usuarios (paginado de 100 en 100).
   * - Normaliza los datos en un array de `UserRow`.
   * - Duplica hasta alcanzar 2000 registros.
   */
  const getUsers = useCallback(async (): Promise<UserRow[]> => {
    const limit = 100

    // Primera página
    const first = await client.get(`https://dummyjson.com/users?limit=${limit}&skip=0`)
    const total: number = first.data.total ?? first.data.users?.length ?? 0

    // Acumulador de usuarios
    const acc = [...(first.data.users as any[])]

    // Resto de páginas en paralelo
    const requests: Promise<any>[] = []
    for (let skip = limit; skip < total; skip += limit) {
      requests.push(client.get(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`))
    }
    const rest = await Promise.all(requests)
    rest.forEach(r => acc.push(...r.data.users))

    // Normalización de datos → UserRow[]
    const rows = acc.map((u: any) => ({
      id: String(u.id),
      name: `${u.firstName ?? ''} ${u.lastName ?? ''}`.trim(),
      email: u.email,
      gender: String(u.gender ?? '').toLowerCase(),
      country: u.address?.country ?? ''
    }))

    // Replicación hasta 2000 usuarios
    const target = 2000
    const result: UserRow[] = []
    while (result.length < target) {
      const start = result.length
      result.push(
        ...rows.map((u, i) => ({ ...u, id: `${u.id}-${start + i}` }))
      )
    }

    return result.slice(0, target)
  }, [client])

  return { getUsers }
}
