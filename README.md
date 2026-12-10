<!-- Plantilla PR.DEV: reemplazar todo lo que está entre [ ] y borrar este comentario. -->

# [Nombre del proyecto]

[Una línea: qué es y para quién.]

[![CI](https://github.com/[usuario]/[repo]/actions/workflows/ci.yml/badge.svg)](https://github.com/[usuario]/[repo]/actions/workflows/ci.yml)
[![Versión](https://img.shields.io/github/v/release/[usuario]/[repo])](https://github.com/[usuario]/[repo]/releases)

![Captura de la pantalla principal](docs/img/captura-principal.png)

## Qué resuelve

[Problema, quién lo usa y qué cambia con el sistema. Dos o tres líneas.]

## Tecnologías

| Parte       | Tecnología                                                            |
| ----------- | --------------------------------------------------------------------- |
| Frontend    | [HTML, CSS y JavaScript con Vite]                                     |
| Backend     | [Supabase (PostgreSQL, Auth, Storage) / API propia en Node + Express] |
| Publicación | [GitHub Pages con GitHub Actions / servidor]                          |

## Inicio rápido

```bash
git clone git@github.com:[usuario]/[repo].git
cd [repo]
npm ci
cp .env.example .env   # si el proyecto usa variables de entorno
npm run dev
```

## Entorno

| Herramienta | Versión              | Para qué                      | Cómo verificar  |
| ----------- | -------------------- | ----------------------------- | --------------- |
| Node.js     | La de `.nvmrc` (LTS) | Ejecutar Vite y los scripts   | `node -v`       |
| npm         | La que trae Node     | Instalar dependencias         | `npm -v`        |
| Git         | 2.40 o superior      | Control de versiones          | `git --version` |
| Navegador   | Chrome o Edge actual | Probar y medir con Lighthouse | —               |

| Comando                | Qué hace                                                 |
| ---------------------- | -------------------------------------------------------- |
| `npm ci`               | Instala exactamente las versiones de `package-lock.json` |
| `npm run dev`          | Servidor local con recarga automática                    |
| `npm run build`        | Compila el sitio en `dist/`                              |
| `npm run preview`      | Sirve `dist/` para revisarlo antes de publicar           |
| `npm run format:check` | Revisa el formato (lo mismo que CI)                      |
| `npm run lint`         | Revisa errores de código (lo mismo que CI)               |
| `npm test`             | Pruebas, si el proyecto las tiene                        |

## Documentación

| Tema             | Archivo                                      |
| ---------------- | -------------------------------------------- |
| Índice           | [docs/README.md](docs/README.md)             |
| Arquitectura     | [docs/arquitectura.md](docs/arquitectura.md) |
| Seguridad        | [docs/seguridad.md](docs/seguridad.md)       |
| Respaldos        | [docs/respaldos.md](docs/respaldos.md)       |
| Migración        | [docs/migracion.md](docs/migracion.md)       |
| Decisiones (ADR) | [docs/decisiones/](docs/decisiones/)         |
| Cómo contribuir  | [CONTRIBUTING.md](CONTRIBUTING.md)           |

## Autoría

Desarrollado por [Nombre] ([PR.DEV](https://github.com/[usuario])) para [cliente o institución].
[Licencia: ver LICENSE / Todos los derechos reservados.]
