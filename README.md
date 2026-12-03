# ☕ Little Snowflake Coffee

Sitio web de una cafetería ficticia de especialidad, con una estética cálida, acogedora y rústica. Busca transmitir la experiencia de disfrutar un buen café y productos de pastelería artesanal en un ambiente agradable.

## 📌 Descripción del proyecto

**Little Snowflake Coffee** es un sitio web desarrollado como proyecto de práctica de desarrollo Front-End. Presenta los productos de la cafetería, su historia, reseñas demostrativas y distintas formas de contacto.

El diseño está inspirado en los tonos tierra, la madera y los espacios acogedores, priorizando una experiencia de navegación sencilla, clara y adaptable a distintos dispositivos.

## ✨ Funcionalidades

- Navegación entre las diferentes secciones del sitio.
- Presentación dinámica de productos mediante tarjetas cargadas desde un archivo JSON.
- Carrito de compras con posibilidad de agregar, eliminar y modificar la cantidad de productos.
- Cálculo automático de subtotales y del total de la compra.
- Almacenamiento del carrito mediante `localStorage`.
- Consulta del clima actual de Buenos Aires mediante una API externa.
- Sección institucional con información sobre la cafetería.
- Sección de reseñas demostrativas.
- Formulario de contacto conectado a Formspree.
- Diseño responsive para computadoras, tablets y celulares.

## 🛠️ Tecnologías y herramientas utilizadas

- **HTML5:** estructura y contenido semántico del sitio.
- **CSS3:** estilos visuales, diseño responsive, Flexbox, CSS Grid y variables.
- **JavaScript:** interactividad, manipulación del DOM, eventos y programación asíncrona.
- **JSON:** almacenamiento y organización de los datos de los productos.
- **Fetch API:** obtención de datos de archivos JSON y servicios externos.
- **Open-Meteo:** API utilizada para consultar el clima actual.
- **localStorage:** almacenamiento de los productos del carrito en el navegador.
- **Formspree:** gestión del envío de mensajes del formulario de contacto.
- **Google Fonts:** tipografías Playfair Display y DM Sans.
- **Git y GitHub:** control de versiones y publicación del proyecto mediante GitHub Pages.

## 📁 Estructura del proyecto

```text
little-snowflake-coffee/
├── index.html
├── README.md
├── favicon.svg
│
├── css/
│   └── styles.css
│
├── data/
│   └── productos.json
│
├── img/
│   └── imágenes del proyecto
│
├── js/
│   ├── api.js
│   ├── carrito.js
│   ├── productos.js
│   └── storage.js
│
└── pages/
    ├── carrito.html
    └── contacto.html
```

## 🚀 Cómo visualizar el proyecto

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar `index.html` utilizando la extensión Live Server.
4. Navegar por las distintas secciones y funcionalidades del sitio.

Se recomienda utilizar Live Server para que las solicitudes `fetch()` puedan cargar correctamente los archivos JSON.

## 🌐 Publicación

El proyecto se encuentra publicado mediante **GitHub Pages**.

## 📱 Diseño responsive

El sitio se adapta a diferentes tamaños de pantalla mediante media queries y herramientas de diseño como Flexbox y CSS Grid, facilitando la navegación desde computadoras, tablets y dispositivos móviles.

## 📬 Contacto

El sitio incluye un formulario de contacto conectado a Formspree, que permite a los visitantes enviar consultas o sugerencias.

---

**Proyecto desarrollado con fines educativos y de práctica de desarrollo Front-End.** ☕❄️