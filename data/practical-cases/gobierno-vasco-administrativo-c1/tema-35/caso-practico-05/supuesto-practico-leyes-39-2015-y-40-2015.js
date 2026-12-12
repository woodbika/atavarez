import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "leyes-39-2015-y-40-2015",
  numero: 1,
  titulo: "Leyes 39/2015 y 40/2015",
  supuesto:
    "Las preguntas combinan situaciones sobre actos administrativos, notificaciones, recursos y encomiendas. Algunas continúan el supuesto anterior.",
  preguntas: [
    pregunta(
      "pregunta-01",
      "Conforme a la Ley 40/2015, de 1 de octubre, ¿puede la Secretaría de Estado de Medio Ambiente una encomienda de gestión para la limpieza y desinfección de sus edificios en la Demarcación de Costas de Asturias?",
      [
        "Sí, siempre y cuando se encomiende a un órgano de la misma Administración.",
        "Sí, podrá encomendarse a otro órgano, sea de la misma o distinta Administración.",
        "No, porque las encomiendas de gestión no pueden tener por objeto prestaciones propias de los contratos regulados en la Ley de Contratos del Sector Público.",
        "No, salvo que lo autorice el Consejo de ministros a propuesta del Órgano de Contratación.",
      ],
      "c",
      "Limpiar y desinfectar edificios es un servicio que encaja en la contratación pública. Llamarlo «encomienda» no cambia la naturaleza del trabajo ni permite saltarse las reglas del contrato.",
    ),
    pregunta(
      "pregunta-02",
      "Desde la Dirección General de Producciones y Mercados Agrarios del Ministerio de Agricultura, Pesca y Alimentación se está tramitando un expediente sancionador contra D. Ángel Junco Alba por la realización de una actividad para la que se requería el previo otorgamiento de una autorización administrativa, no habiendo obtenido D. Ángel Junco la autorización administrativa preceptiva. Según el artículo 35 de la Ley 39/2015, ¿debe la Administración motivar la propuesta de resolución en el procedimiento administrativo?",
      [
        "No es necesario que motive la propuesta de resolución, sino únicamente la resolución del procedimiento.",
        "Únicamente debe motivar la propuesta de resolución en el caso de que se proponga una sanción por comisión de una infracción grave o muy grave.",
        "Sí, debe motivar tanto la propuesta de resolución como la resolución en el procedimiento sancionador.",
        "Únicamente si en la propuesta de resolución rechaza alguna prueba propuesta por el interesado.",
      ],
      "c",
      "La persona expedientada necesita saber antes de la decisión final qué hechos se le imputan y por qué se propone sancionarla. Por eso se razonan tanto la propuesta como la decisión que cierre el expediente.",
    ),
    pregunta(
      "pregunta-03",
      "Con motivo de una fuerte tormenta producida el día 12 de abril de 2020, se rompió la puerta acristalada de acceso de la sede central del actual Ministerio de Hacienda y Función Pública, estropeándose los enganches de la puerta con la pared e inutilizando la foto cédula de apertura automática. Para el arreglo de los desperfectos, la Oficialía Mayor podría, por la cuantía, celebrar un contrato menor de obra por un importe de 7.000 euros. Sin embargo, no se señalizó el peligro que podría suponer este desperfecto, de forma que el mismo día 12 D. Antonio Orrosco, que debía llevar a cabo unas gestiones en el Ministerio, al no percatarse de la situación, se cortó en la mano, necesitando intervención quirúrgica hospitalaria debido a los profundos cortes. Fue dado de alta por curación el 12 de junio de 2020. El 20 de abril de 2021, Da. Mar Orrosco, como representante de su padre, presentó a través de la Sede Electrónica del Ministerio una reclamación, solicitando una indemnización de 70.000 euros por los daños sufridos por su padre y por la estancia en el hospital. En la reclamación facilitó su número de teléfono móvil y un domicilio físico a efectos de notificaciones. La resolución desestimatoria fue puesta a disposición de la reclamante en la sede electrónica el día 10 de septiembre de 2021, entendiendo el Ministerio que la reclamación había quedado notificada el día 25 de septiembre de 2021, al no haber accedido Dña.Orrosco. ¿Puede el Ministerio entender notificada la resolución desestimatoria de responsabilidad patrimonial con fecha de 25 de septiembre de 2021?",
      [
        "No, puesto que, aunque el medio empleado para la notificación ha sido correcto, no se envió un mensaje al teléfono móvil como aviso previo.",
        "No, ya que la reclamante es una persona física y señaló a efectos de notificaciones un domicilio físico.",
        "No, puesto que, aunque el medio elegido para la notificación fue correcto, la notificación se entiende practicada transcurrido un mes desde su puesta a disposición en la sede electrónica.",
        "Sí, puesto que el medio elegido para la notificación fue correcto, y ha transcurrido el plazo de diez días naturales desde su puesta a disposición en la sede electrónica sin haber accedido la interesada a su contenido.",
      ],
      "b",
      "Que el representante haya presentado el escrito por internet no significa que se renuncie al domicilio señalado para notificar. Con los datos del caso no consta una obligación de usar el canal electrónico ni que se eligiera para recibir la resolución.",
    ),
    pregunta(
      "pregunta-04",
      "¿Cuál o cuáles es o son un acto administrativo?",
      [
        "El Ayuntamiento de Vitoria-Gasteiz procede a vallar una finca de la propiedad de la Sra. Martínez a través de la ejecución subsidiaria en vía ejecutiva.",
        "En el caso anterior, el acuerdo por el cual decidieron abrir la vía ejecutiva por incumplimiento en período voluntario por parte de la Sra. Martínez de vallar su finca.",
        "Ambas respuestas son correctas.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "Hay dos momentos: el Ayuntamiento acuerda pasar a la ejecución forzosa y después valla la finca. El acuerdo es la decisión administrativa; instalar la valla es llevarla a la práctica.",
    ),
    {
      ...pregunta(
        "pregunta-05",
        "¿Cuál o cuáles no serían un acto administrativo?",
        [
          "El Ayuntamiento de Bilbao en Pleno acuerda la construcción de una estatua en honor a Pablo Iglesias (fundador del PSOE) en la calle Gran Vía.",
          "Una vez adoptado el acuerdo se contrata a una empresa constructora “Construcciones Iñigo S.A”.",
          "el acuerdo previo del Pleno a la celebración del contrato disponiendo el gasto por importe de 600.000 euros y reservando parte del crédito para obras.",
          "Ninguna de las respuestas anteriores serían acto administrativo.",
        ],
        "c",
        "Una cosa es que el Pleno apruebe construir la estatua o disponga un gasto y otra que el Ayuntamiento celebre el contrato. Los acuerdos del Pleno son decisiones unilaterales; el contrato supone un acuerdo con la empresa.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 5: la opción C sí describe un acto administrativo",
        texto:
          "La pregunta pide identificar lo que no es un acto, pero la C describe un acuerdo del Pleno que dispone el gasto. Si la B alude a celebrar el contrato, encaja mejor; si alude a la adjudicación, no.",
      },
    },
    pregunta(
      "pregunta-06",
      "¿Cuál o cuáles de las siguientes respuestas constituyen acto administrativo?",
      [
        "El Pleno del Ayuntamiento de Vitoria-Gasteiz aprueba la modificación de la ordenanza que regula la tenencia de perros obligando a los propietarios a obtener un permiso para poder llevarlos por vías interurbanas.",
        "Los Plenos de los Ayuntamientos de Iruña de Oca y Vitoria-Gasteiz acuerdan la celebración de un concierto para la constitución de una escuela de formación de funcionarios.",
        "El Alcalde tras la tramitación de un expediente disciplinario separar del servicio al funcionario XXX por la comisión de una falta muy grave.",
        "Todas las respuestas anteriores constituyen actos administrativos.",
      ],
      "c",
      "Separar del servicio a un funcionario concreto es una decisión unilateral que cierra un expediente y produce efectos sobre esa persona. Eso es lo que distingue la sanción del reglamento general y del concierto entre ayuntamientos.",
    ),
    pregunta(
      "pregunta-07",
      "El Consejo de Gobierno Vasco impone una multa a un establecimiento hostelero por tener una máquina expendedora de tabaco, la multa se justifica en el hecho de que en dicho establecimiento está prohibido fumar, por lo cual, tampoco se puede tener una máquina de tabaco. La propietaria del establecimiento recurre la resolución sancionadora alegando que hay una orden de la Consejera de industria que señala que no es incompatible el tener este tipo de máquinas con el hecho de que no se pueda fumar en dio local.",
      [
        "Esa multa es nula de pleno derecho.",
        "Esa multa es válida porque la ha impuesto un órgano jerárquicamente superior al que ha dictado la orden.",
        "Esa multa es anulable, por tanto, se puede convalidar.",
        "La multa es anulable, por tanto, no se puede convalidar.",
      ],
      "a",
      "Si la multa contradice la orden reglamentaria aplicable, el Gobierno no puede dejar la orden sin efecto solo para ese establecimiento. Si quiere cambiar la regla, debe hacerlo con carácter general por el procedimiento que corresponda.",
    ),
    pregunta(
      "pregunta-08",
      "Se procede a notificar a la propietaria del establecimiento la resolución del recurso de alzada que interpuso, dicha resolución le estima sus pretensiones. La resolución no viene motivada.",
      [
        "La no motivación es un defecto ya que las resoluciones de todos los recursos tienen que ir motivadas.",
        "La no motivación no es un defecto porque las resoluciones de los recursos estimando las pretensiones no requieren dicha motivación.",
        "La no motivación es un defecto ya que las resoluciones de los recursos de alzada, no en el caso del de reposición o revisión, tienen que ir motivadas.",
        "La no motivación no es un defecto ya que las resoluciones de los recursos de alzada, a diferencia de los otros recursos administrativos, no tienen que ir motivadas.",
      ],
      "a",
      "Aunque el recurso dé la razón a la propietaria, la resolución debe explicar por qué cambia el resultado. La exigencia vale para las resoluciones de los recursos administrativos, sean estimatorias o desestimatorias.",
    ),
    pregunta(
      "pregunta-09",
      "En la resolución de un procedimiento de revisión de oficio de un acto nulo de pleno derecho se declara la nulidad de este, en contra de lo señalado en el dictamen vinculante del Consejo de Estado:",
      [
        "Es una resolución válida si la misma se encuentra motivada.",
        "No es resolución válida porque el dictamen es vinculante.",
        "Es una resolución válida si posteriormente la convalida el órgano superior.",
        "Ninguna de las respuestas anteriores es correcta.",
      ],
      "b",
      "Para declarar de oficio que el acto era nulo, la Administración necesita que el órgano consultivo informe a favor. Si el dictamen es contrario, no puede sustituirlo por su propia opinión y declarar la nulidad igualmente.",
    ),
    {
      ...pregunta(
        "pregunta-10",
        "El Sr. XXX solicita una licencia de cambio de actividad al Ayuntamiento de Vitoria-Gasteiz. En la solicitud señala su dirección electrónica para que se efectúen en ella las sucesivas notificaciones. Recibe la resolución en su dirección el día 3 de marzo, pero por falta de tiempo no accede a ella hasta el 8 de marzo. ¿Cuándo se considera efectuada la notificación?",
        [
          "El día 3 de marzo.",
          "El día 8 de marzo.",
          "Transcurridos 10 días naturales desde el 3 de marzo.",
          "Transcurridos 10 días naturales desde el 8 de marzo.",
        ],
        "b",
        "Si el canal electrónico habilitado puso la resolución a disposición el día 3 y el interesado la abrió el 8, el acceso efectivo es lo que fija la notificación: el 8. El aviso o la mera disponibilidad no equivale a abrirla.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 10: el canal de notificación no queda inequívocamente identificado",
        texto:
          "La B encaja si «dirección electrónica» se refiere a un canal oficial de notificación y el día 8 se accedió a su contenido. Si se trataba solo de correo electrónico ordinario, abrir un email no equivale por sí solo a comparecer en el canal habilitado (arts. 41 y 43).",
      },
    },
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-leyes-39-2015-y-40-2015",
  numero: 5,
  titulo: "Supuesto práctico 5. Leyes 39/2015 y 40/2015",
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
    archivo: "supuesto-practico-leyes-39-2015-y-40-2015.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-05/supuesto-practico-leyes-39-2015-y-40-2015.pdf",
    paginas: 5,
  },
  casos: [caso],
});

export default casoPractico;
