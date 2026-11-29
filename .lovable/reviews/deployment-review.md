# Revisión previa a publicación — EDUCOSTA

Fecha: 29 de noviembre de 2026.

## Resultado

No se encontraron errores bloqueantes en las comprobaciones realizadas. El sitio no se publicó: la revisión local no sustituye una comprobación de la versión publicada.

## Comprobaciones aprobadas

- 76 pruebas aprobadas en 17 archivos.
- El registro automático más reciente informó `build OK` a las 01:43:57 UTC.
- Revisión básica de seguridad de Lovable Cloud sin problemas encontrados; no se solicitó ni ejecutó un análisis profundo de seguridad del código.
- Inicio, Sobre Nosotros y detalles de servicios cargaron correctamente; las tres páginas principales respondieron con estado 200.
- Los siete enlaces «Solicitar servicio» abrieron Contáctanos en Inicio y preseleccionaron el servicio correspondiente, también en celular.
- El formulario, completado con datos de prueba y consentimiento, preparó el borrador de correo y mostró que el mensaje todavía no había sido enviado. No se envió ningún correo real.
- 55 archivos de imágenes y PDF respondieron correctamente, con contenido y tipo de archivo adecuados. Las imágenes pendientes de carga diferida no se confundieron con archivos rotos.
- Sin errores de ejecución o respuestas HTTP fallidas en el recorrido probado.
- Sin desbordamiento horizontal en las páginas de escritorio revisadas (1230 × 861) ni en Sobre Nosotros en celular (390 × 844).
- Una dirección inexistente mostró la página 404.
- Cada página de contenido tiene título, descripción y etiquetas sociales propios. Las fotografías utilizan direcciones relativas gestionadas por Lovable, por lo que no necesitan etiquetas de imagen con direcciones absolutas inventadas.
- La configuración conserva el empaquetado de publicación y no declara paquetes externos para el servidor; la entrada del servidor y las llamadas al navegador revisadas respetan sus límites de ejecución.

## Pendientes no bloqueantes

1. **Noticias:** seis tarjetas siguen con texto de relleno, por decisión de la etapa anterior; faltan sus contenidos reales.
2. **Revistas:** las diez llevan al portal general, no a la página individual de cada revista; faltan los destinos definitivos del usuario.
3. **Contenido de Sobre Nosotros:** el relato indica nueve años desde 2017 y el contador indica dos años de trayectoria. Conviene confirmar qué representa cada cifra; no se cambiaron los valores proporcionados por el usuario.
4. **Información al compartir:** la cabecera compartida todavía declara `twitter:site = @Lovable`; no se proporcionó una cuenta oficial para sustituirla.
5. **Página 404 y pantalla de error:** los mensajes de recuperación siguen en inglés aunque el sitio está en español; esto no impide publicar.
6. **Correo estático:** el formulario depende de que el visitante tenga una aplicación de correo configurada; no guarda ni entrega mensajes por sí mismo, conforme al alcance acordado.

## Límites de esta revisión

- No hay una versión publicada para comprobar su carga, sus enlaces profundos y sus archivos desde el alojamiento definitivo.
- El registro automático de compilación estuvo disponible al terminar y no mostró errores; no se ejecutó una compilación manual ni se probó el sitio en el alojamiento de producción.
- No se verificó la disponibilidad de todos los sitios externos ni la entrega real de correo o mensajes de WhatsApp.
- No se modificó el diseño, el contenido público ni la base de datos.

## Al publicar

Comprobar en la dirección pública Inicio, `/sobre-nosotros`, `/servicios?s=metricas-cientificas`, la recarga de una página interna, imágenes y PDF, y el paso de «Solicitar servicio» al formulario preseleccionado.