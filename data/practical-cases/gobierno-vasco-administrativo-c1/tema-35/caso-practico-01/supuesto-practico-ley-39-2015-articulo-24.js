import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "articulo-24",
  numero: 1,
  articulo: 24,
  titulo: "Silencio administrativo",
  supuesto:
    "Cada pregunta plantea una situación independiente. Identifica cómo se inicia el procedimiento, qué se solicita y si se aplica alguna excepción a la regla general del silencio administrativo.",
  preguntas: [
    pregunta(
      "pregunta-01",
      "Tenemos tres expedientes que tramitar y resolver, tienes que señalar cuál de los tres no terminaría con silencio administrativo, en el caso, de que venza el plazo máximo sin haberse notificado resolución expresa:",
      [
        "Un procedimiento sobre tramitación de una solicitud de licencia de actividad clasificada.",
        "Un procedimiento sobre tramitación de una solicitud de una beca para cursar estudios en la Universidad Pública Autonómica.",
        "Una comunicación previa de actividad clasificada.",
        "Los tres expedientes terminarían por silencio administrativo si no se resolviesen dentro de plazo.",
      ],
      "c",
      "Con la comunicación previa avisas a la Administración de que vas a iniciar una actividad; no estás esperando a que te dé permiso. Con la licencia y la beca sí pides algo que la Administración debe resolver. Por eso el silencio puede operar en esas dos solicitudes, pero no en la comunicación.",
    ),
    pregunta(
      "pregunta-02",
      "Una persona solicita al Ayuntamiento una información calificada como información pública de acuerdo con la Ley de transparencia, acceso a la información pública y buen gobierno. El Ayuntamiento debe notificar resolución expresa en el plazo de un mes desde la recepción de la solicitud en el Ayuntamiento. Transcurre dicho plazo y no se ha notificado resolución expresa, el Ayuntamiento en su página web señala que en dicho caso tiene que entender desestimadas sus pretensiones:",
      [
        "Es correcto, porque ese silencio negativo viene en una norma con rango de Ley, la Ley de transparencia, acceso a la información pública y buen gobierno.",
        "No es correcto, porque el Ayuntamiento solo tiene potestad reglamentaria y un reglamento no puede establecer un silencio negativo.",
        "Es correcto, porque la Ley 39/2015, 01 de octubre señala que, en todo caso, el silencio es negativo.",
        "El silencio sería positivo ya que no entra dentro de las excepciones de la ley 39/2015, del 01 de octubre, del procedimiento administrativo común.",
      ],
      "a",
      "La solicitud se entiende desestimada porque, para el acceso a información pública, así lo prevé la Ley de Transparencia (art. 20.4). La web municipal solo te informa de ese efecto: no es el Ayuntamiento quien decide el sentido del silencio.",
    ),
    pregunta(
      "pregunta-03",
      "La coordinadora estatal del Cuerpo del Bomberas y Bomberos solicita que la jubilación del personal de dicho Cuerpo se jubile con 55 años, siempre que tengan 20 años de cotización en la S.S. Una vez que ejercido este derecho el órgano destinatario tiene que dar una respuesta en el plazo de 3 meses, sin que ésta se produzca. ¿Cuál es la consecuencia?",
      [
        "Han ejercido el derecho de petición del artículo 29 de la CE por tanto el silencio tendrá efecto estimatorio.",
        "Han ejercido el derecho de petición del artículo 29 de la CE por tanto el silencio tendrá efecto desestimatorio.",
        "Han solicitado facultades relativas a un servicio público por tanto el silencio tendrá efecto desestimatorio.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "Se pide cambiar la edad de jubilación de todo el cuerpo, no que se reconozca la pensión de una persona concreta. El ejercicio lo plantea como derecho de petición. Si no contestan en plazo, la petición se entiende desestimada, pero el órgano sigue obligado a responder.",
    ),
    pregunta(
      "pregunta-04",
      "Un ciudadano presenta solicitud de autorización de paso de vehículos en el Ayuntamiento de Vitoria-Gasteiz, la ubicación del rebaje es Pío XII, nº 10. Transcurre el plazo máximo para resolver sin que dicho ciudadano haya recibido respuesta de la Administración Municipal.",
      [
        "El silencio tendrá efecto estimatorio porque se trata de una facultad relativa al dominio privado.",
        "El silencio tendrá efecto desestimatorio porque se trata de una facultad relativa al dominio público.",
        "Se producirá la caducidad del procedimiento.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "El garaje puede ser privado, pero para entrar con el coche hay que cruzar la acera, que es pública. Lo que se pide al Ayuntamiento es permiso para ese uso de la vía pública. Si no responde en plazo, el permiso se entiende denegado.",
    ),
    pregunta(
      "pregunta-05",
      "Una ciudadana solicita en el Ayuntamiento de Vitoria-Gasteiz, para su madre, una plaza en los comedores de los CSCM. Transcurre el plazo máximo para resolver sin que la ciudadana haya recibido respuesta de la Administración Municipal:",
      [
        "El silencio tendrá efecto estimatorio porque la solicitud es sobre un servicio público para un tercero.",
        "El silencio tendrá efecto desestimatorio porque la solicitud es sobre un servicio público para un tercero.",
        "Se producirá la caducidad.",
        "La ley no recoge ese supuesto.",
      ],
      "b",
      "En este supuesto, conceder la plaza daría a la madre el derecho a usar el comedor municipal. Por eso la falta de respuesta se interpreta como una denegación. Lo importante es el acceso al servicio público, no que sea la hija quien lo pida.",
    ),
    pregunta(
      "pregunta-06",
      "De acuerdo con la normativa municipal cuando se solicita una licencia de actividad clasificada de no obtenerse respuesta expresa en el plazo máximo que hay para ello se produce silencio positivo, salvo que el órgano medio ambiental competente haya emitido informe desfavorable y el Ayuntamiento no lo haya ejecutado. ¿Ese posible silencio negativo tiene respaldo en la Ley 39/2015, del 01 de octubre?",
      [
        "No, porque la licencia de actividad clasificada es una actividad dentro de la esfera privada del solicitante.",
        "Sí, porque cuando dicho informe es desfavorable es porque la actividad puede dañar al medio ambiente y es uno de los casos de silencio negativo señalado por la Ley de la pregunta.",
        "No, porque el informe no se ha ejecutado por parte del Ayuntamiento.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "La pista es el informe ambiental: en el supuesto, apunta a que la actividad puede dañar el medio ambiente. Si conceder la licencia permitiría ejercer una actividad con ese riesgo, la falta de respuesta cuenta como una denegación. Lo decisivo es el posible daño, no que el informe sea desfavorable sin más.",
    ),
    pregunta(
      "pregunta-07",
      "Una persona sufre un daño en su vehículo por una intervención del Servicio de Prevención y Extinción de Incendios. Solicita el arreglo de su vehículo al Ayuntamiento de Vitoria-Gasteiz, transcurren 6 meses y no se ha resuelto el procedimiento.",
      [
        "Es un procedimiento de responsabilidad patrimonial, por tanto, de acuerdo a la Ley 39/2015, 01 de octubre, el silencio sería negativo.",
        "Es un procedimiento de responsabilidad patrimonial, por tanto, de acuerdo a la Ley 39/2015, 01 de octubre, el silencio sería positivo.",
        "Es un procedimiento de responsabilidad patrimonial por tanto se produciría la caducidad.",
        "Ninguna de las respuestas es correcta.",
      ],
      "a",
      "La persona pide al Ayuntamiento que se haga cargo del daño que atribuye a la intervención de los bomberos. Eso es una reclamación de responsabilidad patrimonial. Si pasan seis meses desde el inicio sin que se notifique una resolución ni se formalice un acuerdo, puede entender que su reclamación ha sido desestimada.",
    ),
    pregunta(
      "pregunta-08",
      "A una conductora le han retirado su vehículo de la vía pública por la grúa municipal. Ella no está de acuerdo con dicho acto y decide recurrir la tasa de grúa. El Ayuntamiento, en el 010, le informa que el recurso que tiene que interponer es el de reposición y que en el plazo máximo de un mes desde su interposición deberá obtener respuesta por parte del Ayuntamiento. Transcurre dicho plazo y no ha obtenido respuesta.",
      [
        "Es un procedimiento de impugnación de actos por tanto el sentido del silencio será desestimatorio.",
        "Es un procedimiento de impugnación de actos por tanto el sentido del silencio será estimatorio.",
        "Es un procedimiento de impugnación de actos por tanto se produce la caducidad.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "a",
      "La conductora no está haciendo una solicitud nueva: está recurriendo la tasa de la grúa. Si pasa el mes sin que le notifiquen la resolución del recurso de reposición que plantea el caso, puede entenderlo desestimado. La tasa no queda anulada por falta de respuesta.",
    ),
    pregunta(
      "pregunta-09",
      "La Señora X solicita una revisión de oficio de una multa alegando que el vehículo multado no coincide con la matrícula de su vehículo. Transcurren 6 meses y no ha obtenido respuesta por la administración. ¿Cuál es la consecuencia?",
      [
        "Silencio positivo porque es una revisión de oficio de un acto nulo de pleno derecho.",
        "Silencio negativo porque es una revisión de oficio de un acto nulo de pleno derecho.",
        "Caducidad porque es un procedimiento de revisión de oficio.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "Aunque se llame «revisión de oficio», aquí la pide la persona multada. Si no le contestan en plazo, puede entender que su petición se ha desestimado. La caducidad a los seis meses sería la consecuencia si la propia Administración hubiera iniciado la revisión.",
    ),
    {
      ...pregunta(
        "pregunta-10",
        "Se abre un procedimiento de responsabilidad patrimonial contra Gobierno Vasco. Transcurre el plazo máximo para resolver y notificar y no se obtiene respuesta por la administración autonómica. Se interpone recurso de alzada y transcurrido el plazo máximo para resolver y notificar este tampoco se obtiene respuesta alguna por el Gobierno autonómico. ¿cuál es la consecuencia?",
        [
          "Silencio positivo.",
          "Silencio negativo.",
          "Caducidad.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "b",
        "A veces, si una solicitud se entiende desestimada por silencio y tampoco contestan a la alzada que procede contra ella, ese segundo silencio puede dar la razón a quien recurre. Esto no ocurre en responsabilidad patrimonial: de ahí la B de IVOT. Otra cuestión es si aquí cabía presentar una alzada, que es lo que hay que revisar en el enunciado.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 10: incoherencia en la vía de recurso",
        texto:
          "El problema está en el recurso: la pregunta da por hecho que cabe una alzada, pero la resolución de una reclamación de responsabilidad patrimonial ya agota la vía administrativa. Por eso no cabe ese recurso (arts. 114.1.e y 121.1 de la Ley 39/2015). La B se mantiene para puntuar según IVOT, no porque la alzada esté bien planteada.",
      },
    },
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-ley-39-2015-articulo-24",
  numero: 1,
  titulo: "Supuesto práctico 1. Artículo 24 de la Ley 39/2015: silencio administrativo",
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
    archivo: "supuesto-practico-ley-39-2015-articulo-24.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-01/supuesto-practico-ley-39-2015-articulo-24.pdf",
    paginas: 5,
  },
  casos: [caso],
});

export default casoPractico;
