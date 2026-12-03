import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const sustitucionPorCopiasAutenticas = blockReference("sustitucion-por-copias-autenticas", "5.4.1. Sustitución de papel por copias auténticas electrónicas");
const preservacionElectronica = blockReference("preservacion-electronica", "5.4.2. Conservación de documentos electrónicos a largo plazo");

const explanations = {
  testId: "test-gestion-documentacion-archivos-oficina-numero-7",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "La sustitución permite que la copia electrónica auténtica ocupe el lugar del original en papel y asuma su valor en el segundo paso.",
      descartes: {
        b: "«Autenticada» no es la denominación que emplea el temario para el resultado de este proceso.",
        c: "Solo «copia electrónica auténtica» reproduce el concepto de la ficha.",
        d: "La sustitución por copia auténtica sí está descrita.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "Primero se crea la copia electrónica auténtica. Solo al completar el paso posterior de sustitución puede destruirse el original.",
      descartes: {
        b: "El segundo paso puede culminar en la destrucción del original, no en su conservación en el Archivo General.",
        c: "A describe el comienzo correctamente, pero B cambia el destino final del papel.",
        d: "La creación de la copia como primer paso se indica expresamente.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "La digitalización segura requiere la imagen obtenida por escáner y la comparación de esa imagen con el original por un funcionario.",
      descartes: {
        a: "El escáner obtiene la imagen, pero por sí solo no comprueba su correspondencia con el documento.",
        b: "El cotejo garantiza la correspondencia, pero para realizarlo hace falta la imagen escaneada.",
        d: "La ficha combina las dos técnicas, en lugar de ofrecerlas como alternativas.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "La imagen escaneada debe ser no manipulada y ajustarse a las normas técnicas del Esquema Nacional de Interoperabilidad.",
      descartes: {
        a: "El bloque vincula el Esquema Nacional de Seguridad con la custodia segura, no con los requisitos de esta captura.",
        c: "Para la imagen digitalizada se cita el ENI; el otro esquema no se añade como respuesta a este requisito concreto.",
        d: "El Esquema Nacional de Interoperabilidad se menciona de forma expresa.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "Si el funcionario confirma que la imagen coincide con el original, se firma la copia con un sello electrónico de nivel medio.",
      descartes: {
        a: "La firma cierra el primer paso, no el segundo.",
        c: "El nivel del sello en B es correcto, pero A sitúa mal el momento de firma.",
        d: "La ficha concreta el medio de firma en un sello de nivel medio.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "Tener una copia auténtica no equivale a haber sustituido el original: el segundo paso transfiere su valor primario y deja constancia de la fecha en los metadatos.",
      descartes: {
        a: "Es correcto que aún no puede destruirse, pero esta opción no explica por qué.",
        b: "El valor primario permanece en el original durante esa fase; los metadatos se modifican después.",
        c: "La descripción del segundo paso completa la situación del original expuesta en A y B.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "La serie debe haber sido valorada por la Comisión de Valoración, Selección y Acceso y permitir la sustitución. El pasaje usa la sigla COVASAD y otras partes de la ficha usan COVASADE.",
      descartes: {
        b: "El archivo de oficina gestiona el expediente, pero no sustituye el juicio de la Comisión sobre la serie.",
        c: "La unidad productora no puede decidir por sí sola qué series admiten la sustitución.",
        d: "DOKUSI conserva y gestiona documentación; no es el órgano que valora las series.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "DOKUSI debe mantener accesibles y con valor evidencial los documentos que alberga durante los plazos previstos en los calendarios de conservación.",
      descartes: {
        a: "La Comisión valora series y posibles destinos documentales, no aloja la documentación de la plataforma.",
        b: "El archivo de oficina custodia su documentación durante su fase; el pasaje pregunta por la plataforma digital.",
        c: "La unidad productora tramita y genera documentos, pero DOKUSI es quien los alberga en el contexto descrito.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "El bloque atribuye a DOKUSI las garantías que permiten preservar la documentación electrónica sin perder su disponibilidad, integridad ni autenticidad, entre otras.",
      descartes: {
        a: "La Comisión emite valoraciones; no es el entorno que aplica esas garantías a la información almacenada.",
        b: "La conservación de los fondos de oficina no es el conjunto de garantías de la plataforma al que se refiere el texto.",
        c: "La unidad administrativa participa en la gestión, pero esas garantías se formulan aquí como obligación de DOKUSI.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "El PDF-A se cita como formato longevo de los documentos generados por el Gobierno Vasco, distinto de los mecanismos que preservan su firma.",
      descartes: {
        a: "El bloque cita formatos de firma avanzada, no simple.",
        b: "El resellado busca evitar la caducidad de las firmas, sin fijar un plazo de cinco años.",
        d: "A cambia el tipo de firma y B añade un plazo que el temario no indica.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "Preservar a largo plazo exige controlar los formatos obsoletos, migrar a formatos admitidos mediante copiado auténtico y mantener una custodia segura conforme al ENS.",
      descartes: {
        a: "El catálogo orienta la detección y gestión de la obsolescencia, pero no describe por sí solo la migración ni la custodia.",
        b: "El copiado auténtico con cambio de formato es la respuesta prevista ante un formato obsoleto.",
        c: "La custodia segura completa las medidas sobre formatos, no las sustituye.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-19-gobierno-vasco",
  references: {
    1: sustitucionPorCopiasAutenticas,
    2: sustitucionPorCopiasAutenticas,
    3: sustitucionPorCopiasAutenticas,
    4: sustitucionPorCopiasAutenticas,
    5: sustitucionPorCopiasAutenticas,
    6: sustitucionPorCopiasAutenticas,
    7: sustitucionPorCopiasAutenticas,
    8: preservacionElectronica,
    9: preservacionElectronica,
    10: preservacionElectronica,
    11: preservacionElectronica,
  },
});
