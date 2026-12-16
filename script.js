var WHATSAPP_NUMERO = "528714712604";
var MIN_TOPPINGS = 5;
var MAX_TOPPINGS = 14;
var MIN_PERSONAS = 10;
var MAX_PERSONAS = 200;

var TOPPINGS = [
  { id: "gomitas-colores", nombre: "Gomitas surtidas de colores", categoria: "Dulce", emoji: "🐻", nota: "Clásicas y frutales" },
  { id: "gomitas-acidas", nombre: "Gomitas ácidas / aros y gusanos", categoria: "Dulce", emoji: "🪱", nota: "Toque acidito dulce" },
  { id: "dulces-chocolates", nombre: "Dulces y chocolates surtidos", categoria: "Dulce", emoji: "🍫", nota: "Variedad para todos" },
  { id: "bombones", nombre: "Bombones / malvaviscos", categoria: "Dulce", emoji: "☁️", nota: "Suaves y esponjosos" },

  { id: "papas-fritas", nombre: "Papas fritas / chips", categoria: "Salado", emoji: "🥔", nota: "Crujientes de la barra" },
  { id: "nachos-totopos", nombre: "Nachos / totopos", categoria: "Salado", emoji: "🌮", nota: "Ideales para botanear" },
  { id: "cacahuates-salados", nombre: "Cacahuates salados / japoneses", categoria: "Salado", emoji: "🥜", nota: "Bien tostados" },
  { id: "jicama", nombre: "Jícama en bastones", categoria: "Salado", emoji: "🤍", nota: "Fresca y crujiente" },
  { id: "pepino", nombre: "Pepino en bastones", categoria: "Salado", emoji: "🥒", nota: "Fresco para el vaso" },
  { id: "pina", nombre: "Piña en trozos", categoria: "Salado", emoji: "🍍", nota: "Fruta fresca" },
  { id: "sandia", nombre: "Sandía en trozos", categoria: "Salado", emoji: "🍉", nota: "Jugosa y fresca" },
  { id: "melon", nombre: "Melón en trozos", categoria: "Salado", emoji: "🍈", nota: "Dulce y fresco" },
  { id: "zanahoria", nombre: "Zanahoria rallada", categoria: "Salado", emoji: "🥕", nota: "Clásica en vaso preparado" },

  { id: "frituras-enchiladas", nombre: "Frituras enchiladas", categoria: "Enchilado", emoji: "🔥", nota: "Con picor intenso" },
  { id: "sopas-nissin", nombre: "Sopas Nissin", categoria: "Enchilado", emoji: "🍜", nota: "Cuenta como 1 topping" },
  { id: "tamarindo-enchilado", nombre: "Tamarindo / dulces enchilados", categoria: "Enchilado", emoji: "🍬", nota: "Agridulce con chile" },
  { id: "cacahuates-enchilados", nombre: "Cacahuates enchilados", categoria: "Enchilado", emoji: "🌶️", nota: "Picositos y crujientes" }
];

var FOTOS_CARRUSEL = [
  { src: "img/foto1.jpg", alt: "Barra de snacks TOXISNACKS en evento" },
  { src: "img/foto2.jpg", alt: "Vaso preparado con fruta y toppings" },
  { src: "img/foto3.jpg", alt: "Charolas con fruta fresca, papas y botanas" },
  { src: "img/foto4.jpg", alt: "Barra de snacks en fiesta y XV años" },
  { src: "img/foto5.jpg", alt: "Gomitas, cacahuates y frituras en barra" }
];

var seleccionados = [];
var categoriaActiva = "todos";

var contenedorSecciones = document.getElementById("contenedor-secciones");
var listaSeleccionados = document.getElementById("lista-seleccionados");
var estadoSeleccion = document.getElementById("estado-seleccion");
var alertaValidacion = document.getElementById("mensaje-validacion");
var flotanteContador = document.getElementById("flotante-contador");
var flotanteAviso = document.getElementById("flotante-aviso");
var progresoFill = document.getElementById("progreso-fill");
var btnEnviarWhatsapp = document.getElementById("btn-enviar-whatsapp");
var btnLimpiar = document.getElementById("btn-limpiar");
var marqueeTrack = document.getElementById("marquee-track");
var fechaCampo = document.getElementById("fecha");

/* ---------- Fecha futura ---------- */

function dosDigitos(n) {
  return n < 10 ? "0" + n : "" + n;
}

// Devuelve la fecha de mañana (hora local) en formato AAAA-MM-DD
function fechaMinimaEvento() {
  var d = new Date();
  d.setDate(d.getDate() + 1);
  return d.getFullYear() + "-" + dosDigitos(d.getMonth() + 1) + "-" + dosDigitos(d.getDate());
}

function configurarFecha() {
  var minimo = fechaMinimaEvento();
  fechaCampo.min = minimo;

  fechaCampo.addEventListener("change", function () {
    if (fechaCampo.value && fechaCampo.value < minimo) {
      mostrarAlerta("La fecha del evento debe ser futura (a partir de mañana).");
      fechaCampo.value = "";
    } else {
      limpiarAlerta();
    }
  });
}

/* ---------- Toppings ---------- */

function estaSeleccionado(id) {
  return seleccionados.indexOf(id) !== -1;
}

function buscarTopping(id) {
  var j;
  for (j = 0; j < TOPPINGS.length; j++) {
    if (TOPPINGS[j].id === id) {
      return TOPPINGS[j];
    }
  }
  return null;
}

function renderToppings() {
  var todasCategorias = ["Dulce", "Salado", "Enchilado"];
  var categorias = [];
  var i;

  for (i = 0; i < todasCategorias.length; i++) {
    if (categoriaActiva === "todos" || categoriaActiva === todasCategorias[i]) {
      categorias.push(todasCategorias[i]);
    }
  }

  var titulosCategoria = {
    Dulce: "🍬 Sección Dulce",
    Salado: "🥨 Sección Salado",
    Enchilado: "🌶️ Sección Enchilado"
  };

  var llegoAlMaximo = seleccionados.length >= MAX_TOPPINGS;
  var htmlSecciones = "";
  var c;
  var t;

  for (c = 0; c < categorias.length; c++) {
    var cat = categorias[c];
    var items = [];

    for (t = 0; t < TOPPINGS.length; t++) {
      if (TOPPINGS[t].categoria === cat) {
        items.push(TOPPINGS[t]);
      }
    }

    var filasHtml = "";
    for (t = 0; t < items.length; t++) {
      var item = items[t];
      var elegido = estaSeleccionado(item.id);
      var deshabilitar = llegoAlMaximo && !elegido;

      filasHtml +=
        '<button type="button" class="topping-card' +
        (elegido ? " seleccionado" : "") +
        '" data-id="' +
        item.id +
        '" aria-pressed="' +
        elegido +
        '"' +
        (deshabilitar ? " disabled" : "") +
        ">" +
        '<span class="topping-emoji" aria-hidden="true">' +
        item.emoji +
        "</span>" +
        '<span class="topping-texto">' +
        '<span class="topping-nombre">' +
        item.nombre +
        "</span>" +
        '<span class="topping-nota">' +
        item.nota +
        "</span>" +
        "</span>" +
        '<span class="topping-check">' +
        (elegido ? "✓ Elegido" : "+ Agregar") +
        "</span>" +
        "</button>";
    }

    htmlSecciones +=
      '<div class="bloque-categoria" data-cat="' +
      cat +
      '">' +
      '<div class="categoria-titulo">' +
      "<h3>" +
      titulosCategoria[cat] +
      "</h3>" +
      '<span class="categoria-badge">' +
      items.length +
      " opciones</span>" +
      "</div>" +
      '<div class="lista-toppings">' +
      filasHtml +
      "</div>" +
      "</div>";
  }

  contenedorSecciones.innerHTML = htmlSecciones;

  var botones = contenedorSecciones.querySelectorAll(".topping-card");
  for (i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", function () {
      toggleTopping(this.getAttribute("data-id"));
    });
  }
}

function toggleTopping(id) {
  var indice = seleccionados.indexOf(id);
  if (indice !== -1) {
    seleccionados.splice(indice, 1);
  } else {
    if (seleccionados.length >= MAX_TOPPINGS) {
      mostrarAlerta("Solo puedes elegir un máximo de " + MAX_TOPPINGS + " toppings.");
      return;
    }
    seleccionados.push(id);
  }

  limpiarAlerta();
  renderToppings();
  renderResumen();
}

function renderResumen() {
  var total = seleccionados.length;
  var porcentaje = Math.min(100, (total / MAX_TOPPINGS) * 100);

  estadoSeleccion.innerHTML =
    "Llevas <strong>" +
    total +
    "</strong> de <strong>" +
    MAX_TOPPINGS +
    "</strong> toppings (mínimo <strong>" +
    MIN_TOPPINGS +
    "</strong>).";
  flotanteContador.textContent = total + " / " + MAX_TOPPINGS + " toppings";
  progresoFill.style.width = porcentaje + "%";

  if (total < MIN_TOPPINGS) {
    var faltan = MIN_TOPPINGS - total;
    flotanteAviso.textContent = "Te faltan " + faltan + " para el mínimo de " + MIN_TOPPINGS;
  } else if (total === MAX_TOPPINGS) {
    flotanteAviso.textContent = "¡Llegaste al máximo de 14 toppings!";
  } else {
    flotanteAviso.textContent = "¡Listo para cotizar! (Puedes elegir hasta 14)";
  }

  if (total === 0) {
    listaSeleccionados.innerHTML =
      '<span class="vacio-msg">Aún no has elegido toppings. ¡Empieza tocando tus favoritos!</span>';
    return;
  }

  var chipsHtml = "";
  var i;
  for (i = 0; i < seleccionados.length; i++) {
    var encontrado = buscarTopping(seleccionados[i]);

    if (encontrado) {
      chipsHtml +=
        '<span class="chip-item">' +
        "<span>" +
        encontrado.emoji +
        " " +
        encontrado.nombre +
        "</span>" +
        '<button type="button" aria-label="Quitar ' +
        encontrado.nombre +
        '" data-quitar="' +
        encontrado.id +
        '">x</button>' +
        "</span>";
    }
  }

  listaSeleccionados.innerHTML = chipsHtml;

  var botonesQuitar = listaSeleccionados.querySelectorAll("button[data-quitar]");
  for (i = 0; i < botonesQuitar.length; i++) {
    botonesQuitar[i].addEventListener("click", function () {
      toggleTopping(this.getAttribute("data-quitar"));
    });
  }
}

function mostrarAlerta(texto) {
  alertaValidacion.textContent = texto;
}

function limpiarAlerta() {
  alertaValidacion.textContent = "";
}

function configurarFiltros() {
  var filtros = document.querySelectorAll(".filtro-btn");
  var i;

  for (i = 0; i < filtros.length; i++) {
    filtros[i].addEventListener("click", function () {
      var j;
      for (j = 0; j < filtros.length; j++) {
        filtros[j].classList.remove("activo");
      }
      this.classList.add("activo");
      categoriaActiva = this.getAttribute("data-categoria");
      renderToppings();
    });
  }
}

/* ---------- Carrusel ---------- */

function construirGrupoCarrusel() {
  var diapositivas = "";
  var i;

  for (i = 0; i < FOTOS_CARRUSEL.length; i++) {
    var foto = FOTOS_CARRUSEL[i];
    diapositivas +=
      '<div class="slide-item">' +
      '<img src="' +
      foto.src +
      '" alt="' +
      foto.alt +
      '" loading="lazy" onerror="this.style.display=\'none\'; this.parentElement.style.background=\'linear-gradient(135deg,#ff2e93,#ff7b00,#00b4ff)\';" />' +
      "</div>";
  }

  return '<div class="marquee-grupo">' + diapositivas + "</div>";
}

function renderCarruselInfinito() {
  if (!marqueeTrack) return;
  marqueeTrack.innerHTML = construirGrupoCarrusel() + construirGrupoCarrusel();
}

/* ---------- WhatsApp ---------- */

function enviarCotizacionWhatsapp() {
  var personasInput = document.getElementById("personas");
  var fechaInput = document.getElementById("fecha");
  var horaInput = document.getElementById("hora");
  var direccionInput = document.getElementById("direccion");

  var personas = Number(personasInput.value);
  var fecha = fechaInput.value.trim();
  var hora = horaInput.value.trim();
  var direccion = direccionInput.value.trim();

  if (!Number.isInteger(personas) || personas < MIN_PERSONAS || personas > MAX_PERSONAS) {
    mostrarAlerta("Ingresa un número de personas entre " + MIN_PERSONAS + " y " + MAX_PERSONAS + ".");
    personasInput.focus();
    return;
  }

  if (!fecha) {
    mostrarAlerta("Por favor selecciona la fecha del evento.");
    fechaInput.focus();
    return;
  }

  if (fecha < fechaMinimaEvento()) {
    mostrarAlerta("La fecha del evento debe ser futura (a partir de mañana).");
    fechaInput.focus();
    return;
  }

  if (!hora) {
    mostrarAlerta("Por favor selecciona la hora del evento.");
    horaInput.focus();
    return;
  }

  if (!direccion) {
    mostrarAlerta("Por favor escribe la dirección o lugar del evento.");
    direccionInput.focus();
    return;
  }

  if (seleccionados.length < MIN_TOPPINGS) {
    mostrarAlerta("Debes elegir al menos " + MIN_TOPPINGS + " toppings (llevas " + seleccionados.length + ").");
    return;
  }

  if (seleccionados.length > MAX_TOPPINGS) {
    mostrarAlerta("Solo puedes elegir hasta " + MAX_TOPPINGS + " toppings.");
    return;
  }

  limpiarAlerta();

  var lineasToppings = [];
  var i;
  for (i = 0; i < seleccionados.length; i++) {
    var t = buscarTopping(seleccionados[i]);
    if (t) {
      lineasToppings.push("- " + t.nombre + " (" + t.categoria + ")");
    }
  }

  // Fecha legible DD/MM/AAAA para el mensaje
  var partes = fecha.split("-");
  var fechaLegible = partes[2] + "/" + partes[1] + "/" + partes[0];

  var mensaje = [
    "¡Hola *TOXISNACKS*! Quiero cotizar una barra de snacks:",
    "",
    "*Personas:* " + personas,
    "*Fecha:* " + fechaLegible,
    "*Hora:* " + hora,
    "*Dirección / Lugar:* " + direccion,
    "",
    "*Toppings elegidos (" + lineasToppings.length + "):*",
    lineasToppings.join("\n"),
    "",
    "(Platos, tenedores, salsa y chamoy incluidos)"
  ].join("\n");

  var url = "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(mensaje);
  window.open(url, "_blank", "noopener,noreferrer");
}

btnLimpiar.addEventListener("click", function () {
  seleccionados = [];
  limpiarAlerta();
  renderToppings();
  renderResumen();
});

btnEnviarWhatsapp.addEventListener("click", enviarCotizacionWhatsapp);

configurarFecha();
configurarFiltros();
renderToppings();
renderResumen();
renderCarruselInfinito();
