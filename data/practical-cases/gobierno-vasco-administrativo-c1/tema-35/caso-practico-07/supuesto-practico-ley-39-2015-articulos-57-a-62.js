import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "ley-39-2015-articulos-57-a-62",
  numero: 1,
  articulos: [57, 58, 59, 60, 61, 62],
  titulo: "Acumulación e iniciación de oficio (original n.º 14)",
  supuesto:
    "Los ejercicios enlazan situaciones de acumulación, orden de un superior, petición razonada y denuncia. Lee cada pregunta junto a los hechos a los que remite.",
  preguntas: [
    pregunta(
      "pregunta-01",
      "Un contribuyente tenía pendiente el pago del IBI del ejercicio 2019. La niega dicha deuda tributaria señalando que el vendió el inmueble vinculado a ese impuesto y que por tanto no tiene ninguna obligación tributaria con el Ayuntamiento. Debido al impago de dicho impuesto se le impone una sanción económica. Finalmente, el contribuyente decide interponer recursos con la deuda tributaria y la sanción económica:",
      [
        "El órgano administrativo decide acumular ambos recursos ya que guardan íntima conexión.",
        "El órgano administrativo decide acumular porque ambos recursos guardan identidad sustancial.",
        "Es una opción que no tiene respaldo legal.",
      ],
      "a",
      "La sanción tiene su origen en el impago del mismo IBI que discute el contribuyente. Hay una conexión clara para tramitar juntos ambos recursos, siempre que corresponda al mismo órgano tramitarlos y resolverlos.",
    ),
    pregunta(
      "pregunta-02",
      "Finalmente se procede a la acumulación de ambos recursos:",
      [
        "El contribuyente recurre dicha acumulación porque le genera indefensión.",
        "El contribuyente solo puede recurrir dicha acumulación si alega que el órgano quien debe tramitar y resolver el procedimiento tienen que ser el mismo y que dicha premisa no se ha cumplido.",
        "El contribuyente no puede recurrir dicha acumulación.",
      ],
      "c",
      "Si se acumulan ambos recursos, el acuerdo de acumulación no se impugna por separado. Eso no impide discutir en el recurso contra la decisión final un defecto que haya afectado de verdad a la defensa.",
    ),
    pregunta(
      "pregunta-03",
      "La Unidad de sanciones de tráfico adscrita al Servicio de Recaudación dicta acuerdo de iniciación del procedimiento sancionador teniendo conocimiento de la comisión de la infracción a través de un agente de la autoridad:",
      [
        "Es un procedimiento iniciado de oficio a propia iniciativa.",
        "Es un procedimiento iniciado de oficio por denuncia.",
        "Es un procedimiento iniciado de oficio por orden de superior.",
      ],
      "b",
      "El agente pone los hechos en conocimiento de la unidad y esta decide abrir el expediente. La denuncia es el origen de la información; el expediente sancionador, aun así, se inicia de oficio.",
    ),
    pregunta(
      "pregunta-04",
      "Un ciudadano causa desórdenes en la calle Dato obstaculizando la vía pública con mobiliario urbano ocasionando una alteración grave de la seguridad ciudadana. La Consejera de Seguridad del Gobierno Vasco da orden a la Dirección da orden a la Viceconsejería de Seguridad de incoar un procedimiento sancionador contra dicho ciudadano:",
      [
        "Se tiene que señalar en dicha orden quien es ese ciudadano y la conducta que ha llevado a cabo y su tipificación.",
        "Se tiene que señalar en dicha orden el lugar, la fecha, fechas o período de tiempo continuado en que los hechos se produjeron.",
        "Ambas respuestas son correctas.",
      ],
      "c",
      "La orden debe dar a quien instruya datos para identificar qué ocurrió: quién pudo hacerlo, qué conducta se le atribuye y dónde y cuándo sucedió. Se concretan en la medida en que se conozcan al dictar la orden.",
    ),
    pregunta(
      "pregunta-05",
      "Si la petición la hubiese realizado la Viceconsejería de Administración y Servicios:",
      [
        "Debería razonarse dicha petición y el contenido sería igual que si se trata de una orden.",
        "No puede haber una petición para la incoación de un procedimiento sancionador.",
        "Debería razonarse dicha petición, por lo tanto, no requiere el mismo contenido que la orden.",
      ],
      "a",
      "Cuando otro órgano pide razonadamente abrir un expediente sancionador, aporta los mismos datos básicos sobre la infracción que una orden superior. La diferencia es que los aporta para justificar una petición, no para ordenar a un subordinado que actúe.",
    ),
    pregunta(
      "pregunta-06",
      "En el caso anterior, la Viceconsejería de Seguridad no ha iniciado el procedimiento sancionador:",
      [
        "Eso no es posible, ya que la petición vincula y debe iniciar el procedimiento.",
        "Eso es posible, pero debe motivar la decisión de no iniciar el procedimiento.",
        "Eso es posible y no tiene por qué formular los motivos por los que no ha iniciado el procedimiento.",
      ],
      "b",
      "La Viceconsejería de Seguridad puede decidir que no hay base para abrir el procedimiento. Eso sí, tiene que explicar al órgano que lo pidió por qué no va a iniciarlo.",
    ),
    {
      ...pregunta(
        "pregunta-07",
        "Supongamos que lo que ha sufrido ese ciudadano ha sido un daño derivado de una intervención de la policía autónoma vasca. De cara a ese procedimiento de responsabilidad patrimonial:",
        [
          "Cabe iniciarse de oficio por orden de superior.",
          "Cabe iniciarse de oficio por petición razonada de otro órgano.",
          "Solo cabe iniciarse a instancia de parte.",
        ],
        "b",
        "Otro órgano puede pedir que se inicie de oficio si tiene datos de la lesión, de cómo se produjo y de la intervención policial que pudo causarla. De hecho, la ley concreta qué debe aportar esa petición en responsabilidad patrimonial.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 7: la pregunta admite más de una vía de iniciación",
        texto:
          "La B está expresamente prevista para responsabilidad patrimonial. Tal como se pregunta si «cabe» iniciar de oficio, la regla general tampoco descarta la orden de un superior competente; no se explica por qué solo debería valer B.",
      },
    },
    pregunta(
      "pregunta-08",
      "Un vecino del Municipio de Vitoria-Gasteiz denuncia al bar que tiene debajo de su casa por no cumplir con la hora de cierre. Quiere no solo que cese dicho comportamiento, sino que además le abran un expediente sancionador:",
      [
        "Dicha denuncia será anónima para proteger al denunciante.",
        "Dicha denuncia debe recoger la fecha de la comisión de la infracción y la identificación de los dueños del Bar, si es posible esto último.",
        "La no iniciación del procedimiento deberá ser motivada y se le notificará la decisión de si se inicia o no el procedimiento.",
      ],
      "b",
      "La denuncia debe describir los hechos e indicar cuándo ocurrieron y, si se puede, quién es responsable. Aquí lo útil es concretar qué día cerró tarde el bar y quién lo explota.",
    ),
    {
      ...pregunta(
        "pregunta-09",
        "Tres socios de una Asesoría Fiscal no declaran una lonja que han adquirido a nombre de aquella para evitar el pago de impuestos, entre ellos, el IBI al Ayuntamiento. Uno de los socios decide denunciar dicha infracción a la Hacienda Municipal, siendo consciente esta de ese hecho gracias a la denuncia:",
        [
          "Ese socio quedaría exento de la sanción, pero debería pagar la parte de los tributos que no han abonado.",
          "Ese socio quedaría exento de la sanción y de la parte de los tributos que le correspondan.",
          "A ese socio se le minoraría la sanción y la parte de los tributos que le correspondan.",
        ],
        "a",
        "Denunciar una infracción en la que se participó puede afectar a la sanción, pero no borra el tributo que se debía. Además, enterar a Hacienda de los hechos no basta por sí solo para asegurar la exención.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 9: no consta que proceda eximir al socio de la sanción",
        texto:
          "La A da por hecha la exención. Aparte de comprobar qué régimen tributario se aplica, faltan datos sobre el valor y orden de la prueba, el cese de la participación, la conservación de pruebas y la reparación del perjuicio.",
      },
    },
    pregunta(
      "pregunta-10",
      "Si un ciudadano presenta una denuncia contra el bar que hemos señalado antes:",
      [
        "Adquiere con ello la condición de interesado.",
        "No tiene por qué adquirir la condición de interesado.",
        "En ningún caso adquiere la condición de interesado.",
      ],
      "b",
      "Denunciar el horario del bar no convierte automáticamente al vecino en parte del expediente sancionador. Puede llegar a ser interesado si acredita por separado que la decisión afecta a un derecho o interés legítimo suyo.",
    ),
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-ley-39-2015-articulos-57-a-62",
  numero: 7,
  titulo: "Supuesto práctico 7. Acumulación e iniciación de oficio (original n.º 14)",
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
    archivo: "supuesto-practico-ley-39-2015-articulos-57-a-62.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-07/supuesto-practico-ley-39-2015-articulos-57-a-62.pdf",
    paginas: 4,
  },
  casos: [caso],
});

export default casoPractico;
