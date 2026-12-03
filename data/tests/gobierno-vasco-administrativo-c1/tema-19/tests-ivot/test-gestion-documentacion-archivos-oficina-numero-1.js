/**
 * Datos extraídos de "TEST TEMA 19 Nº1.pdf".
 * El contenido de las preguntas, opciones y soluciones se conserva sin interpretaciones.
 */
const test = {
  schemaVersion: 1,
  id: "test-gestion-documentacion-archivos-oficina-numero-1",
  autor: { id: "ivot", nombre: "IVOT" },
  titulo: "Test Nº1. Gestión de la documentación en los archivos de oficina. Conceptos básicos. Documentación electrónica. Sistema de archivo de la administración pública de la comunidad autónoma de euskadi.",
  clasificacion: {
    administracion: "EUSKO JAURLARITZA / GOBIERNO VASCO",
    oposicion: "Cuerpo Administrativo",
    grupo: "C1",
    escala: "Escala Administrativa",
    tema: {
      numero: "19",
      titulo: "Gestión de la documentación en los archivos de oficina. Conceptos básicos. Documentación electrónica. Sistema de Archivo de la Administración Pública de la Comunidad Autónoma de Euskadi.",
    },
  },
  fuente: { archivo: "TEST TEMA 19 Nº1.pdf", paginas: 3 },
  preguntas: [
    {
      id: 1,
      enunciado: "Documento:",
      opciones: [{ id: "a", texto: "Toda expresión en lenguaje natural o convencional y cualquier otra expresión gráfica, sonora o en imagen, recogida en cualquier tipo de soporte material." }, { id: "b", texto: "No se incluyen los soportes informáticos." }, { id: "c", texto: "Las respuestas a y b son correctas." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "a",
    },
    {
      id: 2,
      enunciado: "Toda información registrada, independientemente de su forma y características, recibida, creada o conservada por una institución, entidad o individuo en el desempeño de sus funciones:",
      opciones: [{ id: "a", texto: "Documento de archivo." }, { id: "b", texto: "Documentación de apoyo informativo." }, { id: "c", texto: "Expediente." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "a",
    },
    {
      id: 3,
      enunciado: "Aquellos documentos (impresos, fotocopias de documentos administrativos, fotocopias de disposiciones normativas, folletos, etc.) Cuya utilidad para la administración radica exclusivamente en su contenido informativo para apoyo de la gestión administrativa:",
      opciones: [{ id: "a", texto: "Documento de archivo." }, { id: "b", texto: "Documentación de apoyo informativo." }, { id: "c", texto: "Expediente." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "b",
    },
    {
      id: 4,
      enunciado: "No es documentación susceptible de integración en los expedientes ni de conservación en los archivos.",
      opciones: [{ id: "a", texto: "Documento de archivo." }, { id: "b", texto: "Documentación de apoyo informativo." }, { id: "c", texto: "Expediente." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "b",
    },
    {
      id: 5,
      enunciado: "Son originales, se generan en el curso de la tramitación administrativa, tienen valor probatorio, pueden ser patrimonio documental, conforman expedientes y series y son objeto de transferencia al siguiente nivel de archivo:",
      opciones: [{ id: "a", texto: "Documento de archivo." }, { id: "b", texto: "Documentación de apoyo informativo." }, { id: "c", texto: "Expediente." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "a",
    },
    {
      id: 6,
      enunciado: "En el marco del esquema nacional de interoperabilidad se incluye:",
      opciones: [{ id: "a", texto: "Los documentos electrónicos producidos por las administraciones públicas en el ejercicio de sus competencias." }, { id: "b", texto: "Los documentos electrónicos aportados por los ciudadanos en el contexto de un procedimiento concreto." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "c",
    },
    {
      id: 7,
      enunciado: "Objeto digital administrativo que contiene la información (datos) y los datos asociados a esa información (firma y metadatos).",
      opciones: [{ id: "a", texto: "Documento electrónico." }, { id: "b", texto: "Documento administrativo electrónico." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "c",
    },
    {
      id: 8,
      enunciado: "Información de cualquier naturaleza en forma electrónica, archivada en un soporte electrónico según un formato determinado y susceptible de identificación y tratamiento diferenciado.",
      opciones: [{ id: "a", texto: "Documento electrónico." }, { id: "b", texto: "Documento administrativo electrónico." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "a",
    },
    {
      id: 9,
      enunciado: "Las características que deben cumplir los documentos electrónicos administrativos para ser considerados válidos son:",
      opciones: [{ id: "a", texto: "Contener información de cualquier naturaleza archivada en un soporte electrónico, según un formato determinado, susceptible de identificación y tratamiento diferenciado." }, { id: "b", texto: "Disponer de los datos de identificación que permitan su individualización, sin que sea posible su incorporación a un expediente electrónico." }, { id: "c", texto: "Incorporar los metadatos mínimos exigidos por el esquema nacional de seguridad." }, { id: "d", texto: "Todas las respuestas anteriores son correctas." }],
      respuestaCorrecta: "a",
    },
    {
      id: 10,
      enunciado: "Las características que deben cumplir los documentos electrónicos administrativos para ser considerados válidos son:",
      opciones: [{ id: "a", texto: "Incorporar una referencia temporal del momento en que han sido emitidos." }, { id: "b", texto: "Incorporar las firmas electrónicas que correspondan de acuerdo con lo previsto en la normativa aplicable." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "c",
    },
    {
      id: 11,
      enunciado: "Los componentes de un documento electrónico son:",
      opciones: [{ id: "a", texto: "Contenido, entendido como conjunto de datos o información del documento." }, { id: "b", texto: "Metadatos del documento electrónico." }, { id: "c", texto: "En su caso, firma electrónica." }, { id: "d", texto: "Todas las respuestas son correctas." }],
      respuestaCorrecta: "d",
    },
    {
      id: 12,
      enunciado: "La firma electrónica: conjunto de datos en forma electrónica que:",
      opciones: [{ id: "a", texto: "Permite detectar cualquier cambio posterior de los datos firmados." }, { id: "b", texto: "Está vinculada al firmante de manera única y a los datos a los que se refiere." }, { id: "c", texto: "Ha sido creada por medios que el firmante puede mantener bajo su exclusivo control." }, { id: "d", texto: "Todas las respuestas son correctas." }],
      respuestaCorrecta: "d",
    },
    {
      id: 13,
      enunciado: "Metadatos del documento electrónico:",
      opciones: [{ id: "a", texto: "Proporcionan contexto al contenido, estructura y firma de un documento." }, { id: "b", texto: "Contribuyen en el valor probatorio y fiabilidad de este a lo largo del tiempo como evidencia electrónica de las actividades y procedimientos." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "c",
    },
  ],
};

export { test };
export default test;
