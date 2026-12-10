# Migración a otro hosting

## Requisitos del servidor nuevo

| Requisito                 | Valor                                                       |
| ------------------------- | ----------------------------------------------------------- |
| Servidor web              | Nginx o Apache (o Docker con la imagen del proyecto)        |
| Node (solo para compilar) | La de `.nvmrc`                                              |
| Base de datos             | [PostgreSQL N / proveedor]                                  |
| HTTPS                     | Certificado con renovación automática + redirección de HTTP |
| Cabeceras                 | Ver `deploy/nginx.conf`                                     |

## Pasos

1. Tomar un respaldo completo y probar la restauración (`docs/respaldos.md`).
2. Restaurar base de datos y archivos en el servidor nuevo.
3. Compilar con la base de rutas nueva: `BASE_PATH=/ npm run build`.
4. Subir `dist/` (o levantar la imagen Docker).
5. Configurar la página 404, HTTPS, HSTS y cabeceras de seguridad.
6. **Las URL impresas o compartidas no cambian:** en el hosting viejo queda una redirección 301 (o una página que redirige conservando los parámetros) hacia el dominio nuevo. El repositorio viejo no se borra.
7. Verificar con la lista de seguridad (cada rol) y con Lighthouse.
8. Apagar lo viejo después de [N semanas] de prueba.

## Datos del entorno actual

| Pieza         | Dónde está hoy            |
| ------------- | ------------------------- |
| Frontend      | [GitHub Pages: https://…] |
| Base de datos | [proveedor, región]       |
| Archivos      | [bucket]                  |
| Dominio       | [registrador]             |
