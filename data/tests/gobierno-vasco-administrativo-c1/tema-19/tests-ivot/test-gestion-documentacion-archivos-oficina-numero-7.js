/**
 * Datos extraídos de "TEST TEMA 19 Nº7.pdf".
 * El contenido de las preguntas, opciones y soluciones se conserva sin interpretaciones.
 */
const test = {
  schemaVersion: 1,
  id: "test-gestion-documentacion-archivos-oficina-numero-7",
  autor: { id: "ivot", nombre: "IVOT" },
  titulo: "TEST 7. Gestión de la documentación en los archivos de oficina. Conceptos básicos. Documentación electrónica. Sistema de Archivo de la Administración Pública de la Comunidad Autónoma de Euskadi.",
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
  fuente: { archivo: "TEST TEMA 19 Nº7.pdf", paginas: 4 },
  preguntas: [
    {
      id: 1,
      enunciado: "Para transformar un documento en papel original en un documento electrónico con valor jurídico se permite realizar un proceso de sustitución del documento original por:",
      opciones: [{ id: "a", texto: "La copia electrónica auténtica." }, { id: "b", texto: "La copia electrónica autenticada." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "a",
    },
    {
      id: 2,
      enunciado: "Este proceso se realizará en dos pasos:",
      opciones: [{ id: "a", texto: "El primero, la creación de una copia electrónica auténtica." }, { id: "b", texto: "El segundo, la conservación del documento original en papel en el archivo general." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "a",
    },
    {
      id: 3,
      enunciado: "Para ello se utiliza un componente de digitalización segura que combina:",
      opciones: [{ id: "a", texto: "las técnicas de un escáner." }, { id: "b", texto: "un cotejo que realiza el funcionario entre el producto obtenido por el escáner y el documento original." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna respuesta es correcta." }],
      respuestaCorrecta: "c",
    },
    {
      id: 4,
      enunciado: "El escáner actúa sobre el documento en papel obteniendo una imagen electrónica no manipulada que respeta los requisitos definidos en las normas técnicas del:",
      opciones: [{ id: "a", texto: "Esquema Nacional de Seguridad." }, { id: "b", texto: "Esquema Nacional de Interoperabilidad." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "b",
    },
    {
      id: 5,
      enunciado: "Si el cotejo que hace el funcionario es positivo:",
      opciones: [{ id: "a", texto: "El segundo paso termina con la firma del nuevo documento electrónico." }, { id: "b", texto: "La firma del nuevo documento electrónico se hace mediante un sello electrónico de nivel medio." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna respuesta es correcta." }],
      respuestaCorrecta: "b",
    },
    {
      id: 6,
      enunciado: "Por lo tanto, en el primer paso se ha obtenido una copia electrónica auténtica del documento original:",
      opciones: [{ id: "a", texto: "Aún no puede destruirse el documento original." }, { id: "b", texto: "El documento original aún tiene valor primario." }, { id: "c", texto: "Para terminar el proceso de sustitución que culmine con la destrucción del documento se deberá de dar el segundo paso, el cuál modificará los metadatos del documento electrónico que pasará a poseer ese valor primario y que rellenará el metadato que indica la fecha de sustitución del documento por su copia electrónica auténtica." }, { id: "d", texto: "Todas las respuestas son correctas." }],
      respuestaCorrecta: "d",
    },
    {
      id: 7,
      enunciado: "Para la ejecución de este segundo paso la documentación a eliminar deberá pertenecer a una serie documental valorada por:",
      opciones: [{ id: "a", texto: "la COVASADE en la que se haya determinado la posibilidad de sustitución." }, { id: "b", texto: "El archivo de oficina o gestión." }, { id: "c", texto: "La unidad administrativa responsable de esa documentación." }, { id: "d", texto: "DOKUSI." }],
      respuestaCorrecta: "a",
    },
    {
      id: 8,
      enunciado: "Debe responder a su obligación jurídica, legal y administrativa de conservación a largo plazo de la documentación que alberga en su plataforma digital:",
      opciones: [{ id: "a", texto: "la COVASADE en la que se haya determinado la posibilidad de sustitución." }, { id: "b", texto: "El archivo de oficina o gestión." }, { id: "c", texto: "La unidad administrativa responsable de esa documentación." }, { id: "d", texto: "DOKUSI." }],
      respuestaCorrecta: "d",
    },
    {
      id: 9,
      enunciado: "Debe garantizar la seguridad, disponibilidad, confidencialidad, integridad, autenticidad y conservación de la información.",
      opciones: [{ id: "a", texto: "la COVASADE en la que se haya determinado la posibilidad de sustitución." }, { id: "b", texto: "El archivo de oficina o gestión." }, { id: "c", texto: "La unidad administrativa responsable de esa documentación." }, { id: "d", texto: "DOKUSI." }],
      respuestaCorrecta: "d",
    },
    {
      id: 10,
      enunciado: "Los mecanismos de preservación a largo plazo propuestos en DOKUSI se basan en cinco elementos principales:",
      opciones: [{ id: "a", texto: "Utilización de formatos de firma longeva (formatos de firma simple) en los documentos electrónicos generados por el Gobierno Vasco." }, { id: "b", texto: "Gestión del ciclo de vida de la firma electrónica, mediante un proceso de resellado de firmas que evita la caducidad de estas en los 5 años siguientes." }, { id: "c", texto: "Utilización de formatos longevos de documentos electrónicos (PDF-A) en todos los documentos generados por el Gobierno Vasco." }, { id: "d", texto: "Todas las respuestas anteriores son correctas." }],
      respuestaCorrecta: "c",
    },
    {
      id: 11,
      enunciado: "Es correcto señalar:",
      opciones: [{ id: "a", texto: "La gestión de la obsolescencia de los formatos de los documentos electrónicos, en coordinación con el catálogo de estándares del Gobierno Vasco que coincide con el del Esquema Nacional de Seguridad." }, { id: "b", texto: "Cuando un formato de documento electrónico utilizado por la Administración sea considerado obsoleto, se seguirá un procedimiento normalizado de copiado autentico de dichos documentos, con cambio de formato a uno nuevo que esté dentro del catálogo." }, { id: "c", texto: "La custodia de los documentos electrónicos en un entorno seguro utilizando las normas del Esquema Nacional de Seguridad." }, { id: "d", texto: "Todas las respuestas anteriores son correctas." }],
      respuestaCorrecta: "d",
    },
  ],
};

export { test };
export default test;
