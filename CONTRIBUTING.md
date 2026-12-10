# Cómo contribuir

Guía para quien mantenga este proyecto. Sigue el estándar de desarrollo web PR.DEV.

## Preparar el entorno

1. Instalar Node.js en la versión de `.nvmrc` y Git.
2. Clonar con SSH y correr `npm ci`.
3. Copiar `.env.example` a `.env` y completar los valores (nunca se suben al repositorio).
4. Abrir en VS Code e instalar las extensiones recomendadas (Prettier, ESLint, EditorConfig).

## Ramas

`main` siempre funciona y es lo publicado. Está protegida: todo cambio entra por rama y pull request.

```bash
git switch main
git pull
git switch -c feat/nombre-corto
# ... commits ...
git push -u origin feat/nombre-corto
```

Prefijos de rama: `feat/`, `fix/`, `docs/`, `refactor/`, `style/`, `test/`, `chore/`, `ci/`. En inglés, minúscula, con guiones.

## Commits

- Formato Conventional Commits, en inglés: `feat: add password visibility toggle`.
- Un commit = un cambio con sentido propio. Cada corrección en su propio `fix:`.
- `git add` con los archivos nombrados; nunca `git add .`.
- Commits firmados (SSH) y a nombre de quien los hace.
- Antes de cada push: `npm run format:check`, `npm run lint`, `npm run build` (y `npm test` si existe).

| Prefijo    | Cuándo                                     |
| ---------- | ------------------------------------------ |
| `feat`     | Función nueva                              |
| `fix`      | Corrección                                 |
| `docs`     | Solo documentación                         |
| `style`    | Formato, sin cambio de lógica              |
| `refactor` | Reorganizar código sin cambiar lo que hace |
| `test`     | Pruebas                                    |
| `chore`    | Configuración y dependencias               |
| `ci`       | Workflows de GitHub Actions                |

## Pull requests

- Título con el mismo formato de los commits.
- Llenar la plantilla: qué cambia, cómo se probó, capturas.
- Se une con **Create a merge commit** cuando CI está en verde. La rama se borra sola.

## Dependencias

Antes de agregar una, revisar que sea necesaria, liviana, con licencia libre y mantenida. Se instala con versión exacta: `npm install --save-exact <paquete>`, en su propio commit `chore:`.

## Reportar fallas de seguridad

Ver [SECURITY.md](SECURITY.md). No se abren issues públicos para eso.
