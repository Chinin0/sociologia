/* ============================================================
   DATOS DE LOS GRUPOS DE WHATSAPP
   ============================================================
   Este es el ÚNICO archivo que necesitas editar para agregar
   semestres, turnos o materias nuevas.

   ESTRUCTURA:

   {
     titulo: "Cuarto Semestre",        <- nombre del semestre
     secciones: [                       <- turnos / paralelos
       {
         titulo: "Mañana",              <- "Mañana", "Tarde" o "Noche"
         grupo: "AS",                   <- sigla del paralelo (opcional)
         materias: [
           { sigla: "XXX000", nombre: "Nombre de la materia", enlace: "https://chat.whatsapp.com/..." }
         ]
       }
     ]
   }

   NOTA: si un semestre tiene un solo turno, la página muestra
   sus materias directamente al hacer clic (sin paso intermedio).
   ============================================================ */

const SEMESTRES = [
  {
    titulo: "Primer Semestre",
    secciones: [
      {
        titulo: "Mañana",
        grupo: "AS",
        materias: [
          { sigla: "CS101",  nombre: "Introducción a las ciencias sociales",       enlace: "https://chat.whatsapp.com/ElILIrEjUc6LUUi4H1fGe3?s=sw&p=a&mlu=0" },
          { sigla: "FIL101", nombre: "Recu. Filosofía para las ciencias sociales", enlace: "https://chat.whatsapp.com/JYfGvhm3U7zEwBv7u8WVJp?s=sw&p=a&mlu=0" },
          { sigla: "INV101", nombre: "Recurso de trabajo academico cientifico",    enlace: "https://chat.whatsapp.com/LuMirOgSqKi671mFaBCFfP?s=sw&p=a&mlu=0" },
          { sigla: "HIS101", nombre: "Historia Social Universal y Americana",      enlace: "https://chat.whatsapp.com/K9BWNLWAhUSJGTyJWdqjNN?s=sw&p=a&mlu=0" },
          { sigla: "ANT101", nombre: "Antropología socio cultural",                enlace: "https://chat.whatsapp.com/LtE3VaGDkaz1NcRiMFOCIc?s=sw&p=a&mlu=0" },
          { sigla: "ECO101", nombre: "Introduccion a la economia",                 enlace: "https://chat.whatsapp.com/K8WLnACw9eu7THKB6kLm1n?s=sw&p=a&mlu=0" }
        ]
      },
      {
        titulo: "Tarde",
        grupo: "BS",
        materias: [
          { sigla: "CSO101", nombre: "Introducción a las ciencias sociales",       enlace: "https://chat.whatsapp.com/Huaqx9HJTPk7zucmd2BYph?s=sw&p=a&mlu=0" },
          { sigla: "FIL101", nombre: "Recu. Filosofía para las ciencias sociales", enlace: "https://chat.whatsapp.com/FZPoWrLcDPMFcuGpD4VHoF?s=sw&p=a&mlu=0" },
          { sigla: "INV101", nombre: "Recurso de trabajo academico cientifico",    enlace: "https://chat.whatsapp.com/IoKJBJCkRxlHmgr2iXsRIk?s=sw&p=a&mlu=0" },
          { sigla: "HIS101", nombre: "Historia Social Universal y Americana",      enlace: "https://chat.whatsapp.com/G6pW4fbXMHSJL03ewHztAd?s=sw&p=a&mlu=0" },
          { sigla: "ANT101", nombre: "Antropología socio cultural",                enlace: "https://chat.whatsapp.com/Gxefob5lXOGGGp5o5TwKeq?s=sw&p=a&mlu=0" },
          { sigla: "ECO101", nombre: "Introduccion a la economia",                 enlace: "https://chat.whatsapp.com/LOxN1hOl5f6CeyWPlO0slg?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  },

  {
    titulo: "Segundo Semestre",
    secciones: [
      {
        titulo: "Grupo AS",
        grupo: "AS",
        materias: [
          { sigla: "CSO202", nombre: "Sociología General",            enlace: "https://chat.whatsapp.com/DMdg2fHjRD55z29tnoCM7G?s=sw&p=a&mlu=0" },
          { sigla: "INV202", nombre: "Métodos y Tec.de INV.Social I",   enlace: "https://chat.whatsapp.com/LHn0VyRIq3oH5GH7xfdpgF?s=sw&p=a&mlu=0" },
          { sigla: "EST201", nombre: "Estadística Social I",            enlace: "https://chat.whatsapp.com/DPlBbDm8j358wA5RLpTtTQ?s=sw&p=a&mlu=0" },
          { sigla: "HIS202", nombre: "Historia Social Nacional",        enlace: "https://chat.whatsapp.com/I5XgRan9XcZG0j8UatBs1A?s=sw&p=a&mlu=0" },
          { sigla: "ANT202", nombre: "Antropología Social Andina",      enlace: "https://chat.whatsapp.com/CxR2eltMOhD0H4iynCfhNn?s=sw&p=a&mlu=0" },
          { sigla: "PSI201", nombre: "Introducción a la Psicología",    enlace: "https://chat.whatsapp.com/BCVmNC2h94z9CfGWPqcI7i?s=sw&p=a&mlu=0" },
          { sigla: "ECO202", nombre: "Economía Política",               enlace: "https://chat.whatsapp.com/IdQCdlFwFGhI5dIP9bQpqO?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  },

  {
    titulo: "Tercer Semestre",
    secciones: [
      {
        titulo: "Grupo AS",
        grupo: "AS",
        materias: [
          { sigla: "CSO303", nombre: "Teoría Sociológica I",                    enlace: "https://chat.whatsapp.com/JZL7nJe1lUS9rafL4Fg1u8?s=sw&p=a&mlu=0" },
          { sigla: "INV303", nombre: "Métodos y Tec.de INV.Social II",          enlace: "https://chat.whatsapp.com/CS2FruCYdSmCrNtHjETiQ1?s=sw&p=a&mlu=0" },
          { sigla: "EST302", nombre: "Estadística Social II",                   enlace: "https://chat.whatsapp.com/GbHH9gLUMgS7zh4x5OC1sn?s=sw&p=a&mlu=0" },
          { sigla: "HIS303", nombre: "Historia Social Nacional",                enlace: "https://chat.whatsapp.com/D3Vo7Eu3TMsF1GnsQqhdF1?s=sw&p=a&mlu=0" },
          { sigla: "PSI302", nombre: "Psicología Social",                       enlace: "https://chat.whatsapp.com/BS9wxZl4RgtHCjWJXn88ZX?s=sw&p=a&mlu=0" },
          { sigla: "ANT",    nombre: "Antropología Soc. De Tierra Bajas",       enlace: "https://chat.whatsapp.com/C4mwk6hDqD74uacZYarp8v?s=sw&p=a&mlu=0" },
          { sigla: "CSO304", nombre: "Teoría de desarrollo Económica y Social", enlace: "https://chat.whatsapp.com/IE6MYOjezoe8zrx3kNiF1Z?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  }
];
