import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "ley-39-2015-notificaciones",
  numero: 1,
  titulo: "Ley 39/2015: notificaciones",
  supuesto:
    "A la Sra. Cuadrado le ha notificado el Ayuntamiento un acuerdo de iniciación de un procedimiento sancionador por la comisión de una infracción administrativa tipificada en la ordenanza municipal de tráfico. Le dan 10 días para que formule alegación.",
  preguntas: [
    pregunta(
      "pregunta-01",
      "Esos 10 días son:",
      [
        "Hábiles.",
        "Naturales.",
        "No podemos determinar la naturaleza de los días.",
        "En materia de tráfico los días son hábiles para la ciudadanía y naturales para la administración.",
      ],
      "a",
      "Para contar el plazo de alegaciones, se saltan sábados, domingos y festivos si la norma aplicable no dice expresamente que los días sean naturales. El caso no indica ninguna excepción.",
    ),
    pregunta(
      "pregunta-02",
      "El personal de correos se presenta a las 10: 00 de la mañana en el domicilio de la Sra. Cuadro. No abre nadie la puerta de la casa y deja constancia de ese primer intento de notificación:",
      [
        "Tiene que hacer un segundo intento.",
        "Tiene que hacer un segundo intento y si nadie se hace cargo de la notificación hacen un tercer intento.",
        "No tiene que hacer ningún intento más.",
        "Al estar dentro de un procedimiento sancionador lo tiene que intentar hasta que alguien se haga cargo de la notificación.",
      ],
      "a",
      "Como no había nadie que pudiera recoger el escrito, Correos deja constancia del primer intento y vuelve una vez. Así se da una segunda oportunidad sin que las visitas se repitan indefinidamente.",
    ),
    pregunta(
      "pregunta-03",
      "Si hubiese un segundo intento:",
      [
        "Tendrá que hacerse dentro de los 3 días siguientes, a distinta hora, antes de las tres de la tarde.",
        "Tendrá que hacerse dentro de los 3 días siguientes, a distinta hora, después de las tres de la tarde.",
        "Tendrá que hacerse dentro de los 5 días siguientes, a distinta hora, después de las tres de la tarde.",
        "Ninguna respuesta es correcta, porque no hay un segundo intento.",
      ],
      "b",
      "Si la primera visita fue a las 10, la segunda va en la franja de tarde, dentro de los tres días siguientes y separada de la primera por al menos tres horas.",
    ),
    {
      ...pregunta(
        "pregunta-04",
        "En el segundo intento:",
        [
          "Se hace cargo una persona que se encuentra en el domicilio, tiene 12 años y acredita su identidad.",
          "Se hace cargo una persona responsable de la portería del edificio en la garita en donde trabaja.",
          "Se hace cargo una persona que se encuentra pintando la casa de la Sra. Cuadrado.",
          "Ninguna de estas personas se puede hacer cargo de la notificación.",
        ],
        "c",
        "Para recoger la notificación no hace falta ser familiar de la interesada: importa estar dentro de su domicilio, tener la edad mínima y dejar constancia de la identidad. El pintor cumple el primer requisito.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 4: no consta la edad ni la identificación del pintor",
        texto:
          "La plantilla C es posible, pero en el relato no se dice si el pintor es mayor de 14 años y hace constar su identidad. Estar en el domicilio no es suficiente por sí solo.",
      },
    },
    pregunta(
      "pregunta-05",
      "A la Sra. Cuadrado se le pone en la sede electrónica del Ayuntamiento la notificación del acuerdo de iniciación:",
      [
        "No es posible porque la Sra. Cuadrado es una persona física que no ha pedido a notificación por medios electrónicos.",
        "El ayuntamiento además de hacer la notificación en papel tiene que poner a disposición dicha notificación, en este caso de la interesada, en la sede electrónica.",
        "Si efectúan lo señalado en el enunciado ya no tienen que hacer la notificación en papel.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "Aunque el Ayuntamiento notifique en papel, también deja el documento a disposición en su sede para que la interesada pueda abrirlo si le viene mejor. Esa copia no elimina la entrega en papel que correspondía.",
    ),
    pregunta(
      "pregunta-06",
      "La Sra. Cuadrado accede a la notificación de la sede electrónica el día 2 de mayo, viernes no festivo, y recibe en su domicilio la misma el 6 de mayo, martes no festivo. ¿Desde qué momento empezaría a contar el plazo de 10 días que tiene para hacer las alegaciones?",
      [
        "Desde el 2 de mayo.",
        "Desde el 5 de mayo.",
        "Desde el 3 de mayo.",
        "Desde el 7 de mayo.",
      ],
      "b",
      "La primera notificación efectiva fue al abrirla el viernes 2. El plazo no empieza ese mismo día y, como el fin de semana no cuenta, el lunes 5 es el primer día hábil en el calendario del caso.",
    ),
    pregunta(
      "pregunta-07",
      "A la Sra. Cuadrado se le ofrece que cambie el medio de notificación, ella rellena el modelo correspondiente y solicita que a partir de ese momento las notificaciones se realicen por medio electrónico, en dicho documento señala su dirección de correo electrónico para que sea a través de esta en donde se efectúen dichas notificaciones:",
      [
        "El ayuntamiento le comunica que no es posible el cambio ya que recibió la primera notificación en papel.",
        "El ayuntamiento le acepta el cambio procediendo a partir de ese momento a realizarle las notificaciones en la dirección electrónica que ha señalado la interesada.",
        "El ayuntamiento le señala que puede utilizar dicha dirección electrónica para hacer avisos, pero no puede utilizarlas para realizar notificaciones.",
        "La Sra. Cuadrado es una persona física que, en ningún caso, puede hacer uso de medios electrónicos.",
      ],
      "c",
      "La interesada puede escoger notificación electrónica, pero el correo que facilita sirve para avisarla de que tiene algo pendiente. Lo que cuenta como acceso al documento es abrirlo en el canal electrónico habilitado.",
    ),
    pregunta(
      "pregunta-08",
      "Tras el cambio de medio de notificación, el Ayuntamiento pone a disposición de la Sra. Cuadrado una notificación en la sede electrónica el día 19 de mayo, con la propuesta de resolución. ¿A qué fecha considerarán rechazada la notificación?",
      [
        "Si transcurren 10 días hábiles sin que haya accedido a su contenido.",
        "Si transcurren 10 días naturales sin que haya accedido a su contenido.",
        "Si transcurren 15 días naturales sin que haya accedido a su contenido.",
        "Si transcurren 15 días hábiles sin que haya accedido a su contenido.",
      ],
      "b",
      "Una vez elegido el canal electrónico, abrir el documento dentro de los diez días naturales evita que se dé por rechazado. Para este plazo también cuentan fines de semana y festivos.",
    ),
    pregunta(
      "pregunta-09",
      "Si se considera rechazada ¿qué ocurre con la notificación que se ha puesto a disposición de la Sra. Cuadrado?",
      [
        "Desaparece de la sede electrónica.",
        "Se mantiene, aunque ya no produce efectos.",
        "Se le da por desistido y ya no puede hacer lo que en la notificación le pedían.",
        "Ninguna es correcta.",
      ],
      "d",
      "No abrirla no borra el trámite: queda constancia del rechazo y el expediente sigue. La consecuencia legal no depende de que la sede mantenga el documento visible indefinidamente.",
    ),
    pregunta(
      "pregunta-10",
      "¿Puede la Sra. Cuadrado hacer alegaciones a esa propuesta de resolución?",
      [
        "Sí, porque estamos en un procedimiento sancionador, además esa propuesta deberá ir motivada.",
        "Sí, porque estamos en un procedimiento sancionador, aunque la propuesta no deberá ir motivada.",
        "No, las alegaciones las tiene que hacer antes de la propuesta de resolución, pero esta tiene que ir motivada.",
        "No, las alegaciones las tiene que hacer antes de la propuesta de resolución, y esta no tiene por qué ir motivada.",
      ],
      "a",
      "La propuesta tiene que contar qué hechos se consideran probados y qué sanción se propone, si procede. La interesada puede alegar sobre esa propuesta antes de que se decida. Si dejó pasar ese plazo tras una notificación válida o rechazada, abrirla más tarde no lo reinicia.",
    ),
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-ley-39-2015-notificaciones",
  numero: 4,
  titulo: "Supuesto práctico 4. Ley 39/2015: notificaciones",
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
    archivo: "supuesto-practico-ley-39-2015-notificaciones.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-04/supuesto-practico-ley-39-2015-notificaciones.pdf",
    paginas: 4,
  },
  casos: [caso],
});

export default casoPractico;
