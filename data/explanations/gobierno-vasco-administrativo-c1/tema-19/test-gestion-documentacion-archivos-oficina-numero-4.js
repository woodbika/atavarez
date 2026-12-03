import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const normativa = blockReference("normativa", "3.1. Normativa");
const ambitoYNivelesDeArchivo = blockReference("ambito-y-niveles-de-archivo", "3.2. Ámbito de aplicación");

const explanations = {
  testId: "test-gestion-documentacion-archivos-oficina-numero-4",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "El temario identifica el Decreto 174/2003 como norma de organización y funcionamiento del Sistema de Archivo de la Administración Pública de la CAE.",
      descartes: {
        b: "La numeración coincide, pero el instrumento es un decreto, no una ley.",
        c: "Las órdenes citadas desarrollan aspectos concretos; la norma de esta pregunta es un decreto.",
        d: "El bloque cita expresamente el Decreto 174/2003.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "El sistema de la Administración Pública de la CAE se integra en el Sistema Nacional de Archivos de Euskadi, cuya creación el temario atribuye a la Ley 7/1990 de Patrimonio Cultural Vasco.",
      descartes: {
        a: "La fecha y el objeto corresponden a la ley; no se identifica un decreto de creación con esa referencia.",
        c: "El texto no atribuye la creación del sistema nacional a una orden.",
        d: "La norma de creación mencionada es la ley recogida en B.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "Se conserva B. La ficha atribuye al decreto tanto la regulación de los agentes documentales de la CAE como la dirección del Sistema a Recursos Generales.",
      descartes: {
        a: "A recoge el contenido del apartado a) del temario en el ámbito de la Administración Pública de la CAE.",
        c: "C es la lectura apoyada por el texto: A recoge la regulación de los agentes y B el órgano directivo.",
        d: "B sí figura de forma expresa, por lo que no puede decirse que ninguna afirmación encaje.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Matiz entre la clave del test y la teoría",
        texto: "La clave mantiene B. En el ámbito de la CAE definido por el temario, A y B están recogidas en la ficha, por lo que C es la opción más completa.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "El Decreto recoge cuatro clases de centros: de oficina, centrales de la Administración Institucional, General e Histórico.",
      descartes: {
        a: "Los archivos de oficina son el primer grupo, no el conjunto de centros.",
        b: "Los centrales se ocupan de sus respectivas entidades y coexisten con los demás niveles.",
        c: "General e Histórico son los dos últimos centros, pero la lista también incluye los dos primeros.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "El material presenta a la Comisión de Valoración, Selección y Acceso como órgano asesor en materia de identificación y valoración documental.",
      descartes: {
        b: "El temario usa la categoría de órgano asesor, no la de órgano deliberador.",
        c: "La introducción al bloque menciona el desarrollo de su regulación, no su desaparición.",
        d: "La naturaleza asesora se recoge de forma expresa.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "El instrumento identificado en la ficha como aprobatorio de la política de documentos electrónicos es la Orden de 27 de septiembre de 2016.",
      descartes: {
        a: "La fecha corresponde a una orden, no a una disposición con rango de ley.",
        b: "El decreto mencionado en el bloque organiza el Sistema de Archivo; no es el instrumento que aprueba esta política.",
        d: "C coincide con la fecha y el tipo de disposición.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "La política fija criterios para los documentos y expedientes producidos o custodiados por el sector público de la CAE; protege tanto sus cualidades documentales como los metadatos necesarios para conservarlos y recuperarlos.",
      descartes: {
        a: "Define qué entidades y documentos quedan cubiertos, pero no todas las garantías.",
        b: "Autenticidad, fiabilidad y disponibilidad son garantías del documento; la política también protege los metadatos.",
        c: "Disponibilidad e integridad de los metadatos son finalidades junto a los criterios y garantías de A y B.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "La ficha delimita el ámbito al conjunto de la Administración Pública de la CAE e incluye departamentos, Administración Institucional y sector público.",
      descartes: {
        b: "Reducirlo al Gobierno Vasco y sus departamentos deja fuera la Administración Institucional.",
        c: "Omite la mención expresa al sector público.",
        d: "No abarca indiscriminadamente a todas las administraciones vascas; el bloque delimita el ámbito de la CAE.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "En el listado de Administración General se exceptúan el nivel universitario y las clases de documentación clínica, policial y judicial.",
      descartes: {
        a: "Es la excepción relativa a los centros docentes; no la única de la lista.",
        b: "La excepción sanitaria se refiere a la documentación clínica, no a todo lo producido por los centros sanitarios.",
        c: "La exclusión afecta al carácter policial o judicial de la documentación, junto con las excepciones de A y B.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "La relación de Administración Institucional incluye organismos autónomos, entes de derecho privado, sociedades, fundaciones y consorcios públicos.",
      descartes: {
        a: "Los organismos autónomos y entes son dos de las categorías; quedan otras tres.",
        b: "Las sociedades públicas también cuentan, pero no agotan el grupo.",
        c: "Fundaciones y consorcios completan la enumeración junto a A y B.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "La documentación del ámbito del sistema recibe un tratamiento común y se evalúa antes de decidir qué acaba conservándose como patrimonio.",
      descartes: {
        b: "Ser susceptible de conservación histórica no implica convertirse en patrimonio documental.",
        c: "El bloque habla de someter a análisis y evaluación toda la documentación comprendida, no solo una parte.",
        d: "B confunde posibilidad con resultado y C restringe el alcance de la evaluación.",
      },
    },
    {
      preguntaId: 12,
      justificacion: "Los Archivos Centrales de la Administración Institucional organizan, custodian y conservan la documentación de sus respectivas entidades.",
      descartes: {
        a: "Los fondos que definen al archivo de oficina son los de las unidades administrativas productoras.",
        c: "El Archivo General recibe transferencias como nivel intermedio, no es el central de cada entidad.",
        d: "El Histórico custodia la documentación de carácter histórico.",
      },
    },
    {
      preguntaId: 13,
      justificacion: "El Archivo General es intermedio porque recibe y gestiona transferencias de los archivos de oficina y de los Centrales de la Administración Institucional.",
      descartes: {
        a: "Las oficinas son un origen de la transferencia, pero no el único.",
        b: "Los archivos centrales también transfieren al Archivo General, junto a los de gestión.",
        d: "Las dos procedencias aparecen en el bloque.",
      },
    },
    {
      preguntaId: 14,
      justificacion: "Los fondos de las unidades administrativas de cada departamento constituyen sus archivos de gestión u oficina.",
      descartes: {
        b: "Los archivos centrales gestionan la documentación de las entidades institucionales.",
        c: "El Archivo General reúne lo que se le transfiere, no el fondo inicial de cada unidad.",
        d: "El Archivo Histórico se define por la custodia de documentación histórica, no por su origen en una oficina.",
      },
    },
    {
      preguntaId: 15,
      justificacion: "La permanencia que indica el temario en un Archivo Central de la Administración Institucional no puede superar diez años.",
      descartes: {
        a: "Diez años son un máximo, no un mínimo.",
        c: "Quince años no aparecen como periodo mínimo y excederían el límite de diez.",
        d: "La opción identifica un máximo, pero usa quince años en lugar de diez.",
      },
    },
    {
      preguntaId: 16,
      justificacion: "El temario sitúa en el Archivo Histórico la custodia de la documentación histórica que supera los cincuenta años de antigüedad.",
      descartes: {
        a: "Diez años corresponde en ese bloque a la permanencia máxima en los archivos centrales.",
        b: "Treinta años no es el umbral que indica el texto.",
        d: "No exige setenta y cinco años: la cifra indicada es cincuenta.",
      },
    },
    {
      preguntaId: 17,
      justificacion: "La aplicación que gestiona las operaciones archivísticas entre niveles es AKS/SGA, el Sistema de Gestión de Archivo.",
      descartes: {
        a: "DOKUSI es el sistema integral de gestión documental; la pregunta pide el nombre de la aplicación archivística.",
        b: "El temario identifica PLATEA como plataforma de administración electrónica, no esa aplicación.",
        d: "El apartado nombra AKS/SGA de forma expresa.",
      },
    },
    {
      preguntaId: 18,
      justificacion: "El alcance que describe el texto es transversal: AKS/SGA gestiona descripción, transferencias, consultas, préstamos, devoluciones y expurgo en los distintos niveles.",
      descartes: {
        a: "La opción menciona la oficina, donde también se usa, pero no refleja el alcance a todos los niveles que da la ficha.",
        c: "B enumera las funciones que el temario atribuye a la aplicación; A solo enuncia uno de los ámbitos en los que opera.",
        d: "La descripción, la transferencia y el acceso de B son tareas de AKS/SGA.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-19-gobierno-vasco",
  references: {
    1: normativa,
    2: normativa,
    3: normativa,
    4: normativa,
    5: normativa,
    6: normativa,
    7: normativa,
    8: ambitoYNivelesDeArchivo,
    9: ambitoYNivelesDeArchivo,
    10: ambitoYNivelesDeArchivo,
    11: ambitoYNivelesDeArchivo,
    12: ambitoYNivelesDeArchivo,
    13: ambitoYNivelesDeArchivo,
    14: ambitoYNivelesDeArchivo,
    15: ambitoYNivelesDeArchivo,
    16: ambitoYNivelesDeArchivo,
    17: ambitoYNivelesDeArchivo,
    18: ambitoYNivelesDeArchivo,
  },
});
