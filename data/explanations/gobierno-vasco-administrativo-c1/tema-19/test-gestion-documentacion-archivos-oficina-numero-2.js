import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const cicloDeVida = blockReference("ciclo-de-vida", "2.2. Ciclo de vida de los documentos");
const expediente = blockReference("expediente", "2.3. Expediente");
const componentesExpediente = blockReference("componentes-expediente", "2.3.1. Componentes del expediente electrónico administrativo");

const explanations = {
  testId: "test-gestion-documentacion-archivos-oficina-numero-2",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "El ciclo recorre las fases desde la creación hasta una de las dos disposiciones finales: eliminación o conservación definitiva.",
      descartes: {
        a: "La eliminación es un destino posible, no el único.",
        b: "La conservación definitiva es el otro destino, no una fase a la que lleguen todos los documentos.",
        d: "Las dos opciones describen recorridos contemplados por la definición.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "La competencia inicial corresponde al archivo de oficina de la unidad que crea o recibe los documentos.",
      descartes: {
        b: "El Archivo General asume la custodia tras la transferencia, no en el momento de la creación o recepción.",
        c: "Son competencias sucesivas, no simultáneas en la fase inicial.",
        d: "El texto sí identifica al archivo de oficina como responsable inicial.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "El test mantiene D, aunque el apartado llama archivos de oficina a los fondos de cada unidad administrativa: es la definición descrita en A.",
      descartes: {
        a: "A coincide con el texto: son los fondos de las unidades productoras o receptoras.",
        b: "El Archivo Histórico custodia documentación de conservación permanente.",
        c: "El Archivo General recibe expedientes transferidos; no es el fondo de cada oficina.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Matiz entre la clave del test y la teoría",
        texto: "La clave conserva D, pero A es la opción respaldada por el apartado 2.2.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "El destino indicado para la documentación de conservación permanente es el Archivo Histórico.",
      descartes: {
        a: "La oficina se ocupa de la fase inicial de la documentación.",
        c: "El Archivo General desempeña una función intermedia antes del destino definitivo cuando corresponde.",
        d: "B figura de forma expresa como destino de conservación permanente.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "La entrada combina dos canales, registro de la recepción y almacenamiento digital, incluso si la documentación en papel se digitaliza.",
      descartes: {
        a: "Los canales presencial y telemático describen cómo se presenta, no el tratamiento posterior.",
        b: "Registro y almacenamiento se exigen con independencia del canal, que esta opción no desarrolla.",
        c: "La digitalización de la entrada presencial explica por qué ambos tipos se guardan en el Archivo Digital.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "Después de la entrada, los asientos y documentos asociados se distribuyen a los sistemas que tramitan los expedientes.",
      descartes: {
        b: "La generación administrativa en esta fase es electrónica, no en papel, y la firma se incorpora cuando proceda.",
        c: "El identificador se facilita al registro de salida para que este recupere el documento del Archivo Digital, no al revés.",
        d: "B altera el soporte y las condiciones de firma; C invierte el flujo de la notificación.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "Si se usa el canal presencial, se remite una copia auténtica impresa cuyo código permite cotejarla en la sede electrónica.",
      descartes: {
        a: "La copia en papel describe el medio de entrega, pero no cómo se comprueba su autenticidad.",
        b: "El código corresponde a la copia auténtica impresa de la primera opción.",
        d: "El apartado recoge las dos características de la salida por canal presencial.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "Los expedientes cerrados ingresan en AKS/SGA con sus documentos electrónicos; esa fase transfiere la custodia al Archivo General.",
      descartes: {
        b: "Se describe un ingreso en el Archivo General, no un envío indistinto al General o al Histórico.",
        c: "Clasificar, describir y ordenar son tareas previas a la remisión, no trabajos que se dejen para la transferencia.",
        d: "Ni el destino alternativo de B ni la preparación tardía de C coinciden con el proceso descrito.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "Una vez transferida la documentación, el sistema la conserva y la pone a disposición. Para ello realiza valoración, selección y expurgo, consulta y préstamo.",
      descartes: {
        a: "La valoración ayuda a determinar qué tratamiento corresponde a la documentación, pero no resuelve por sí sola su destino y acceso.",
        b: "La selección y el expurgo deciden qué se elimina; son parte del conjunto.",
        c: "Consulta y préstamo sirven a la difusión, no sustituyen a la valoración ni a la selección.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "El expediente ordena los antecedentes y actuaciones que sustentan una resolución y también incluye las diligencias para ejecutarla.",
      descartes: {
        b: "La documentación de apoyo no debe incorporarse.",
        c: "Además de originales recibidos, incluye copias de los documentos enviados relativas a los trámites ejecutados.",
        d: "B incluye material ajeno al expediente y C excluye indebidamente las copias de salida.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "La oficina iniciadora custodia el expediente con sus documentos vinculados. Las oficinas que solo guardan copias de referencia no las transfieren.",
      descartes: {
        a: "Unir el oficio de remisión a lo remitido preserva su relación, pero solo cubre la composición.",
        b: "La responsabilidad de la oficina iniciadora es correcta; no dice qué ocurre con las copias en otras oficinas.",
        c: "La prohibición de remitir copias de referencia complementa esa custodia; no es una regla aislada.",
      },
    },
    {
      preguntaId: 12,
      justificacion: "El expediente electrónico se forma mediante agregación ordenada de los documentos y diligencias que deben integrarlo, siguiendo la secuencia procedimental.",
      descartes: {
        b: "El temario sitúa el índice numerado en el momento en que el expediente tenga que remitirse.",
        c: "La información auxiliar o de apoyo se excluye como regla general.",
        d: "Los informes preceptivos y facultativos solicitados antes de la resolución son la excepción a esa exclusión.",
      },
    },
    {
      preguntaId: 13,
      justificacion: "El expediente electrónico consta de documentos, índice e identificación de este mediante firma, además de metadatos.",
      descartes: {
        a: "Los documentos aportan las actuaciones, pero se necesitan también índice, firma y metadatos.",
        b: "El índice firmado organiza y protege el conjunto; no sustituye al resto de componentes.",
        c: "Los metadatos describen el expediente, pero no constituyen por sí solos el conjunto.",
      },
    },
    {
      preguntaId: 14,
      justificacion: "La estructura admite documentos independientes, carpetas por motivos funcionales y expedientes anidados.",
      descartes: {
        a: "Un documento puede ser independiente, pero no es la única forma admitida.",
        b: "La carpeta permite reunir documentos por una razón funcional; no excluye el acceso directo ni el anidamiento.",
        c: "Anidar otro expediente es una tercera vía, junto a la inclusión directa y en carpeta.",
      },
    },
    {
      preguntaId: 15,
      justificacion: "El índice registra qué documentos integran el expediente y su disposición. El apartado le atribuye la garantía de integridad y la posibilidad de recuperarlo.",
      descartes: {
        b: "La firma del índice corresponde al órgano actuante y se enumera como componente distinto.",
        c: "Los metadatos describen el expediente, pero el texto atribuye esta función al índice.",
        d: "El índice electrónico cumple expresamente las dos funciones preguntadas.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-19-gobierno-vasco",
  references: {
    1: cicloDeVida,
    2: cicloDeVida,
    3: cicloDeVida,
    4: cicloDeVida,
    5: cicloDeVida,
    6: cicloDeVida,
    7: cicloDeVida,
    8: cicloDeVida,
    9: cicloDeVida,
    10: expediente,
    11: expediente,
    12: expediente,
    13: componentesExpediente,
    14: componentesExpediente,
    15: componentesExpediente,
  },
});
