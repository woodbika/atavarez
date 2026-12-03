import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const ley40Articulo40 = blockReference("ley-40-articulo-40", "Artículo 40. Sistemas de identificación de las Administraciones Públicas.");
const ley40Articulo41 = blockReference("ley-40-articulo-41", "Artículo 41. Actuación administrativa automatizada.");
const ley40Articulo42 = blockReference("ley-40-articulo-42", "Artículo 42. Sistemas de firma para la actuación administrativa automatizada.");
const ley40Articulo43 = blockReference("ley-40-articulo-43", "Artículo 43. Firma electrónica del personal al servicio de las Administraciones Públicas.");
const ley39Articulo9 = blockReference("ley-39-articulo-9", "Artículo 9. Sistemas de identificación de los interesados en el procedimiento.");
const ley39Articulo10 = blockReference("ley-39-articulo-10", "Artículo 10. Sistemas de firma admitidos por las Administraciones Públicas.");
const ley39Articulo11 = blockReference("ley-39-articulo-11", "Artículo 11. Uso de medios de identificación y firma en el procedimiento administrativo.");

const explanations = {
  testId: "test-gestion-documentacion-archivos-oficina-numero-6",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "El artículo 40 presenta el sello electrónico con certificado reconocido o cualificado como un medio del que puede valerse la Administración para identificarse.",
      descartes: {
        b: "Convierte la facultad en obligación e introduce el sello avanzado en una fórmula que el artículo no emplea.",
        c: "Sustituye el sello identificativo de la Administración por una firma.",
        d: "Además de convertirlo en obligatorio, confunde el sello institucional con la firma electrónica.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "La identidad de la persona titular solo se incluye, en su caso, en los sellos electrónicos de órganos administrativos; no es un dato obligatorio en todos los certificados.",
      descartes: {
        a: "El NIF sí está entre los datos que deben incluirse.",
        b: "La denominación también es obligatoria y no depende de si se identifica a una persona titular.",
        d: "La inclusión condicionada de la identidad descarta que todos los datos sean siempre obligatorios.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "La relación pública de sellos facilita saber cuáles usa la Administración y quién los expide; esta debe además facilitar su verificación.",
      descartes: {
        a: "La publicidad de la relación es una obligación, pero no sustituye las medidas de verificación.",
        b: "Facilitar la verificación es otra obligación, además de hacer accesible la relación.",
        d: "Las dos obligaciones figuran expresamente en el artículo 40.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "La actuación administrativa automatizada se efectúa íntegramente por medios electrónicos en el procedimiento, sin intervención directa de un empleado público.",
      descartes: {
        a: "Usar medios electrónicos no implica necesariamente que nadie intervenga de forma directa.",
        c: "El canal telemático no define la ausencia de intervención directa ni es el término del artículo.",
        d: "«No personal» no es la denominación jurídica y no recoge el requisito del medio electrónico.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "El sello con certificado reconocido o cualificado es uno de los sistemas previstos para firmar una actuación automatizada.",
      descartes: {
        b: "El código de verificación se admite, pero la comprobación se hace en la sede electrónica, no en el portal de internet.",
        c: "La opción A es válida; B cambia la sede de comprobación por el portal.",
        d: "El artículo prevé el sello descrito en A.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "En las actuaciones electrónicas a las que se refiere el artículo 43, la firma puede ser la del titular del órgano o la del empleado público.",
      descartes: {
        a: "La firma del titular es posible, pero no excluye la del personal público.",
        b: "La firma del empleado público es igualmente posible; no es la única prevista.",
        d: "El artículo identifica expresamente a los dos posibles firmantes.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "El test conserva B. Identificar conjuntamente a la persona y al órgano es una posibilidad del artículo 43, no una obligación.",
      descartes: {
        a: "La identificación puede ser conjunta; no se limita necesariamente a quien ocupa el cargo.",
        c: "El número profesional puede ser el único dato por razones de seguridad pública, no es una regla general.",
        d: "D es defendible si se lee «deberán» como obligación general, pues incluso B convierte en obligatorio un dato facultativo.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Matiz entre la clave del test y la teoría",
        texto: "La clave conserva B. La identificación del órgano o Administración es posible, no incondicional, y por seguridad pública puede figurar solo el número profesional.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "La obligación de verificar la identidad comprende tanto a personas físicas como jurídicas: el artículo se refiere al nombre y apellidos o a la denominación o razón social.",
      descartes: {
        a: "La obligación no está limitada a la comparecencia presencial.",
        b: "También rige electrónicamente, pero no solo en ese canal.",
        d: "La referencia a denominación o razón social incluye a personas jurídicas.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "El certificado cualificado de firma expedido por un prestador de confianza puede servir para acreditar la identidad electrónica conforme al artículo 9.",
      descartes: {
        b: "Para acreditar la identidad presencial, el precepto parte del DNI o documento equivalente.",
        c: "La enumeración de estos certificados aparece en la regulación de la identificación electrónica, no en la presencial.",
        d: "El artículo incluye expresamente este sistema de identificación electrónica.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "El artículo 9.2.b enumera sistemas basados en certificados cualificados de sello como medios de identificación electrónica. El artículo 10.2.b trata por separado la firma mediante sistemas de sello cualificado o avanzado.",
      descartes: {
        b: "La firma depende del sistema utilizado a efectos del artículo 10; la descripción del enunciado reproduce la categoría de identificación del artículo 9.",
        c: "Compartir el tipo de certificado no convierte todo acto de identificación en un acto de firma.",
        d: "El sistema descrito figura expresamente entre los medios de identificación.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "Para un sistema alternativo, el registro previo permite garantizar la identidad. El precepto exige también que el sistema se considere válido y que se comunique previamente.",
      descartes: {
        a: "No se admite cualquier sistema alternativo sin condiciones.",
        c: "Los certificados cualificados no son la única vía; el artículo prevé otros sistemas.",
        d: "El registro previo de B sí es uno de los requisitos, aunque no el único.",
      },
    },
    {
      preguntaId: 12,
      justificacion: "En todo procedimiento debe poder usarse al menos uno de los sistemas de identificación con certificado de las letras a) y b), incluso si se admite otro medio.",
      descartes: {
        b: "No depende de que falte otro sistema de identificación.",
        c: "No depende tampoco de que se ofrezca un medio de la letra c).",
        d: "A recoge la garantía para todo procedimiento, sin esas condiciones.",
      },
    },
    {
      preguntaId: 13,
      justificacion: "En los sistemas alternativos de identificación, la regla territorial para los recursos técnicos es su ubicación en la Unión Europea.",
      descartes: {
        a: "España es la exigencia específica para categorías especiales de datos, no la regla general.",
        c: "Una decisión de adecuación se refiere a la transferencia internacional, no autoriza a situar fuera de la UE esos recursos.",
        d: "No son dos alternativas de ubicación equivalentes.",
      },
    },
    {
      preguntaId: 14,
      justificacion: "Cuando se tratan categorías especiales de datos con esos sistemas de identificación, el artículo 9 exige que los recursos técnicos estén en territorio español.",
      descartes: {
        b: "La UE es el marco general; para estas categorías se exige específicamente España.",
        c: "Una decisión de adecuación no sustituye ese requisito de ubicación.",
        d: "La ubicación general en la UE y la adecuación no son las dos alternativas previstas para el supuesto especial.",
      },
    },
    {
      preguntaId: 15,
      justificacion: "El artículo 9 garantiza que los datos estén disponibles para las autoridades judiciales y las administrativas competentes.",
      descartes: {
        a: "El acceso judicial está previsto, pero no es exclusivo.",
        b: "El acceso administrativo competente se añade al judicial.",
        d: "Las dos clases de autoridades aparecen en el mismo apartado.",
      },
    },
    {
      preguntaId: 16,
      justificacion: "La prohibición de transferir a terceros países u organizaciones internacionales contempla dos excepciones: decisión de adecuación u obligación internacional asumida por España.",
      descartes: {
        a: "La opción contempla solo la obligación internacional; omite la decisión de adecuación como excepción aplicable.",
        b: "Una decisión de adecuación es una excepción a la prohibición, no un destino prohibido.",
        c: "A es incompleta y B invierte el efecto de la decisión de adecuación.",
      },
    },
    {
      preguntaId: 17,
      justificacion: "Si la Administración General del Estado acepta un sistema de identificación electrónica, este sirve para acreditar la identidad frente a todas las administraciones, salvo prueba en contrario.",
      descartes: {
        b: "El artículo no atribuye ese efecto general a la aceptación por una Administración autonómica.",
        c: "La regla tampoco se activa por la aceptación de una Administración local.",
        d: "La norma señala a la Administración General del Estado, no conjuntamente al Estado y a una comunidad autónoma.",
      },
    },
    {
      preguntaId: 18,
      justificacion: "Firmar acredita la autenticidad de la voluntad y el consentimiento, así como la integridad e inalterabilidad del documento.",
      descartes: {
        a: "Identificarse acredita quién interviene; no equivale a autenticar su manifestación de voluntad.",
        c: "«Comprometerse» no es el acto definido por el artículo 10 ni recoge la garantía documental.",
        d: "La definición legal corresponde a firmar, no a la suma de firmar y comprometerse.",
      },
    },
    {
      preguntaId: 19,
      justificacion: "El artículo 10.2.a admite la firma electrónica cualificada y la avanzada basadas en certificados cualificados de firma de prestadores de confianza.",
      descartes: {
        a: "El artículo 9 regula la identificación con certificados; el sistema cualificado o avanzado del enunciado se pregunta aquí a efectos de firma.",
        c: "El efecto descrito en el artículo es acreditar voluntad e integridad, no una figura distinta llamada «comprometerse».",
        d: "Solo firmar es el uso que identifica este apartado; C no es otro uso regulado.",
      },
    },
    {
      preguntaId: 20,
      justificacion: "El artículo 10.2.b admite como sistema de firma el sello cualificado o avanzado que se base en un certificado cualificado de sello expedido por un prestador de confianza.",
      descartes: {
        a: "Aunque el certificado de sello puede usarse en sistemas de identificación, el enunciado describe las modalidades del artículo 10 a efectos de firma.",
        c: "El sello no se enumera bajo una categoría autónoma de compromiso.",
        d: "C no añade una finalidad que el precepto atribuya al sello.",
      },
    },
    {
      preguntaId: 21,
      justificacion: "Para los otros sistemas de firma, los recursos técnicos de recogida, almacenamiento, tratamiento y gestión deben estar en la Unión Europea como regla general.",
      descartes: {
        a: "La ubicación española se exige específicamente cuando hay categorías especiales de datos.",
        c: "La adecuación puede justificar una transferencia internacional, pero no define la ubicación exigida de los recursos.",
        d: "La norma no permite elegir entre sede técnica en la UE y en un tercer país por adecuación.",
      },
    },
    {
      preguntaId: 22,
      justificacion: "El artículo 10.3 exige territorio español cuando los sistemas alternativos de firma tratan categorías especiales de datos.",
      descartes: {
        b: "Indicar solo la UE no recoge la restricción específica para ese tipo de datos.",
        c: "La decisión de adecuación no permite cambiar la ubicación exigida de los recursos técnicos.",
        d: "Ninguna de esas ubicaciones alternativas sustituye el requisito de España.",
      },
    },
    {
      preguntaId: 23,
      justificacion: "El artículo 10 distingue dos reglas: la identificación puede admitirse como firma cuando concurren las condiciones del apartado 4, mientras que al firmar por un medio admitido ya se entiende acreditada la identidad.",
      descartes: {
        a: "La opción invierte la conversión condicionada: el apartado 4 permite usar sistemas de identificación como firma, no al revés.",
        b: "El apartado 5 dice que la firma acredita la identidad; identificarse no acredita automáticamente la firma.",
        c: "Las dos opciones anteriores invierten el sentido del precepto.",
      },
    },
    {
      preguntaId: 24,
      justificacion: "Se conserva B como aproximación. Normalmente basta con identificarse y el artículo 11 identifica cinco supuestos específicos de firma, que la opción no enumera.",
      descartes: {
        a: "La firma obligatoria es excepcional, no una condición de toda actuación.",
        c: "A contradice la regla de identificación suficiente, de modo que no pueden aceptarse ambas.",
        d: "B recoge parte de la idea, pero la enumeración del artículo es más precisa que las alternativas.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Matiz entre la clave del test y la teoría",
        texto: "B se conserva como aproximación, no como regla completa: además de formular solicitudes, desistir o renunciar, el temario enumera expresamente declaraciones responsables, comunicaciones y recursos.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-19-gobierno-vasco",
  references: {
    1: ley40Articulo40,
    2: ley40Articulo40,
    3: ley40Articulo40,
    4: ley40Articulo41,
    5: ley40Articulo42,
    6: ley40Articulo43,
    7: ley40Articulo43,
    8: ley39Articulo9,
    9: ley39Articulo9,
    10: ley39Articulo9,
    11: ley39Articulo9,
    12: ley39Articulo9,
    13: ley39Articulo9,
    14: ley39Articulo9,
    15: ley39Articulo9,
    16: ley39Articulo9,
    17: ley39Articulo9,
    18: ley39Articulo10,
    19: ley39Articulo10,
    20: ley39Articulo10,
    21: ley39Articulo10,
    22: ley39Articulo10,
    23: ley39Articulo10,
    24: ley39Articulo11,
  },
});
