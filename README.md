# Jolastoki · Ludoteca infantil

Web de una ludoteca para niños y niñas, disponible en castellano y en euskera.

## Tabla de planificación

| Requisito | Respuesta |
|---|---|
| Temática | Página web de negocio: una ludoteca infantil con actividades de juego, manualidades y talleres. |
| Objetivo | Que las familias consulten las actividades y horarios, filtren las actividades por edad, vean el tiempo del día y apunten a sus hijos e hijas con un formulario de inscripción. |
| Target | Familias con niños y niñas de 3 a 12 años. |
| Alcance | Local (Bilbao). |
| Nombre del sitio | Jolastoki ("lugar de juego" en euskera). |
| Logo del sitio | `assets/logo.svg` |
| Paleta de colores | Estilo cozy (cálido y suave). Primario Deep Orange `#FF5722` (oscuro `#E64A19`, claro `#FFCCBC`). Secundario Light Green `#8BC34A` (claro `#F1F8E9`). Fondo crema `#FFF8E1`. Texto marrón `#3E2723` y `#6D4C41`. |
| Nombre y URL API externa | Open-Meteo (tiempo en Bilbao). `https://api.open-meteo.com/v1/forecast?latitude=43.26&longitude=-2.93&current=temperature_2m,weather_code&timezone=Europe/Madrid` |
| Tipografía principal | Baloo 2. H1: 32px, H2: 24px, H3: 18px. |
| Tipografía secundaria | Nunito, tamaño de párrafo 16px. |
| Repositorio GitHub | https://github.com/pdsegura6/jolastoki |
| Despliegue Vercel | https://jolastoki.vercel.app/ |

## Bocetos

### Móvil
![Boceto móvil](assets/boceto-mobile.jpg)

### Escritorio
![Boceto escritorio](assets/boceto-desktop.jpg)

## Funcionamiento

La web tiene una sola página con cinco secciones: Inicio, Actividades, Horarios, Inscripción y Contacto.

- **Idioma:** el botón EU cambia todos los textos entre castellano y euskera.
- **Tamaño de letra:** los botones A- y A+ hacen el texto más pequeño o más grande.
- **Modo oscuro:** el botón de la luna cambia los colores y se guarda en el navegador (localStorage).
- **Tiempo en Bilbao:** se pide a la API de Open-Meteo con `fetch` y muestra la temperatura y el estado del cielo.
- **Filtro de actividades:** se pueden filtrar las tarjetas por edad o buscar por nombre.
- **Formulario de inscripción:** el botón de enviar solo se activa cuando todos los campos obligatorios son correctos.
- **Diseño responsive:** en el móvil los bloques se colocan uno debajo de otro y aparece el menú ☰.

### Capturas en distintos navegadores

**Google Chrome**
![Captura en Chrome](assets/capturas/chrome.png)

**Mozilla Firefox**
![Captura en Firefox](assets/capturas/firefox.png)

**Microsoft Edge**
![Captura en Edge](assets/capturas/edge.png)

**Vista móvil (Chrome DevTools, 400 × 824)**
![Captura en móvil](assets/capturas/movil.png)

### Funciones interactivas

**Filtro por edad (6 a 8 años) y modo oscuro**
![Filtro por edad y modo oscuro](assets/capturas/filtro_y_modo_oscuro.png)

**Cambio de idioma a euskera**
![Web en euskera](assets/capturas/euskera.png)

**Validación del formulario: email incorrecto en rojo y botón de enviar desactivado**
![Formulario con error](assets/capturas/formulario.png)

### Validación W3C

**HTML:** sin errores ni advertencias.
![Validación HTML](assets/capturas/validacion-html.png)

**CSS:** sin errores. Las 22 advertencias son el aviso de que el validador no comprueba las variables CSS (`var(--...)`).
![Validación CSS](assets/capturas/validacion-css.png)

## Decisiones y mejoras

- Reduje el tamaño de las fotos (de 3,2 MB a 132 KB y de 1 MB a 73 KB) para que la web cargue más rápido.
- Cambié la colocación de las imágenes para equilibrar la página: los juguetes dentro del panel del tiempo y la foto de juguetes debajo del formulario.
- Corregí un error en el nombre de una clase (`horaios-foto`) que hacía que una imagen saliera enorme.
- El filtro de actividades ponía `hidden` a las tarjetas pero seguían viéndose porque `.tarjeta` tenía `display: flex`. Lo arreglé con `.tarjeta[hidden] { display: none; }`.
- Añadí un bloque de "Información útil" debajo de los horarios.

## Créditos de las imágenes

- Fotos de niños jugando y de juguetes: bancos de imágenes gratuitos (Pexels / Unsplash).
- Logo del panda e ilustración de juguetes: dibujos SVG generados con IA (Claude) para este proyecto.

## Declaración Transparente de IA

En esta práctica he usado Claude (Anthropic) como asistente. Explico qué hice yo y qué hizo la IA:

**Qué decidí e hice yo:**
- Hice los bocetos de móvil y escritorio con draw.io.
- Elegí la temática (ludoteca infantil en Bilbao), el nombre, los idiomas (castellano y euskera) y el estilo cozy.
- Decidí la colocación de las imágenes y los bloques de la página.
- Busqué y elegí las fotos, y decidí dónde ponerlas.
- Escribí yo misma el bloque 4 del JavaScript (cambio de idioma y validación del formulario) y corregí mis errores de escritura.
- Hice todos los commits en Git, subí el proyecto a GitHub y lo desplegué en Vercel.
- Probé la web en Chrome, Firefox, Edge y vista móvil, y la pasé por los validadores del W3C.

**Qué hizo la IA:**
- La IA generó gran parte del código HTML, CSS y JavaScript (bloques 1 a 3) a partir de mis indicaciones. También me ayudó a comprender su funcionamiento y a realizar las correcciones durante el desarrollo.
- Redujo el tamaño de las fotos.

**Qué he aprendido:** 
Esta práctica me ha servido para aplicar lo que hemos visto en los vídeos y las clases online sobre HTML, CSS y JavaScript. También he aprendido a utilizar GitHub y Vercel, herramientas que no había utilizado nunca. Aunque me ha costado bastante y he necesitado ayuda, creo que he aprendido mucho durante el proceso.
