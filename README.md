# Daca Sport y Daca Noticias

Dos páginas estáticas adaptables a móvil y escritorio. El sitio incluye fuentes, logos y fondos locales. No requiere instalar paquetes ni configurar variables de entorno.

## Páginas

- **index.html** muestra el catálogo, los dos tipos de atención de ventas, Mercado Libre, la ubicación, Daca Noticias e Instagram.
- **noticias.html** reúne Instagram y el canal de WhatsApp de Daca Noticias. El botón Volver abre la tienda.
- **style.css** contiene los estilos y las animaciones de ambas páginas. Respeta la preferencia de movimiento reducido.
- **share.js** gestiona el menú para compartir y actualiza el año de los créditos. Los enlaces funcionan también sin JavaScript.

## Publicación

1. Descomprime el ZIP. Coloca su contenido en la raíz del repositorio de GitHub. Conserva la carpeta assets junto a los archivos HTML.
2. Importa el repositorio en Vercel. Selecciona Other, conserva la raíz del repositorio y omite los comandos de instalación y compilación.
3. Publica con Deploy. La dirección raíz abre la tienda. La segunda página se puede compartir por separado añadiendo /noticias.html al dominio.

## Enlaces y mantenimiento

Los destinos están en los atributos href de cada HTML. Si cambia el WhatsApp de ventas, sustituye el número en ambas opciones de la sección sales de index.html. El teléfono del enlace Contáctame es independiente y se encuentra en el footer de ambas páginas.

| Acción | Destino y texto |
| --- | --- |
| Catálogo web | https://catalogocuyra.vercel.app/daca-sport |
| Al detal | +58 424 532 9551, chat sin mensaje previo |
| Al mayor | +58 424 532 9551, «Quiero realizar compra al mayor» |
| Contáctame | +58 412 547 7119, «quiero una web» |
| Instagram de noticias | https://www.instagram.com/dacanoticias.ve/ |
| Canal oficial | https://whatsapp.com/channel/0029VbEOx5wGU3BNH0o0sI0y |

La persona que abre WhatsApp decide si envía el mensaje.

## Compartir

En la web se comparte la URL de la página activa sin parámetros de seguimiento. Los dispositivos compatibles pueden usar el menú del sistema. También hay un panel para copiar el enlace o abrir WhatsApp cuando el menú nativo no está disponible.

Al abrir los archivos directamente en el equipo, el botón de la tienda comparte el catálogo y el de noticias comparte el canal oficial. Así se evita compartir una ruta privada del equipo.

## Recursos

El logo de Daca Sport procede del perfil original de la tienda. El de Daca Noticias se incorporó a partir del PNG facilitado por la marca. Los fondos del estadio y del globo se generaron para el proyecto. Las licencias de Anton e Inter se encuentran en assets.
