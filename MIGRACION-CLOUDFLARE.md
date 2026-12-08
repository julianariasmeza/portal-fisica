# Migración de Ciencias Interactivas a Cloudflare Pages

## Publicación en paralelo

Se conserva GitHub Pages y no se cambia la visibilidad del repositorio durante la prueba. La rama de migración se despliega en un proyecto independiente de **Cloudflare Pages**, mediante integración Git, en el plan gratuito. No usar Direct Upload: la integración es la que construye y publica automáticamente los cambios.

| Campo en Cloudflare Pages | Valor inicial |
| --- | --- |
| Repositorio | `julianariasmeza/portal-fisica` |
| Acceso de la integración de GitHub | Solo `portal-fisica` |
| Rama de producción (fase paralela) | `cloudflare-pages` |
| Framework preset | None |
| Directorio raíz | Raíz del repositorio (campo vacío) |
| Build command | `node scripts/build-cloudflare.mjs` |
| Build output directory | `dist` |
| Deploys automáticos de la rama de producción | Habilitados |
| Deploys de preview de otras ramas | Deshabilitados inicialmente |

Usar el dominio `*.pages.dev` asignado por Cloudflare. No se necesita comprar un dominio ni configurar DNS para validar. No se requieren tokens, secretos ni servicios de pago para este build.

## Qué se publica

El build genera un directorio separado de la copia de trabajo. Incluye solo el portal estático, sus hojas de estilo y scripts necesarios, los PDF, las presentaciones HTML y el laboratorio HTML usado por el portal. El aviso de derechos y la interfaz de Materiales sin descargas de LaTeX se aplican al resultado público de Cloudflare.

Los originales `.tex` no se borran y siguen en el repositorio. Tampoco se publica la plantilla de presentaciones ni se copian pruebas, documentación interna, flujos de GitHub o metadatos de Git. Un PDF nuevo, una presentación nueva o un recurso adicional deben quedar cubiertos por el build público y sus pruebas antes de desplegar.

## Comprobación y transición

1. Antes de conectar, compilar y probar la salida local. Al publicar en Cloudflare, verificar el dominio asignado, los 12 módulos, los PDF, las presentaciones, los laboratorios, el indicador de progreso y la navegación en computadora y celular. Probar que las rutas de fuentes y archivos internos no están disponibles.
2. Verificar un segundo despliegue por cambio de Git en la rama conectada; comprobar el commit del despliegue y el contenido servido. Si se actualiza un PDF, confirmar que el despliegue toma el commit que contiene el PDF actualizado, no solo el cambio al .tex.
3. Compartir la dirección nueva y pedir autorización explícita **antes** de desactivar GitHub Pages o cambiar la visibilidad. En GitHub Free, la publicación anterior puede desactivarse automáticamente al hacer privado el repositorio. Cambiar primero los enlaces que se comparten con estudiantes y revisar si hay un dominio personalizado antes de tocar DNS.
4. Tras la autorización y la verificación anterior, asegurar que la instalación de Cloudflare conserva acceso al repositorio privado. Integrar el build probado a `main`, cambiar la rama de producción en Cloudflare a `main` y verificar otro despliegue automático. No dejar a largo plazo la publicación en una rama que no recibe las actualizaciones habituales.
5. Si algo falla mientras se prepara Cloudflare, conservar GitHub Pages sin cambios y corregir la rama de migración; no iniciar el cambio de visibilidad como forma de solucionar un fallo.

## Límites de protección

- Un sitio público siempre entrega HTML, CSS, JavaScript y PDF a sus visitantes. El aviso de derechos no impide copiar y la migración reduce lo expuesto, no otorga protección anticopia.
- Los archivos disponibles anteriormente en GitHub o GitHub Pages pueden haber sido guardados por terceros. Hacer privado el repositorio no borra copias ni privatiza forks anteriores.
- El progreso se guarda en el navegador por dominio: el sitio nuevo conservará la función de progreso, pero no arrastra automáticamente el avance de `github.io` a `pages.dev`. La prueba no borra el progreso del sitio anterior.

Referencias: [integración Git de Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/git-integration/) y [efectos de cambiar la visibilidad en GitHub](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility#making-a-repository-private).
