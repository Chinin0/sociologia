/* ============================================================
   DATOS DE LOS GRUPOS DE WHATSAPP
   ============================================================
   Este es el UNICO archivo que necesitas editar para agregar
   semestres, turnos o materias nuevas.

   ESTRUCTURA:

   {
     titulo: "Decimo Semestre",         <- nombre del semestre
     secciones: [                        <- turnos / paralelos
       {
         titulo: "Manana",               <- "Manana", "Tarde", "Noche" o "Grupo AS"
         grupo: "AS",                    <- sigla del paralelo (opcional)
         materias: [
           { sigla: "XXX000", nombre: "Nombre de la materia", enlace: "https://chat.whatsapp.com/..." }
         ]
       }
     ]
   }

   RECUERDA: al cambiar este archivo, sube el numero de version
   en index.html (?v=4, luego ?v=5, y asi) para que los celulares
   no se queden con la lista vieja guardada en cache.

   NOTA: si un semestre tiene un solo turno, la pagina muestra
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
          { sigla: "CS101",    nombre: "Introducción a las ciencias sociales",         enlace: "https://chat.whatsapp.com/ElILIrEjUc6LUUi4H1fGe3?s=sw&p=a&mlu=0" },
          { sigla: "FIL101",   nombre: "Recu. Filosofía para las ciencias sociales",   enlace: "https://chat.whatsapp.com/JYfGvhm3U7zEwBv7u8WVJp?s=sw&p=a&mlu=0" },
          { sigla: "INV101",   nombre: "Recurso de trabajo academico cientifico",      enlace: "https://chat.whatsapp.com/LuMirOgSqKi671mFaBCFfP?s=sw&p=a&mlu=0" },
          { sigla: "HIS101",   nombre: "Historia Social Universal y Americana",        enlace: "https://chat.whatsapp.com/K9BWNLWAhUSJGTyJWdqjNN?s=sw&p=a&mlu=0" },
          { sigla: "ANT101",   nombre: "Antropología socio cultural",                  enlace: "https://chat.whatsapp.com/LtE3VaGDkaz1NcRiMFOCIc?s=sw&p=a&mlu=0" },
          { sigla: "ECO101",   nombre: "Introduccion a la economia",                   enlace: "https://chat.whatsapp.com/K8WLnACw9eu7THKB6kLm1n?s=sw&p=a&mlu=0" }
        ]
      },
      {
        titulo: "Tarde",
        grupo: "BS",
        materias: [
          { sigla: "CSO101",   nombre: "Introducción a las ciencias sociales",         enlace: "https://chat.whatsapp.com/Huaqx9HJTPk7zucmd2BYph?s=sw&p=a&mlu=0" },
          { sigla: "FIL101",   nombre: "Recu. Filosofía para las ciencias sociales",   enlace: "https://chat.whatsapp.com/FZPoWrLcDPMFcuGpD4VHoF?s=sw&p=a&mlu=0" },
          { sigla: "INV101",   nombre: "Recurso de trabajo academico cientifico",      enlace: "https://chat.whatsapp.com/IoKJBJCkRxlHmgr2iXsRIk?s=sw&p=a&mlu=0" },
          { sigla: "HIS101",   nombre: "Historia Social Universal y Americana",        enlace: "https://chat.whatsapp.com/G6pW4fbXMHSJL03ewHztAd?s=sw&p=a&mlu=0" },
          { sigla: "ANT101",   nombre: "Antropología socio cultural",                  enlace: "https://chat.whatsapp.com/Gxefob5lXOGGGp5o5TwKeq?s=sw&p=a&mlu=0" },
          { sigla: "ECO101",   nombre: "Introduccion a la economia",                   enlace: "https://chat.whatsapp.com/LOxN1hOl5f6CeyWPlO0slg?s=sw&p=a&mlu=0" }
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
          { sigla: "CSO202",   nombre: "Sociología General",              enlace: "https://chat.whatsapp.com/DMdg2fHjRD55z29tnoCM7G?s=sw&p=a&mlu=0" },
          { sigla: "INV202",   nombre: "Métodos y Tec.de INV.Social I",   enlace: "https://chat.whatsapp.com/LHn0VyRIq3oH5GH7xfdpgF?s=sw&p=a&mlu=0" },
          { sigla: "EST201",   nombre: "Estadística Social I",            enlace: "https://chat.whatsapp.com/DPlBbDm8j358wA5RLpTtTQ?s=sw&p=a&mlu=0" },
          { sigla: "HIS202",   nombre: "Historia Social Nacional",        enlace: "https://chat.whatsapp.com/I5XgRan9XcZG0j8UatBs1A?s=sw&p=a&mlu=0" },
          { sigla: "ANT202",   nombre: "Antropología Social Andina",      enlace: "https://chat.whatsapp.com/CxR2eltMOhD0H4iynCfhNn?s=sw&p=a&mlu=0" },
          { sigla: "PSI201",   nombre: "Introducción a la Psicología",    enlace: "https://chat.whatsapp.com/BCVmNC2h94z9CfGWPqcI7i?s=sw&p=a&mlu=0" },
          { sigla: "ECO202",   nombre: "Economía Política",               enlace: "https://chat.whatsapp.com/IdQCdlFwFGhI5dIP9bQpqO?s=sw&p=a&mlu=0" }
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
          { sigla: "CSO303",   nombre: "Teoría Sociológica I",                      enlace: "https://chat.whatsapp.com/JZL7nJe1lUS9rafL4Fg1u8?s=sw&p=a&mlu=0" },
          { sigla: "INV303",   nombre: "Métodos y Tec.de INV.Social II",            enlace: "https://chat.whatsapp.com/CS2FruCYdSmCrNtHjETiQ1?s=sw&p=a&mlu=0" },
          { sigla: "EST302",   nombre: "Estadística Social II",                     enlace: "https://chat.whatsapp.com/GbHH9gLUMgS7zh4x5OC1sn?s=sw&p=a&mlu=0" },
          { sigla: "HIS303",   nombre: "Historia Social Nacional",                  enlace: "https://chat.whatsapp.com/D3Vo7Eu3TMsF1GnsQqhdF1?s=sw&p=a&mlu=0" },
          { sigla: "PSI302",   nombre: "Psicología Social",                         enlace: "https://chat.whatsapp.com/BS9wxZl4RgtHCjWJXn88ZX?s=sw&p=a&mlu=0" },
          { sigla: "ANT",      nombre: "Antropología Soc. De Tierra Bajas",         enlace: "https://chat.whatsapp.com/C4mwk6hDqD74uacZYarp8v?s=sw&p=a&mlu=0" },
          { sigla: "CSO304",   nombre: "Teoría de desarrollo Económica y Social",   enlace: "https://chat.whatsapp.com/IE6MYOjezoe8zrx3kNiF1Z?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  },

  {
    titulo: "Cuarto Semestre",
    secciones: [
      {
        titulo: "Grupo AS",
        grupo: "AS",
        materias: [
          { sigla: "CSO405",   nombre: "Teoría Sociológica II",               enlace: "https://chat.whatsapp.com/JlZUZ1glnRs4YonTc30lXQ?s=sw&p=a&mlu=0" },
          { sigla: "PSO401",   nombre: "Gerencia de Proyecto Social I",       enlace: "https://chat.whatsapp.com/JYPPxFkRm5M9rzuQjC5vLv?s=sw&p=a&mlu=0" },
          { sigla: "GSO401",   nombre: "Gestión Social I",                    enlace: "https://chat.whatsapp.com/KHItzrRiCdGKEVyZktHSxg?s=sw&p=a&mlu=0" },
          { sigla: "INV404",   nombre: "Métodos y Tec. de Inv. Social III",   enlace: "https://chat.whatsapp.com/IbpPbDnPI6yJisZgVT4Btr?s=sw&p=a&mlu=0" },
          { sigla: "CSO406",   nombre: "Sociología Rural",                    enlace: "https://chat.whatsapp.com/LwUL0a0Wn79IcRRJsUxdK9?s=sw&p=a&mlu=0" },
          { sigla: "CSO407",   nombre: "Epistemología de las Cs. Sociales",   enlace: "https://chat.whatsapp.com/BdfgxIFTG6HJmnSeWAOiGw?s=sw&p=a&mlu=0" },
          { sigla: "CSO408",   nombre: "Realidad Nacional Regional",          enlace: "https://chat.whatsapp.com/GtgLzls89YlEbz0YDl4TLZ?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  },

  {
    titulo: "Quinto Semestre",
    secciones: [
      {
        titulo: "Grupo AS",
        grupo: "AS",
        materias: [
          { sigla: "CSO509",   nombre: "Teoría Sociológica III",               enlace: "https://chat.whatsapp.com/DGp2N4Hlvx09t76fXBWEB6?s=sw&p=a&mlu=0" },
          { sigla: "CSO510",   nombre: "Sociología de la Población",           enlace: "https://chat.whatsapp.com/BLlCy6Sp2vn2G3moZAnZZ1?s=sw&p=a&mlu=0" },
          { sigla: "CSO511",   nombre: "Desarrollo Institucional",             enlace: "https://chat.whatsapp.com/IQJcFnCvuSSBxnocbfabMG?s=sw&p=a&mlu=0" },
          { sigla: "CSO512",   nombre: "Planificación y Políticas Públicas",   enlace: "https://chat.whatsapp.com/JDeajzwcKgN3E7WWh8ZvMx?s=sw&p=a&mlu=0" },
          { sigla: "PSO502",   nombre: "Gerencia de Proyectos Social II",      enlace: "https://chat.whatsapp.com/DK7OYSFt8tUIxLVJw1BofT?s=sw&p=a&mlu=0" },
          { sigla: "GSO502",   nombre: "Gestión Social II",                    enlace: "https://chat.whatsapp.com/GEMjW8I83JWJRkWHHXeGKn?s=sw&p=a&mlu=0" },
          { sigla: "COM501",   nombre: "Enfoque de y Tec. de Com. y Org.",     enlace: "https://chat.whatsapp.com/KWEfJCktM5k8gxlY990ArS?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  },

  {
    titulo: "Sexto Semestre",
    secciones: [
      {
        titulo: "Grupo AS",
        grupo: "AS",
        materias: [
          { sigla: "TPS601",   nombre: "Taller de Desarrollo Institucional",              enlace: "https://chat.whatsapp.com/Gk3lyOVJlNADTjGqyoNu5p?s=sw&p=a&mlu=0" },
          { sigla: "TPS603",   nombre: "Taller de Gerencia en Proyectos Soc.",            enlace: "https://chat.whatsapp.com/HHjaJzMyYVS6gfij5HtLG9?s=sw&p=a&mlu=0" },
          { sigla: "TPS602",   nombre: "Taller de Planificación de Políticas Públicas",   enlace: "https://chat.whatsapp.com/Kg0YTDSYR4e5aG5MKAQqoc?s=sw&p=a&mlu=0" },
          { sigla: "TPS604",   nombre: "Taller de Gestión Social",                        enlace: "https://chat.whatsapp.com/JlQI25VfTc8G0tmfpYVYn4?s=sw&p=a&mlu=0" },
          { sigla: "CSO613",   nombre: "Teoría Sociológica IV",                           enlace: "https://chat.whatsapp.com/C5CfZHl0316Glqz6Ok1Ic5?s=sw&p=a&mlu=0" },
          { sigla: "CSO614",   nombre: "Cibersociología",                                 enlace: "https://chat.whatsapp.com/Ledfi3FSG7r97tEo7AMQkj?s=sw&p=a&mlu=0" },
          { sigla: "SAI401",   nombre: "Actores Sociales, Poder y Ciudadanía",            enlace: "https://chat.whatsapp.com/L0YGmkbrp6MGhtRhvT0xJl?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  },

  {
    titulo: "Séptimo Semestre",
    secciones: [
      {
        titulo: "Grupo AS",
        grupo: "AS",
        materias: [
          { sigla: "CSO715",   nombre: "Sociología del Género",           enlace: "https://chat.whatsapp.com/KmHZMNsElHhC3T1zljI7RE?s=sw&p=a&mlu=0" },
          { sigla: "CSO716",   nombre: "Sociología del Medio Ambiente",   enlace: "https://chat.whatsapp.com/E6ofrjt1wiLGZTOoEw3PzY?s=sw&p=a&mlu=0" },
          { sigla: "CSO717",   nombre: "Sociología de Conflicto",         enlace: "https://chat.whatsapp.com/CX69APADH292ocitQUetAN?s=sw&p=a&mlu=0" },
          { sigla: "CSO718",   nombre: "Sociología Urbana",               enlace: "https://chat.whatsapp.com/B90R1PsOsAa6dtuxeCGAC2?s=sw&p=a&mlu=0" },
          { sigla: "CSO719",   nombre: "Sociología Política",             enlace: "https://chat.whatsapp.com/E4HRidWiPPvGuY8Qh28Wfe?s=sw&p=a&mlu=0" },
          { sigla: "IFS701",   nombre: "Informática Social",              enlace: "https://chat.whatsapp.com/Ls9Umwc7dcJEBebxC6TYrZ?s=sw&p=a&mlu=0" },
          { sigla: "CSO720",   nombre: "Pensamiento Social Boliviano",    enlace: "https://chat.whatsapp.com/Kia8ehd9jEB3e4mfAID2Xv?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  },

  {
    titulo: "Octavo Semestre",
    secciones: [
      {
        titulo: "Grupo AS",
        grupo: "AS",
        materias: [
          { sigla: "TPS805",   nombre: "Práctica Institucional",                enlace: "https://chat.whatsapp.com/LdVpAVRaojJFwJMjCsDcTn?s=sw&p=a&mlu=0" },
          { sigla: "CSO822",   nombre: "Sociología de las Formas Simbólicas",   enlace: "https://chat.whatsapp.com/BgGLOlzXzmPH0HzjubfCjQ?s=sw&p=a&mlu=0" },
          { sigla: "CSO821",   nombre: "Pensamiento Social Latinoamericano",    enlace: "https://chat.whatsapp.com/L7RmnIBvLyH3YHS07lzoOy?s=sw&p=a&mlu=0" },
          { sigla: "TPS806",   nombre: "Elaboración de Trabajo Científico",     enlace: "https://chat.whatsapp.com/LMOB2kAHwa6HDALcffTGPh?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  },

  {
    titulo: "Noveno Semestre",
    secciones: [
      {
        titulo: "Grupo AS",
        grupo: "AS",
        materias: [
          { sigla: "GRL001",   nombre: "Modalidad de Graduación",   enlace: "https://chat.whatsapp.com/ENPMayYB0cM9THf885cPpj?s=sw&p=a&mlu=0" }
        ]
      }
    ]
  }
];
