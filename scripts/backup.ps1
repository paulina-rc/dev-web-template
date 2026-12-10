# Respaldo de la base de datos (estándar PR.DEV, fase 7).
# Uso, desde la raíz del proyecto:  .\scripts\backup.ps1
# Requiere en .env: DATABASE_URL y BACKUP_DIR (fuera del repositorio).
# pg_dump debe ser de la MISMA versión mayor que el PostgreSQL del servidor:
# instalado en Windows o con Docker (se usa Docker si pg_dump no está).

$ErrorActionPreference = 'Stop'

# Lee .env sin mostrar los valores en pantalla.
$envFile = Join-Path $PSScriptRoot '..\.env'
if (-not (Test-Path $envFile)) { throw 'Falta el archivo .env (copiar .env.example).' }
Get-Content $envFile | Where-Object { $_ -match '^\s*[A-Z_]+=' } | ForEach-Object {
  $name, $value = $_ -split '=', 2
  Set-Item -Path "Env:$($name.Trim())" -Value $value.Trim()
}
if (-not $env:DATABASE_URL) { throw 'DATABASE_URL está vacía en .env.' }
if (-not $env:BACKUP_DIR) { throw 'BACKUP_DIR está vacía en .env.' }

$date = Get-Date -Format 'yyyy-MM-dd'
$target = Join-Path $env:BACKUP_DIR "backup_$date"
New-Item -ItemType Directory -Force -Path $target | Out-Null
$dbFile = Join-Path $target 'db.sql'

# Versión mayor de PostgreSQL de la imagen Docker; cambiarla si el servidor usa otra.
$pgMajor = '17'

if (Get-Command pg_dump -ErrorAction SilentlyContinue) {
  pg_dump --no-owner --no-privileges --file $dbFile $env:DATABASE_URL
} else {
  docker run --rm -v "${target}:/out" "postgres:$pgMajor" `
    pg_dump --no-owner --no-privileges --file /out/db.sql $env:DATABASE_URL
}

# Archivos subidos (fotos, documentos): [POR DECIDIR según el proveedor].
# Ej. Supabase: descargar el bucket con la CLI de Supabase o un script con la service key.

$size = '{0:N1} MB' -f ((Get-ChildItem $target -Recurse | Measure-Object Length -Sum).Sum / 1MB)
Write-Host "Respaldo listo en $target ($size)."
Write-Host 'Siguiente: cifrar la carpeta, copiarla a los dos destinos y anotarla en docs/respaldos.md.'
