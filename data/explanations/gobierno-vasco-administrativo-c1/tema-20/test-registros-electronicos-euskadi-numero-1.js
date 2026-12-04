import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const introRef = blockReference("organizacion-y-funcionamiento-de-los-registros-electronicos", "Introducción a la administración electrónica");
const conceptoRef = blockReference("concepto-de-registro-electronico", "Concepto de registro electrónico");
const funcionRef = blockReference("funcionamiento-del-registro-electronico", "Funcionamiento del registro electrónico");
const copiasRef = blockReference("copias-autenticas-y-recibos", "Expedir las copias electrónicas auténticas");
const marcoRef = blockReference("marco-legal-del-registro-electronico", "Marco legal del registro electrónico");
const contextoMarco = blockReference("marco-legal-del-registro-electronico", "Marco legal del registro electrónico", { scope: "contextual" });

const explanations = {
  testId: "test-registros-electronicos-euskadi-numero-1",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "El temario presenta la Ley 39/2015 como la que regula el procedimiento común en la relación de las Administraciones con la ciudadanía.",
      descartes: {
        b: "La Ley 40/2015 se presenta aquí por su vertiente interna e interadministrativa.",
        c: "Las dos leyes se complementan, pero la dimensión externa descrita corresponde a la de procedimiento común.",
        d: "La exposición de motivos citada en el bloque identifica la Ley 39/2015.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "El registro electrónico es un servicio horizontal: en el ámbito descrito atiende a la Administración General, sus organismos autónomos y el sector público de la CAE.",
      descartes: {
        a: "La Administración General se incluye, pero el alcance no se agota en sus órganos.",
        b: "La mención de los organismos autónomos no excluye a la Administración General ni al resto del sector público.",
        c: "El sector público figura en la enumeración que recoge la teoría; la pregunta reúne sus tres menciones.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "Las personas interesadas pueden presentar directamente sus documentos. El personal de las OAMR también usa el sistema cuando presta asistencia registral.",
      descartes: {
        a: "Describe el uso directo por la ciudadanía, pero no el uso de la misma aplicación en las oficinas.",
        b: "El personal funcionario opera el sistema en las OAMR, sin que eso excluya el acceso directo de las personas interesadas.",
        d: "El apartado identifica expresamente a los dos grupos de usuarios.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "El registro recibe la documentación y la remite sin demora a sus destinatarios y a las unidades correspondientes una vez concluido el trámite registral.",
      descartes: {
        a: "La recepción es el primer paso; no explica cómo llega el documento a destino.",
        b: "La remisión es otra función, pero esta opción no menciona la recepción ni la exigencia de cursarla sin demora.",
        c: "El envío sin dilación concreta cómo se realiza el paso que describe B, sin excluir la recepción.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "Se mantiene B, que describe el justificante de los documentos anexos. El registro también expide una copia autenticada como recibo del documento principal.",
      descartes: {
        a: "A describe el otro justificante: el de la presentación de la instancia, con fecha, hora y número de entrada.",
        c: "C es la opción más completa según la ficha, porque esta describe ambos justificantes.",
        d: "B figura de forma expresa y la teoría también respalda el contenido de A.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "La clave del test y la teoría no coinciden plenamente",
        texto: "La plantilla conserva B. El apartado sobre los recibos del registro considera la copia autenticada equivalente a la auténtica en este contexto y también recoge el recibo de los anexos, de modo que la ficha respalda A y B.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "La oficina expide copias auténticas tanto de los documentos públicos administrativos como de los privados aportados, para incorporarlos al procedimiento.",
      descartes: {
        a: "Identifica un tipo de original, pero también puede copiarse la documentación privada adjunta.",
        b: "La oficina puede copiar documentos privados, no únicamente estos.",
        d: "La incorporación al procedimiento es precisamente la finalidad que señala el apartado.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "El temario distingue la compulsa de la copia auténtica y atribuye a quien aporta los documentos la responsabilidad por su veracidad.",
      descartes: {
        a: "La ficha indica que la Ley 39/2015 no prevé aquí la compulsa de los originales.",
        c: "A describe una actuación que el apartado descarta, aunque B sí reproduzca la responsabilidad de la persona interesada.",
        d: "La responsabilidad por la veracidad se menciona expresamente.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "El Estatuto atribuye a la Comunidad Autónoma la organización de sus instituciones y las normas procedimentales que deriven de las especialidades vascas.",
      descartes: {
        a: "El texto no atribuye al Estado esa competencia sobre las instituciones propias y los procedimientos derivados de sus particularidades.",
        c: "Para ese ámbito concreto, el Estatuto que cita la ficha configura una competencia exclusiva, no compartida.",
        d: "El bloque recoge esta atribución al explicar los apartados 2 y 6 del artículo 10 del Estatuto.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "La ficha sitúa el funcionamiento del registro electrónico en el artículo 16 de la Ley 39/2015.",
      descartes: {
        a: "El Estatuto fundamenta la competencia autonómica; no es el precepto básico de funcionamiento que pregunta el test.",
        c: "La Ley 40/2015 contiene el marco de funcionamiento electrónico del sector público, pero el artículo sobre registros se sitúa en la Ley 39/2015.",
        d: "El temario identifica tanto la ley como su artículo.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "El Reglamento aprobado por el Real Decreto 203/2021 desarrolla la Ley 39/2015 y también la Ley 40/2015 en lo relativo a la actuación y el funcionamiento electrónicos.",
      descartes: {
        a: "El desarrollo del procedimiento común está incluido, pero no es el único.",
        b: "La Ley 40/2015 se desarrolla en su vertiente electrónica; la primera ley también se menciona.",
        d: "El bloque atribuye al real decreto el desarrollo de ambas leyes.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "El test conserva A, pero la ficha no contiene el Decreto 130/2023 ni acredita cuál rige hoy. El apartado describe el marco anterior a la aprobación del nuevo decreto autonómico.",
      descartes: {
        b: "La fecha de 2024 no está respaldada por el apartado; no basta con desplazar el año de la cita.",
        c: "La ficha tampoco menciona esa disposición con fecha de 2025.",
        d: "La laguna del temario no basta para decidir qué norma está vigente ni para declarar correctas o incorrectas todas las opciones.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "La clave del test y la teoría no coinciden plenamente",
        texto: "La plantilla indica el Decreto 130/2023. El bloque sigue describiendo el Decreto 21/2012 y anuncia una nueva regulación sin identificarla, de modo que no respalda A ni acredita la vigencia actual.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-20-gobierno-vasco",
  references: {
    1: introRef,
    2: conceptoRef,
    3: funcionRef,
    4: funcionRef,
    5: copiasRef,
    6: funcionRef,
    7: funcionRef,
    8: marcoRef,
    9: funcionRef,
    10: marcoRef,
    11: contextoMarco,
  },
});
