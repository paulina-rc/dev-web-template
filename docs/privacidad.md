# Privacidad: inventario de datos

Base para la política de privacidad y para decidir si hace falta banner de cookies (estándar PR.DEV, fase 5).

## Datos de personas que guarda el sistema

| Dato             | De quién  | Para qué   | Quién lo ve | Cuánto tiempo               | ¿Público? |
| ---------------- | --------- | ---------- | ----------- | --------------------------- | --------- |
| [Nombre, correo] | [Cuentas] | [Ingresar] | [Admin]     | [Mientras la cuenta exista] | No        |

## Lo que guarda el navegador

| Dónde        | Nombre            | Cuándo            | Para qué           | ¿Necesario? |
| ------------ | ----------------- | ----------------- | ------------------ | ----------- |
| localStorage | [sb-…-auth-token] | Al iniciar sesión | Mantener la sesión | Sí          |
| Caché        | CSS, JS, fuentes  | Al visitar        | Cargar más rápido  | Sí          |

## Servicios de terceros

| Servicio                   | Qué carga         | ¿Pone cookies? | ¿Necesita consentimiento? |
| -------------------------- | ----------------- | -------------- | ------------------------- |
| [Teselas de OpenStreetMap] | Imágenes del mapa | No             | No                        |

## Decisión

- [ ] Solo almacenamiento necesario → aviso informativo, sin banner.
- [ ] Hay cookies o servicios no necesarios → banner (`src/consent/`).

Revisado con las herramientas de desarrollo (Application) el AAAA-MM-DD.
