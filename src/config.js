// Configuración del sistema. Aquí solo van valores PÚBLICOS: todo lo de este archivo
// llega al navegador. Claves de servicio y contraseñas nunca van aquí (ver .env.example).

export const SITE_NAME = '[Nombre del sitio]';

// Perfil Supabase (si aplica): URL y clave anónima son públicas por diseño;
// la protección real son las políticas RLS.
export const SUPABASE_URL = '';
export const SUPABASE_ANON_KEY = '';

// Tiempo límite de cada consulta antes de mostrar "Reintentar" (fase 6).
export const FETCH_TIMEOUT_MS = 15000;
