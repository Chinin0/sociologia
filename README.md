# Grupos de WhatsApp · Sociología

Página web (HTML + CSS + JavaScript, sin backend) con los grupos de WhatsApp de la carrera, organizados en un menú desplegable de dos niveles: **Semestre → Turno → Materias**.

Publicada en: **https://chinin0.github.io/sociologia/**

## Qué hace

- **Menú desplegable.** Al hacer clic en un semestre se despliegan sus turnos (Mañana / Tarde); al hacer clic en un turno aparecen sus materias con el botón para unirse al grupo.
- **Se abre uno a la vez.** Al abrir un semestre se cierra el anterior, para que la página nunca se vuelva una lista larga.
- **Buscador inteligente.** Al escribir, la página abre sola los menús donde hay coincidencias, oculta el resto y resalta la parte encontrada. Funciona sin acentos: escribir `estadistica` encuentra "Estadística Social I".
- **Modo oscuro.** Se adapta solo al tema del celular o computadora, y el botón del encabezado permite cambiarlo manualmente.
- **Semestres con un solo turno.** Si un semestre tiene un único grupo, las materias aparecen directamente al hacer clic, sin paso intermedio.

## Estructura del proyecto

```
sociologia/
├── index.html         (la página)
├── css/style.css       (estilos y temas claro/oscuro)
└── js/
    ├── data.js         ← AQUÍ se agregan semestres y materias
    └── app.js          (construye el menú; no hace falta tocarlo)
```

## Cómo agregar semestres o materias

Todo se edita en `js/data.js`. No hay que tocar ningún otro archivo.

Cada semestre tiene esta forma:

```js
{
  titulo: "Cuarto Semestre",
  secciones: [
    {
      titulo: "Mañana",
      grupo: "AS",
      materias: [
        { sigla: "CSO404", nombre: "Nombre de la materia", enlace: "https://chat.whatsapp.com/XXXXXXXX" }
      ]
    },
    {
      titulo: "Tarde",
      grupo: "BS",
      materias: [
        { sigla: "CSO404", nombre: "Nombre de la materia", enlace: "https://chat.whatsapp.com/YYYYYYYY" }
      ]
    }
  ]
}
```

Para agregar un semestre nuevo: copia un bloque completo (desde `{ titulo:` hasta el `}` que lo cierra), pégalo dentro de `SEMESTRES` antes del `];` final, y cambia los textos entre comillas. Recuerda separar cada bloque con una coma.

Detalles útiles:

- Si un semestre tiene **un solo turno**, deja una sola sección. La página mostrará las materias directamente al hacer clic.
- El campo `titulo` de la sección acepta "Mañana", "Tarde" o "Noche" y la página elige el ícono correspondiente (sol o luna). Cualquier otro texto usa un ícono genérico de grupo.
- El campo `grupo` es opcional; si lo pones, aparece como "Grupo AS" debajo del turno.
- El contador de materias y el número del semestre (1°, 2°, 3°…) se calculan solos.

## Cómo probar antes de publicar

Abre `index.html` con doble clic en tu navegador. No necesita servidor ni instalación.

## Cómo publicar los cambios

GitHub Pages ya está activo en este repositorio, así que los cambios se publican solos:

1. Edita `js/data.js` (en tu computadora o directamente en GitHub con el botón del lápiz ✏️).
2. Guarda y sube el cambio:

```bash
git add .
git commit -m "Agrego materias del cuarto semestre"
git push
```

3. En 1–2 minutos la página en línea ya muestra lo nuevo.

Si editas directamente en GitHub, basta con hacer clic en "Commit changes".

## Importante: el número de versión

En `index.html` los archivos se cargan así:

```html
<link rel="stylesheet" href="css/style.css?v=2" />
<script src="js/data.js?v=2"></script>
<script src="js/app.js?v=2"></script>
```

Ese `?v=2` obliga a los navegadores a descargar la versión nueva en lugar de usar
la que tienen guardada en memoria (caché). Sin él, un celular que ya visitó la
página puede seguir mostrando la versión vieja durante días.

**Cada vez que cambies `style.css`, `data.js` o `app.js`, sube el número en los
tres lugares** (`?v=3`, luego `?v=4`, y así). Es un cambio de un segundo que
evita que tus compañeros vean contenido desactualizado.
