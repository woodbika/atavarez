import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const contextoOficinas = blockReference("asistencia-y-digitalizacion-en-oamr", "Acceso indirecto a la aplicación del registro electrónico acudiendo a las OAMR", { scope: "contextual" });
const oficinasRef = blockReference("asistencia-y-digitalizacion-en-oamr", "Acceso indirecto a la aplicación del registro electrónico acudiendo a las OAMR");
const poderesRef = blockReference("representacion-y-apoderamientos", "Acreditar e inscribir la representación de apoderamientos «apud acta»");
const contextoSir = blockReference("sistema-de-intercambio-registral", "Sistema de intercambio registral", { scope: "contextual" });
const contextoPoderes = blockReference("representacion-y-apoderamientos", "Acreditar e inscribir la representación de apoderamientos «apud acta»", { scope: "contextual" });
const copiasRef = blockReference("copias-autenticas-y-recibos", "Expedir las copias electrónicas auténticas");
const interRef = blockReference("sistemas-de-interoperabilidad", "Sistemas de interoperabilidad");
const contextoCopias = blockReference("copias-autenticas-y-recibos", "Expedir las copias electrónicas auténticas", { scope: "contextual" });

const explanations = {
  testId: "test-registros-electronicos-euskadi-numero-3",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "El apartado diferencia identificación y firma, pero no reproduce los dos supuestos del artículo 10.4 y 10.5 que se recogen en el Tema 31. Allí se ve que A y B invierten el sentido de las reglas.",
      descartes: {
        a: "Cuando la normativa lo disponga, un medio de identificación puede admitirse como firma si acredita la voluntad y el consentimiento, no al revés.",
        b: "Es el acto de firma admitida el que acredita también la identidad; la mera identificación no acredita la firma.",
        c: "Las dos afirmaciones invierten el efecto que les atribuye el temario complementario.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "Se conserva B como aproximación. La ficha distingue la identificación, que normalmente basta, de cinco supuestos en los que sí se puede exigir firma.",
      descartes: {
        a: "Con carácter general basta con acreditar la identidad, no es obligatorio firmar para cualquier actuación.",
        c: "A convierte en regla general una exigencia reservada a determinados actos.",
        d: "B apunta a la firma de ciertos actos, pero no delimita todos los casos que enumera la ficha.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "La clave del test y la teoría no coinciden plenamente",
        texto: "El test conserva B. Según el artículo 11 citado, la firma se exige para solicitudes, declaraciones responsables o comunicaciones, recursos, desistimientos y renuncias; no se define solo por iniciar o poner fin al procedimiento.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "La asistencia que describe el artículo 12 alcanza a las personas interesadas que no están obligadas a relacionarse electrónicamente y la solicitan.",
      descartes: {
        b: "Solicitar asistencia no convierte a quienes ya están obligados en destinatarios de esta previsión concreta.",
        c: "Unir ambos grupos borra la distinción que hace el artículo entre personas obligadas y no obligadas.",
        d: "El bloque recoge expresamente la asistencia a las personas no obligadas.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "La identificación, la firma, la presentación registral y las copias auténticas son ámbitos prioritarios de la asistencia, no una lista cerrada.",
      descartes: {
        a: "«Únicamente» convertiría los ejemplos principales en los únicos supuestos atendidos.",
        c: "Esas actuaciones no son excepciones excluidas: aparecen precisamente como ejemplos destacados.",
        d: "La ficha sí describe el alcance de la asistencia con el término «especialmente».",
      },
    },
    {
      preguntaId: 5,
      justificacion: "Si una persona no obligada carece de medios, puede identificarla o firmar por ella personal funcionario habilitado. Debe identificarse ante él y dejar constancia de su consentimiento expreso.",
      descartes: {
        a: "Describe la actuación de la persona habilitada, pero no el consentimiento ni cómo queda acreditado.",
        b: "Recoge las garantías que debe cumplir la persona interesada, sin describir la intervención sustitutiva.",
        d: "La ficha prevé tanto la intervención del funcionario como la identificación y el consentimiento.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "El artículo 12.3 asigna a la Administración General del Estado, las comunidades autónomas y las entidades locales el mantenimiento del registro o sistema equivalente de personal habilitado.",
      descartes: {
        b: "Los organismos vinculados no son el sujeto al que el apartado atribuye expresamente esta obligación.",
        c: "A enumera los niveles competentes, pero B añade sujetos que el apartado no menciona como responsables.",
        d: "La obligación de esas tres administraciones está descrita expresamente.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "El personal funcionario que presta servicio en las OAMR debe constar como mínimo en los registros de habilitaciones, sin cerrar la lista a otros posibles habilitados.",
      descartes: {
        a: "«Únicamente» excluye otras habilitaciones y transforma un mínimo en una lista cerrada.",
        c: "La inclusión mínima de B sí aparece en el temario.",
        d: "No puede afirmarse a la vez que las oficinas componen un mínimo y que son el único colectivo inscribible.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "La ficha toma la capacidad de obrar de la persona interesada como presupuesto para que pueda actuar por medio de representante.",
      descartes: {
        a: "La regla citada no se refiere indiscriminadamente a todos los interesados: menciona expresamente la capacidad de obrar.",
        c: "No es la falta de capacidad la condición de la facultad de otorgar representación descrita en el apartado.",
        d: "B recoge el requisito que el artículo asocia a la persona interesada.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "Para representar a otra persona, el criterio del artículo 5 es la capacidad de obrar. Si se trata de una persona jurídica, la ficha añade la previsión en sus estatutos.",
      descartes: {
        a: "Prescinde del requisito de capacidad, que sí figura en el texto.",
        c: "La mayoría de edad no es la fórmula que usa el artículo ni cubre el supuesto de las personas jurídicas.",
        d: "La capacidad de obrar da el criterio pertinente, con la condición estatutaria cuando se trate de una persona jurídica.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "Deben disponer de registro electrónico general de apoderamientos tanto la Administración General del Estado como las comunidades autónomas y las entidades locales.",
      descartes: {
        a: "Solo cubre el ámbito estatal y deja fuera los otros dos niveles.",
        b: "Incluye las administraciones autonómica y local, pero no el registro general del Estado.",
        d: "La ficha atribuye la obligación a los tres niveles.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "En el registro general se inscriben, como mínimo, los poderes generales otorgados apud acta, por comparecencia presencial o electrónica.",
      descartes: {
        b: "El término «solo» convierte el mínimo de inscripción en una exclusión de otros poderes.",
        c: "No se establece la obligación universal de inscribir cualquier poder otorgado apud acta en ese registro; la ficha diferencia también los registros particulares.",
        d: "El mínimo descrito en A aparece de forma expresa.",
      },
    },
    {
      preguntaId: 12,
      justificacion: "Los organismos pueden crear un registro particular para los poderes relativos a sus propios trámites específicos. No tienen que crearlo obligatoriamente.",
      descartes: {
        a: "Sustituye la facultad por una obligación que la ficha no establece.",
        c: "El apartado admite estos registros, en lugar de prohibirlos.",
        d: "El registro particular es una posibilidad recogida en la ficha.",
      },
    },
    {
      preguntaId: 13,
      justificacion: "El bloque explica la interconexión de los registros de apoderamientos, pero no detalla todas las fuentes para verificar la representación. El artículo 6.2 del Tema 31 recoge tanto esa interconexión como las consultas registrales y notariales.",
      descartes: {
        a: "Describe la infraestructura de intercambio, no las fuentes de comprobación de la representación.",
        b: "Enumera los medios de comprobación, sin recoger las garantías de compatibilidad y transmisión.",
        d: "El artículo transcrito en el Tema 31 incluye las dos funciones, por lo que descartarlas conjuntamente no encaja.",
      },
    },
    {
      preguntaId: 14,
      justificacion: "El poder general es el de mayor alcance: autoriza a actuar en cualquier actuación administrativa y ante cualquier Administración.",
      descartes: {
        b: "Se permite cualquier actuación, pero solo ante una Administración u organismo concreto.",
        c: "Su ámbito se restringe a los trámites enumerados en el propio poder.",
        d: "La primera de las tres clases de la ficha coincide con A.",
      },
    },
    {
      preguntaId: 15,
      justificacion: "El apud acta se puede otorgar por comparecencia electrónica en sede con firma o en persona ante una oficina de asistencia.",
      descartes: {
        a: "La sede electrónica es un cauce, sin excluir la comparecencia presencial.",
        b: "La OAMR permite el otorgamiento presencial, pero no es el único cauce.",
        d: "El bloque menciona la comparecencia en oficina y recoge tanto la modalidad presencial como la electrónica.",
      },
    },
    {
      preguntaId: 16,
      justificacion: "El apartado establece cinco años como máximo, pero no concreta el inicio del cómputo en ese pasaje. El artículo 6.6 reproducido en el Tema 31 lo fija en la inscripción del poder.",
      descartes: {
        a: "Presenta cinco años como duración fija en lugar de límite máximo.",
        c: "La inscripción inicia el cómputo, pero no convierte cinco años en un periodo mínimo.",
        d: "La regla de duración máxima está en el Tema 20 y el artículo reproducido en el Tema 31 confirma el punto de partida.",
      },
    },
    {
      preguntaId: 17,
      justificacion: "La ficha respalda que cada prórroga no exceda de cinco años, pero no detalla el momento inicial. El artículo 6.6 recogido en el Tema 31 indica que se cuenta desde la inscripción.",
      descartes: {
        a: "La prórroga puede durar menos de cinco años: esa cifra no es un término fijo.",
        c: "Cinco años es el tope de validez, no el mínimo que debe otorgarse.",
        d: "El límite de cinco años sí se recoge para las prórrogas.",
      },
    },
    {
      preguntaId: 18,
      justificacion: "Se puede presentar la solicitud en cualquier registro. Otra cuestión es dónde se inscribe el poder: en el registro de la Administración u organismo ante el que produzca efectos.",
      descartes: {
        a: "Confunde la libertad de presentación con el lugar en el que debe practicarse la inscripción.",
        c: "La posibilidad de presentación en cualquier registro está recogida en la ficha.",
        d: "La obligación de dirigirse siempre al mismo registro contradice la regla de presentación.",
      },
    },
    {
      preguntaId: 19,
      justificacion: "Cada Administración determina qué órganos pueden expedir copias auténticas. La competencia puede abarcar documentos públicos administrativos y privados.",
      descartes: {
        a: "El origen público administrativo no es el único supuesto de expedición.",
        b: "También se admiten documentos privados, con los efectos administrativos propios de esas copias.",
        d: "La ficha contempla la expedición a partir de ambos tipos de documentos.",
      },
    },
    {
      preguntaId: 20,
      justificacion: "Una copia auténtica de un documento privado surte efectos administrativos. Esa limitación no reduce la validez de la copia a la Administración que la realizó.",
      descartes: {
        b: "La ficha indica que la validez se extiende a las demás Administraciones Públicas.",
        c: "La regla sobre funcionario habilitado o actuación automatizada se formula para las Administraciones, sin excluir a las entidades locales.",
        d: "La limitación de efectos de las copias de documentos privados está expresamente recogida.",
      },
    },
    {
      preguntaId: 21,
      justificacion: "El registro debe identificar al personal habilitado para expedir copias auténticas e incluir, al menos, al personal funcionario de las oficinas de asistencia.",
      descartes: {
        a: "La oficina de asistencia marca un mínimo de inclusión, no un listado exclusivo.",
        c: "La ficha incluye expresamente a quienes prestan servicio en las OAMR; no los separa en un registro que los deje fuera del general.",
        d: "Sí se exige un registro o sistema equivalente de habilitaciones para esas copias.",
      },
    },
    {
      preguntaId: 22,
      justificacion: "La copia auténtica tiene la misma validez y eficacia que el original. Su autenticidad depende de que queden garantizados el contenido y la identidad del órgano competente.",
      descartes: {
        a: "La autenticidad no se limita al soporte electrónico; el apartado contempla copias en cualquier soporte.",
        c: "El requisito de identidad y contenido es correcto, pero A añade una restricción de soporte que la ficha no impone.",
        d: "La equivalencia de validez y eficacia está recogida expresamente.",
      },
    },
    {
      preguntaId: 23,
      justificacion: "Para garantizar la identidad y el contenido de las copias auténticas, la ficha cita conjuntamente el Esquema Nacional de Interoperabilidad y el Esquema Nacional de Seguridad, además de sus normas de desarrollo.",
      descartes: {
        a: "El ENI se aplica, pero no sustituye al esquema de seguridad.",
        b: "El ENS cubre las exigencias de seguridad y se aplica junto con el ENI.",
        d: "La ficha menciona los dos esquemas para las copias auténticas.",
      },
    },
    {
      preguntaId: 24,
      justificacion: "La plantilla da por válidos los dos tipos de copia electrónica. La ficha explica la digitalización y el papel general de los metadatos, pero no recoge la regla específica sobre los metadatos de copia visibles para ambos soportes de origen.",
      descartes: {
        a: "Un original electrónico puede copiarse sin digitalización previa; esta opción solo describe ese tipo de origen.",
        b: "El original en papel o en otro soporte no electrónico requiere digitalización; no es el mismo supuesto que A.",
        d: "La falta de detalle de la ficha no basta para negar la exigencia en los dos casos ni para verificarla íntegramente.",
      },
    },
    {
      preguntaId: 25,
      justificacion: "La digitalización convierte un original en papel u otro soporte no electrónico en un fichero con una imagen fiel e íntegra. Por eso se necesita para el supuesto de B.",
      descartes: {
        a: "El documento de partida ya es electrónico; cambiarle el formato no lo convierte en un proceso de digitalización de papel.",
        c: "La exigencia de digitalizar nace del soporte no electrónico, no se aplica por igual a A y B.",
        d: "El temario sí describe la transformación previa cuando el original no es electrónico.",
      },
    },
    {
      preguntaId: 26,
      justificacion: "La clave se refiere a impresiones de documentos electrónicos cuyo origen se puede cotejar en un archivo electrónico. El apartado no desarrolla la regla concreta del código de verificación para copias en papel.",
      descartes: {
        b: "Describe un original que ya nace en papel, no el supuesto de salida a papel de un documento electrónico de la clave.",
        c: "Agrupa dos soportes de origen distintos; el temario no demuestra que ambos tengan exactamente el mismo mecanismo.",
        d: "El apartado aporta el contexto de la autenticidad, pero no basta para confirmar ni negar en bloque el requisito concreto del enunciado.",
      },
    },
    {
      preguntaId: 27,
      justificacion: "Se conserva B, pero la ficha señala al órgano que emitió el original, no a quien lo posea. El apartado no desarrolla cuándo puede solicitarse la copia ni el plazo de resolución.",
      descartes: {
        a: "La ficha no aclara el momento en que puede solicitarse la copia; ese detalle no se puede descartar a partir del apartado.",
        c: "El plazo de diez días y la salvedad de transparencia no figuran en el fragmento sobre solicitudes de copias.",
        d: "La ficha sí aporta la regla sobre el órgano al que dirigir la petición, aunque no resuelve por sí sola todas las alternativas.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "La clave describe de forma imprecisa el órgano destinatario",
        texto: "El apartado sobre expedición de copias dice que la solicitud se dirige al órgano que emitió el original. La opción B habla del órgano que lo posea; poseer y emitir no son el mismo criterio.",
      },
    },
    {
      preguntaId: 28,
      justificacion: "La plantilla remite a la legislación específica para las dos familias de documentos. El apartado no recoge esa enumeración: desarrolla la regla común para documentos administrativos y privados.",
      descartes: {
        a: "Notariales y registrales forman una de las familias que agrupa la clave; esta opción no se pronuncia sobre judiciales ni diarios oficiales.",
        b: "Judiciales y diarios oficiales forman la otra familia; seleccionarla sola deja fuera los documentos de A.",
        d: "El silencio del apartado no acredita que el régimen común desplace la legislación específica en todos esos casos.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-20-gobierno-vasco",
  references: {
    1: contextoOficinas,
    2: oficinasRef,
    3: oficinasRef,
    4: oficinasRef,
    5: oficinasRef,
    6: oficinasRef,
    7: oficinasRef,
    8: poderesRef,
    9: poderesRef,
    10: poderesRef,
    11: poderesRef,
    12: poderesRef,
    13: contextoSir,
    14: poderesRef,
    15: poderesRef,
    16: contextoPoderes,
    17: contextoPoderes,
    18: poderesRef,
    19: copiasRef,
    20: copiasRef,
    21: copiasRef,
    22: copiasRef,
    23: interRef,
    24: contextoCopias,
    25: oficinasRef,
    26: contextoCopias,
    27: contextoCopias,
    28: contextoCopias,
  },
});
