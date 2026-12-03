import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const cuadroDeClasificacion = blockReference("cuadro-de-clasificacion", "2.4. Cuadro de clasificación");
const calendarioDeConservacion = blockReference("calendario-de-conservacion", "2.5. Calendario de conservación");

const explanations = {
  testId: "test-gestion-documentacion-archivos-oficina-numero-3",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "El cuadro organiza el fondo y sirve para clasificar todos los documentos administrativos, cualquiera que sea su soporte.",
      descartes: {
        a: "Que sea un instrumento del sistema explica su función general, no lo que refleja ni a qué documentos se aplica.",
        b: "Reflejar la estructura del fondo permite entender su organización, pero no agota la función del cuadro.",
        c: "La independencia del soporte explica su cobertura; A y B también describen el instrumento.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "El Archivo General elabora los cuadros de clasificación con la colaboración del personal responsable de cada organismo o departamento.",
      descartes: {
        a: "El personal de las entidades participa, pero como colaborador.",
        c: "El archivo de gestión aplica la clasificación; la elaboración se atribuye al Archivo General.",
        d: "No se atribuye de forma conjunta a los dos niveles de archivo.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "Es funcional-orgánico porque agrupa por áreas de competencia y las organiza en una jerarquía que refleja la estructura de la Administración.",
      descartes: {
        a: "La denominación del modelo es correcta; falta describir cómo agrupa la documentación.",
        b: "La agrupación jerárquica explica el fundamento del modelo de A.",
        d: "La ficha recoge tanto el nombre como su lógica organizativa.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "El cuadro va del fondo a la serie, pasando por subfondo, sección y subsección en ese orden. Los niveles opcionales pueden no estar presentes.",
      descartes: {
        b: "Coloca la serie antes de la sección, cuando es el último nivel.",
        c: "Introduce una subserie que la jerarquía descrita no enumera.",
        d: "A reproduce el orden de los cinco niveles.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "El subfondo es opcional y depende de un fondo; permite distinguir determinados organismos dentro de su área competencial.",
      descartes: {
        a: "El fondo representa la gran área en la que se encuadra el organismo.",
        c: "La sección refleja la estructura orgánica y puede depender de fondo o subfondo.",
        d: "La subsección divide una sección extensa; su existencia no responde al listado de organismos.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "Cada gran área de competencia de la Administración corresponde a un fondo; por ejemplo, Cultura o Industria.",
      descartes: {
        b: "El subfondo se crea, si corresponde, para un organismo dentro de esa área.",
        c: "Las secciones ordenan la estructura orgánica que existe dentro del área.",
        d: "Una subsección es solo una subdivisión de una sección.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "El fondo reúne lo producido o reunido por una persona, familia u organismo al desempeñar sus funciones, sin limitarse a un soporte.",
      descartes: {
        b: "El subfondo depende del fondo y solo se crea si se da uno de los supuestos descritos.",
        c: "La sección representa un nivel orgánico inferior de la estructura.",
        d: "La subsección desglosa una sección; no es el conjunto documental del productor.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "La serie identifica la actividad concreta con la que una unidad administrativa ejerce una función; una línea de ayudas puede constituir una serie.",
      descartes: {
        a: "Un fondo agrupa todo lo relativo a un área competencial, no una sola actividad.",
        b: "El subfondo separa la documentación de determinados organismos dentro de un fondo.",
        c: "La sección expresa la estructura orgánica, no la actividad que da lugar a la serie.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "La sección describe cómo se organiza internamente cada área competencial.",
      descartes: {
        a: "El fondo identifica el área en conjunto.",
        b: "El subfondo distingue determinados organismos dentro del fondo.",
        d: "La serie clasifica una actividad administrativa, no un nivel orgánico.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "La sección se aproxima al nivel de las Direcciones dentro de un departamento u organismo.",
      descartes: {
        a: "El fondo es más amplio: corresponde a una gran área de competencia.",
        b: "El subfondo se vincula a tipos concretos de organismos y no equivale a una Dirección.",
        d: "La serie se define por la actividad de una unidad, no por su posición en el organigrama.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "La serie cierra la jerarquía: cuelga de una sección o subsección y agrupa la actividad documental concreta.",
      descartes: {
        a: "El fondo abre la jerarquía.",
        b: "El subfondo, si existe, está entre el fondo y la sección.",
        c: "Por debajo de una sección pueden existir subsecciones y series.",
      },
    },
    {
      preguntaId: 12,
      justificacion: "El fondo lleva dos letras que lo identifican unívocamente, como CU para Cultura.",
      descartes: {
        b: "Dos dígitos identifican a una sección dentro de su fondo o subfondo.",
        c: "Una letra identifica a la subsección.",
        d: "Tres letras identifican la serie, que es el último tramo del código.",
      },
    },
    {
      preguntaId: 13,
      justificacion: "Un subfondo también se identifica con dos letras, como IH para IHOBE.",
      descartes: {
        b: "Los dos dígitos se reservan a la sección.",
        c: "La letra única pertenece al código de subsección.",
        d: "El código de tres letras corresponde a la serie.",
      },
    },
    {
      preguntaId: 14,
      justificacion: "La sección se codifica con dos dígitos dentro de un fondo o subfondo: en ED.07, su código es 07.",
      descartes: {
        a: "Las dos letras iniciales identifican un fondo o subfondo; no la sección.",
        c: "Un único carácter alfabético identifica una subsección.",
        d: "El tramo de tres letras señala la serie documental.",
      },
    },
    {
      preguntaId: 15,
      justificacion: "Cuando se subdivide una sección, se añade una letra al código: A identifica una subsección en ED.07.A.",
      descartes: {
        a: "Dos letras corresponden a fondo o subfondo.",
        b: "Los dos dígitos identifican el nivel del que depende la subsección, no a esta.",
        d: "Tres letras identifican el nivel de serie, que puede depender de la subsección.",
      },
    },
    {
      preguntaId: 16,
      justificacion: "La serie se identifica con tres letras que no se repiten dentro del fondo o subfondo, como PDT en ED.04.PDT.",
      descartes: {
        a: "Dos letras identifican los niveles de fondo o subfondo.",
        b: "Dos cifras identifican la sección, aquí 04.",
        c: "Una letra identifica una subsección cuando esta existe.",
      },
    },
    {
      preguntaId: 17,
      justificacion: "La serie depende de la sección cuando no hay nivel intermedio o de la subsección cuando esta existe.",
      descartes: {
        a: "El fondo se encuentra en un nivel superior; no es el padre inmediato de la serie.",
        b: "Fondo o subfondo son los posibles padres de la sección.",
        c: "Una sección puede ser el padre, pero esta alternativa omite las series que cuelgan de una subsección.",
      },
    },
    {
      preguntaId: 18,
      justificacion: "La sección se sitúa inmediatamente bajo un fondo o, si existe, bajo su subfondo.",
      descartes: {
        a: "Solo recoge el caso en que no hay subfondo.",
        c: "Una sección puede subdividirse, pero el nivel resultante se llama subsección.",
        d: "La expresión indica los posibles padres de una serie, no de una sección.",
      },
    },
    {
      preguntaId: 19,
      justificacion: "Subfondo y subsección son niveles opcionales: uno depende del tipo de organismo y el otro de la necesidad de subdividir una sección.",
      descartes: {
        a: "El subfondo es opcional, al igual que la subsección de B.",
        b: "La subsección no es obligatoria; tampoco se exige crear un subfondo en todos los casos.",
        d: "La teoría describe de forma expresa la no obligatoriedad de ambos niveles.",
      },
    },
    {
      preguntaId: 20,
      justificacion: "El calendario determina por serie cuánto permanece la documentación en cada nivel, cuándo se conserva o elimina y qué acceso admite.",
      descartes: {
        b: "El Archivo General lo elabora y actualiza; la Comisión emite el dictamen previo.",
        c: "El dictamen previo corresponde a la COVASADE, no al Archivo General.",
        d: "B y C intercambian las funciones del Archivo General y la Comisión.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-19-gobierno-vasco",
  references: {
    1: cuadroDeClasificacion,
    2: cuadroDeClasificacion,
    3: cuadroDeClasificacion,
    4: cuadroDeClasificacion,
    5: cuadroDeClasificacion,
    6: cuadroDeClasificacion,
    7: cuadroDeClasificacion,
    8: cuadroDeClasificacion,
    9: cuadroDeClasificacion,
    10: cuadroDeClasificacion,
    11: cuadroDeClasificacion,
    12: cuadroDeClasificacion,
    13: cuadroDeClasificacion,
    14: cuadroDeClasificacion,
    15: cuadroDeClasificacion,
    16: cuadroDeClasificacion,
    17: cuadroDeClasificacion,
    18: cuadroDeClasificacion,
    19: cuadroDeClasificacion,
    20: calendarioDeConservacion,
  },
});
