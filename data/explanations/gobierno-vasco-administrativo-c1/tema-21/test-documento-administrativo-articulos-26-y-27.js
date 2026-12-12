import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const explanations = {
  testId: "test-documento-administrativo-articulos-26-y-27",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "Para que un documento sea público administrativo, debe haberlo emitido válidamente un órgano de una Administración Pública. El medio que se use para emitirlo es una cuestión distinta.",
      descartes: {
        b: "La vía electrónica es la regla general, pero la naturaleza del documento puede exigir otra forma de expresión y constancia.",
        c: "La definición de A encaja; el «en todo caso» de B elimina una excepción que sí existe.",
        d: "La A recoge el criterio que define el documento público administrativo.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "El archivo electrónico debe tener un formato definido que permita distinguirlo y tratarlo como un documento propio. Guardar información en un soporte digital, sin más, no basta.",
      descartes: {
        b: "Los datos identifican el documento; eso no impide que se incorpore a un expediente.",
        c: "La referencia temporal identifica cuándo se emitió el documento, no cuándo se añadió al expediente.",
        d: "Un formato adecuado sí es requisito; impedir la incorporación o fecharla en lugar de la emisión no lo son.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "Los metadatos describen el documento y las firmas que correspondan permiten acreditar su autenticidad. El artículo 26.2 exige ambos elementos, con la firma que prevea la normativa aplicable.",
      descartes: {
        a: "Incluye los metadatos mínimos, pero deja fuera las firmas que resulten exigibles.",
        b: "Recoge las firmas que correspondan, pero no los metadatos mínimos.",
        d: "La ficha enumera los dos requisitos por separado; ninguno desaparece por el hecho de cumplirse el otro.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "Enviar un documento electrónico a un tercero no hace que pierda validez. Lo importante es que, al trasladarlo por ese medio, cumpla los requisitos del artículo 26.2.",
      descartes: {
        b: "Lo publicado con finalidad meramente informativa es uno de los casos en que no se requiere firma.",
        c: "Que no forme parte de un expediente exime de la firma, pero no de identificar su origen.",
        d: "Confunde dos garantías distintas: la firma puede no exigirse; el origen debe identificarse.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "El tipo de documento no decide por sí solo quién expide la copia auténtica. Cada Administración determina los órganos competentes tanto para los documentos públicos administrativos como para los privados.",
      descartes: {
        a: "Los documentos administrativos están incluidos, pero no son los únicos que se pueden copiar de forma auténtica.",
        b: "Que se puedan expedir copias de documentos privados no excluye los documentos administrativos.",
        d: "La ficha atribuye expresamente a cada Administración la determinación de los órganos competentes.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "Autenticar la copia de un documento privado le da efectos administrativos; no convierte el original en un documento público. El Tema 21 no detalla ese límite: se explica en «Copias auténticas y recibos» del Tema 20 (art. 27.1).",
      descartes: {
        b: "La frase es incompleta si pretende fijar el alcance de la validez: la copia también es válida ante las demás Administraciones.",
        c: "Las entidades locales, al igual que el Estado y las comunidades autónomas, pueden usar la habilitación de personal o la actuación automatizada.",
        d: "No cabe dar por bueno el conjunto: la C excluye a las entidades locales, que la ficha sí incluye.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "El registro sirve para comprobar que la persona que expide la copia auténtica está habilitada para ello. Debe recoger a ese personal y mantenerse actualizado, con independencia de dónde preste servicio.",
      descartes: {
        a: "El personal de las oficinas de asistencia debe figurar como mínimo, pero no agota el registro.",
        c: "Las oficinas de asistencia no están excluidas, ni el supuesto de un registro propio elimina su inclusión.",
        d: "El registro se prevé precisamente para dejar constancia de las habilitaciones para expedir copias.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "Una vez acreditado que la copia es auténtica, puede surtir los mismos efectos que el original. La garantía depende de quién la expidió y de que se pueda verificar su contenido, no de que esté en papel o en formato electrónico.",
      descartes: {
        a: "La identidad del órgano y el contenido sí deben quedar garantizados, pero la copia no está limitada al soporte electrónico.",
        c: "La equivalencia con el original es correcta; lo que falla es la exclusión de los demás soportes.",
        d: "La B sí recoge la consecuencia que tiene autenticar correctamente la copia.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "Para mantener la identidad y el contenido de la copia hay que respetar tanto las reglas de interoperabilidad como las de seguridad, junto con sus normas técnicas. No son dos vías entre las que la Administración pueda elegir.",
      descartes: {
        a: "El Esquema Nacional de Interoperabilidad es exigible, pero no sustituye al de Seguridad.",
        b: "El Esquema Nacional de Seguridad también es exigible, sin desplazar las reglas de interoperabilidad.",
        d: "La ficha identifica expresamente los dos esquemas como parte del marco común.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "Al abrir una copia electrónica, debe poder verse que se está consultando una copia. Los metadatos lo acreditan tanto si se partió de un fichero electrónico como si primero hubo que digitalizar un papel.",
      descartes: {
        a: "Cambie o no el formato, los metadatos se exigen en esta copia; también se exigen en la de B.",
        b: "La digitalización no sustituye los metadatos. Este caso está incluido, pero no es el único.",
        d: "La regla de visualizar la condición de copia se aplica a los dos recorridos descritos.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "Digitalizar es pasar un documento no electrónico a un fichero que reproduce su contenido. Por eso hace falta cuando se quiere una copia electrónica partiendo de papel u otro soporte no electrónico digitalizable.",
      descartes: {
        a: "El fichero ya es electrónico. Cambiar su formato no equivale a digitalizar un soporte físico.",
        c: "Aquí se parte de un documento electrónico y se obtiene una copia en papel: la dirección es la contraria.",
        d: "No hay dos clases de copias que necesiten ese paso previo entre las opciones propuestas.",
      },
    },
    {
      preguntaId: 12,
      justificacion: "La regla distingue el soporte del original del medio que usa la Administración para entregar o mostrar la copia. Aquí el original nació en papel y se pide una copia en papel, aunque pueda utilizarse una copia electrónica para proporcionarla.",
      descartes: {
        a: "Parte de un original electrónico. A esa copia en papel le corresponde la regla de identificación de la copia y del código u otro sistema de verificación.",
        c: "Describe una copia cuyo resultado es electrónico; ahí se exige digitalizar el papel y añadir los metadatos.",
        d: "Solo encaja el supuesto de la B: los otros cambian el soporte del original o el de la copia.",
      },
    },
    {
      preguntaId: 13,
      justificacion: "Al imprimir un documento electrónico se pierde el acceso directo a sus datos de verificación. El código u otro sistema equivalente permite contrastar el papel con el documento que conserva el órgano emisor.",
      descartes: {
        b: "Si el original ya era de papel, se aplica la regla específica sobre cómo proporcionar o poner de manifiesto la copia auténtica.",
        c: "Si la copia final es electrónica y parte de papel, la regla pide digitalización y metadatos que indiquen que es una copia.",
        d: "El requisito descrito no se aplica a dos de las opciones por igual: corresponde al paso de electrónico a papel.",
      },
    },
    {
      preguntaId: 14,
      justificacion: "La persona interesada puede pedir en cualquier momento la copia auténtica de un documento público administrativo válidamente emitido. Ese derecho a solicitarla no debe confundirse con el plazo que tiene la Administración para expedirla.",
      descartes: {
        b: "La solicitud se dirige al órgano que emitió el original. Tener el documento en su poder no es, por sí solo, el criterio del artículo 27.4.",
        c: "El plazo ordinario de expedición es de quince días desde la recepción en el registro competente, con las excepciones previstas en materia de transparencia.",
        d: "La posibilidad de pedirla en cualquier momento es correcta, pero no lo son el destinatario descrito ni el plazo de diez días.",
      },
    },
    {
      preguntaId: 15,
      justificacion: "La ley remite a normas específicas cuando el documento tiene un régimen propio. La remisión alcanza a las copias de documentos notariales, registrales y judiciales y a las de los diarios oficiales.",
      descartes: {
        a: "Incluye dos clases con régimen propio, pero no contempla las judiciales ni los diarios oficiales.",
        b: "También identifica dos casos correctos; no excluye a los documentos notariales y registrales.",
        d: "Los dos grupos están citados expresamente en el apartado sobre legislación específica.",
      },
    },
  ],
};

const emision = blockReference("emision-documentos-articulo-26", "Artículo 26.1 · Emisión de documentos");
const requisitos = blockReference("documentos-administrativos-validos", "Artículo 26.2 · Validez del documento");
const copias = blockReference("requisitos-copias-autenticas", "Artículo 27.3 · Requisitos de las copias auténticas");
const habilitacion = blockReference("personal-habilitado-y-registro", "Artículo 27.1 · Órganos y registro de habilitación");

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-21-documento-administrativo",
  references: {
    1: emision,
    2: requisitos,
    3: requisitos,
    4: blockReference("firma-electronica", "Artículo 26.2 y 26.3 · Validez y firma electrónica"),
    5: habilitacion,
    6: blockReference("personal-habilitado-y-registro", "Artículo 27.1 · Copias auténticas de documentos privados", {
      scope: "contextual",
    }),
    7: habilitacion,
    8: blockReference("copias-autenticas-articulo-27", "Artículo 27.2 · Validez y eficacia de la copia"),
    9: copias,
    10: copias,
    11: blockReference("digitalizacion", "Artículo 27.3.b · Digitalización"),
    12: copias,
    13: copias,
    14: blockReference("derecho-a-solicitar-copias", "Artículo 27.4 · Solicitud y expedición"),
    15: blockReference("copias-con-legislacion-especifica", "Artículo 27.6 · Legislación específica"),
  },
});
