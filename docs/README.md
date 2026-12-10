# Documentación de [nombre del proyecto]

Un tema por archivo. Cada archivo entra en su propio commit `docs:`.

| Archivo                                          | Contenido                                                                    | Cuándo se escribe                      |
| ------------------------------------------------ | ---------------------------------------------------------------------------- | -------------------------------------- |
| [instalacion.md](instalacion.md)                 | Entorno, clonar, configurar, correr en local                                 | Al preparar el repositorio             |
| [arquitectura.md](arquitectura.md)               | Cómo encajan las piezas, con diagrama                                        | Al elegir el stack                     |
| [base-de-datos.md](base-de-datos.md)             | Tablas, relaciones, orden de los SQL, permisos                               | Con el modelo de datos                 |
| [api.md](api.md)                                 | Contrato de cada función o ruta: entrada, respuesta, quién la llama, errores | Antes de programar cada una            |
| [seguridad.md](seguridad.md)                     | Qué se protege, cómo, y qué queda fuera                                      | Desde el planeamiento                  |
| [privacidad.md](privacidad.md)                   | Inventario de datos personales y del navegador                               | Desde el planeamiento                  |
| [despliegue.md](despliegue.md)                   | Workflows, secretos, dominio, HTTPS                                          | Al publicar por primera vez            |
| [respaldos.md](respaldos.md)                     | Cómo respaldar y restaurar + registro de respaldos                           | Antes de cargar datos reales           |
| [migracion.md](migracion.md)                     | Pasos para mover el sistema a otro hosting                                   | Desde el inicio                        |
| [rendimiento.md](rendimiento.md)                 | Metas y resultados de Lighthouse                                             | Al terminar cada página pública        |
| [manual-usuario.md](manual-usuario.md)           | Guía con capturas para quien usa el sistema                                  | Antes de la entrega                    |
| [estado-del-proyecto.md](estado-del-proyecto.md) | Dónde quedamos, decisiones, problemas resueltos                              | Siempre al día                         |
| [decisiones/](decisiones/)                       | Una decisión de arquitectura por archivo (ADR)                               | Cada vez que se decide algo importante |
