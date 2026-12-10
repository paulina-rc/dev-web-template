# Respaldos

## Regla

- 3 copias, en 2 medios distintos, 1 fuera de la computadora principal.
- Frecuencia: [semanal]. Se conservan las 4 últimas semanales y una por mes.
- Cifrados (7-Zip AES-256) porque contienen datos personales.
- Nunca con GitHub Actions: el repositorio es público y los registros también.
- Dónde se guarda la copia externa: `[POR CONFIRMAR]`.

## Cómo respaldar

1. Completar `.env` (ver `.env.example`).
2. Correr `scripts/backup.ps1` desde la raíz del proyecto.
3. Cifrar la carpeta `backup_AAAA-MM-DD/` y copiarla a los dos destinos.
4. Anotar el respaldo en la tabla de abajo.

## Cómo restaurar (prueba mensual)

1. Crear una base local vacía de la misma versión mayor de PostgreSQL.
2. `psql "<cadena local>" -f backup_AAAA-MM-DD/db.sql`
3. Revisar que la cantidad de registros de las tablas principales coincida.
4. Anotar el resultado.

## Registro

| Fecha      | Tamaño | Destinos | ¿Restauración probada? |
| ---------- | ------ | -------- | ---------------------- |
| AAAA-MM-DD |        |          |                        |
