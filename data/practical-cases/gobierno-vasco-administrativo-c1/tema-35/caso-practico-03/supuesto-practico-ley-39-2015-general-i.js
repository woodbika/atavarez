import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "ley-39-2015-general-i",
  numero: 1,
  titulo: "Ley 39/2015: supuesto general I",
  supuesto:
    "El señor A es propietario de un solar en el Municipio X. El día 15 de noviembre de 2020 presentó en el Registro de la Delegación del Gobierno en la Comunidad Autónoma una solicitud de una licencia para construir un edificio. El señor A tiene firmado un contrato de alquiler de este futuro inmueble con la empresa B que quiere en él abrir un supermercado.\n\nEsta petición de licencia urbanística se presentó sin acompañar el preceptivo proyecto técnico de edificación. El Alcalde, órgano competente para otorgar la licencia, recibió la solicitud el 8 de enero de 2020. En el preceptivo informe, emitido por el arquitecto municipal, se señala la omisión del proyecto técnico y que en ese solar sólo se puede destinar a vivienda y no a establecimiento comercial.\n\nUnos vecinos que se han enterado de la petición de licencia por casualidad, por la publicidad realizada por la empresa B, piden al Municipio que el solar se dedique a parque ya que no hay ninguno en la zona. Así mismo, consideran que el Alcalde debe abstenerse de intervenir en el procedimiento porque el señor A es su cuñado. Estos vecinos enviaron su petición, sin firmarla, por fax el día 20 de enero.",
  preguntas: [
    pregunta(
      "pregunta-01",
      "¿Es correcta el lugar y la forma en que ha presentado su escrito el Señor A?",
      [
        "Sí, porque la presentación de documentos se puede efectuar en el Registro de la Administración Estatal aunque vaya dirigida al Ayuntamiento del municipio en el que se va construir el edificio.",
        "No, porque se debería haber presentado el documento en el Ayuntamiento del municipio en el que van a construir el edificio.",
        "No, porque debería haber presentado el documento en las Administraciones Públicas que tengan convenio con el Ayuntamiento del municipio en el que van a construir el edificio y no se señala que exista tal acuerdo.",
        "Ninguna respuesta es correcta.",
      ],
      "a",
      "El escrito iba al Ayuntamiento, pero se podía entregar en una oficina de asistencia en materia de registros de otra Administración. El registro estatal sirve de entrada y remite la solicitud; no se queda con el expediente de licencia.",
    ),
    pregunta(
      "pregunta-02",
      "¿Es correcta el lugar y la forma en que se han presentado su escrito los vecinos?",
      [
        "Sí, el fax es un medio válido de comunicación con una Administración Pública.",
        "No, el fax no es un medio válido de comunicación con una Administración Pública.",
        "Sería válido si el fax se recibe directamente por el órgano competente para tramitar dicha licencia.",
        "Ninguna respuesta es correcta.",
      ],
      "b",
      "El fax sin firma no acredita que se haya presentado formalmente el escrito de los vecinos por un registro habilitado. Otra cosa es que lo recibido sirva para que el Ayuntamiento conozca lo que están pidiendo.",
    ),
    pregunta(
      "pregunta-03",
      "¿Cómo se ha iniciado el procedimiento administrativo para la obtención de la licencia de obra mayor?",
      [
        "De oficio.",
        "A instancia de parte.",
        "De oficio si se considera que hay una remisión posterior de la Delegación de Gobierno al Ayuntamiento competente para su tramitación.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "La licencia se tramita porque el dueño del solar la pidió. La Delegación solo recibe y remite su solicitud; no inicia un procedimiento propio.",
    ),
    {
      ...pregunta(
        "pregunta-04",
        "¿Cuándo comienza el plazo máximo para resolver y notificar la solicitud de licencia de obra mayor?",
        [
          "Cuando presenta la solicitud en la Delegación de Gobierno de la Comunidad Autónoma.",
          "Cuando recibe la solicitud el Ayuntamiento competente para su tramitación.",
          "A los 10 días de la presentación de la solicitud en la Delegación de Gobierno de la Comunidad Autónoma.",
          "A los 10 días de la recepción de la solicitud por el Ayuntamiento competente para su tramitación.",
        ],
        "b",
        "El plazo de la Administración empieza con la entrada en el registro electrónico de la Administración u organismo competente para tramitar. Aquí importa cuándo llega al Ayuntamiento, no cuándo se entrega en la Delegación.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 4: las fechas del relato no encajan",
        texto:
          "El PDF indica que la solicitud se presentó el 15 de noviembre de 2020 pero que el Ayuntamiento la recibió el 8 de enero de 2020. Se conserva la B como regla, sin dar por buena esa cronología.",
      },
    },
    pregunta(
      "pregunta-05",
      "¿Se podrían acumular en un solo procedimiento la solicitud de licencia de obra mayor y las reclamaciones que plantean los vecinos?",
      [
        "No, porque no se pueden acumular procedimientos.",
        "Sí, porque guardan identidad sustancial.",
        "Sí, porque guardan íntima conexión.",
        "No, porque, aunque se pueden acumular procedimientos, en este caso, no guardan identidad sustancial ni íntima conexión.",
      ],
      "c",
      "La licencia y la petición vecinal no son lo mismo, pero las dos giran en torno al uso del mismo solar. Esa conexión permite estudiar la acumulación si el mismo órgano es competente para tramitar y resolver; no la hace obligatoria.",
    ),
    pregunta(
      "pregunta-06",
      "¿Quiénes podrían ostentar la condición de interesados en este procedimiento?",
      [
        "Los vecinos.",
        "El solicitante de la licencia de obra mayor.",
        "El tercero con el que ha celebrado el anterior un contrato de alquiler.",
        "Todas las respuestas son correctas.",
      ],
      "d",
      "El propietario es interesado porque pide la licencia. La empresa que va a alquilar y los vecinos también podrían serlo, si acreditan un derecho o interés legítimo afectado y, cuando corresponda, comparecen a tiempo.",
    ),
    pregunta(
      "pregunta-07",
      "¿Debería el Señor A haber presentado el proyecto técnico cuando aportó la solicitud de la licencia?",
      [
        "Sí, es un documento preceptivo en la solicitud de obra mayor por nueva edificación.",
        "No, es un documento facultativo en la solicitud de obra mayor por nueva edificación.",
        "Sí, es un documento facultativo en la solicitud de obra mayor por nueva edificación.",
        "No, es un documento preceptivo en la solicitud de obra mayor por nueva edificación.",
      ],
      "a",
      "Para una obra mayor de nueva edificación, el caso exige un proyecto que permita al Ayuntamiento entender y revisar lo que se quiere construir. Que el solicitante pueda subsanar su ausencia no vuelve opcional el documento.",
    ),
    {
      ...pregunta(
        "pregunta-08",
        "¿Puede el Municipio X otorgar la licencia en contra del informe de su técnico municipal?",
        [
          "Si, ya que dicho informe no es vinculante.",
          "Si, ya que dicho informe no es ni preceptivo ni vinculante.",
          "No, ya que dicho informe es preceptivo y vinculante.",
          "No, ya que dicho informe es facultativo y vinculante.",
        ],
        "c",
        "Lo importante para conceder la licencia es que la obra y el uso cumplan el planeamiento. Si el solar solo permite vivienda, un uso comercial incompatible no se puede autorizar por el mero hecho de apartarse del informe técnico.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 8: el informe preceptivo no se vuelve vinculante por defecto",
        texto:
          "La plantilla C atribuye al informe una fuerza que el enunciado no acredita. Salvo norma expresa, los informes no son vinculantes (art. 80.1 de la Ley 39/2015); la limitación del uso, si resulta del planeamiento, es una razón distinta.",
      },
    },
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-ley-39-2015-general-i",
  numero: 3,
  titulo: "Supuesto práctico 3. Ley 39/2015: supuesto general I",
  autor: { id: "ivot", nombre: "IVOT" },
  clasificacion: {
    administracion: "EUSKO JAURLARITZA / GOBIERNO VASCO",
    oposicion: "Cuerpo Administrativo",
    grupo: "C1",
    escala: "Escala Administrativa",
    tema: { numero: "35", titulo: "Supuestos prácticos" },
  },
  fuente: {
    tipo: "pdf",
    archivo: "supuesto-practico-ley-39-2015-general-i.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-03/supuesto-practico-ley-39-2015-general-i.pdf",
    paginas: 3,
  },
  casos: [caso],
});

export default casoPractico;
