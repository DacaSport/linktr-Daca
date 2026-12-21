# Daca Sport y Daca Noticias

Dos páginas estáticas adaptables a móvil y escritorio. El sitio incluye fuentes, logos y fondos locales. No requiere instalar paquetes ni configurar variables de entorno.

## Páginas

- **index.html** muestra el catálogo, los dos tipos de atención de ventas, Mercado Libre, la ubicación, Daca Noticias, Instagram y Facebook.
- **noticias.html** reúne Instagram y el canal de WhatsApp de Daca Noticias. El botón Volver abre la tienda.
- **style.css** contiene los estilos y las animaciones de ambas páginas. Respeta la preferencia de movimiento reducido.
- **share.js** gestiona el menú para compartir y actualiza el año de los créditos. Los enlaces funcionan también sin JavaScript.

## Actualizar el sitio existente

1. Extrae el ZIP. Abre index.html junto a la carpeta assets para comprobar que aparecen la barra roja de envíos y las dos redes sociales.
2. En GitHub abre DacaSport/linktr-Daca en la rama main. Desde la raíz, usa Add file → Upload files. Arrastra los archivos extraídos y la carpeta assets en una sola operación. Mantén index.html en la raíz.
3. Confirma con Commit changes. En el proyecto de Vercel revisa que el despliegue de producción corresponda al mismo commit y al dominio que estás abriendo.

## Publicación inicial

1. Descomprime el ZIP. Coloca su contenido en la raíz del repositorio de GitHub. Conserva la carpeta assets junto a los archivos HTML.
2. Importa el repositorio en Vercel. Selecciona Other, conserva la raíz del repositorio y omite los comandos de instalación y compilación.
3. Publica con Deploy. La dirección raíz abre la tienda. La segunda página se puede compartir por separado añadiendo /noticias.html al dominio.

## Enlaces y mantenimiento

Los destinos están en los atributos href de cada HTML. Si cambia el WhatsApp de ventas, sustituye el número en ambas opciones de la sección sales de index.html. El teléfono del enlace Shalom OD es independiente y se encuentra en el footer de ambas páginas.

| Acción | Destino y texto |
| --- | --- |
| Catálogo web | https://catalogocuyra.vercel.app/daca-sport |
| Al detal | +58 424 532 9551, chat sin mensaje previo |
| Al mayor | +58 424 532 9551, «Quiero realizar compra al mayor» |
| Shalom OD | +58 412 547 7119, «quiero una pagina web» |
| Instagram de noticias | https://www.instagram.com/dacanoticias.ve/ |
| Canal oficial | https://whatsapp.com/channel/0029VbEOx5wGU3BNH0o0sI0y |

La persona que abre WhatsApp decide si envía el mensaje.

## Promociones y QR

Los enlaces de la barra roja están en el bloque ribbon de index.html. La pausa detiene las animaciones. El QR descargable codifica el enlace de la tienda publicada. Al abrir index.html como archivo local, el QR apunta al catálogo.

## Compartir

En la web se comparte la URL de la página activa sin parámetros de seguimiento. Los dispositivos compatibles pueden usar el menú del sistema. También hay un panel para copiar el enlace o abrir WhatsApp cuando el menú nativo no está disponible.

Al abrir los archivos directamente en el equipo, el botón de la tienda comparte el catálogo y el de noticias comparte el canal oficial. Así se evita compartir una ruta privada del equipo.

## Recursos

El logo de Daca Sport procede del perfil original de la tienda. El de Daca Noticias se incorporó a partir del PNG facilitado por la marca. Los fondos del estadio y del globo se generaron para el proyecto. Las licencias de Anton e Inter se encuentran en assets. Las fuentes adicionales y sus licencias se incluyen en style.css. El generador QR y su licencia están en share.js.
