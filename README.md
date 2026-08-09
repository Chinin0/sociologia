# Grupos de WhatsApp - Ciencias Sociales

Página web simple (HTML + CSS + JavaScript, sin backend) que muestra todos los grupos de WhatsApp de la carrera, organizados por semestre, con buscador.

## Estructura del proyecto

```
grupos-whatsapp/
├── index.html        (la página)
├── css/style.css      (estilos)
└── js/
    ├── data.js        (AQUÍ van las materias y enlaces)
    └── app.js         (construye la página a partir de data.js)
```

## Cómo agregar o editar materias

Todo el contenido vive en `js/data.js`. No necesitas tocar ningún otro archivo.

1. Abre `js/data.js`.
2. Si es un semestre nuevo, copia un bloque completo (desde `{ titulo:` hasta el `}` que lo cierra) y pégalo dentro del arreglo `SEMESTRES`, antes del `];` final.
3. Cambia el `titulo` y la lista de `materias`. Cada materia sigue este formato:

```js
{ sigla: "CS101", grupo: "AS", nombre: "Nombre de la materia", enlace: "https://chat.whatsapp.com/xxxxxxxx" }
```

4. Guarda el archivo y recarga la página en el navegador para ver los cambios.

No es necesario saber programar: es copiar, pegar y cambiar el texto entre comillas.

## Cómo verlo en tu computadora antes de publicar

Simplemente abre `index.html` con doble clic en tu navegador. No necesita servidor ni instalación.

## Cómo publicarlo (para que los estudiantes accedan)

### Opción A: GitHub Pages (recomendado, gratis)

1. Crea una cuenta en [github.com](https://github.com) si no tienes una.
2. Crea un repositorio nuevo (por ejemplo `grupos-whatsapp`).
3. Sube estos archivos y carpetas tal cual están (puedes arrastrarlos desde la página web del repositorio, en "Add file" → "Upload files", sin necesidad de usar comandos de Git).
4. Ve a **Settings → Pages** dentro del repositorio.
5. En "Source", selecciona la rama `main` y la carpeta `/ (root)`. Guarda.
6. En un par de minutos tu página estará disponible en:
   `https://<tu-usuario>.github.io/grupos-whatsapp/`
7. Comparte ese enlace con tus compañeros por WhatsApp, grupo de curso, etc.

Cada vez que quieras agregar un semestre nuevo: edita `js/data.js` directamente en GitHub (botón de lápiz ✏️) y guarda el cambio ("Commit changes"). La página se actualiza sola en 1-2 minutos.

### Opción B: Netlify (sin necesidad de GitHub)

1. Ve a [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta completa `grupos-whatsapp` a la página.
3. Netlify te da un enlace público al instante (puedes personalizarlo luego).

## Notas sobre los datos actuales

- Se cargaron los semestres y materias que estaban en el Excel al momento de crear esta página. Cuando completes el resto, solo agrégalos siguiendo las instrucciones de arriba.
- Se corrigió un error de tipeo: el Excel decía "PIMER SEMESTRE BS" y se cambió a "Primer Semestre BS - Tarde".
- Por pedido explícito, el título "Segundo Semestre AS" se mantuvo igual en ambos bloques de esa sección, aunque el segundo bloque (materias con código 303) probablemente corresponde a Tercer Semestre. Puedes corregirlo tú mismo en `data.js` cuando gustes.
