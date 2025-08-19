
# Talent Bank Pro

Proyecto React + TypeScript + Tailwind + Vite con:
- Autenticación (demo opcional).
- Listado paginado y filtrado (2000 registros).
- Interceptores HTTP en clase.
- i18n con archivos `es.json` y `en.json`.
- Modo oscuro, responsive, diseño profesional.

## Requisitos
- Node 18+

## Inicio
```bash
npm i
npm run dev
```

## Estructura
- `src/services/HttpClient.ts`: Clase Axios con interceptores.
- `src/hooks/useApi.ts`: Hook para obtener 2000 usuarios.
- `src/context/AuthContext.tsx`: Contexto de auth.
- `src/components/*`: Header + DataTable.
- `src/pages/*`: Login y Home.
- `src/services/i18n.ts`, `src/locales/*.json`: i18n modular.
- `src/styles.css`: estilos base profesionales.

## Notas
- **Modo demo**: marca "Usar demo" o pulsa "Rellenar demo" y usa `demo@demo.com / 123456`.
- **Modo libre**: desmarca "Usar demo" y escribe cualquier usuario/contraseña.
- **Tema**: botón 🌗 en la cabecera alterna claro/oscuro y se recuerda en `localStorage`.
- **Idioma**: selector en cabecera (ES/EN), se recuerda en `localStorage`.
