# Landing page — Eduardo Leiva Zumelzu

Sitio estático (HTML + CSS + JavaScript, sin dependencias ni build).

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura, contenido y metadatos SEO (incluye datos estructurados JSON-LD). |
| `styles.css` | Diseño completo, tokens de color/tipografía y comportamiento responsive. |
| `main.js` | Configuración de contacto, menú móvil, animaciones y lógica del formulario. |
| `robots.txt`, `sitemap.xml` | Indexación en buscadores. |
| `assets/img/` | Carpeta para fotografías. |

## Ver el sitio

Abre `index.html` con doble clic en el navegador. No requiere servidor.

## Configuración (todo en un solo lugar)

Edita el bloque `CONFIG` al inicio de `main.js`:

```js
const CONFIG = {
  emailUser: 'e.leivazumelzu',
  emailDomain: 'gmail.com',
  schedulingUrl: '',   // URL de Calendly u otro sistema de agendamiento
  formEndpoint: ''     // Endpoint del formulario (Formspree, Getform, Basin...)
};
```

- **Correo**: se arma en dos partes para dificultar el spam automatizado.
- **Agendamiento**: al pegar una URL de Calendly, el enlace "Agendar una reunión" la usa automáticamente. Si queda vacío, lleva al formulario.
- **Formulario**: sin `formEndpoint`, el formulario abre el programa de correo con todos los datos prellenados (funciona sin servidor). Con un endpoint configurado, envía en segundo plano y muestra el mensaje de confirmación en la misma página.

### Conectar el formulario en 3 pasos (Formspree, plan gratuito)

1. Crea una cuenta en formspree.io y un formulario nuevo.
2. Copia la URL que entrega, del tipo `https://formspree.io/f/abcdwxyz`.
3. Pégala en `formEndpoint`.

## Personalización frecuente

- **Fotografía de perfil**: guarda la imagen en `assets/img/retrato.jpg` y, en `index.html`, reemplaza el bloque `<div class="portrait">…</div>` por
  `<img src="assets/img/retrato.jpg" alt="Eduardo Leiva Zumelzu" class="portrait-img">`.
- **Años y cargos en la trayectoria**: dentro de cada `<li>` del `<ol class="timeline">`, agrega antes del `<h3>` una línea como
  `<span class="tl-date">2019 — 2023</span>`.
- **Colores**: variables `--navy`, `--accent` y `--paper` al inicio de `styles.css`.
- **Teléfono público**: si quieres mostrarlo, agrega un `<li>` en `.contact-list` de `index.html`.

## Sitio en producción

**https://eduardo-leiva-zumelzu.vercel.app** — proyecto `eduardo-leiva-zumelzu` en Vercel (cuenta e.leivazumelzu@gmail.com).

Las URLs de `canonical`, Open Graph, `robots.txt` y `sitemap.xml` apuntan a ese dominio. Si más adelante conectas un dominio propio, reemplaza `https://eduardo-leiva-zumelzu.vercel.app/` en `index.html`, `robots.txt` y `sitemap.xml`.

### Volver a desplegar

Con el conector de Vercel activo, basta con pedirlo en una conversación: se envían los archivos de esta carpeta al proyecto `eduardo-leiva-zumelzu`. También puedes arrastrar la carpeta al panel de Vercel.

## Pendientes recomendados

1. Configurar `formEndpoint` para recibir los mensajes sin depender del cliente de correo.
2. Subir una imagen de 1200×630 px a `assets/img/og.jpg` y añadir en el `<head>`:
   `<meta property="og:image" content="https://eduardo-leiva-zumelzu.vercel.app/assets/img/og.jpg">`.
3. Añadir tu fotografía profesional y, si quieres, los años de la trayectoria.
