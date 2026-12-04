/**
 * Datos extraídos de "TEST TEMA 20 Nº2.pdf.pdf".
 * El contenido de las preguntas, opciones y soluciones se conserva sin interpretaciones.
 */
const test = {
  schemaVersion: 1,
  id: "test-registros-electronicos-euskadi-numero-2",
  autor: { id: "ivot", nombre: "IVOT" },
  titulo: "TEST 2. Organización y funcionamiento de los registros electrónicos de documentos en la Comunidad Autónoma de Euskadi. El Sistema de intercambio registral. Sistemas de interoperabilidad.",
  clasificacion: {
    administracion: "EUSKO JAURLARITZA / GOBIERNO VASCO",
    oposicion: "Cuerpo Administrativo",
    grupo: "C1",
    escala: "Escala Administrativa",
    tema: {
      numero: "20",
      titulo: "Organización y funcionamiento de los registros electrónicos de documentos en la Comunidad Autónoma de Euskadi. El Sistema de intercambio registral. Sistemas de interoperabilidad.",
    },
  },
  fuente: { archivo: "TEST TEMA 20 Nº2.pdf", paginas: 5 },
  preguntas: [
    {
      id: 1,
      enunciado: "Dispondrá de un Registro Electrónico General: artículo 16",
      opciones: [{ id: "a", texto: "Cada órgano administrativo." }, { id: "b", texto: "Cada Administración Pública." }, { id: "c", texto: "Cada organismo público." }, { id: "d", texto: "Cada entidad vinculada o dependiente de una Administración Pública." }],
      respuestaCorrecta: "b",
    },
    {
      id: 2,
      enunciado: "En dicho Registro Electrónico General se hará asiento por: artículo 16",
      opciones: [{ id: "a", texto: "todo documento que sea presentado o que se reciba en cualquier órgano administrativo, Organismo público o Entidad vinculado o dependiente a éstos." }, { id: "b", texto: "Cada salida de los documentos oficiales dirigidos a otros órganos o particulares." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Sólo se anotarían las entradas de documentos presentados en un órgano administrativo de la Administración Pública correspondiente." }],
      respuestaCorrecta: "c",
    },
    {
      id: 3,
      enunciado: "Los organismos públicos vinculados o dependientes de cada Administración: artículo 16",
      opciones: [{ id: "a", texto: "Deberán disponer de su propio registro electrónico plenamente interoperable e interconectado al General." }, { id: "b", texto: "Podrán disponer de su propio registro electrónico plenamente interoperable e interconectado al General." }, { id: "c", texto: "Registrarán las entradas y salidas a través del Registro Electrónico General de la Administración de la que dependen." }, { id: "d", texto: "Ninguna de las respuestas anteriores es correcta." }],
      respuestaCorrecta: "b",
    },
    {
      id: 4,
      enunciado: "Cumplirán con las garantías y medidas de seguridad previstas en la legislación en materia de protección de datos de carácter personal: artículo 16",
      opciones: [{ id: "a", texto: "El Registro General de cada Administración Pública." }, { id: "b", texto: "El Registro de cada Organismo." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "La ley no señala nada al respecto, se debería aplicar directamente la legislación de protección de datos de carácter personal." }],
      respuestaCorrecta: "c",
    },
    {
      id: 5,
      enunciado: "Las disposiciones de creación de los registros electrónicos: artículo 16",
      opciones: [{ id: "a", texto: "Se publicarán únicamente en la sede electrónica de acceso al registro." }, { id: "b", texto: "En su caso, dichas disposiciones especificarán el órgano o unidad responsable de su gestión, así como la fecha y hora oficial y los días declarados como inhábiles." }, { id: "c", texto: "Su texto íntegro deberá estar disponible para consulta en la sede electrónica de acceso al registro." }, { id: "d", texto: "Las respuestas b y c son correctas." }],
      respuestaCorrecta: "c",
    },
    {
      id: 6,
      enunciado: "Es correcto señalar: artículo 16",
      opciones: [{ id: "a", texto: "En la sede electrónica de acceso a cada registro figurará la relación actualizada de trámites que pueden iniciarse en el mismo." }, { id: "b", texto: "Los asientos se anotarán respetando el orden temporal de recepción o salida de los documentos, e indicarán la fecha del día en que se produzcan." }, { id: "c", texto: "Concluido el trámite de registro, los documentos serán cursados sin dilación a sus destinatarios y a las unidades administrativas correspondientes desde el registro en que hubieran sido recibidas." }, { id: "d", texto: "Todas las respuestas son correctas." }],
      respuestaCorrecta: "d",
    },
    {
      id: 7,
      enunciado: "El sistema garantizará la constancia en cada asiento de: artículo 16",
      opciones: [{ id: "a", texto: "El número." }, { id: "b", texto: "El epígrafe expresivo de la naturaleza del documento o comunicación." }, { id: "c", texto: "Fecha y hora de presentación." }, { id: "d", texto: "Todas las respuestas son correctas." }],
      respuestaCorrecta: "d",
    },
    {
      id: 8,
      enunciado: "El sistema garantizará la constancia en cada asiento de: artículo 16",
      opciones: [{ id: "a", texto: "Persona u órgano administrativo al que se envía." }, { id: "b", texto: "Identificación del interesado." }, { id: "c", texto: "En todo caso referencia al contenido del documento que se registra." }, { id: "d", texto: "Todas las respuestas son correctas." }],
      respuestaCorrecta: null,
      // La plantilla indica «IMPUGNABLE».
      disponible: false,
    },
    {
      id: 9,
      enunciado: "Desde dicho registro se emitirá automáticamente: artículo 16",
      opciones: [{ id: "a", texto: "Un recibo consistente en una copia autenticada del documento de que se trate, incluyendo la fecha y hora de presentación y el número de entrada de registro." }, { id: "b", texto: "Un recibo acreditativo de otros documentos que, en su caso, lo acompañen." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna respuesta es correcta." }],
      respuestaCorrecta: "c",
    },
    {
      id: 10,
      enunciado: "Los documentos que los interesados dirijan a los órganos de las Administraciones Públicas podrán presentarse: artículo 16",
      opciones: [{ id: "a", texto: "En el registro electrónico de la Administración u Organismo al que se dirijan, o a cualquiera de otras administraciones." }, { id: "b", texto: "En las oficinas de Correos, en la forma que legalmente se establezca." }, { id: "c", texto: "En las representaciones diplomáticas u oficinas consulares de otros países en España." }, { id: "d", texto: "Todas las respuestas son correctas." }],
      respuestaCorrecta: "a",
    },
    {
      id: 11,
      enunciado: "Los documentos que los interesados dirijan a los órganos de las Administraciones Públicas podrán presentarse: artículo 16",
      opciones: [{ id: "a", texto: "En las oficinas de asistencia en materia de registros." }, { id: "b", texto: "En cualquier otro sitio que establezcan las disposiciones vigentes." }, { id: "c", texto: "Ambas respuestas son correctas." }, { id: "d", texto: "Ninguna respuesta es correcta." }],
      respuestaCorrecta: "c",
    },
    {
      id: 12,
      enunciado: "Los registros electrónicos de todas y cada una de las Administraciones: artículo 16",
      opciones: [{ id: "a", texto: "Deberán ser plenamente interoperables." }, { id: "b", texto: "Tiene que garantizarse su compatibilidad informática e interconexión." }, { id: "c", texto: "Tiene que garantizarse la transmisión telemática de los asientos registrales y de los documentos que se presenten en cualquier registro." }, { id: "d", texto: "Todas las respuestas son correctas." }],
      respuestaCorrecta: "d",
    },
    {
      id: 13,
      enunciado: "Los documentos presentados de manera presencial ante las Administraciones Públicas: artículo 16",
      opciones: [{ id: "a", texto: "Deberán ser digitalizados por la oficina de asistencia en materia de registros en la que hayan sido presentados." }, { id: "b", texto: "Se incorporarán al expediente electrónico, entregándole una copia autentica del documento presentado al interesado, salvo que la administración le devuelva el original porque así lo señala una norma." }, { id: "c", texto: "Nunca podrán ser presentados objetos o documentos que se encuentren en un soporte específico no susceptible de digitalización." }, { id: "d", texto: "Todas las respuestas son correctas." }],
      respuestaCorrecta: "a",
    },
    {
      id: 14,
      enunciado: "Si hubiese una cantidad que satisfacer en el momento de presentación de documentos a las Administraciones: artículo 16",
      opciones: [{ id: "a", texto: "Deberá, en todo caso, hacerse efectiva a través de transferencia." }, { id: "b", texto: "Podrá hacerse efectiva a través de transferencia, pudiendo tener la posibilidad de uso de otros medios." }, { id: "c", texto: "Deberá, en todo caso, hacerse efectiva a través del pago efectivo en las oficinas de asistencia en materia de registro." }, { id: "d", texto: "Podrá hacerse efectiva a través del pago efectivo en las oficinas de asistencia en materia de registro, pudiendo utilizar otros medios." }],
      respuestaCorrecta: "b",
    },
  ],
};

export { test };
export default test;
