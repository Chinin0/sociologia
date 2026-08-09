/* ============================================================
   LÓGICA DE LA PÁGINA
   ------------------------------------------------------------
   No necesitas editar este archivo para agregar materias.
   Todo el contenido se maneja desde js/data.js
   ============================================================ */

(function () {
  "use strict";

  var acordeon    = document.getElementById("acordeon");
  var buscador    = document.getElementById("buscador");
  var btnLimpiar  = document.getElementById("limpiar");
  var estado      = document.getElementById("estado");
  var sinResult   = document.getElementById("sin-resultados");
  var btnTema     = document.getElementById("btn-tema");

  var ORDINALES = ["1°", "2°", "3°", "4°", "5°", "6°", "7°", "8°", "9°", "10°"];

  /* ---------- utilidades ---------- */

  // Quita acentos y pasa a minúsculas para que "biologia" encuentre "Biología".
  function normalizar(txt) {
    return txt.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function escapar(txt) {
    return txt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Devuelve el texto con la coincidencia envuelta en <mark>.
  function resaltar(texto, consulta) {
    if (!consulta) return escapar(texto);
    var i = normalizar(texto).indexOf(consulta);
    if (i === -1) return escapar(texto);
    return escapar(texto.slice(0, i)) +
           "<mark>" + escapar(texto.slice(i, i + consulta.length)) + "</mark>" +
           escapar(texto.slice(i + consulta.length));
  }

  function plural(n, sing, plur) {
    return n + " " + (n === 1 ? sing : plur);
  }

  /* ---------- iconos ---------- */

  var ICO = {
    chevron: '<svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    sol: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/></svg>',
    luna: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/></svg>',
    grupo: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 20v-1.6a3.4 3.4 0 0 0-3.4-3.4H6.4A3.4 3.4 0 0 0 3 18.4V20"/><circle cx="9.5" cy="8" r="3.4"/><path d="M21 20v-1.6a3.4 3.4 0 0 0-2.6-3.3M15.5 4.7a3.4 3.4 0 0 1 0 6.6"/></svg>',
    whatsapp: '<svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 2.7C8.6 2.7 2.7 8.6 2.7 16c0 2.6.7 5 2 7.1L2.7 29.3l6.4-2c2 1.2 4.4 1.9 6.9 1.9 7.4 0 13.3-6 13.3-13.3S23.4 2.7 16 2.7zm0 24.2c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4A10.85 10.85 0 1 1 16 26.9zm6-8.1c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1.1-1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.2-.7l.5-.6c.2-.2.2-.4.4-.6.1-.2.1-.4 0-.6-.2-.3-.7-1.5-.9-2.1-.2-.5-.4-.5-.6-.5h-.6c-.2 0-.6.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 2.9c.1.2 2 3.1 4.9 4.2 2.8 1.1 2.8.7 3.4.7.5 0 1.6-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4z"/></svg>'
  };

  function iconoTurno(titulo) {
    var t = normalizar(titulo);
    if (t.indexOf("manana") !== -1) return ICO.sol;
    if (t.indexOf("tarde") !== -1 || t.indexOf("noche") !== -1) return ICO.luna;
    return ICO.grupo;
  }

  /* ---------- construcción del DOM ---------- */

  var registroMaterias = []; // { el, nombre, sigla, busqueda, turno, semestre }

  function crearMateria(m, refTurno, refSemestre) {
    var a = document.createElement("a");
    a.className = "materia";
    a.href = m.enlace;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML =
      '<span class="materia-txt">' +
        '<span class="materia-nombre"></span>' +
        '<span class="materia-sigla"></span>' +
      '</span>' +
      '<span class="unirse">' + ICO.whatsapp + 'Unirse</span>';

    var reg = {
      el: a,
      nombre: m.nombre,
      sigla: m.sigla,
      busqueda: normalizar(m.nombre + " " + m.sigla),
      turno: refTurno,
      semestre: refSemestre
    };
    pintarTexto(reg, "");
    registroMaterias.push(reg);
    return a;
  }

  function pintarTexto(reg, consulta) {
    reg.el.querySelector(".materia-nombre").innerHTML = resaltar(reg.nombre, consulta);
    reg.el.querySelector(".materia-sigla").innerHTML  = resaltar(reg.sigla, consulta);
  }

  function crearCabecera(opts) {
    var btn = document.createElement("button");
    btn.className = "cab" + (opts.claseExtra ? " " + opts.claseExtra : "");
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", opts.panelId);
    btn.innerHTML =
      opts.adorno +
      '<span class="cab-txt">' +
        '<span class="cab-titulo">' + escapar(opts.titulo) + '</span>' +
        (opts.sub ? '<span class="cab-sub">' + escapar(opts.sub) + '</span>' : '') +
      '</span>' +
      '<span class="pastilla">' + opts.pastilla + '</span>' +
      ICO.chevron;
    return btn;
  }

  function crearPanel(id) {
    var panel = document.createElement("div");
    panel.className = "panel";
    panel.id = id;

    var interior = document.createElement("div");
    interior.className = "panel-int";

    var contenido = document.createElement("div");
    contenido.className = "panel-contenido";

    panel.setAttribute("inert", "");
    interior.appendChild(contenido);
    panel.appendChild(interior);
    return { panel: panel, contenido: contenido };
  }

  function construir() {
    SEMESTRES.forEach(function (sem, iSem) {
      var totalSem = sem.secciones.reduce(function (acc, s) { return acc + s.materias.length; }, 0);
      var unicoTurno = sem.secciones.length === 1;

      var section = document.createElement("section");
      section.className = "semestre";

      var panelId = "panel-sem-" + iSem;
      var p = crearPanel(panelId);

      var sub = unicoTurno
        ? sem.secciones[0].titulo
        : sem.secciones.map(function (s) { return s.titulo; }).join(" · ");

      var cab = crearCabecera({
        panelId: panelId,
        titulo: sem.titulo,
        sub: sub,
        pastilla: plural(totalSem, "grupo", "grupos"),
        adorno: '<span class="num">' + (ORDINALES[iSem] || (iSem + 1)) + '</span>'
      });

      cab.addEventListener("click", function () { alternar(section, true); });

      // Un solo turno -> las materias van directo, sin nivel intermedio.
      if (unicoTurno) {
        var lista = document.createElement("div");
        lista.className = "materias";
        sem.secciones[0].materias.forEach(function (m) {
          lista.appendChild(crearMateria(m, null, section));
        });
        p.contenido.appendChild(lista);
      } else {
        sem.secciones.forEach(function (sec, iSec) {
          var divTurno = document.createElement("div");
          divTurno.className = "turno";

          var panelTurnoId = "panel-sem-" + iSem + "-t-" + iSec;
          var pt = crearPanel(panelTurnoId);

          var cabTurno = crearCabecera({
            panelId: panelTurnoId,
            claseExtra: "cab-turno",
            titulo: sec.titulo,
            sub: sec.grupo ? "Grupo " + sec.grupo : "",
            pastilla: plural(sec.materias.length, "materia", "materias"),
            adorno: '<span class="icono-turno">' + iconoTurno(sec.titulo) + '</span>'
          });

          cabTurno.addEventListener("click", function () { alternar(divTurno, true); });

          var listaT = document.createElement("div");
          listaT.className = "materias";
          sec.materias.forEach(function (m) {
            listaT.appendChild(crearMateria(m, divTurno, section));
          });

          pt.contenido.appendChild(listaT);
          divTurno.appendChild(cabTurno);
          divTurno.appendChild(pt.panel);
          p.contenido.appendChild(divTurno);
        });
      }

      section.appendChild(cab);
      section.appendChild(p.panel);
      acordeon.appendChild(section);
    });
  }

  /* ---------- abrir / cerrar ---------- */

  function fijar(el, abierto) {
    el.classList.toggle("abierto", abierto);
    var cab = el.querySelector(":scope > .cab");
    if (cab) cab.setAttribute("aria-expanded", abierto ? "true" : "false");

    // El contenido cerrado se marca como inerte: no recibe foco con Tab
    // ni lo leen los lectores de pantalla.
    var panel = el.querySelector(":scope > .panel");
    if (panel) {
      if (abierto) panel.removeAttribute("inert");
      else panel.setAttribute("inert", "");
    }
  }

  // Alterna un bloque y cierra a sus hermanos (comportamiento de acordeón).
  function alternar(el, cerrarHermanos) {
    var abrir = !el.classList.contains("abierto");

    if (abrir && cerrarHermanos && el.parentElement) {
      Array.prototype.forEach.call(el.parentElement.children, function (hermano) {
        if (hermano !== el && hermano.classList && hermano.classList.contains(el.classList[0])) {
          fijar(hermano, false);
        }
      });
    }

    fijar(el, abrir);

    // Al cerrar un semestre, también se cierran sus turnos internos.
    if (!abrir) {
      Array.prototype.forEach.call(el.querySelectorAll(".turno.abierto"), function (t) {
        fijar(t, false);
      });
    }
  }

  function cerrarTodo() {
    Array.prototype.forEach.call(acordeon.querySelectorAll(".abierto"), function (el) {
      fijar(el, false);
    });
  }

  /* ---------- buscador inteligente ---------- */

  function buscar(textoCrudo) {
    var q = normalizar(textoCrudo.trim());
    btnLimpiar.classList.toggle("visible", textoCrudo.length > 0);

    if (!q) {
      registroMaterias.forEach(function (reg) {
        reg.el.classList.remove("oculto");
        pintarTexto(reg, "");
      });
      Array.prototype.forEach.call(acordeon.querySelectorAll(".semestre, .turno"), function (el) {
        el.classList.remove("oculto");
      });
      cerrarTodo();
      sinResult.hidden = true;
      acordeon.hidden = false;
      estado.textContent = plural(registroMaterias.length, "grupo disponible", "grupos disponibles");
      return;
    }

    var encontrados = 0;
    var contenedoresConMatch = new Set();

    registroMaterias.forEach(function (reg) {
      var coincide = reg.busqueda.indexOf(q) !== -1;
      reg.el.classList.toggle("oculto", !coincide);
      pintarTexto(reg, coincide ? q : "");
      if (coincide) {
        encontrados++;
        if (reg.turno) contenedoresConMatch.add(reg.turno);
        contenedoresConMatch.add(reg.semestre);
      }
    });

    // Se abren solos los bloques donde hay coincidencias; el resto se oculta.
    Array.prototype.forEach.call(acordeon.querySelectorAll(".semestre, .turno"), function (el) {
      var tiene = contenedoresConMatch.has(el);
      el.classList.toggle("oculto", !tiene);
      fijar(el, tiene);
    });

    sinResult.hidden = encontrados > 0;
    acordeon.hidden = encontrados === 0;
    estado.textContent = encontrados === 0
      ? ""
      : plural(encontrados, "resultado", "resultados") + ' para "' + textoCrudo.trim() + '"';
  }

  /* ---------- tema claro / oscuro ---------- */

  function temaActual() {
    var guardado = null;
    try { guardado = localStorage.getItem("tema"); } catch (e) { /* modo privado */ }
    if (guardado) return guardado;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  }

  function aplicarTema(t) {
    document.documentElement.setAttribute("data-tema", t);
    btnTema.setAttribute("aria-label", t === "oscuro" ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    try { localStorage.setItem("tema", t); } catch (e) { /* modo privado */ }
  }

  btnTema.addEventListener("click", function () {
    aplicarTema(temaActual() === "oscuro" ? "claro" : "oscuro");
  });

  /* ---------- arranque ---------- */

  aplicarTema(temaActual());
  construir();
  estado.textContent = plural(registroMaterias.length, "grupo disponible", "grupos disponibles");

  buscador.addEventListener("input", function (e) { buscar(e.target.value); });

  buscador.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { buscador.value = ""; buscar(""); }
  });

  btnLimpiar.addEventListener("click", function () {
    buscador.value = "";
    buscar("");
    buscador.focus();
  });
})();
