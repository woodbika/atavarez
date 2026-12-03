import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const documento = blockReference("documento", "2.1. Documento");
const contextoDocumento = blockReference("documento", "2.1. Documento", { scope: "contextual" });
const validezDocumento = blockReference("validez-documento", "2.1.1. Características del documento electrónico administrativo");
const componentesDocumento = blockReference("componentes-documento", "2.1.2. Componentes del documento electrónico administrativo");

const explanations = {
  testId: "test-gestion-documentacion-archivos-oficina-numero-1",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "El soporte no limita el concepto de documento: puede recoger texto, sonido, imagen o gráficos, también en formato informático.",
      descartes: {
        b: "Los soportes informáticos están incluidos expresamente.",
        c: "La definición de A es válida, pero la exclusión de B no lo es.",
        d: "A recoge la definición general, aunque no explicite el ejemplo informático.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "Lo que identifica a un documento de archivo es su relación con las funciones de quien lo recibe, crea o conserva; el formato es indiferente.",
      descartes: {
        b: "El material de apoyo se usa por su valor informativo, no como evidencia de esa actividad.",
        c: "El expediente reúne de forma ordenada documentos y actuaciones; no equivale a cada información registrada.",
        d: "La definición de A abarca tanto papel como soporte electrónico.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "Folletos, impresos de consulta o fotocopias usadas únicamente como referencia son documentación de apoyo informativo.",
      descartes: {
        a: "El documento de archivo procede del ejercicio de funciones y recibe un tratamiento archivístico distinto.",
        c: "El expediente reúne lo necesario para la tramitación, no los materiales usados solo como referencia.",
        d: "B identifica el material por su finalidad de apoyo, no por ser fotocopia.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "La documentación de apoyo sirve para consultar información. Esa función no justifica incorporarla al expediente ni conservarla en el archivo.",
      descartes: {
        a: "Un documento de archivo puede formar parte del expediente y quedar custodiado.",
        c: "El expediente es precisamente el conjunto de actuaciones y documentos que fundamentan la resolución.",
        d: "La exclusión está prevista para el material de apoyo de B.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "El apartado distingue los documentos vinculados al ejercicio de funciones de los materiales de consulta, pero no contiene en una sola definición todos los rasgos del enunciado. La tramitación y el valor probatorio apuntan al documento de archivo.",
      descartes: {
        b: "El apoyo informativo sirve de referencia y no se incorpora al expediente como evidencia de la tramitación.",
        c: "El expediente agrupa los documentos necesarios; el enunciado se refiere a los documentos que lo componen.",
        d: "El vínculo con la actividad administrativa permite distinguir la categoría de A.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "La noción del ENI abarca el documento electrónico producido al ejercer competencias y también el que aporta la ciudadanía en un procedimiento concreto.",
      descartes: {
        a: "La producción administrativa es solo una de las dos vías de incorporación.",
        b: "Los documentos de la ciudadanía también cuentan, pero no son los únicos incluidos.",
        d: "A y B describen sendos supuestos recogidos en el apartado.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "Se conserva C. El documento administrativo electrónico pertenece a la categoría general de documento electrónico, pero su definición específica en la ficha corresponde a B.",
      descartes: {
        a: "El documento electrónico es la categoría general; no exige que el objeto tenga carácter administrativo.",
        b: "B es la denominación precisa que emplea el temario para esta definición.",
        d: "No faltan opciones pertinentes: B coincide con la definición del texto.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Matiz entre la clave del test y la teoría",
        texto: "La clave agrupa una categoría general y una específica. El temario identifica literalmente el objeto descrito como «documento administrativo electrónico» (B); el test conserva C.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "La definición de documento electrónico se centra en la información en formato electrónico, identificable y susceptible de tratamiento diferenciado.",
      descartes: {
        b: "El enunciado no añade el carácter administrativo ni describe los elementos asociados propios de esa definición más específica.",
        c: "La coincidencia literal es con la categoría general, no con las dos definiciones del apartado.",
        d: "A identifica el concepto sin exigir que proceda de una actuación administrativa.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "Para ser válido, el documento electrónico administrativo debe tener contenido en un soporte y formato que permitan identificarlo y tratarlo de forma diferenciada.",
      descartes: {
        b: "Individualizar el documento no impide incorporarlo a un expediente electrónico.",
        c: "Los metadatos mínimos se atribuyen al Esquema Nacional de Interoperabilidad, no al de Seguridad.",
        d: "B y C introducen condiciones distintas de las que enumera el apartado.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "La validez exige una referencia temporal de la emisión y las firmas electrónicas que procedan según la normativa aplicable.",
      descartes: {
        a: "La fecha de emisión es un requisito, pero no agota los que presenta la pregunta.",
        b: "La firma que corresponda no sustituye a la referencia temporal.",
        d: "Ambos requisitos aparecen en la enumeración.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "Contenido, metadatos y, cuando corresponda, firma se tratan como un único objeto electrónico a efectos de gestión y conservación.",
      descartes: {
        a: "Los datos son el contenido, pero aquí se pregunta también por la información asociada.",
        b: "Los metadatos contextualizan el objeto; no constituyen por sí solos el documento.",
        c: "La firma se incorpora cuando proceda, sin sustituir al contenido ni a sus metadatos.",
      },
    },
    {
      preguntaId: 12,
      justificacion: "El apartado caracteriza la firma por la detección de cambios, la vinculación única con el firmante y los datos y el control exclusivo de los medios de creación.",
      descartes: {
        a: "Detectar modificaciones describe la garantía relativa a los datos firmados.",
        b: "La vinculación con el firmante y los datos es otro rasgo, no la definición completa.",
        c: "El control sobre los medios de creación se añade a la vinculación y a la detección de cambios.",
      },
    },
    {
      preguntaId: 13,
      justificacion: "Los metadatos describen el contexto del documento y, al conservar ese contexto, ayudan a que siga siendo fiable como evidencia con el paso del tiempo.",
      descartes: {
        a: "Contextualizar contenido, estructura y firma es su función descriptiva; falta su efecto probatorio.",
        b: "El valor probatorio a lo largo del tiempo es una consecuencia, no reemplaza la función de contextualizar.",
        d: "El bloque explica tanto la función de A como el efecto de B.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-19-gobierno-vasco",
  references: {
    1: documento,
    2: documento,
    3: documento,
    4: documento,
    5: contextoDocumento,
    6: documento,
    7: documento,
    8: documento,
    9: validezDocumento,
    10: validezDocumento,
    11: componentesDocumento,
    12: componentesDocumento,
    13: componentesDocumento,
  },
});
