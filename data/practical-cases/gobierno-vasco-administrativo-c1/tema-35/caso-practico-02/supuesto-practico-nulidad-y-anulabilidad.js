import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "nulidad-y-anulabilidad",
  numero: 1,
  titulo: "Nulidad de pleno derecho y anulabilidad",
  supuesto:
    "Cada pregunta plantea una situación propia o retoma el supuesto anterior. Distingue entre los defectos de la resolución, los de la notificación y los que se pueden subsanar.",
  preguntas: [
    pregunta(
      "pregunta-01",
      "Los hechos ocurren el 25 de octubre del 2024, en Vitoria-Gasteiz, se convoca una manifestación por la mala gestión por parte del Ayuntamiento. A la cabeza de la manifestación un participante en la misma porta una pancarta en la que se atribuye esa mala gestión a la Alcaldesa. La policía municipal que custodiaba tal manifestación denuncia a dicho participante por llevar una pancarta sin autorización municipal y proceden a requisar la misma, el 04 de noviembre de 2024, recibe una notificación, en donde se recoge una sanción de 1.500 euros, por la denuncia interpuesta por la policía municipal. El manifestante recurre dicha sanción alegando que se le está vulnerando su derecho a la libertad de expresión:",
      [
        "Está alegando una causa de nulidad de pleno derecho.",
        "Está alegando una causa de anulabilidad.",
        "Está alegando una mera irregularidad, por tanto, se le va a inadmitir el recurso.",
        "Está alegando una mera irregularidad, pero se le admite el recurso.",
      ],
      "a",
      "Lo que cuestiona el manifestante no es un fallo de papeleo: sostiene que lo multaron por expresar una crítica en una protesta. Si la sanción lesionó ese derecho fundamental, sería nula de pleno derecho. La pregunta pide identificar lo que alega, no da por probado que tenga razón.",
    ),
    pregunta(
      "pregunta-02",
      "El dueño de un bar recibe una notificación por la que se le impone una multa por no tener debidamente insonorizado el local. El titular recurre la sanción y formula varias alegaciones. En primer lugar, señala que ha sido objeto de continuas inspecciones en su establecimiento, ordenadas por el alcalde del Ayuntamiento, con quien afirma mantener una relación de enemistad, aunque no aporta pruebas que acrediten dicha circunstancia. En la última inspección se dejó constancia de la falta de insonorización del local, constatándose así una infracción que justificaba el ejercicio de la potestad sancionadora. Sin embargo, el titular sostiene que las sucesivas inspecciones fueron ordenadas con la finalidad de encontrar alguna infracción que permitiera imponerle una sanción, debido a la enemistad que, según afirma, mantiene con el alcalde:",
      [
        "Esta alegando desviación de poder, por tanto, causa de nulidad de pleno derecho.",
        "Está alegando desviación de poder, por tanto, causa de anulabilidad.",
        "Está alegando infracción penal, por tanto, causa de nulidad de pleno derecho.",
        "Está alegando infracción penal, por tanto, causa de anulabilidad.",
      ],
      "b",
      "El dueño del bar denuncia que se usó la potestad sancionadora para ajustar cuentas, no para hacer cumplir la normativa de ruido. Si demuestra ese fin ajeno, hay desviación de poder y la sanción es anulable. La enemistad, por sí sola, no lo prueba.",
    ),
    pregunta(
      "pregunta-03",
      "Una ciudadana recibe una notificación por la que se le comunica la desestimación de su solicitud de ayuda de dependencia. La notificación contiene el texto íntegro de la resolución, que carece de motivación, e indica que esta no pone fin a la vía administrativa. Asimismo, se le informa de que podrá interponer recurso de alzada en el plazo de un mes, contado desde el día siguiente al de la notificación, ante la Subdirección que dictó la resolución o ante la Dirección de la que aquella depende jerárquicamente.",
      [
        "Puede interponer el recurso y alegar por la falta de motivación causa de nulidad de pleno derecho, por prescindir total y absolutamente del procedimiento.",
        "Puede interponer el recurso y alegar por la falta de motivación causa de anulabilidad, por defecto de forma que impide alcanzar el fin.",
        "Puede interponer el recurso y alegar por la falta de motivación causa de anulabilidad, por defecto de forma que produce indefensión.",
        "Todas las respuestas son incorrectas.",
      ],
      "c",
      "Si la ayuda se deniega sin explicar por qué, la interesada no sabe qué debe rebatir: si faltó un requisito, si no se valoró algún documento u otra razón. Esa dificultad real de defenderse es lo que justifica alegar anulabilidad.",
    ),
    {
      ...pregunta(
        "pregunta-04",
        "Es correcta la notificación practicada:",
        [
          "Sí, tiene el contenido mínimo exigido por la ley.",
          "No, le falta la motivación de la resolución.",
          "Si, esa resolución no tiene por qué ser motivada.",
          "Los datos del supuesto no nos permiten determinar si es correcta o no la notificación.",
        ],
        "b",
        "En la pregunta anterior se dice que la notificación incluía el texto íntegro de la resolución y la información para recurrir. Lo que no explica las razones de la denegación es la propia resolución, no la notificación.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 4: la falta de motivación está en la resolución, no en la notificación",
        texto:
          "La plantilla marca B, pero el supuesto dice que se notificó el texto íntegro de la resolución y que la resolución no estaba motivada. Con esos datos, la A encaja mejor para la notificación; el defecto que cabe alegar afecta al acto.",
      },
    },
    pregunta(
      "pregunta-05",
      "El primer intento de notificación se realiza el día 25 de octubre, a las 11:00 horas, en el domicilio de la interesada. Al no encontrarse nadie en el domicilio que pueda hacerse cargo de la notificación, se efectúa un segundo intento el día 16, a las 18:00 horas, que también resulta infructuoso.",
      [
        "El segundo intento es válido porque se ha realizado a partir de las 15 horas.",
        "El segundo intento es válido porque hay 3 horas de diferencia entre el primer y el segundo intento.",
        "Ambas respuestas son correctas.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "d",
      "Pasar de las 11 a las 18 cumple el cambio de franja y deja más de tres horas de margen. Eso no basta: el segundo intento tiene que ser posterior al primero y hacerse dentro de los tres días siguientes (art. 42.2 de la Ley 39/2015).",
    ),
    pregunta(
      "pregunta-06",
      "Una ciudadana, dada de alta como trabajadora autónoma en la Seguridad Social, solicita una licencia de actividad para abrir una escuela de pintura en un local situado en un edificio del centro de la ciudad. Durante la tramitación del procedimiento y antes de que se dicte resolución, el edificio se derrumba por completo, sin causar víctimas ni heridos. Pese a ello, dos meses después de presentar la solicitud, la Administración dicta y notifica una resolución estimatoria por la que concede a la interesada la licencia solicitada para ejercer la actividad en dicho local.",
      [
        "El acto es nulo de pleno derecho por contenido imposible.",
        "El acto es anulable por infracción del ordenamiento jurídico.",
        "El acto es válido porque es favorable para la ciudadana solicitante.",
        "El acto es anulable por contenido indeterminado.",
      ],
      "a",
      "Se autoriza la actividad en un local que ya no existe. No hay manera de ejercer allí lo que permite la licencia, así que el problema es el contenido imposible del acto.",
    ),
    {
      ...pregunta(
        "pregunta-07",
        "¿Cómo se realizó la notificación?",
        [
          "Por el medio señalado en la solicitud.",
          "Por medio electrónico.",
          "Ambas respuestas son correctas.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "c",
        "Las opciones A y B serían compatibles si la solicitante hubiese señalado la vía electrónica. Ser autónoma, sin más datos, no demuestra que la hubiese elegido ni que estuviera obligada a utilizarla.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 7: falta el medio elegido en la solicitud",
        texto:
          "La plantilla da por válidas A y B a la vez, pero el supuesto no dice que la solicitante hubiera indicado un medio electrónico. El siguiente enunciado añade la puesta a disposición, no la elección inicial.",
      },
    },
    pregunta(
      "pregunta-08",
      "La notificación se pone a disposición de la interesada en la sede electrónica del Ayuntamiento, el 25 de octubre, transcurren 9 días hábiles y accede al contenido:",
      [
        "La fecha de notificación es el 25 de octubre.",
        "La fecha de notificación es cuando transcurran esos 9 días hábiles.",
        "La notificación se considera rechazada.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "c",
      "Aquí no hay que contar nueve días hábiles, sino diez días naturales. Si la vía electrónica era obligatoria o se había elegido expresamente, al agotarse esos diez días sin abrir el documento se entiende rechazada la notificación.",
    ),
    pregunta(
      "pregunta-09",
      "Un Ayuntamiento acuerda modificar la denominación oficial del municipio, pero adopta el acto definitivo omitiendo la autorización de Gobierno Vasco que la normativa aplicable exige como requisito previo.",
      [
        "Esa falta de autorización conlleva que el acto sea nulo de pleno derecho.",
        "Esa falta de autorización conlleva que el acto sea anulable.",
        "Esa falta de autorización conlleva a una mera irregularidad no invalidante.",
        "Ninguna es correcta.",
      ],
      "b",
      "Se cambió el nombre sin obtener una autorización previa que era necesaria. Es un defecto que, en principio, se puede subsanar si la Administración competente otorga esa autorización.",
    ),
    {
      ...pregunta(
        "pregunta-10",
        "De todos los supuestos anteriores ¿Cuáles se pueden convalidar?",
        [
          "La pregunta 1 y 6.",
          "La pregunta 2, 3 y 9.",
          "Ambas son correctas.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "b",
        "La idea detrás de la plantilla es separar los actos nulos de los anulables. Pero que un acto sea anulable no significa que se pueda salvar tal cual: hay que poder corregir el defecto concreto.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 10: no toda anulabilidad se puede convalidar",
        texto:
          "Una autorización omitida se puede incorporar si la concede quien corresponde. En cambio, ratificar una sanción no corrige que se usara para un fin distinto del legal, como se alega en la pregunta 2.",
      },
    },
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-nulidad-y-anulabilidad",
  numero: 2,
  titulo: "Supuesto práctico 2. Nulidad de pleno derecho y anulabilidad",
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
    archivo: "supuesto-practico-nulidad-y-anulabilidad.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-02/supuesto-practico-nulidad-y-anulabilidad.pdf",
    paginas: 5,
  },
  casos: [caso],
});

export default casoPractico;
