// ============================================================
//  RENDERIZADO DE LA PÁGINA
// ============================================================
// Este archivo lee SEMESTRES (definido en data.js) y construye
// la página. No necesitas tocar este archivo para agregar
// materias nuevas: eso se hace en js/data.js
// ============================================================

const contenedor = document.getElementById("semestres");
const buscador = document.getElementById("buscador");
const contador = document.getElementById("contador");

function iconoWhatsapp() {
  return `
    <svg viewBox="0 0 32 32" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M16.001 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.607.732 5.043 2 7.12L2.667 29.333l6.4-1.973A13.28 13.28 0 0 0 16 29.333c7.36 0 13.333-5.973 13.333-13.333S23.36 2.667 16 2.667zm0 24.222a10.85 10.85 0 0 1-5.86-1.706l-.42-.264-3.79 1.168 1.19-3.693-.276-.435A10.85 10.85 0 1 1 16 26.889zm5.953-8.129c-.326-.163-1.928-.951-2.226-1.06-.298-.109-.515-.163-.732.163-.217.326-.84 1.06-1.03 1.278-.19.217-.38.244-.706.082-.326-.163-1.376-.507-2.622-1.617-.969-.863-1.623-1.93-1.813-2.256-.19-.326-.02-.503.163-.68.163-.163.38-.427.57-.64.19-.217.19-.38.38-.63.19-.244.109-.435-.027-.68-.163-.244-.62-1.494-.85-2.05-.217-.53-.44-.46-.62-.47-.163-.008-.353-.008-.543-.008a1.04 1.04 0 0 0-.756.353c-.26.28-.996.976-.996 2.38 0 1.403 1.02 2.76 1.163 2.95.163.19 2.007 3.062 4.87 4.174 2.865 1.113 2.865.742 3.38.696.516-.047 1.665-.68 1.9-1.34.244-.66.244-1.222.163-1.34-.081-.118-.298-.19-.624-.353z"/>
    </svg>`;
}

function crearTarjetaMateria(m) {
  const card = document.createElement("a");
  card.className = "materia-card";
  card.href = m.enlace;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.dataset.buscar = `${m.nombre} ${m.sigla}`.toLowerCase();

  card.innerHTML = `
    <div class="materia-info">
      <span class="materia-sigla">${m.sigla}${m.grupo ? ` · Grupo ${m.grupo}` : ""}</span>
      <span class="materia-nombre">${m.nombre}</span>
    </div>
    <span class="materia-boton">
      ${iconoWhatsapp()}
      Unirse
    </span>
  `;
  return card;
}

function crearSeccionSemestre(semestre) {
  const seccion = document.createElement("section");
  seccion.className = "semestre";
  seccion.dataset.semestre = semestre.titulo.toLowerCase();

  const encabezado = document.createElement("h2");
  encabezado.className = "semestre-titulo";
  encabezado.textContent = semestre.titulo;
  seccion.appendChild(encabezado);

  const grid = document.createElement("div");
  grid.className = "materias-grid";
  semestre.materias.forEach((m) => grid.appendChild(crearTarjetaMateria(m)));
  seccion.appendChild(grid);

  return seccion;
}

function renderizar() {
  contenedor.innerHTML = "";
  let total = 0;
  SEMESTRES.forEach((semestre) => {
    contenedor.appendChild(crearSeccionSemestre(semestre));
    total += semestre.materias.length;
  });
  contador.textContent = `${total} grupo${total === 1 ? "" : "s"} disponible${total === 1 ? "" : "s"}`;
}

function filtrar(texto) {
  const q = texto.trim().toLowerCase();
  const secciones = contenedor.querySelectorAll(".semestre");
  let visibles = 0;

  secciones.forEach((seccion) => {
    let algunaVisibleEnSeccion = false;
    seccion.querySelectorAll(".materia-card").forEach((card) => {
      const coincide = card.dataset.buscar.includes(q);
      card.style.display = coincide ? "" : "none";
      if (coincide) {
        algunaVisibleEnSeccion = true;
        visibles++;
      }
    });
    seccion.style.display = algunaVisibleEnSeccion ? "" : "none";
  });

  contador.textContent = q
    ? `${visibles} resultado${visibles === 1 ? "" : "s"} para "${texto}"`
    : `${document.querySelectorAll(".materia-card").length} grupos disponibles`;
}

buscador.addEventListener("input", (e) => filtrar(e.target.value));

renderizar();
