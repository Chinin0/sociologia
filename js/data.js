// ============================================================
//  DATOS DE LOS GRUPOS DE WHATSAPP
// ============================================================
// Para agregar más semestres o materias en el futuro, solo
// copia el patrón de un bloque y agrégalo al arreglo SEMESTRES.
//
// Cada semestre tiene:
//   titulo   -> el nombre que se muestra como encabezado
//   materias -> lista de materias con: sigla, grupo, nombre, enlace
// ============================================================

const SEMESTRES = [
  {
    titulo: "Primer Semestre AS - Mañana",
    materias: [
      { sigla: "CS101", grupo: "AS", nombre: "Introducción a las ciencias sociales", enlace: "https://chat.whatsapp.com/ElILIrEjUc6LUUi4H1fGe3?s=sw&p=a&mlu=0" },
      { sigla: "FIL101", grupo: "AS", nombre: "Recu. Filosofía para las ciencias sociales", enlace: "https://chat.whatsapp.com/JYfGvhm3U7zEwBv7u8WVJp?s=sw&p=a&mlu=0" },
      { sigla: "INV101", grupo: "AS", nombre: "Recurso de trabajo academico cientifico", enlace: "https://chat.whatsapp.com/LuMirOgSqKi671mFaBCFfP?s=sw&p=a&mlu=0" },
      { sigla: "HIS101", grupo: "AS", nombre: "Historia Social Universal y Americana", enlace: "https://chat.whatsapp.com/K9BWNLWAhUSJGTyJWdqjNN?s=sw&p=a&mlu=0" },
      { sigla: "ANT101", grupo: "AS", nombre: "Antropología socio cultural", enlace: "https://chat.whatsapp.com/LtE3VaGDkaz1NcRiMFOCIc?s=sw&p=a&mlu=0" },
      { sigla: "ECO101", grupo: "AS", nombre: "Introduccion a la economia", enlace: "https://chat.whatsapp.com/K8WLnACw9eu7THKB6kLm1n?s=sw&p=a&mlu=0" }
    ]
  },
  {
    titulo: "Primer Semestre BS - Tarde",
    materias: [
      { sigla: "CSO101", grupo: "BS", nombre: "Introducción a las ciencias sociales", enlace: "https://chat.whatsapp.com/Huaqx9HJTPk7zucmd2BYph?s=sw&p=a&mlu=0" },
      { sigla: "FIL101", grupo: "BS", nombre: "Recu. Filosofía para las ciencias sociales", enlace: "https://chat.whatsapp.com/FZPoWrLcDPMFcuGpD4VHoF?s=sw&p=a&mlu=0" },
      { sigla: "INV101", grupo: "BS", nombre: "Recurso de trabajo academico cientifico", enlace: "https://chat.whatsapp.com/IoKJBJCkRxlHmgr2iXsRIk?s=sw&p=a&mlu=0" },
      { sigla: "HIS101", grupo: "BS", nombre: "Historia Social Universal y Americana", enlace: "https://chat.whatsapp.com/G6pW4fbXMHSJL03ewHztAd?s=sw&p=a&mlu=0" },
      { sigla: "ANT101", grupo: "BS", nombre: "Antropología socio cultural", enlace: "https://chat.whatsapp.com/Gxefob5lXOGGGp5o5TwKeq?s=sw&p=a&mlu=0" },
      { sigla: "ECO101", grupo: "BS", nombre: "Introduccion a la economia", enlace: "https://chat.whatsapp.com/LOxN1hOl5f6CeyWPlO0slg?s=sw&p=a&mlu=0" }
    ]
  },
  {
    titulo: "Segundo Semestre AS",
    materias: [
      { sigla: "CSO202", grupo: "AS", nombre: "Sociología General", enlace: "https://chat.whatsapp.com/DMdg2fHjRD55z29tnoCM7G?s=sw&p=a&mlu=0" },
      { sigla: "INV202", grupo: "AS", nombre: "Métodos y Tec.de INV.Social I", enlace: "https://chat.whatsapp.com/LHn0VyRIq3oH5GH7xfdpgF?s=sw&p=a&mlu=0" },
      { sigla: "EST201", grupo: "AS", nombre: "Estadística Social I", enlace: "https://chat.whatsapp.com/DPlBbDm8j358wA5RLpTtTQ?s=sw&p=a&mlu=0" },
      { sigla: "HIS202", grupo: "AS", nombre: "Historia Social Nacional", enlace: "https://chat.whatsapp.com/I5XgRan9XcZG0j8UatBs1A?s=sw&p=a&mlu=0" },
      { sigla: "ANT202", grupo: "AS", nombre: "Antropología Social Andina", enlace: "https://chat.whatsapp.com/CxR2eltMOhD0H4iynCfhNn?s=sw&p=a&mlu=0" },
      { sigla: "PSI201", grupo: "AS", nombre: "Introducción a la Psicología", enlace: "https://chat.whatsapp.com/BCVmNC2h94z9CfGWPqcI7i?s=sw&p=a&mlu=0" },
      { sigla: "ECO202", grupo: "AS", nombre: "Economía Política", enlace: "https://chat.whatsapp.com/IdQCdlFwFGhI5dIP9bQpqO?s=sw&p=a&mlu=0" }
    ]
  },
  {
    titulo: "Segundo Semestre AS",
    materias: [
      { sigla: "CSO303", grupo: "AS", nombre: "Teoría Sociológica I", enlace: "https://chat.whatsapp.com/JZL7nJe1lUS9rafL4Fg1u8?s=sw&p=a&mlu=0" },
      { sigla: "INV303", grupo: "AS", nombre: "Métodos y Tec.de INV.Social II", enlace: "https://chat.whatsapp.com/CS2FruCYdSmCrNtHjETiQ1?s=sw&p=a&mlu=0" },
      { sigla: "EST302", grupo: "AS", nombre: "Estadística Social II", enlace: "https://chat.whatsapp.com/GbHH9gLUMgS7zh4x5OC1sn?s=sw&p=a&mlu=0" },
      { sigla: "HIS303", grupo: "AS", nombre: "Historia Social Nacional", enlace: "https://chat.whatsapp.com/D3Vo7Eu3TMsF1GnsQqhdF1?s=sw&p=a&mlu=0" },
      { sigla: "PSI302", grupo: "AS", nombre: "Psicología Social", enlace: "https://chat.whatsapp.com/BS9wxZl4RgtHCjWJXn88ZX?s=sw&p=a&mlu=0" },
      { sigla: "ANT", grupo: "AS", nombre: "Antropología Soc. De Tierra Bajas", enlace: "https://chat.whatsapp.com/C4mwk6hDqD74uacZYarp8v?s=sw&p=a&mlu=0" },
      { sigla: "CSO304", grupo: "AS", nombre: "Teoría de desarrollo Económica y Social", enlace: "https://chat.whatsapp.com/IE6MYOjezoe8zrx3kNiF1Z?s=sw&p=a&mlu=0" }
    ]
  }
];
