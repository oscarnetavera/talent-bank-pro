
/**
 * Configuración de internacionalización (i18n).
 * - Carga recursos desde archivos JSON en src/locales (es/en).
 * - Persiste preferencia de idioma en localStorage.
 * - Usa react-i18next para integración con React.
 */
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

const savedLng = typeof window !== 'undefined' ? localStorage.getItem('lng') : 'es'

i18n.use(initReactI18next).init({
  resources: { es: { translation: es }, en: { translation: en } },
  lng: savedLng || (navigator.language?.startsWith('es') ? 'es' : 'en'),
  fallbackLng: 'es',
  interpolation: { escapeValue: false }
})

export default i18n
