/**
 * Clase HttpClient
 * - Encapsula Axios y configura interceptores de solicitud/respuesta.
 * - Inyecta el token de autenticación si está disponible.
 * - Centraliza el manejo de errores y logging.
 */

import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'

/**
 * Función encargada de obtener el token de autenticación.
 * Puede ser implementada desde un contexto, localStorage, etc.
 */
type TokenGetter = () => string | null

export class HttpClient {
  public axios: AxiosInstance
  private getToken: TokenGetter

  constructor(baseURL: string, getToken: TokenGetter) {
    this.getToken = getToken
    this.axios = axios.create({ baseURL })

    this._setupInterceptors()
  }

  /**
   * Configura los interceptores de Axios:
   * - Agrega el token a las solicitudes si existe.
   * - Maneja y loguea los errores de manera centralizada.
   */
  private _setupInterceptors(): void {
    // Interceptor de solicitud
    this.axios.interceptors.request.use((config: AxiosRequestConfig) => {
      const token = this.getToken()
      if (token) {
        config.headers = config.headers ?? {}
        config.headers['Authorization'] = `Bearer ${token}`
      }
      return config
    })

    // Interceptor de respuesta
    this.axios.interceptors.response.use(
      (res: AxiosResponse) => res,
      (error: AxiosError) => {
        this._handleError(error)
        return Promise.reject(error)
      }
    )
  }

  /**
   * Método centralizado para manejo de errores.
   */
  private _handleError(error: AxiosError): void {
    const status = error.response?.status
    const message = error.message
    console.error(`[HTTP ERROR] ${status ?? 'UNKNOWN'} - ${message}`)
  }
}
