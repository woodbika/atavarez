import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const clasesRef = blockReference("clases-de-registros-electronicos", "Clases de registros electrónicos");
const caracteristicasRef = blockReference("caracteristicas-del-registro-electronico", "Características del registro electrónico");
const funcionRef = blockReference("funcionamiento-del-registro-electronico", "Funcionamiento del registro electrónico");
const contextoFuncion = blockReference("funcionamiento-del-registro-electronico", "Funcionamiento del registro electrónico", { scope: "contextual" });
const presentacionRef = blockReference("opciones-de-presentacion", "Opciones de presentación en el registro electrónico");
const sirRef = blockReference("sistema-de-intercambio-registral", "Sistema de intercambio registral");
const oficinasRef = blockReference("asistencia-y-digitalizacion-en-oamr", "Acceso indirecto a la aplicación del registro electrónico acudiendo a las OAMR");
const requisitosRef = blockReference("requisitos-de-presentacion", "Requisitos generales para recibir documentos en el registro electrónico");

const explanations = {
  testId: "test-registros-electronicos-euskadi-numero-2",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "Cada Administración Pública debe disponer de un registro electrónico general. Los registros propios de algunos organismos son una posibilidad distinta.",
      descartes: {
        a: "Un órgano puede recibir documentos que se anotan en el registro general; no debe crear uno propio por ese solo hecho.",
        c: "La posibilidad de un registro de organismo no equivale a la obligación de disponer de un registro general.",
        d: "Las entidades vinculadas o dependientes no son el sujeto al que se atribuye la obligación del registro general.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "El registro general deja constancia tanto de los documentos que entran como de la salida de documentos oficiales dirigidos a otros órganos o particulares.",
      descartes: {
        a: "La entrada incluye documentos presentados y recibidos en los sujetos previstos; falta la otra dirección del flujo.",
        b: "La anotación de documentos oficiales de salida completa la de entrada, pero no la sustituye.",
        d: "No se registran solo las entradas ni se limitan a un único órgano de la Administración correspondiente.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "Un organismo puede tener registro electrónico propio, pero, si lo crea, ha de ser plenamente interoperable y estar conectado con el registro general de su Administración.",
      descartes: {
        a: "La opción transforma una facultad en una obligación.",
        c: "No tienen que usar exclusivamente el general: la ficha contempla expresamente un registro propio conectado a él.",
        d: "B refleja tanto el carácter opcional como las condiciones técnicas.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "Las garantías de protección de datos se exigen tanto al registro general como a los registros propios de los organismos.",
      descartes: {
        a: "Que proteja los datos el registro general no libera de esa obligación al organismo que tenga uno propio.",
        b: "Los registros de organismo están sujetos a la misma garantía; no son los únicos.",
        d: "El artículo citado no guarda silencio: el quinto rasgo del apartado recoge expresamente la exigencia para ambos.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "El texto íntegro de la disposición de creación se ofrece en la sede electrónica desde la que se accede al registro, además de publicarse en el diario oficial.",
      descartes: {
        a: "La consulta en la sede no sustituye la publicación en el diario oficial que corresponda.",
        b: "El órgano gestor, la fecha y hora oficiales y los días inhábiles deben especificarse; la ficha no los presenta como requisitos eventuales.",
        d: "C reproduce la regla de consulta, pero B debilita la exigencia al introducir «en su caso».",
      },
    },
    {
      preguntaId: 6,
      justificacion: "El registro ordena temporalmente los asientos, deja constancia de la fecha y cursa lo recibido sin demora. La sede informa de los trámites que pueden iniciarse.",
      descartes: {
        a: "El listado actualizado pertenece a la sede; no recoge el orden de los asientos ni su remisión.",
        b: "Anotar por orden temporal y fechar los asientos no agota las obligaciones de información y traslado.",
        c: "C describe el último paso del trámite registral, compatible con A y B.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "El número identifica el asiento, el epígrafe indica la naturaleza del documento o comunicación y la fecha y hora acreditan cuándo se presenta.",
      descartes: {
        a: "El número identifica el asiento, pero no dice qué documento se anota ni cuándo.",
        b: "El epígrafe caracteriza el documento o comunicación; los otros dos datos siguen siendo necesarios.",
        c: "La referencia temporal complementa la identificación y la descripción del asiento.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "IVOT marca la pregunta como impugnable y no registra una solución. La ficha enumera destinatario, identificación y referencia al contenido, pero no reproduce literalmente las condiciones del artículo 16.3.",
      descartes: {
        a: "El destinatario del envío figura entre los datos del asiento.",
        b: "La identificación de la persona interesada también aparece en la enumeración.",
        c: "El resumen menciona el contenido, pero no respalda que la referencia sea obligatoria «en todo caso».",
        d: "La opción agrupa A y B con el añadido de C. La plantilla no valida ese conjunto ni asigna ninguna letra.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "La expedición automática genera un recibo del documento principal con fecha, hora y número de entrada y otro que acredita la entrega de los anexos que se aporten.",
      descartes: {
        a: "La copia autenticada acredita el documento principal, sin cubrir por sí sola los anexos.",
        b: "El recibo de anexos es complementario al del documento de que se trate.",
        d: "El bloque prevé ambos recibos, con el segundo condicionado a que se presenten documentos adjuntos.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "Se mantiene A, que describe la presentación por registro electrónico. Pero el artículo 16.4 recogido en la ficha contempla también las oficinas de Correos.",
      descartes: {
        b: "Correos es igualmente un cauce válido según la reglamentación aplicable; no queda excluido por el uso de registros electrónicos.",
        c: "El precepto alude a representaciones diplomáticas u oficinas consulares de España, no de otros países en España.",
        d: "Aunque A y B están respaldadas, C cambia el país de las oficinas consulares y hace falsa la opción conjunta.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "La clave del test y la teoría no coinciden plenamente",
        texto: "La plantilla conserva A, pero B también aparece expresamente en las vías de presentación del apartado g). La pregunta tiene dos alternativas individuales respaldadas por la teoría.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "La lista de lugares de presentación incluye las oficinas de asistencia y cualquier otro lugar que prevean las disposiciones vigentes.",
      descartes: {
        a: "Las OAMR son una vía expresa, no la única de las dos citadas.",
        b: "La cláusula relativa a otros lugares autorizados complementa la enumeración; no elimina la vía de las OAMR.",
        d: "Los apartados d) y e) de la relación coinciden con A y B.",
      },
    },
    {
      preguntaId: 12,
      justificacion: "La plena interoperabilidad exige que los registros puedan entenderse, estén comunicados y transmitan por vía telemática tanto los asientos como los documentos.",
      descartes: {
        a: "La interoperabilidad es el requisito general; faltan las garantías concretas que describen B y C.",
        b: "Compatibilidad e interconexión permiten el intercambio, pero también se exige que circulen los asientos y documentos.",
        c: "La transmisión telemática es la finalidad práctica del sistema, no reemplaza los requisitos de interoperabilidad e interconexión.",
      },
    },
    {
      preguntaId: 13,
      justificacion: "La oficina donde se presentan presencialmente los documentos digitalizables realiza la digitalización para incorporarlos al expediente electrónico.",
      descartes: {
        b: "Por regla general se devuelven los originales; su custodia por la Administración puede establecerse por norma, no al revés.",
        c: "Cabe exigir objetos o documentos en un soporte específico que no se pueda digitalizar.",
        d: "A recoge la actuación de la oficina, pero B invierte la regla sobre los originales y C niega los soportes no digitalizables.",
      },
    },
    {
      preguntaId: 14,
      justificacion: "La transferencia es una vía admitida para ingresar la cantidad al presentar documentos; el apartado menciona también otros medios electrónicos de pago.",
      descartes: {
        a: "La ficha dice que puede pagarse por transferencia, no que sea el único medio obligatorio.",
        c: "El pago en efectivo en las oficinas no es la regla que recoge el apartado.",
        d: "Esta opción nombra el efectivo en la oficina, mientras que la facultad que se describe aquí es pagar por transferencia.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-20-gobierno-vasco",
  references: {
    1: clasesRef,
    2: clasesRef,
    3: clasesRef,
    4: caracteristicasRef,
    5: caracteristicasRef,
    6: funcionRef,
    7: funcionRef,
    8: contextoFuncion,
    9: funcionRef,
    10: presentacionRef,
    11: presentacionRef,
    12: sirRef,
    13: oficinasRef,
    14: requisitosRef,
  },
});
