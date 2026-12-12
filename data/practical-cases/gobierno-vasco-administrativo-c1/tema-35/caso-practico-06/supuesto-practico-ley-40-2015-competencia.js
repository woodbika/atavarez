import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "ley-40-2015-competencia",
  numero: 1,
  titulo: "Ley 40/2015: competencia y órganos administrativos",
  supuesto:
    "En cada situación, distingue quién conserva la competencia, quién puede ejercerla y quién se limita a realizar una tarea material o a firmar.",
  preguntas: [
    pregunta(
      "pregunta-01",
      "El Director de Atención de Emergencias y Meteorología del Gobierno Vasco delega en el Director de Tráfico la competencia para autorizar el cierre preventivo de carreteras por fenómenos meteorológicos adversos.",
      [
        "Dicha delegación no es posible porque no hay relación jerárquica entre ambos órganos.",
        "Dicha delegación no es posible porque dicha competencia es de las señaladas como no delegables en la ley 40/2015.",
        "Esta delegación tiene que notificarse a los interesados.",
        "Ninguna respuesta es correcta.",
      ],
      "d",
      "Para que Tráfico ejerza la competencia delegada no hace falta que dependa jerárquicamente de Emergencias. Con los datos dados, autorizar el cierre preventivo tampoco encaja por sí solo entre las materias indelegables. La delegación se publica.",
    ),
    pregunta(
      "pregunta-02",
      "Supongamos que la delegación de la pregunta anterior es legalmente correcta:",
      [
        "El Director de Tráfico puede delegar dicha competencia, salvo que la ley lo prohíba expresamente.",
        "El Director de Tráfico puede delegar la firma de las resoluciones de autorización del cierre preventivo de carreteras por fenómenos meteorológicos adversos.",
        "Ambas respuestas son correctas.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "Tráfico puede encargar a un órgano o unidad dependiente que firme, sin desprenderse del ejercicio de la competencia. Para volver a delegar una competencia que recibió por delegación, en cambio, necesitaría una autorización expresa de la ley.",
    ),
    pregunta(
      "pregunta-03",
      "La Delegación Territorial de Educación de Álava del Departamento de Educación del Gobierno Vasco delega la coordinación con ayuntamientos y centros en la Delegación Territorial de Igualdad, Justicia y Políticas Sociales de Álava. ¿en qué boletín oficial haríamos la publicación?",
      [
        "En el BOPV.",
        "En el BOTHA.",
        "En ambos boletines.",
        "Con dichos datos no podemos determinar en qué boletín haríamos la publicación.",
      ],
      "a",
      "La delegación se publica donde corresponde al órgano que la acuerda. Aquí es una delegación territorial del Gobierno Vasco: que actúe solo en Álava no la convierte en un órgano de la Diputación.",
    ),
    pregunta(
      "pregunta-04",
      "La Delegación Territorial de Educación de Álava decide, en el caso anterior, que la coordinación con el Ayuntamiento de Vitoria, lo quiere efectuar ella misma.",
      [
        "La Delegación tendría que revocar la delegación.",
        "La Delegación estaría avocando un asunto delegado.",
        "La Delegación mantiene la delegación.",
        "Las respuestas b y c son correctas.",
      ],
      "d",
      "Educación quiere hacerse cargo solo del asunto de Vitoria. Puede atraer ese asunto concreto mediante una avocación motivada, sin cancelar la delegación para el resto de ayuntamientos.",
    ),
    pregunta(
      "pregunta-05",
      "En el supuesto anterior:",
      [
        "Se procede a publicar dicha decisión en el BOPV.",
        "Se procede a publicar dicha decisión en el BOTHA.",
        "Se procede a publicar dicha decisión en ambos boletines.",
        "Se procede a notificar a los interesados.",
      ],
      "d",
      "El acuerdo motivado de avocación se comunica a quienes tengan la condición de interesados, si los hay, antes de la resolución final o junto con ella. No se publica como si se estuviera aprobando una delegación general.",
    ),
    pregunta(
      "pregunta-06",
      "El Director de Tráfico tiene como competencia propia resolver expedientes sancionadores de tráfico, la Viceconsejera de Seguridad, por la especial complejidad del caso, avoca la resolución de uno de esos expedientes:",
      [
        "Se trata de una avocación.",
        "Es correcto porque quien avoca es el superior jerárquico.",
        "Se debería notificar a los interesados si hubiese.",
        "Todas las respuestas son correctas.",
      ],
      "d",
      "La Viceconsejera toma para sí un expediente concreto de un órgano que depende de ella. La complejidad explica por qué puede hacerlo, y el acuerdo motivado debe notificarse si hay interesados.",
    ),
    pregunta(
      "pregunta-07",
      "La Dirección de Tráfico del Gobierno Vasco determina que sea el Centro de Gestión de Tráfico de Euskadi quien realice las tareas de vigilancia y control de la circulación mediante cámaras y sensores y que elabore informes técnicos sobre incidencias en la red viaria:",
      [
        "Se trata de una desconcentración.",
        "Se trata de una delegación.",
        "Se trata de una encomienda de gestión.",
        "Se trata de una avocación.",
      ],
      "c",
      "El centro vigila, recoge datos y elabora informes; no pasa a decidir jurídicamente sobre el tráfico. En los términos del ejercicio, encaja en una encomienda de tareas técnicas, si el centro reúne los requisitos para recibirla.",
    ),
    pregunta(
      "pregunta-08",
      "Dicha decisión:",
      [
        "Se publica en el BOPV.",
        "Se notifica a los interesados si los hubiera.",
        "Ni se notifica ni se publica porque es una decisión adoptada dentro de una misma administración pública.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "a",
      "La encomienda entre órganos de la misma Administración también debe formalizarse. Si ambos pertenecen a la Administración autonómica, el instrumento de formalización se publica en el BOPV para que despliegue efectos.",
    ),
    pregunta(
      "pregunta-09",
      "El Gobierno Vasco decide que sea la Diputación Foral de Gipuzkoa quien retire vehículos accidentados en carretas autonómicas:",
      [
        "Se trata de una desconcentración.",
        "Se trata de una delegación.",
        "Se trata de una encomienda de gestión.",
        "No es posible el enunciado ya que son dos administraciones distintas.",
      ],
      "c",
      "Lo que se encarga es retirar vehículos, es decir, una tarea material. Si el supuesto se plantea como cooperación administrativa y no como la contratación de un servicio, ello no convierte a la Diputación en titular de la competencia sobre la carretera.",
    ),
    pregunta(
      "pregunta-10",
      "Durante la tramitación de un expediente un consejero es recusado por el interesado por razones de enemistad manifiesta. La recusación es resuelta a favor del interesado, por lo que se tiene que sustituir a dicho consejero. No tenemos determinado quien es el suplente:",
      [
        "Sería el propio consejero sustituido quien determinase quien le va a sustituir.",
        "Sería el Lehendakari quien determinase quien le va a sustituir.",
        "Como no tiene designado un suplente no se sustituye.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "Si no hay suplente designado, lo determina el órgano superior inmediato. En el caso del consejero, la plantilla sitúa esa decisión en el Lehendakari: apartar al titular del expediente no hace desaparecer la función que debe ejercerse.",
    ),
    {
      ...pregunta(
        "pregunta-11",
        "¿En qué caso sería necesario la celebración de un convenio?",
        [
          "En el caso de la pregunta 7.",
          "En el caso de la pregunta 9.",
          "En ambos casos.",
          "Ninguna de las respuestas es correcta.",
        ],
        "d",
        "La pregunta compara un encargo dentro de la Administración autonómica con otro entre el Gobierno Vasco y la Diputación. El segundo es el que normalmente exige convenio y publicación; el primero se formaliza por la vía propia de la misma Administración.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 11: no se justifica excluir el convenio con la Diputación",
        texto:
          "La plantilla marca D, pero el artículo 11.3.b exige convenio entre Administraciones, salvo supuestos especiales de gestión ordinaria previstos legalmente. El enunciado no acredita que el caso de la Diputación esté en esa excepción.",
      },
    },
    pregunta(
      "pregunta-12",
      "El Consejo de Gobierno actualmente está formado por 15 consejeros/as. ¿Cuál es el quórum exigido para poder celebrar la sesión y adoptar decisiones?",
      [
        "El Lehendakari y el secretario, que es un funcionario de la administración autonómica vasca.",
        "La mitad los miembros.",
        "Tienen que estar los de la respuesta a y b.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "d",
      "Para constituir el Consejo de Gobierno hace falta quien lo presida —el Lehendakari o su sustituto— y la asistencia de al menos la mitad de sus miembros. Además, el secretario se designa entre los consejeros, no como un funcionario ajeno al Gobierno.",
    ),
    {
      ...pregunta(
        "pregunta-13",
        "Podría el Consejo de Gobierno celebrar una sesión sin convocatoria:",
        [
          "Sí, si se encuentra el secretario/a o quien legalmente le sustituya y todos los miembros.",
          "Sí, si así lo deciden por unanimidad.",
          "Ambas respuestas son correctas.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "c",
        "Que estén todos y acuerden reunirse por unanimidad permite prescindir de la convocatoria en los órganos sujetos a la regla general del artículo 17.2. Antes de trasladarla a este caso, importa qué órgano se reúne: el Consejo de Gobierno tiene sus propias reglas.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 13: al Consejo de Gobierno no se le aplica directamente la regla general",
        texto:
          "La plantilla combina dos condiciones del artículo 17.2 de la Ley 40/2015. Su disposición adicional 21.ª excluye a los órganos colegiados de Gobierno de las comunidades autónomas, y el caso no cita una norma propia que autorice la sesión sin convocatoria.",
      },
    },
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-ley-40-2015-competencia",
  numero: 6,
  titulo: "Supuesto práctico 6. Ley 40/2015: competencia y órganos administrativos",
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
    archivo: "supuesto-practico-ley-40-2015-competencia.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-06/supuesto-practico-ley-40-2015-competencia.pdf",
    paginas: 4,
  },
  casos: [caso],
});

export default casoPractico;
