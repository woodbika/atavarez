import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "recursos-administrativos-ii",
  numero: 1,
  titulo: "Recursos administrativos II",
  supuesto:
    "Mediante Resolución del Vicerrector de Personal Docente e Investigador de 2 de mayo de 2016, se procedió a la convocatoria de concurso público para la adjudicación de contratos de profesorado asociado en régimen de dedicación a tiempo parcial en la UPV/EHU que incluía cinco puestos del departamento…. Don RCM, junto con otros candidatos, solicitó tomar parte en dichos procesos.\n\nLas bases de la convocatoria establecían que “la puntuación alcanzada por una candidata o candidato con evaluación positiva o informe favorable de la Agencia de Evaluación de la Calidad del Sistema Universitario Vasco, de la Agencia Nacional de la Evaluación de la Calidad y Acreditación u organismo similar reconocido por la normativa vasca, para las figuras docentes de Profesorado Pleno, Profesorado Agregado, Profesorado Contratado Doctor, Profesorado Adjunto, o Profesorado Ayudante Doctor se verá incrementada en un 20% de la puntuación de todos los méritos con excepción del Euskara, sin que en ningún caso se pueda sobrepasar la puntuación establecida con carácter general, es decir, 100 puntos. En ningún caso, el incremento de puntuación sea acumulable por contar con más de una evaluación positiva o informe favorable”.\n\nLa Comisión evaluadora del concurso publicó la valoración y propuestas de contratación el 14 de julio de 2016, estableciéndose un plazo de un mes para presentar recurso de alzada contra la valoración. En dichas propuestas figuraba don DGA con una valoración del 20% por dicho concepto.\n\nDon RCM, que no resultó adjudicatario de plaza alguna, mediante escrito de fecha 21 de febrero de 2017 interpuso recurso de alzada contra la calificación de la comisión evaluadora por considerar que dicha calificación era incorrecta. En su opinión, uno de los candidatos, don DGA, fue erróneamente calificado, al ser su puntuación incrementada en un 20% por posesión de evaluación positiva o informe favorable para las figuras de profesor colaborador doctor, ayudante doctor, adjunto, agregado o pleno. Sin embargo, no constaba en el expediente dicha evaluación positiva o informe favorable.",
  preguntas: [
    pregunta(
      "pregunta-01",
      "La Vicerrectora del Personal Docente e Investigador el 28 de marzo de 2017:",
      [
        "Inadmite dicho recurso por extemporáneo.",
        "La resolución que pretendía recurrir Don RCM deviene firme a todos los efectos.",
        "Ambas respuestas son correctas.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "c",
      "La valoración se publicó en julio de 2016 y RCM no recurrió hasta febrero de 2017. Para entonces había pasado el mes de alzada indicado en el concurso: procede inadmitir por plazo y la valoración queda firme en vía administrativa ordinaria.",
    ),
    {
      ...pregunta(
        "pregunta-02",
        "El 5 de mayo de 2017, don RMC interpone un recurso contra la resolución anterior. ¿Qué recurso administrativo sería?",
        [
          "Recurso de alzada.",
          "Recurso de reposición.",
          "Recurso de revisión.",
          "Recurso contencioso-administrativo.",
        ],
        "c",
        "Lo que RCM vuelve a discutir, según la siguiente pregunta, es la valoración firme y un posible error que se ve en el expediente. Esa es la pretensión que podría examinarse en revisión extraordinaria; no es una segunda oportunidad para presentar la alzada.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 2: el enunciado no identifica bien qué acto se impugna",
        texto:
          "La C se entiende a la luz de la pregunta siguiente, que sitúa el error en la valoración del concurso. La expresión «contra la resolución anterior» también puede apuntar a la inadmisión de la alzada, y el error en los méritos no demuestra un error en esa inadmisión por plazo.",
      },
    },
    pregunta(
      "pregunta-03",
      "Solicita en el recurso, interpuesto el 5 de mayo de 2017, que se declare la nulidad de la propuesta de valoración de las plazas por haberse producido un error hecho que resulta de los propios documentos unidos al expediente:",
      [
        "Está alegando la primera causa legal para la interposición del recurso extraordinario de revisión.",
        "Tiene 3 meses para interponer el recurso por dicha causa desde la notificación de la resolución impugnada.",
        "Ambas respuestas son correctas.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "a",
      "Si los documentos del expediente permiten comprobar objetivamente que se aplicó un 20 % a un mérito que no estaba acreditado, puede alegarse un error de hecho. Es distinto de discrepar sobre cómo deben interpretarse las bases.",
    ),
    pregunta(
      "pregunta-04",
      "El 22 de mayo de 2017 se notifica a don DGA a interposición de dicho recurso, concediéndole plazo de alegaciones, ¿cuánto es el plazo?",
      [
        "No inferior a 15 ni superior a 30 días.",
        "No inferior a 20 ni superior a 30 días.",
        "No inferior a 10 días ni superior a 15 días.",
        "No inferior a 15 días ni superior a 20 días.",
      ],
      "c",
      "Quitar el incremento afectaría a DGA, por eso debe poder responder antes de que se decida. En el recurso, el traslado a los demás interesados abre un plazo de entre diez y quince días.",
    ),
    pregunta(
      "pregunta-05",
      "El 1 de junio de 2017, don DGA presenta escrito de alegaciones en el que solicita se desestime íntegramente el recurso extraordinario de revisión interpuesto por don RCM. Según manifiesta, “el recurrente pretende abrir plazos fenecidos” y entiende que el recurso no puede ser utilizado “para revisar cuestiones de derecho o rehabilitar plazos definitivamente cerrados”. Además, considera que el recurrente no impugna un supuesto error de hecho en la valoración de los méritos, sino “un error de derecho; esto es una supuesta, indebida o errónea interpretación del baremo general de méritos aplicable a la selección del profesorado asociado”. Con fecha 27 de junio de 2017, la Rectora de la UPV/EHU elabora una propuesta de resolución estimatoria del recurso de revisión presentado, ordenando la retroacción del procedimiento de valoración de candidatos para profesor asociado. La propuesta pone de manifiesto la existencia de un error en el acta de valoración de los méritos de los concursantes, ya que se otorgó una puntuación a don DGA por un mérito que no alego ni acreditó. Así, establece que se deberá proceder a corregir la puntuación del candidato don DGA, en el sentido de eliminar el incremento del 20% su puntuación total por acreditación de evaluación positiva o informe favorable:",
      [
        "La propuesta estima todas las pretensiones del recurrente.",
        "La propuesta desestima las pretensiones y se acoge a las alegaciones efectuadas por Don RCM.",
        "El enunciado es incorrecto porque no puede hacer la propuesta la Rectora.",
        "Todas las respuestas no son totalmente correctas.",
      ],
      "a",
      "RCM pide que se quite el 20 % y la propuesta va justo en ese sentido. Por eso se habla de una propuesta favorable al recurrente, no de una decisión final ni de que el incremento ya se haya eliminado.",
    ),
    pregunta(
      "pregunta-06",
      "¿Qué plazo tienen para resolver y notificar, en todo caso, el recurso interpuesto?",
      [
        "Un mes desde la interposición.",
        "Tres meses desde la interposición.",
        "Cuatro años desde la interposición.",
        "Seis meses desde la interposición.",
      ],
      "b",
      "Desde que se presenta la revisión extraordinaria hay tres meses para que la Administración resuelva y notifique. Si no lo hace, se entiende desestimada y se puede acudir a la vía judicial.",
    ),
    pregunta(
      "pregunta-07",
      "¿Qué recurso puede plantear después de una posible desestimación?",
      [
        "El recurso de alzada.",
        "El recurso de reposición.",
        "El recurso de revisión.",
        "El recurso contencioso-administrativo.",
      ],
      "d",
      "Si no prospera la revisión extraordinaria, la vía para impugnar esa decisión es la contencioso-administrativa. La revisión no abre de nuevo toda la cadena de recursos administrativos.",
    ),
    pregunta(
      "pregunta-08",
      "Katrin Begoña Iturrate Zamarripa, Directora de Trabajo,Hago saber que se ha dictado Resolución por la que se acuerda no admitir a trámite el recurso extraordinario de revisión interpuesto en nombre y representación de la empresa Construcciones Esnal, S.L., confirmando la Resolución de 17 de febrero de 2011 de la Dirección de Trabajo del Departamento de Empleo y Asuntos Sociales, recaída en el recurso de alzada núm. 11.0033.20.02.01.02, por la que se impone a la empresa la sanción total de dos mil cuarenta y seis (2.046) euros por infracción del artículo 5.2.f) de la Ley 32/2006, de 18 de octubre, reguladora de la subcontratación el sector de la construcción; infracción tipificada como Grave en el artículo 12.27.c) del Real Decreto 5/2000, de 4 de agosto, por el que se aprueba el Texto Refundido de la Ley de Infracciones y Sanciones en el Orden Social, apreciándose la sanción en su grado mínimo, con imposición de la multa de dos mil cuarenta y seis (2.046) euros.",
      [
        "El enunciado no es correcto, no es posible la interposición de un recurso extraordinario de revisión tras un recurso de alzada, se tendría que haber interpuesto el recurso potestativo de reposición.",
        "El enunciado no es correcto, no es posible la interposición de un recurso de revisión, tras un recurso de alzada, se tendría que haber interpuesto el recurso potestativo de reposición o ir directamente al contencioso-administrativo.",
        "El enunciado es correcto, se puede recurrir con el recurso extraordinario de revisión una resolución del recurso de alzada.",
        "Nos faltan datos para determinar la respuesta correcta.",
      ],
      "c",
      "Que ya se haya resuelto la alzada no cierra por completo la vía extraordinaria. Se puede solicitar revisión si la resolución es firme en vía administrativa y se invoca una causa tasada; otra cosa es que la Administración admita la que presente la empresa.",
    ),
    {
      ...pregunta(
        "pregunta-09",
        "No habiéndose podido notificar dicha Resolución a la empresa interesada, a pesar de los intentos realizados en el último domicilio de que se tiene constancia, ubicado en c/ Barrio Arriaran, Casa Toki Alai, 20200 Beasain, se procede a su notificación:",
        [
          "En el tablón de anuncios, preceptivamente.",
          "En el Boletín Oficial del País Vasco, preceptivamente.",
          "En el BOE, preceptivamente.",
          "En el BOE y en el BOPV preceptivamente.",
        ],
        "c",
        "Para un aviso equivalente bajo la regla actual, tras fracasar la notificación personal el anuncio se publica obligatoriamente en el BOE. Pero este ejemplo enlaza con una resolución y un plazo de 2011, cuando la elección de tablón y boletín era distinta.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 9: la plantilla aplica a un caso de 2011 la regla actual del BOE",
        texto:
          "El anuncio obligatorio en el BOE es la regla actual. En 2011, el artículo 59.5 de la Ley 30/1992 remitía al tablón municipal del último domicilio y al diario oficial que correspondiera por la Administración y el ámbito del órgano. La C no describe esa regla histórica.",
      },
    },
    pregunta(
      "pregunta-10",
      "Con independencia de la presentación del recurso contencioso-administrativo, la empresa interesada deberá proceder al abono de la sanción impuesta, a través de la pasarela de pagos del Gobierno Vasco, en la siguiente dirección de Internet: http://www.euskadi.net/mipago. La fecha límite de pago es el 24-07-2011:",
      [
        "Es correcto el recurso ofrecido, se le inadmite el recurso extraordinario de revisión, por lo tanto, se puede interponer el recurso contencioso-administrativo",
        "Es incorrecto exigirle el pago ahora, debería haberse exigido según se dicta la resolución primera con la sanción, ya que estas sanciones son inmediatamente ejecutivas.",
        "Ambas respuestas son correctas.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "a",
      "La empresa puede llevar a los tribunales la inadmisión de la revisión. Presentar la demanda, por sí solo, no suspende el cobro: la suspensión depende de las reglas y, en su caso, de la medida que se acuerde.",
    ),
    pregunta(
      "pregunta-11",
      "Si no lo hiciera así, se instará el acto administrativo ejecutivo de apremio para el cobro de dicha sanción, y se devengarán de inmediato el correspondiente recargo de apremio e intereses de demora con aplicación del procedimiento establecido en el Decreto 212/1998, de 31 de agosto, por el que se aprueba el Reglamento de Recaudación de la Hacienda General del País Vasco:",
      [
        "Inicialmente aplicaríamos un 10% de recargo.",
        "El recargo máximo que puede llegar a tener que pagar es el 20% de recargo.",
        "En todo caso, abonaría el 10% de recargo.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "El caso pregunta por el máximo: el recargo ordinario puede alcanzar el 20 %. Que pueda aplicarse un porcentaje menor si se paga en determinadas condiciones no convierte ese recargo reducido en el general.",
    ),
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-recursos-administrativos-ii",
  numero: 10,
  titulo: "Supuesto práctico 10. Recursos administrativos II",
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
    archivo: "supuesto-practico-recursos-administrativos-ii.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-10/supuesto-practico-recursos-administrativos-ii.pdf",
    paginas: 5,
  },
  casos: [caso],
});

export default casoPractico;
