/* Siempre empezar arriba al abrir la página */
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function irArriba() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

window.addEventListener("load", irArriba);
window.addEventListener("pageshow", function (e) {
  if (e.persisted) {
    irArriba();
  }
});
/* =========================================================
   CONFIGURACIÓN GENERAL (aquí cambias lo más común)
   ========================================================= */
var WHATSAPP_NUMERO = "528714712604"; // 52 + número, sin + ni espacios
var TOTAL_TOPPINGS = 11;              // cantidad exacta de toppings
var MIN_PERSONAS = 20;                // mínimo de personas (sin máximo)

/* =========================================================
   CATEGORÍAS
   - clave: nombre interno (sin espacios ni acentos)
   - maximo: opcional, límite de toppings que se pueden elegir de esa sección
   ========================================================= */
var CATEGORIAS = [
  { clave: "dulce", nombre: "Dulce", icono: "🍬", titulo: "🍬 Sección Dulce", maximo: 3 },
  { clave: "salado", nombre: "Salado", icono: "🥨", titulo: "🥨 Sección Salado" },
  { clave: "enchilado", nombre: "Enchilado", icono: "🌶️", titulo: "🌶️ Sección Enchilado" },
  { clave: "fruta", nombre: "Fruta", icono: "🍉", titulo: "🍉 Sección Fruta" },
  { clave: "sopa", nombre: "Sopa instantánea", icono: "🍜", titulo: "🍜 Sección Sopa instantánea" },
  { clave: "nachos", nombre: "Nachos preparados", icono: "🌮", titulo: "🌮 Sección Nachos preparados" }
];

/* =========================================================
   TOPPINGS
   - Para marcar uno como agotado agrega:  disponible: false
   - Para poner una leyenda debajo del nombre agrega:  nota: "Sujeto a disponibilidad"
   ========================================================= */
var TOPPINGS = [
  // Dulce (máximo 3)
  { id: "golos", nombre: "Golos", categoria: "dulce", emoji: "🍬" },
  { id: "viboras-azucar", nombre: "Víboras de azúcar", categoria: "dulce", emoji: "🐍" },
  { id: "viboras", nombre: "Víboras", categoria: "dulce", emoji: "🪱" },
  { id: "panditas", nombre: "Panditas", categoria: "dulce", emoji: "🐼" },
  { id: "aros-naranja", nombre: "Aros de naranja", categoria: "dulce", emoji: "🍊" },
  { id: "aros-verdes", nombre: "Aros verdes", categoria: "dulce", emoji: "🍏" },
  { id: "cacahuate-garapinado", nombre: "Cacahuate garapiñado", categoria: "dulce", emoji: "🥜" },
  { id: "picafresas", nombre: "Picafresas", categoria: "dulce", emoji: "🍓" },
  { id: "bolitas-cereza", nombre: "Bolitas de cereza", categoria: "dulce", emoji: "🍒" },

  // Salado
  { id: "papa-natural", nombre: "Papa natural", categoria: "salado", emoji: "🥔" },
  { id: "papa-adobada", nombre: "Papa adobada", categoria: "salado", emoji: "🍟" },
  { id: "frito-ajonjoli", nombre: "Frito de ajonjolí", categoria: "salado", emoji: "🥨" },
  { id: "cacahuate-salado", nombre: "Cacahuate salado", categoria: "salado", emoji: "🥜" },
  { id: "cacahuate-japones", nombre: "Cacahuate japonés", categoria: "salado", emoji: "🥜" },
  { id: "frituras-harina", nombre: "Frituras de harina", categoria: "salado", emoji: "🍘" },

  // Enchilado
  { id: "cacahuate-enchilado", nombre: "Cacahuate enchilado", categoria: "enchilado", emoji: "🌶️" },
  { id: "cheetos-enchilados", nombre: "Cheetos enchilados", categoria: "enchilado", emoji: "🔥" },

  // Fruta
  { id: "sandia", nombre: "Sandía", categoria: "fruta", emoji: "🍉" },
  { id: "melon", nombre: "Melón", categoria: "fruta", emoji: "🍈" },
  { id: "pina", nombre: "Piña", categoria: "fruta", emoji: "🍍" },
  { id: "jicama", nombre: "Jícama", categoria: "fruta", emoji: "🤍" },
  { id: "pepino", nombre: "Pepino", categoria: "fruta", emoji: "🥒" },
  { id: "zanahoria", nombre: "Zanahoria", categoria: "fruta", emoji: "🥕" },

  // Sopa instantánea
  { id: "nissin", nombre: "Nissin", categoria: "sopa", emoji: "🍜" },
  { id: "maruchan", nombre: "Maruchan", categoria: "sopa", emoji: "🍜" },

  // Nachos preparados
  { id: "tostitos-verdes", nombre: "Tostitos verdes", categoria: "nachos", emoji: "🌮" },
  { id: "tostitos-flamin-hot", nombre: "Tostitos Flamin' Hot", categoria: "nachos", emoji: "🔥" },
  { id: "cheetos-flamin-hot", nombre: "Cheetos Flamin' Hot", categoria: "nachos", emoji: "🧀" },
  { id: "doritos-rojos", nombre: "Doritos rojos", categoria: "nachos", emoji: "🔺" }
];

var FOTOS_CARRUSEL = [
  { src: "img/foto1.jpg", alt: "Barra de snacks TOXISNACKS en evento" },
  { src: "img/foto2.jpg", alt: "Vaso preparado con fruta y toppings" },
  { src: "img/foto3.jpg", alt: "Charolas con fruta fresca, papas y botanas" },
  { src: "img/foto4.jpg", alt: "Barra de snacks en fiesta y XV años" },
  { src: "img/foto5.jpg", alt: "Gomitas, cacahuates y frituras en barra" }
];

/* =========================================================
   ESTADO Y ELEMENTOS
   ========================================================= */
var seleccionados = [];
var categoriaActiva = "todos";

var contenedorSecciones = document.getElementById("contenedor-secciones");
var contenedorFiltros = document.getElementById("filtros");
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

/* ---------- Utilidades ---------- */

function buscarTopping(id) {
  var j;
  for (j = 0; j < TOPPINGS.length; j++) {
    if (TOPPINGS[j].id === id) {
      return TOPPINGS[j];
    }
  }
  return null;
}

function buscarCategoria(clave) {
  var j;
  for (j = 0; j < CATEGORIAS.length; j++) {
    if (CATEGORIAS[j].clave === clave) {
      return CATEGORIAS[j];
    }
  }
  return null;
}

function estaSeleccionado(id) {
  return seleccionados.indexOf(id) !== -1;
}

function contarCategoria(clave) {
  var total = 0;
  var i;
  for (i = 0; i < seleccionados.length; i++) {
    var t = buscarTopping(seleccionados[i]);
    if (t && t.categoria === clave) {
      total++;
    }
  }
  return total;
}

function mostrarAlerta(texto) {
  alertaValidacion.textContent = texto;
}

function limpiarAlerta() {
  alertaValidacion.textContent = "";
}

/* ---------- Toppings ---------- */

function renderToppings() {
  var htmlSecciones = "";
  var llegoAlTotal = seleccionados.length >= TOTAL_TOPPINGS;
  var c;
  var t;
  var i;

  for (c = 0; c < CATEGORIAS.length; c++) {
    var cat = CATEGORIAS[c];

    if (categoriaActiva !== "todos" && categoriaActiva !== cat.clave) {
      continue;
    }

    var usados = contarCategoria(cat.clave);
    var llenoCategoria = cat.maximo ? usados >= cat.maximo : false;
    var items = [];

    for (t = 0; t < TOPPINGS.length; t++) {
      if (TOPPINGS[t].categoria === cat.clave) {
        items.push(TOPPINGS[t]);
      }
    }

    var filasHtml = "";
    for (t = 0; t < items.length; t++) {
      var item = items[t];
      var elegido = estaSeleccionado(item.id);
      var disponible = item.disponible !== false;
      var deshabilitar = !elegido && (!disponible || llegoAlTotal || llenoCategoria);
      var textoCheck = elegido ? "✓ Elegido" : (disponible ? "+ Agregar" : "No disponible");

      filasHtml +=
        '<button type="button" class="topping-card' +
        (elegido ? " seleccionado" : "") +
        (disponible ? "" : " no-disponible") +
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
        (item.nota ? '<span class="topping-nota">' + item.nota + "</span>" : "") +
        "</span>" +
        '<span class="topping-check' +
        (disponible ? "" : " agotado") +
        '">' +
        textoCheck +
        "</span>" +
        "</button>";
    }

    var badges = '<span class="categoria-badge">' + items.length + " opciones</span>";
    if (cat.maximo) {
      badges =
        '<span class="categoria-badge limite">Máximo ' +
        cat.maximo +
        " · llevas " +
        usados +
        "</span>" +
        badges;
    }

    htmlSecciones +=
      '<div class="bloque-categoria" data-cat="' +
      cat.clave +
      '">' +
      '<div class="categoria-titulo">' +
      "<h3>" +
      cat.titulo +
      "</h3>" +
      '<div class="categoria-badges">' +
      badges +
      "</div>" +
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
    var topping = buscarTopping(id);
    if (!topping) {
      return;
    }

    if (topping.disponible === false) {
      mostrarAlerta("Ese topping no está disponible por el momento.");
      return;
    }

    if (seleccionados.length >= TOTAL_TOPPINGS) {
      mostrarAlerta("Ya elegiste tus " + TOTAL_TOPPINGS + " toppings. Quita uno si quieres cambiarlo.");
      return;
    }

    var cat = buscarCategoria(topping.categoria);
    if (cat && cat.maximo && contarCategoria(cat.clave) >= cat.maximo) {
      mostrarAlerta("En la sección " + cat.nombre + " solo puedes elegir máximo " + cat.maximo + " toppings.");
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
  var porcentaje = Math.min(100, (total / TOTAL_TOPPINGS) * 100);

  if (total === TOTAL_TOPPINGS) {
    estadoSeleccion.innerHTML = "¡Listo! Ya elegiste tus <strong>" + TOTAL_TOPPINGS + "</strong> toppings.";
    flotanteAviso.textContent = "¡Listo! Tienes tus " + TOTAL_TOPPINGS + " toppings";
  } else {
    estadoSeleccion.innerHTML =
      "Llevas <strong>" +
      total +
      "</strong> de <strong>" +
      TOTAL_TOPPINGS +
      "</strong> toppings (deben ser exactamente <strong>" +
      TOTAL_TOPPINGS +
      "</strong>).";
    flotanteAviso.textContent = "Te faltan " + (TOTAL_TOPPINGS - total) + " para completar tus " + TOTAL_TOPPINGS;
  }

  flotanteContador.textContent = total + " / " + TOTAL_TOPPINGS + " toppings";
  progresoFill.style.width = porcentaje + "%";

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

/* ---------- Filtros (se generan solos desde CATEGORIAS) ---------- */

function configurarFiltros() {
  var html = '<button type="button" class="filtro-btn activo" data-categoria="todos">🌈 Todos</button>';
  var i;

  for (i = 0; i < CATEGORIAS.length; i++) {
    html +=
      '<button type="button" class="filtro-btn" data-categoria="' +
      CATEGORIAS[i].clave +
      '">' +
      CATEGORIAS[i].icono +
      " " +
      CATEGORIAS[i].nombre +
      "</button>";
  }

  contenedorFiltros.innerHTML = html;

  var filtros = contenedorFiltros.querySelectorAll(".filtro-btn");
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

  if (!Number.isInteger(personas) || personas < MIN_PERSONAS) {
    mostrarAlerta("Ingresa el número de personas (mínimo " + MIN_PERSONAS + ").");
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

  if (seleccionados.length !== TOTAL_TOPPINGS) {
    mostrarAlerta(
      "Debes elegir exactamente " + TOTAL_TOPPINGS + " toppings (llevas " + seleccionados.length + ")."
    );
    return;
  }

  limpiarAlerta();

  var lineasToppings = [];
  var i;
  for (i = 0; i < seleccionados.length; i++) {
    var t = buscarTopping(seleccionados[i]);
    if (t) {
      var cat = buscarCategoria(t.categoria);
      lineasToppings.push("- " + t.nombre + " (" + (cat ? cat.nombre : "") + ")");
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
    "(Incluye: chamoy, salsa Valentina, limón, tenedores, cucharas, servilletas y vasos con stickers personalizados)"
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
