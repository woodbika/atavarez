import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "recursos-administrativos-i",
  numero: 1,
  titulo: "Recursos administrativos I",
  supuesto:
    "Delegación de funciones dentro del Gobierno Vasco",
  preguntas: [
    pregunta(
      "pregunta-01",
      "El lehendakari, es el supremo representante de Euskadi, por ello, ostenta la representación del País Vasco en sus relaciones con el Estado, las demás CCAA o Preautonómicas, y con los órganos de los TTHH y Municipios de la CAPV. ¿puede delegar sus relaciones con el Estado?",
      [
        "Sí, salvo las relaciones con la Jefatura de Estado.",
        "Sí, salvo las relaciones de la respuesta anterior y con las presidencias de las cámaras de las Cortes Generales.",
        "No puede delegar las relaciones con el Estado, pero sí con otras CCAA.",
        "No puede delegar en ninguno de esos casos señalados en las respuestas anteriores.",
      ],
      "d",
      "La pregunta se refiere a delegar la función general de representar a Euskadi en sus relaciones institucionales, no a enviar a alguien a un acto concreto. Las habilitaciones de delegación de esa ley no incluyen un traspaso general de esas relaciones.",
    ),
    pregunta(
      "pregunta-02",
      "Una ciudadana solicita en Lanbide la prestación de la RGI, le exigen la aportación de una documentación acreditativa de cumplir los requisitos, entre los documentos, se encuentra el certificado de empadronamiento que no presenta.",
      [
        "Le dan por desistida en sus pretensiones.",
        "Le desestiman su solicitud.",
        "Le conceden 10 días hábiles para subsanar.",
        "Le conceden 10 días naturales para subsanar.",
      ],
      "c",
      "A la solicitud le falta un documento acreditativo. Antes de cerrar el procedimiento por ese motivo, Lanbide le da diez días hábiles para completarlo y le avisa de qué pasa si no lo hace.",
    ),
    pregunta(
      "pregunta-03",
      "Presenta la documentación y comienza la tramitación de la solicitud. La fecha de entrada de la solicitud fue el día 13 de noviembre y la subsanación el día 20 de noviembre. Si el plazo máximo para resolver y notificar son 3 meses. ¿Cuál es la fecha límite para su resolución?",
      [
        "3 meses a contar desde el 13 de noviembre.",
        "3 meses a contar desde el 14 de noviembre.",
        "3 meses a contar desde el 20 de noviembre.",
        "3 meses a contar desde el 21 de noviembre.",
      ],
      "a",
      "El punto de partida es la entrada inicial en el registro competente, que el caso sitúa el 13. Entregar el certificado el 20 no abre un expediente nuevo. Si hubo una suspensión por subsanación, habría que tener en cuenta el intervalo entre el requerimiento y su cumplimiento.",
    ),
    pregunta(
      "pregunta-04",
      "El 26 de diciembre recibe una notificación con una resolución desestimatoria por incumplimiento de las condiciones económicas para el otorgamiento de la RGI. Le señalan, entre demás información, que la resolución adoptada por LANBIDE, no agota la vía administrativa. ¿Qué recurso puede plantear contra es resolución?",
      [
        "Recurso de alzada con carácter potestativo.",
        "Recurso de alzada.",
        "Recurso de reposición con carácter potestativo.",
        "Recurso de reposición.",
      ],
      "b",
      "El dato decisivo es el que da la propia resolución de Lanbide: no pone fin a la vía administrativa. Se recurre en alzada para que la revise el superior.",
    ),
    pregunta(
      "pregunta-05",
      "¿Qué plazo tiene para presentar dicho recurso?",
      [
        "Un mes, desde el mismo día de la notificación.",
        "Un mes, desde el día siguiente al de la notificación.",
        "Tres meses, desde el mismo día de la notificación.",
        "Tres meses, desde el día siguiente al de la notificación.",
      ],
      "b",
      "La resolución expresa se notificó el 26 de diciembre. El cómputo se inicia al día siguiente, pero un mes se cuenta de fecha a fecha: si es hábil, el vencimiento ordinario sería el 26 de enero.",
    ),
    {
      ...pregunta(
        "pregunta-06",
        "¿Ante quien se recurre?",
        [
          "Ante quien dicto el acto o directamente ante su superior jerárquico.",
          "Ante quien dicto el acto.",
          "Ante el superior jerárquico de quien dicto la resolución.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "c",
        "Si se pregunta quién decide la alzada, es el superior jerárquico. Si se pregunta dónde entregar el recurso, la interesada puede escoger entre presentarlo al superior o ante el órgano que dictó la decisión, que lo remitirá.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 6: «Ante quién» puede referirse a presentar el recurso",
        texto:
          "La C acierta sobre quién resuelve. Para presentar el escrito, el artículo 121.2 permite las dos vías recogidas en la A. La pregunta no distingue ambas cosas.",
      },
    },
    pregunta(
      "pregunta-07",
      "¿Qué plazo tienen para resolver dicho recurso?",
      [
        "Un mes.",
        "Tres meses.",
        "Cuatro meses.",
        "No hay plazo.",
      ],
      "b",
      "La Administración tiene tres meses para resolver y notificar la alzada. El mes de la pregunta anterior es el que tenía la interesada para presentarla, no el que tiene el superior para contestar.",
    ),
    pregunta(
      "pregunta-08",
      "Si tiene resolución desestimatoria. El interesado:",
      [
        "Puede interponer recurso de reposición con carácter potestativo.",
        "Puede interponer un recurso contencioso-administrativo.",
        "Puede interponer el recurso de reposición y el contencioso-administrativo.",
        "Todas las respuestas son incorrectas, sólo cabe con las circunstancias señaladas en la ley 39/2015, del 01 de octubre, del Procedimiento Administrativo Común, el extraordinario de revisión.",
      ],
      "b",
      "La resolución desestimatoria de la alzada cierra la vía administrativa ordinaria. Si la interesada quiere discutirla, puede acudir a la jurisdicción contencioso-administrativa.",
    ),
    pregunta(
      "pregunta-09",
      "¿Se puede delegar la resolución del recurso?",
      [
        "Si, siempre que sea en el órgano que dicto la resolución recurrida.",
        "Sí, siempre que no sea en el órgano que dicto la resolución recurrida.",
        "Nunca.",
        "Si, siempre.",
      ],
      "b",
      "Lo que no se puede hacer es devolver la decisión del recurso, por delegación, al mismo órgano que tomó la decisión impugnada. La delegación en otro órgano será posible si respeta los demás requisitos.",
    ),
    pregunta(
      "pregunta-10",
      "¿Si no se obtiene respuesta del recurso en el plazo máximo que tenían para resolver y notificar?",
      [
        "Desestimación por silencio.",
        "Estimación por silencio.",
        "Caducidad.",
        "Prescripción.",
      ],
      "a",
      "La interesada recurrió una denegación expresa. Si además su alzada queda sin respuesta, puede entenderla desestimada. Aquí no hay dos silencios consecutivos: la primera decisión sí se notificó.",
    ),
    pregunta(
      "pregunta-11",
      "Una ciudadana recibe una notificación con la providencia de apremio por falta de pago de una tasa en periodo voluntario. Le dan un plazo para hacer el pago de la deuda que asciende a 90 euros y el recargo del 20%, por lo que le exigen ingresar en 20 días a partir de la notificación 108 euros, señalándole que la resolución pone fin a la vía administrativa. La ciudadana alega que no es el recargo legal el que le han puesto en la notificación.",
      [
        "No tiene razón, por lo cual, no puede poner ningún recurso.",
        "Puede interponer potestativamente el recurso de reposición.",
        "Puede interponer el recurso de alzada.",
        "Puede interponer, por ser vía ejecutiva, el recurso extraordinario de revisión.",
      ],
      "b",
      "El ejercicio indica que la providencia pone fin a la vía administrativa y pregunta por una reposición potestativa. Poder recurrir no significa que la interesada tenga razón sobre el recargo: hay que comprobar por separado el régimen tributario aplicable.",
    ),
    pregunta(
      "pregunta-12",
      "La resolución fue adoptada por la Dirección Política Financiera. ¿Quién va a resolver el recurso que procede contra aquella?",
      [
        "La Dirección Política Financiera.",
        "El órgano superior a la Dirección Política Financiera.",
        "En quien haya delegado la Dirección Política Financiera.",
        "Ninguna es correcta, porque no se puede interponer ningún recurso.",
      ],
      "a",
      "La reposición permite pedir al órgano que dictó la providencia —la Dirección de Política Financiera en el caso— que vuelva a examinarla. Esa es la diferencia frente a la alzada, donde la revisión corresponde al superior.",
    ),
    pregunta(
      "pregunta-13",
      "¿Qué plazo tiene para interponer dicho recurso?",
      [
        "Un mes, desde el mismo día de la notificación.",
        "Un mes, desde el día siguiente al de la notificación.",
        "Tres meses, desde el mismo día de la notificación.",
        "Tres meses, desde el día siguiente al de la notificación.",
      ],
      "b",
      "Hay un mes para presentar la reposición porque la providencia se notificó expresamente. Se empieza a contar al día siguiente; el último día ordinario lleva el mismo número que la fecha en que se notificó, si es hábil.",
    ),
    pregunta(
      "pregunta-14",
      "¿Para resolverlo?",
      [
        "Un mes.",
        "Tres meses.",
        "Cuatro meses.",
        "No hay plazo.",
      ],
      "a",
      "La Administración dispone de un mes para resolver y notificar la reposición planteada en el caso. Es más breve que el plazo ordinario de resolución de una alzada.",
    ),
    pregunta(
      "pregunta-15",
      "Si tiene resolución desestimatoria. El interesado:",
      [
        "Puede interponer recurso de reposición con carácter potestativo.",
        "Puede interponer un recurso contencioso-administrativo.",
        "Puede interponer el recurso de reposición y el contencioso-administrativo.",
        "Todas las respuestas son incorrectas, sólo cabe con las circunstancias señaladas en la ley 39/2015, del 01 de octubre, del Procedimiento Administrativo Común, el extraordinario de revisión.",
      ],
      "b",
      "En el régimen común que sigue el ejercicio, tras la desestimación de la reposición no se presenta otra contra lo mismo: se puede acudir a la vía judicial. Si la norma tributaria aplicable exige una reclamación económico-administrativa previa, hay que respetarla antes de ir a los tribunales.",
    ),
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-recursos-administrativos-i",
  numero: 9,
  titulo: "Supuesto práctico 9. Recursos administrativos I",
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
    archivo: "supuesto-practico-recursos-administrativos-i.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-09/supuesto-practico-recursos-administrativos-i.pdf",
    paginas: 5,
  },
  casos: [caso],
});

export default casoPractico;
