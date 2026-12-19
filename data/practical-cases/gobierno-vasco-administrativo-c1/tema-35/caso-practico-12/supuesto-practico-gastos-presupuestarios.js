import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const casos = [
  {
    id: "gastos-del-ayuntamiento",
    numero: 1,
    titulo: "El gasto municipal y los pagos a justificar",
    supuesto:
      "Las primeras preguntas distinguen las fases del gasto de una obra municipal y los pagos a justificar tras una emergencia.",
    preguntas: [
      pregunta(
        "pregunta-01",
        "Una empresa ha realizado la obra que fue objeto de contrato celebrado con el Ayuntamiento. Se aprueba el certificado de obra por el órgano competente. ¿Qué fase de autorización del gasto se ha efectuado con dicha aprobación?",
        [
          "Reconocimiento de la obligación, se asegurarán de que la obra se ha realizado de acuerdo con lo que en su día autorizaron y comprometieron el gasto.",
          "Disposición del gasto, se asegurarán de que la obra se ha realizado de acuerdo con lo que en su día se autorizó.",
          "Orden de pago, se asegurarán de que la obra se ha realizado de acuerdo con la obligación reconocida.",
          "Autorización del gasto, se aseguran de que la obra se ha obra se ha realizado de acuerdo con la obligación contraída.",
        ],
        "a",
        "Con el certificado de obra aprobado, el Ayuntamiento comprueba qué trabajo se ha hecho y qué importe se debe al contratista. El gasto ya estaba autorizado y comprometido; ahora se reconoce la obligación de pagar.",
      ),
      pregunta(
        "pregunta-02",
        "La orden de pago a favor del contratista ¿se realizará antes o después de la respuesta de la pregunta anterior?",
        [
          "Después.",
          "Antes.",
          "Simultáneamente.",
          "La ley no señala nada al respecto.",
        ],
        "a",
        "Primero se comprueba la prestación y se reconoce la deuda. Después se ordena a la tesorería que pague al contratista: la orden ejecuta una obligación ya reconocida.",
      ),
      pregunta(
        "pregunta-03",
        "Debido a la catástrofe ocurrida por unas inundaciones, el 10% de la población necesita ser evacuada de sus hogares siendo trasladadas a centros de acogida y albergues. Se celebra por el Ayuntamiento contratos de emergencia para el traslado, asistencia sanitaria y alojamiento de la población que tiene que ser trasladada. El Ayuntamiento de forma inmediata expide órdenes de pago a favor de las empresas adjudicatarias.",
        [
          "Legalmente no es posible esa orden de pago sin los documentos que permitan reconocer la obligación.",
          "Sí es posible, se llaman pagos a justificar.",
          "Sí, es posible, se llaman anticipos de caja fija.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "b",
        "La emergencia puede impedir que se adjunten de entrada todos los justificantes. Un pago a justificar permite librar fondos y rendir la cuenta después; no es un anticipo de caja fija para atender gastos menores y repetitivos.",
      ),
      {
        ...pregunta(
          "pregunta-04",
          "Las órdenes de pago llevan fecha de 7 de junio de 2021. ¿Cuál es la fecha límite para justificar la cantidad percibida?",
          [
            "Hasta el 7 de julio de 2021.",
            "Hasta el 7 de agosto de 2021.",
            "Hasta el 7 de septiembre de 2021.",
            "Hasta el 7 de octubre de 2021.",
          ],
          "a",
          "Con la fecha de la orden no basta para fijar el último día. La plantilla presupone un plazo de un mes, pero no identifica una regla municipal que lo establezca ni dice cuándo se recibieron los fondos.",
        ),
        notaRevision: {
          tipo: "discrepancia-teorica",
          titulo: "Pregunta 4: el plazo de un mes no está acreditado",
          texto:
            "La regla general de haciendas locales establece un máximo de tres meses para justificar las cantidades percibidas (art. 190.2). Si se recibieron el 7 de junio y se aplicara ese máximo, se llegaría al 7 de septiembre. La A solo encajaría si el plazo aplicable fuera de un mes desde esa fecha.",
        },
      },
    ],
  },
  {
    id: "gastos-autonomicos",
    numero: 2,
    titulo: "Clasificación y ejecución del gasto del Gobierno Vasco",
    supuesto:
      "• Operaciones no financieras (capítulos 1 a 7)\no Operaciones corrientes (capítulos 1 a 4):\n▪ Cap. 1 – Gastos de personal\n▪ Cap. 2 – Servicios corrientes\n▪ Cap. 3 – Intereses\n▪ Cap. 4 – Transferencias corrientes\no Operaciones de capital (capítulos 6 y 7):\n▪ Cap. 6 – Inversiones reales\n▪ Cap. 7 – Transferencias de capital\n• Operaciones financieras (capítulos 8 y 9)\no Cap. 8 – Activos financieros\no Cap. 9 – Pasivos financieros",
    preguntas: [
      pregunta(
        "pregunta-05",
        "Gobierno Vasco emitió deuda pública, bonos sostenibles por 750 millones de euros, con fecha de vencimiento anual. ¿En qué capítulo incluirías el gasto que supone la devolución del principal de dichos bonos a las personas adquirientes de los mismos?",
        [
          "Capítulo III intereses.",
          "Capítulo VI inversiones reales.",
          "Capítulo VIII activos financieros.",
          "Capítulo IX pasivos financieros.",
        ],
        "d",
        "Al devolver el principal de los bonos, el Gobierno Vasco está amortizando una deuda que contrajo al emitirlos. Eso corresponde al capítulo IX, pasivos financieros; los intereses van por separado.",
      ),
      pregunta(
        "pregunta-06",
        "Además, se procede al pago de intereses a los adquirientes de dichos bonos. ¿En qué capítulo iría ese pago?",
        [
          "Capítulo III intereses.",
          "Capítulo VI inversiones reales.",
          "Capítulo VIII activos financieros.",
          "Capítulo IX pasivos financieros.",
        ],
        "a",
        "Los intereses son lo que cuesta haber tomado prestado el dinero. No reducen el principal pendiente y se imputan al capítulo III, de gastos financieros.",
      ),
      pregunta(
        "pregunta-07",
        "El Gobierno Vasco concede préstamos, principalmente a través del Instituto Vasco de Finanzas (IVF), un ente público dependiente del propio Gobierno Vasco. Estos préstamos se dirigen sobre todo a empresas y proyectos de inversión. ¿En qué capítulo incluirías esos préstamos?",
        [
          "Capítulo III intereses.",
          "Capítulo VI inversiones reales.",
          "Capítulo VIII activos financieros.",
          "Capítulo IX pasivos financieros.",
        ],
        "c",
        "Al conceder el préstamo nace un derecho a recuperar ese dinero. Desde el presupuesto de quien presta, es un activo financiero del capítulo VIII, aunque la empresa use el préstamo para construir o invertir.",
      ),
      pregunta(
        "pregunta-08",
        "Gobierno Vasco acuerda construir un nuevo centro de salud público en Vitoria-Gasteiz. ¿En qué capítulo incluirías ese gasto?",
        [
          "Capítulo III intereses.",
          "Capítulo VI inversiones reales.",
          "Capítulo VIII activos financieros.",
          "Capítulo IX pasivos financieros.",
        ],
        "b",
        "Construir un nuevo centro de salud incorpora una infraestructura al patrimonio público. Es una inversión real del capítulo VI, no un préstamo ni una operación de devolución de deuda.",
      ),
      pregunta(
        "pregunta-09",
        "El órgano competente aprueba el expediente de contratación y fija el importe máximo que puede comprometerse para la construcción de ese centro de salud:",
        [
          "Están autorizando el gasto.",
          "Es la fase de la disposición del gasto.",
          "Es la contracción de la obligación.",
          "Es la ordenación del pago.",
        ],
        "a",
        "Al aprobar el expediente y reservar un importe máximo, todavía no se ha elegido a la empresa. Se está autorizando el gasto; el compromiso concreto llega con la adjudicación.",
      ),
      pregunta(
        "pregunta-10",
        "La construcción del centro de salud tiene un presupuesto de 6 millones de euros. Contamos con los siguientes datos: el nivel de vinculación es a nivel de Capítulo VI, en donde hay dos aplicaciones presupuestarias, gasto para el centro de salud de 5 millones y otras inversiones sanitarias de 2 millones. ¿Hay crédito suficiente para autorizar dicho gasto?",
        [
          "No, ya que la aplicación para la construcción del centro de salud es de 5 millones.",
          "Sí, porque la suma de las aplicaciones dentro de ese nivel de vinculación es de 7 millones.",
          "No lo podemos saber, porque, aunque la suma de las aplicaciones es de 7 millones, tendríamos que mirar si hay autorizaciones previas.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "c",
        "Los 7 millones muestran el crédito total del capítulo, no el saldo libre. Como las dos aplicaciones comparten nivel de vinculación, hay que comprobar qué parte sigue disponible y si alcanza los 6 millones de la obra.",
      ),
      pregunta(
        "pregunta-11",
        "Si licita el contrato de construcción del centro de salud. Se adjudica el contrato por 5.800.000 euros. ¿En qué fase de la ejecución del gasto estamos?",
        [
          "Están autorizando el gasto.",
          "Es la fase de la disposición del gasto.",
          "Es la contracción de la obligación.",
          "Es la ordenación del pago.",
        ],
        "b",
        "Adjudicar por 5,8 millones vincula ya a la Administración con un contratista y un importe concretos. Ese compromiso es la disposición del gasto; todavía no acredita que se haya ejecutado la obra.",
      ),
      pregunta(
        "pregunta-12",
        "Si hubiese fiscalización económica contable:",
        [
          "Sería una fiscalización previa.",
          "Sería una fiscalización posterior.",
          "El enunciado no es correcto porque siempre hay dicha fiscalización.",
          "El enunciado no es correcto porque siempre hay dicha fiscalización.",
        ],
        "a",
        "Si el expediente está sujeto a fiscalización de ese compromiso, el control se hace antes de adoptarlo. No debe confundirse con la comprobación posterior de los certificados cuando ya se ha reconocido una obligación.",
      ),
      pregunta(
        "pregunta-13",
        "Comienza la construcción de la obra y se certifican obras por importe de 2 millones. ¿En qué fase de la ejecución del gasto estamos?",
        [
          "Están autorizando el gasto.",
          "Es la fase de la disposición del gasto.",
          "Es la contracción de la obligación.",
          "Es la ordenación del pago.",
        ],
        "c",
        "El certificado acredita que se ha ejecutado obra por 2 millones. Con esa base se puede reconocer la deuda por el trabajo realizado; ni ha de reconocerse todo el contrato de golpe ni el certificado equivale a ordenar el pago.",
      ),
      {
        ...pregunta(
          "pregunta-14",
          "La autorización, la disposición y la contracción de la obligación las ha efectuado el titular de la Consejería de Salud. ¿Entra dentro de sus competencias?",
          [
            "Sí.",
            "No, la autorización corresponde siempre al Gobierno.",
            "No, dichas competencias son siempre del titular del Departamento competente en economía y hacienda.",
            "No, la contracción de la obligación es competencia del titular del Departamento competente en economía y hacienda.",
          ],
          "a",
          "Como regla general, la persona titular de Salud gestiona estas tres fases del gasto en su departamento. La autorización, sin embargo, puede estar reservada al Consejo de Gobierno por la naturaleza o cuantía de la operación: aquí la obra se presupuestó en 6 millones.",
        ),
        notaRevision: {
          tipo: "discrepancia-teorica",
          titulo: "Pregunta 14: el importe obliga a comprobar quién autoriza el gasto",
          texto:
            "La plantilla marca A como regla general. Para un contrato ordinario de 6 millones con cargo a los presupuestos vascos de 2026, la autorización corresponde al Consejo de Gobierno, porque supera el umbral de 5 millones (arts. 38 y 39 de la ley presupuestaria). Eso no traslada al Consejo las otras dos fases.",
        },
      },
      pregunta(
        "pregunta-15",
        "Se da una orden de pago contra la tesorería para el abono de los 2 millones de los certificados de obra. ¿Quién da esa orden de pago?",
        [
          "El Gobierno Vasco.",
          "El titular del Departamento de Salud.",
          "El titular del Departamento competente en economía y hacienda.",
          "Ninguna de las respuestas anteriores es correcta.",
        ],
        "c",
        "Salud acredita la obra y reconoce el importe que se debe; dar la orden a Tesorería es una función distinta. En el régimen presupuestario autonómico, la ordenación corresponde al ámbito del departamento competente en finanzas, no al departamento que ejecuta la obra.",
      ),
    ],
  },
];

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-gastos-presupuestarios",
  numero: 12,
  titulo: "Supuesto práctico 12. Gastos presupuestarios",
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
    archivo: "supuesto-practico-gastos-presupuestarios.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-12/supuesto-practico-gastos-presupuestarios.pdf",
    paginas: 5,
  },
  casos,
});

export default casoPractico;
