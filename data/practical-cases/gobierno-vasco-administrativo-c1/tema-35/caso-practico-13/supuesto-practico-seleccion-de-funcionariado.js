import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const casos = [
  {
    id: "convocatoria-de-bomberos",
    numero: 1,
    titulo: "Convocatoria de bomberos y bomberas",
    supuesto:
      "RESOLUCIÓN de 14 de julio de 2022, del Director General de la Academia Vasca de Policía y Emergencias, por la que se convoca procedimiento selectivo para ingreso en la Escala de Administración Especial, Clase Servicio de Prevención y Extinción de Incendios, subescala operativa, categoría de bombero/bombera, de los Servicios de Prevención y Extinción de Incendios del País Vasco.\n\nEl procedimiento selectivo diseñado a continuación tiene varias fases: la inicial de selección o fase de oposición, constituido por pruebas de conocimientos, psicométricas y físicas; y las fases de formación y de periodo de prácticas, que son igualmente parte del procedimiento selectivo.",
    preguntas: [
      pregunta(
        "pregunta-01",
        "De acuerdo con la Ley de Empleo Público Vasco. ¿Cuál es la duración de ese período de prácticas?",
        [
          "Máximo 6 meses.",
          "Mínimo 6 meses.",
          "Máximo 3 meses.",
          "Mínimo 3 meses.",
        ],
        "d",
        "La pregunta usa como referencia la Ley 11/2022: para plazas de un grupo distinto del A, la regla que examina es un mínimo de tres meses. No hay que leer ese mínimo como la duración exacta de las prácticas de la convocatoria de julio de 2022, que es anterior a la ley.",
      ),
      pregunta(
        "pregunta-02",
        "Contra la presente Resolución, que pone fin a la vía administrativa, podrán las personas interesadas interponer:",
        [
          "Potestativamente recurso de reposición.",
          "Recurso contencioso-administrativo.",
          "Ambas respuestas son correctas.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "c",
        "Como la resolución da por terminada la vía administrativa, se puede pedir al mismo órgano que la revise en reposición o ir directamente a la jurisdicción contencioso-administrativa. La reposición es opcional, no un trámite previo obligatorio.",
      ),
      pregunta(
        "pregunta-03",
        "¿Ante quien se recurre en vía administrativa?",
        [
          "El Consejero de Seguridad del Gobierno Vasco.",
          "El Director General de la Academia Vasca de Policía y Emergencias.",
          "No podemos llegar a concretar quién lo resolvería por falta de datos.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "b",
        "La reposición se dirige al órgano que dictó la resolución. En este caso la firmó el director general de la Academia, no el consejero de Seguridad.",
      ),
      pregunta(
        "pregunta-04",
        "¿Qué plazo tiene para interponerse dicho recurso?",
        [
          "Un mes, desde la publicación de la resolución.",
          "Un mes, desde el día siguiente de la publicación de la resolución.",
          "Tres meses, desde la publicación de la resolución.",
          "Tres meses, desde el día siguiente de la publicación de la resolución.",
        ],
        "b",
        "Hay un mes y el cómputo arranca al día siguiente de la publicación. Al contar de fecha a fecha, el vencimiento ordinario se corresponde con el mismo número del día de publicación en el mes siguiente; si es inhábil, pasa al primer hábil.",
      ),
      pregunta(
        "pregunta-05",
        "¿Qué plazo hay para resolver dicho recurso?",
        [
          "Un mes desde su interposición.",
          "Tres meses desde su interposición.",
          "Seis meses desde su interposición.",
          "No tenemos información suficiente para contestar a esta pregunta.",
        ],
        "a",
        "Si se presenta reposición, la Administración dispone de un mes para resolverla y notificarla. El plazo se cuenta desde la interposición, no desde que se publicó la convocatoria.",
      ),
      pregunta(
        "pregunta-06",
        "Una vez resuelto el recurso, ¿qué se puede hacer de ser una resolución desestimatoria?",
        [
          "Solicitar una revisión de oficio si el acto es anulable.",
          "Interponer un recurso contencioso-administrativo.",
          "Interponer potestativamente el recurso de reposición.",
          "Todas las respuestas son correctas.",
        ],
        "b",
        "Si la reposición se desestima, se puede acudir a los tribunales. No cabe otra reposición contra la primera, y la revisión de oficio de actos nulos no es una salida ordinaria para un acto meramente anulable.",
      ),
      pregunta(
        "pregunta-07",
        "Las personas incluidas en la relación definitiva de personas aspirantes aprobadas conforme a esta resolución, y que no hayan obtenido plaza, se integrarán en una bolsa de trabajo para la cobertura de necesidades temporales de personal de la categoría de bombero/bombera de los Servicios de Prevención y Extinción de Incendios del País Vasco de las Instituciones participantes en el presente procedimiento selectivo.",
        [
          "Este apartado es posible incluirlo de acuerdo con la Ley de Empleo Público Vasco y que haya sido negociada con la representación de personal.",
          "Este apartado no es posible incluirlo de acuerdo con la Ley de Empleo Público Vasco, la selección de funcionariado interino o personal laboral temporal debe tener su propio procedimiento de selección.",
          "Este apartado es posible incluirlo de acuerdo con la Ley de Empleo Público Vasco y no es necesaria la negociación con la representación de personal.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "a",
        "Haber aprobado sin obtener plaza puede servir para cubrir necesidades temporales por medio de una bolsa. No supone conseguir una plaza fija: la cobertura se rige por los criterios de la Administración negociados con la representación del personal.",
      ),
      pregunta(
        "pregunta-08",
        "El sistema selectivo es el acceso libre, y el procedimiento de selección consistirá en la sucesiva celebración de ejercicios teóricos, psicotécnicos y pruebas físicas y valoración de méritos; completándose con un curso de formación y un periodo de prácticas, ambos de carácter obligatorio y eliminatorio, como una fase más del procedimiento selectivo:",
        [
          "Es una oposición.",
          "Es un concurso.",
          "Es un concurso-oposición.",
          "El enunciado no es correcto no se puede incluir un curso de formación y un periodo de prácticas como una fase más del procedimiento selectivo.",
        ],
        "c",
        "Hay ejercicios para comprobar la capacidad y, después, una fase de valoración de méritos. Esa combinación es un concurso-oposición; el curso y las prácticas completan el proceso sin cambiar su naturaleza.",
      ),
      pregunta(
        "pregunta-09",
        "El proceso selectivo consiste en superar cuatro pruebas, máximo 150 puntos, luego se procederá a valorar unos méritos relacionados con las plazas convocadas, máximo 60 puntos:",
        [
          "No es correcto, la parte del concurso no puede ser el 40% de la puntuación máxima de la parte de oposición.",
          "No es correcto, la parte del concurso no puede ser más del 25% de la puntuación máxima de la parte de oposición.",
          "Es correcto, la parte del concurso no puede superar el 45% de la puntuación máxima de la parte de oposición.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "c",
        "Los 60 puntos de méritos son el 40 % de los 150 posibles en la oposición. Como la ley permite hasta el 45 % de la puntuación máxima de la oposición, la distribución propuesta encaja.",
      ),
      pregunta(
        "pregunta-10",
        "El Tribunal Calificador no podrá seleccionar un número mayor de personas aspirantes que el de plazas convocadas:",
        [
          "siendo nulas de pleno derecho todas las propuestas que infrinjan tal limitación.",
          "Siendo anulables todas las propuestas que infrinjan tal limitación.",
          "El enunciado es incorrecto porque, en todo caso, el Tribunal Calificador puede proponer un 10% adicional del número de plazas convocadas.",
          "Las respuestas a y b pueden ser correctas, dependiendo de lo que señalen las bases.",
        ],
        "a",
        "En las bases de este ejercicio, el tribunal no puede seleccionar a más personas que plazas convocadas y el exceso se trata como nulidad de pleno derecho. No debe confundirse esa regla con una ampliación formal de plazas o con los mecanismos legales para cubrir renuncias.",
      ),
      pregunta(
        "pregunta-11",
        "El Tribunal Calificador estará compuesto por: un Presidente o Presidenta, tres vocales: dos a propuesta de las Instituciones participantes y uno o una designado a propuesta del IVAP, un o una Secretario, con voz, pero sin voto. Una persona, designada a propuesta del IVAP, formará parte del Tribunal Calificador en aquellas pruebas encaminadas a la acreditación de perfiles lingüísticos exigidos en la convocatoria:",
        [
          "El Tribunal Calificador es un órgano colegiado.",
          "Según el enunciado el Secretario es un miembro de dicho órgano.",
          "No puede formar parte del Tribunal una persona propuesta por el IVAP.",
          "Todas las respuestas son correctas.",
        ],
        "a",
        "La presidencia y las vocalías actúan y toman acuerdos de forma conjunta: el tribunal es un órgano colegiado. Que la secretaría tenga voz pero no voto, por sí solo, no determina si es miembro; la participación del IVAP, en cambio, sí aparece expresamente en las bases.",
      ),
      pregunta(
        "pregunta-12",
        "Mediante Resolución del director general de la Academia Vasca de Policía y Emergencias se hará público el nombramiento de las personas que integran el Tribunal Calificador y sus suplentes. En su composición se ajustará a los principios de imparcialidad, profesionalidad y especialidad de sus miembros, así como al principio de representación equilibrada de mujeres y hombres. Se considera que existe representación equilibrada cuando cada sexo esté representado:",
        [
          "Al menos un 30%.",
          "Al menos un 40%.",
          "Al menos un 50%.",
          "Ninguna de las respuestas anteriores es correcta, porque en este proceso, en donde no se alcanza el 40% de mujeres en el Cuerpo convocado, no se puede exigir la representación equilibrada.",
        ],
        "b",
        "La base de esta convocatoria pone el mínimo en el 40 % para cada sexo. Es una regla sobre quién integra el tribunal, no sobre cuántas mujeres forman parte del cuerpo al que se accede.",
      ),
      {
        ...pregunta(
          "pregunta-13",
          "Podrá formar parte del Tribunal Calificador:",
          [
            "el personal de elección o de designación política.",
            "el personal eventual.",
            "el personal funcionario interino o laboral temporal.",
            "personas que se hayan dedicado en los últimos 10 años a preparar personas aspirantes para el ingreso a Speis.",
          ],
          "d",
          "Las bases excluyen a quienes prepararon aspirantes en los últimos cinco años, pero no establecen una prohibición de diez. Alguien que solo lo hizo hace seis años no queda excluido por ese motivo; alguien que lo hizo hace dos sí.",
        ),
        notaRevision: {
          tipo: "discrepancia-teorica",
          titulo: "Pregunta 13: el intervalo de diez años incluye casos prohibidos y permitidos",
          texto:
            "Se conserva la D de IVOT. Con ese enunciado no se puede afirmar que todas esas personas puedan formar parte del tribunal: la base sexta de la convocatoria de 2022 prohíbe expresamente haber preparado aspirantes durante los cinco años anteriores.",
        },
      },
      pregunta(
        "pregunta-14",
        "En virtud del principio de especialidad:",
        [
          "la totalidad de las personas miembros con derecho a voto deberá poseer igual o superior nivel académico al de la exigida para el ingreso.",
          "La mitad de las personas miembros con derecho a voto deberá poseer igual o superior nivel académico al de a exigida para el ingreso.",
          "Una de las personas con derecho a voto deberá poseer igual o superior nivel académico al de la exigida para el ingreso.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "a",
        "Todas las personas con derecho a voto deben alcanzar el nivel académico que se exige a quien aspira a la plaza, o uno superior. Que solo lo cumpla la mitad no basta.",
      ),
      pregunta(
        "pregunta-15",
        "En virtud del principio de especialidad:",
        [
          "La totalidad de las personas miembros con derecho a voto deberá tener una titulación correspondiente a la misma área de conocimientos que la exigida para el ingreso.",
          "La mitad de ellas, al menos, deberá tener una titulación correspondiente a la misma área de conocimientos que la exigida para el ingreso.",
          "Uno de ellos, al menos, deberá tener una titulación correspondiente a la misma área de conocimientos que la exigida para el ingreso.",
          "Ninguna respuesta es correcta.",
        ],
        "b",
        "La especialidad añade un requisito de área de conocimientos, distinto del nivel académico de la pregunta anterior. Basta con que al menos la mitad de las personas con derecho a voto tenga una titulación de esa área; no se exige a todas.",
      ),
    ],
  },
];

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-seleccion-de-funcionariado",
  numero: 13,
  titulo: "Supuesto práctico 13. Selección de funcionariado",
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
    archivo: "supuesto-practico-seleccion-de-funcionariado.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-13/supuesto-practico-seleccion-de-funcionariado.pdf",
    paginas: 5,
  },
  casos,
});

export default casoPractico;
