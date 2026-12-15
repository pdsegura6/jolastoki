// =========================================================
// JOLASTOKI - JavaScript
// =========================================================

// Idioma actual de la página ("es" o "eu"). Lo usan varios bloques.
let idioma = "es";

// ---------- BLOQUE 1: CONTROLES DE LA INTERFAZ ----------

// 1.1 Menú desplegable (solo en móvil)
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", function () {
  // toggle añade la clase si no está y la quita si está
  menu.classList.toggle("abierto");

  // Cambiamos el icono y avisamos a los lectores de pantalla
  if (menu.classList.contains("abierto")) {
    btnMenu.textContent = "✕";
    btnMenu.setAttribute("aria-expanded", "true");
  } else {
    btnMenu.textContent = "☰";
    btnMenu.setAttribute("aria-expanded", "false");
  }
});

// 1.2 Enlace activo del menú
const enlacesMenu = document.querySelectorAll(".menu-enlace");

enlacesMenu.forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    // Quitamos "activo" de todos y se lo ponemos al pulsado
    enlacesMenu.forEach(function (otro) {
      otro.classList.remove("activo");
    });
    enlace.classList.add("activo");

    // En el móvil cerramos el menú después de elegir
    menu.classList.remove("abierto");
    btnMenu.textContent = "☰";
    btnMenu.setAttribute("aria-expanded", "false");
  });
});

// 1.3 Modo oscuro / claro
const btnModo = document.getElementById("btn-modo");

btnModo.addEventListener("click", function () {
  document.body.classList.toggle("oscuro");

  if (document.body.classList.contains("oscuro")) {
    btnModo.textContent = "☀️";
    localStorage.setItem("modo", "oscuro"); // lo guardamos para la próxima visita
  } else {
    btnModo.textContent = "🌙";
    localStorage.setItem("modo", "claro");
  }
});

// Al cargar la página, miramos si el usuario eligió modo oscuro antes
if (localStorage.getItem("modo") === "oscuro") {
  document.body.classList.add("oscuro");
  btnModo.textContent = "☀️";
}

// 1.4 Tamaño de letra (A+ y A-)
const btnLetraMas = document.getElementById("btn-letra-mas");
const btnLetraMenos = document.getElementById("btn-letra-menos");
let tamanoLetra = 100; // en %, 100% = 16px

function cambiarTamano(cantidad) {
  tamanoLetra = tamanoLetra + cantidad;

  // Ponemos un mínimo y un máximo para que no se rompa la web
  if (tamanoLetra < 80) {
    tamanoLetra = 80;
  }
  if (tamanoLetra > 150) {
    tamanoLetra = 150;
  }

  document.documentElement.style.fontSize = tamanoLetra + "%";
}

btnLetraMas.addEventListener("click", function () {
  cambiarTamano(10);
});

btnLetraMenos.addEventListener("click", function () {
  cambiarTamano(-10);
});

// 1.5 Mostrar u ocultar el panel del tiempo
const btnTiempo = document.getElementById("btn-tiempo");
const tiempoContenido = document.getElementById("tiempo-contenido");

btnTiempo.addEventListener("click", function () {
  tiempoContenido.classList.toggle("tiempo-oculto");

  if (tiempoContenido.classList.contains("tiempo-oculto")) {
    btnTiempo.textContent = "▼";
    btnTiempo.setAttribute("aria-expanded", "false");
  } else {
    btnTiempo.textContent = "▲";
    btnTiempo.setAttribute("aria-expanded", "true");
  }
});

// ---------- BLOQUE 2: FILTRO Y BUSCADOR DE ACTIVIDADES ----------

const filtroEdad = document.getElementById("filtro-edad");
const buscador = document.getElementById("buscador");
const tarjetas = document.querySelectorAll(".tarjeta");
const sinResultados = document.getElementById("sin-resultados");

function filtrarActividades() {
  const edadElegida = filtroEdad.value;
  const textoBuscado = buscador.value.toLowerCase().trim();
  let visibles = 0;

  tarjetas.forEach(function (tarjeta) {
    const edadTarjeta = tarjeta.dataset.edad; // lee data-edad
    const titulo = tarjeta.querySelector("h3").textContent.toLowerCase();

    const cumpleEdad = edadElegida === "todas" || edadElegida === edadTarjeta;
    const cumpleTexto = titulo.includes(textoBuscado);

    if (cumpleEdad && cumpleTexto) {
      tarjeta.hidden = false;
      visibles++;
    } else {
      tarjeta.hidden = true;
    }
  });

  // Si no queda ninguna tarjeta, mostramos el aviso
  sinResultados.hidden = visibles > 0;
}

// "change" salta al elegir otra opción, "input" con cada letra escrita
filtroEdad.addEventListener("change", filtrarActividades);
buscador.addEventListener("input", filtrarActividades);
