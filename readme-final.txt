INSTRUCCIONES
En README.md borra desde la línea 30 ("## Funcionamiento") hasta el final (línea 36)
y pega en su lugar todo lo que hay debajo de la línea de guiones.
Las partes entre [corchetes] son para que las cambies con tus palabras y borres los corchetes.
------------------------------------------------------------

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

- Fotos de niños jugando y de juguetes: bancos de imágenes gratuitos (Pexels / Unsplash). [Si encuentras el autor, ponlo aquí.]
- Logo del panda e ilustración de juguetes: dibujos SVG hechos para este proyecto.

## Declaración Transparente de IA

En esta práctica he usado Claude (Anthropic) como asistente. Explico qué hice yo y qué hizo la IA:

**Qué decidí e hice yo:**
- Elegí la temática (ludoteca infantil en Bilbao), el nombre, los idiomas (castellano y euskera) y el estilo cozy.
- Decidí la colocación de las imágenes y los bloques de la página.
- Busqué y elegí las fotos, y decidí dónde ponerlas.
- Escribí yo misma el bloque 4 del JavaScript (cambio de idioma y validación del formulario) y corregí mis errores de escritura.
- Hice todos los commits en Git, subí el proyecto a GitHub y lo desplegué en Vercel.
- Probé la web en Chrome, Firefox, Edge y vista móvil, y la pasé por los validadores del W3C.

**Qué hizo la IA:**
- Hizo los bocetos de móvil y escritorio.
- Generó la mayor parte del código HTML, CSS y JavaScript (bloques 1 a 3) a partir de mis indicaciones.
- Me explicó paso a paso el código, Git, GitHub y Vercel, porque no pude asistir a las clases de este módulo.
- Me ayudó a encontrar y corregir errores (el filtro de actividades, nombres de clases mal escritos).
- Redujo el tamaño de las fotos.

**Qué he aprendido:** [escribe 2 o 3 frases tuyas, por ejemplo qué te ha costado más y qué entiendes ahora que antes no].
