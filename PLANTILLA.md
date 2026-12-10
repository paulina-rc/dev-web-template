# Cómo usar esta plantilla

Repositorio plantilla del estándar de desarrollo web PR.DEV. **En un proyecto nuevo, este archivo se sigue y después se borra** (en el commit `chore: set up project from template`).

## 1. Crear el proyecto

1. En GitHub: **Use this template → Create a new repository**. Público si se publica gratis en GitHub Pages; ningún dato real entra nunca al repositorio.
2. Clonar con SSH y correr `npm ci`.

## 2. Reemplazar los marcadores

Buscar en todo el proyecto (Ctrl+Shift+F en VS Code) y reemplazar:

| Buscar                                          | Por                                                    |
| ----------------------------------------------- | ------------------------------------------------------ |
| `[nombre-del-repo]`                             | Nombre del repositorio (en `package.json`)             |
| `[Nombre del proyecto]`, `[Nombre del sitio]`   | Nombre visible                                         |
| `[usuario]/[repo]`                              | `paulina-rc/<repo>`                                    |
| `[repo]` en `.github/ISSUE_TEMPLATE/config.yml` | Nombre del repositorio (enlace de reporte privado)     |
| `[correo de contacto]`                          | Correo para reportes de seguridad                      |
| Cualquier otro `[ … ]`                          | Su valor, o `[POR CONFIRMAR: …]` si todavía no se sabe |

Después: `npm run format:check`, `npm run lint`, `npm run build`.

## 3. Quitar lo que no aplica

Decidirlo en el planeamiento y dejar el ADR en `docs/decisiones/` en ambos casos.

| Archivo                                     | Se queda si…                                               |
| ------------------------------------------- | ---------------------------------------------------------- |
| `.github/workflows/deploy-pages.yml`        | Se publica en GitHub Pages                                 |
| `.github/workflows/keep-alive-supabase.yml` | Se usa Supabase en plan gratuito                           |
| `deploy/`                                   | Se publica en un servidor propio con Docker                |
| `src/consent/`                              | Hay cookies o almacenamiento no necesario (banner, fase 5) |
| `docs/legal/`                               | El sitio guarda datos de personas o tiene aviso legal      |
| `scripts/backup.ps1`, `docs/respaldos.md`   | Hay base de datos                                          |

## 4. Configurar GitHub (fase 2)

| Dónde                                                      | Qué se activa                                                                                                                      |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Settings → General → Pull Requests                         | Solo "Allow merge commits"; "Automatically delete head branches"                                                                   |
| Settings → Rules → Rulesets (rama por defecto, sin bypass) | Restrict deletions · Require a pull request (0 aprobaciones, método Merge) · Require status checks (`checks`) · Block force pushes |
| Settings → Code security                                   | Secret Protection con Push protection · Private vulnerability reporting · Dependabot alerts (sin security ni version updates)      |
| Settings → Pages (si aplica)                               | Fuente "GitHub Actions" · "Enforce HTTPS"                                                                                          |
| Settings → Secrets / Variables (si aplica)                 | `SUPABASE_URL`, `SUPABASE_ANON_KEY` y la variable `KEEP_ALIVE=true`                                                                |

El check `checks` aparece en la lista del ruleset después de que CI haya corrido una vez.

## 5. Preparar Claude Code (solo en la computadora)

`CLAUDE.md` y `.claude/settings.local.json` **no** están en esta plantilla porque nunca entran al repositorio. Se copian desde la skill `pr-dev-web` (`assets/plantilla-repo/CLAUDE.md` y `claude-settings.local.json`) y se excluyen:

```powershell
Add-Content .git/info/exclude "CLAUDE.md"
Add-Content .git/info/exclude ".claude/"
```

## 6. Empezar a trabajar

Llenar `docs/estado-del-proyecto.md` con el planeamiento y seguir el orden de la skill: un paso por rama, un PR con CI en verde, merge commit.
