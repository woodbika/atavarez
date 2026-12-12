import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const caso = {
  id: "empleo-publico-caso-21",
  numero: 1,
  titulo: "Empleo público: interinidad, servicios especiales y reingreso (original n.º 21)",
  supuesto:
    "Mediante Resolución del Concejal Delegado de Función Pública de 10 de enero de 2023, Xabier M. J. fue nombrado funcionario de carrera del Ayuntamiento de Vitoria-Gasteiz, tras superar el correspondiente proceso selectivo para el acceso a una plaza de Técnico de Gestión (Subgrupo A2, Escala de Administración General), tomando posesión de su puesto el día 1 de febrero de 2023, con destino en el Departamento de Función Pública. Previamente había prestado servicios, durante 2 años y 10 meses, en la Subdelegación del Gobierno de Álava, como funcionario interino en un puesto del subgrupo A2.\n\nEl 12 de marzo de 2024, la Presidencia del Congreso de los Diputados, a propuesta de un grupo parlamentario del Congreso, nombra a Xabier M. J. asesor de comunicación de ese grupo parlamentario. Su cese se produce el 25 de marzo de 2026, sin haberse disuelto las cámaras ni finalizado la legislatura, finalizando así su etapa de asesor. Ante esta circunstancia, Xabier solicita el reingreso al servicio activo en el Ayuntamiento de Vitoria- Gasteiz.\n\nXabier reingresa al servicio activo en el Ayuntamiento y como consecuencia de unas actuaciones en su trabajo susceptibles de constituir una falta disciplinaria, se le tramita un expediente disciplinario. Dado que es necesario proteger el interés público, se decide que, durante la tramitación del expediente disciplinario, tendrá una suspensión provisional de funciones.",
  preguntas: [
    pregunta(
      "pregunta-01",
      "Durante el tiempo que presto servicios como funcionario interino, su nombramiento se produjo para cubrir una plaza vacante, al no ser posible su cobertura por funcionario de carrera ¿cuál de las siguientes afirmaciones es correcta conforme al artículo 10 del Real Decreto Legislativo 5/2015, de 30 de octubre, por et que se aprueba el texto refundido de la Ley del Estatuto Básico del Empleado Público?",
      [
        "El nombramiento como funcionario interino no podría superar los dos años, por lo que su permanencia durante 2 años y 10 meses fue contraria a Derecho.",
        "El nombramiento como funcionario interino para cubrir una plaza vacante podía mantenerse hasta un máximo de tres años, en los términos previstos en el artículo 10.4 del Real Decreto Legislativo 5/2015, de 30 de octubre, por el que se aprueba el texto refundido de la Ley del Estatuto Básico del Empleado Público, por lo que la duración de 2 años y 10 meses no supera, por sí sola, dicho límite.",
        "Al haber permanecido más de 2 años como interino, adquirió automáticamente la condición de funcionario de carrera del subgrupo A2.",
        "La duración máxima de tres años únicamente resulta aplicable a los funcionarios interinos nombrados para la ejecución de programas de carácter temporal, pero no a los nombrados para cubrir plazas vacantes.",
      ],
      "b",
      "Dos años y diez meses quedan por debajo de tres años. Esa es la comparación que pide el ejercicio para una interinidad por vacante según la regla citada; la duración, por sí sola, no demuestra que el nombramiento cumpliera todos los demás requisitos.",
    ),
    pregunta(
      "pregunta-02",
      "Durante el tiempo que desempeñó el puesto como funcionario interino, se publicó la convocatoria correspondiente para su cobertura definitiva. Finalmente, la plaza fue adjudicada a un funcionario de carrera que tomó posesión de ella, ¿cuál de las siguientes circunstancias determina la finalización de la relación de interinidad conforme al artículo 10 del TREBEP?",
      [
        "La mera publicación de la convocatoria para cubrir la plaza.",
        "El transcurso de dos años desde el nombramiento del funcionario interino.",
        "La cobertura reglada del puesto por personal funcionario de carrera a través de cualquiera de los procedimientos legalmente establecidos.",
        "Ninguna de las anteriores.",
      ],
      "c",
      "Publicar la convocatoria anuncia que la plaza puede cubrirse, pero aún no la cubre. Lo que pone fin a esa interinidad por esta causa es que pase a ocuparla personal funcionario de carrera por el procedimiento legal.",
    ),
    pregunta(
      "pregunta-03",
      "Durante el desempeño de su puesto como funcionario de carrera observa que en su unidad también trabajan funcionarios interinos, personal laboral y personal eventual. Conforme a lo dispuesto en los artículos 9 a 12 del Real Decreto Legislativo 512015 de 30 de octubre por el que se aprueba el texto refundido de la Ley del Estatuto Básico del Empleado Público:",
      [
        "Xabier mantiene una relación contractual indefinida; el interino, una relación estatutaria temporal; y el eventual, una relación laboral de confianza.",
        "Xabier está vinculado al Ayuntamiento de Vitoria-Gasteiz por una relación estatutaria regulada por el Derecho Administrativo; el interino es nombrado temporalmente en los supuestos legalmente previstos; y el eventual sólo realiza funciones de confianza o asesoramiento especial.",
        "Xabier y el interino tienen una relación estatutaria permanente, superado o no un proceso selectivo; y el eventual realiza funciones entre otras.",
        "Xabier mantiene una relación estatutaria permanente; el interino tiene una relación laboral temporal; y el personal laboral se vincula mediante nombramiento administrativo.",
      ],
      "b",
      "Xabier está vinculado por un nombramiento de carrera, no por un contrato de trabajo. El interino también es nombrado, pero con carácter temporal; el eventual se dedica a la confianza o al asesoramiento especial.",
    ),
    pregunta(
      "pregunta-04",
      "¿Según el artículo 138 de la Ley de Empleo Público Vasco, en qué situación administrativa debe declarar el Ayuntamiento de Vitoria-Gasteiz a Xabier, previa petición suya, cuando es designado asesor del grupo parlamentario del Congreso de los Diputados?",
      [
        "En excedencia voluntaria con reserva de puesto y destino.",
        "En servicio en otras administraciones públicas.",
        "En servicios especiales.",
        "En excedencia voluntaria por interés particular.",
      ],
      "c",
      "Xabier deja temporalmente su destino municipal para asesorar a un grupo del Congreso. Ese nombramiento está previsto en el artículo 138.1.n de la Ley de Empleo Público Vasco como causa de servicios especiales; al producirse fuera del Ayuntamiento, se acredita al pedir que se declare la situación.",
    ),
    pregunta(
      "pregunta-05",
      "¿Según el artículo 138 de la Ley de Empleo Público Vasco, qué plazo tiene Xabier para solicitar el reingreso al servicio activo?",
      [
        "30 días naturales desde la fecha del cese como asesor.",
        "Un mes desde la fecha del cese como asesor.",
        "30 días hábiles desde la fecha del cese como asesor.",
        "No hay plazo establecido en ese artículo para solicitar el reingreso.",
      ],
      "a",
      "Al cesar como asesor, Xabier tiene treinta días naturales para pedir volver al servicio activo. Para contarlos se incluyen los fines de semana y festivos.",
    ),
    pregunta(
      "pregunta-06",
      "En el caso de que Xabier no solicitara el reingreso al servicio activo dentro del plazo legalmente establecido una vez finalizada la situación administrativa en la que se encontraba. Seleccione el enunciado FALSO:",
      [
        "Xabier será declarado en situación administrativa de excedencia voluntaria por interés particular.",
        "Deberá permanecer en la situación administrativa indicada en la respuesta a) un mínimo de dos años continuados en dicha situación.",
        "Xabier será declarado en situación administrativa de excedencia voluntaria incentivada.",
        "La declaración en la situación administrativa que corresponda se realizará de oficio.",
      ],
      "c",
      "La pregunta pide lo falso: si Xabier deja pasar el plazo, la excedencia es por interés particular, no incentivada. La incentivada responde a medidas de ordenación de personal, no a perder el plazo de reingreso.",
    ),
    {
      ...pregunta(
        "pregunta-07",
        "¿Una vez formulada su solicitud de reingreso, en qué puesto debe reingresar al Ayuntamiento de Vitoria-Gasteiz?",
        [
          "En cualquier puesto de la misma escala, subescala, clase y categoría, de cualquier Departamento municipal.",
          "En un puesto del subgrupo A2 que el Ayuntamiento le atribuya en adscripción provisional.",
          "En el puesto de la persona funcionaria interina Técnico de Gestión de peor derecho que se encuentre en servicio activo en ese momento.",
          "En el mismo puesto que tenia en el Ayuntamiento antes de su designación como Asesor al tener la reserva del mismo.",
        ],
        "d",
        "Si Xabier tenía reservado el puesto, volver equivale a reincorporarse a ese destino, no a escoger otra vacante. La duda es si el primer puesto que obtuvo al ingresar en el Ayuntamiento reúne el requisito de reserva de ese artículo.",
      ),
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Pregunta 7: la reserva del mismo puesto no está acreditada",
        texto:
          "La D da por supuesto que Xabier tenía reserva. El artículo 138.5 menciona el puesto obtenido por concurso; el relato solo dice que tomó posesión tras el proceso de acceso. La garantía de reingreso no demuestra por sí sola la reserva de ese destino.",
      },
    },
    pregunta(
      "pregunta-08",
      "Solicitado el reingreso por Xabier al Ayuntamiento de Vitoria-Gasteiz, ¿en qué situación administrativa se encuentra en el periodo transcurrido desde su cese como asesor y el reingreso efectivo al servicio activo en el Ayuntamiento de Vitoria-Gasteiz?",
      [
        "Expectativa de destino.",
        "Excedencia forzosa temporal.",
        "Servicios especiales.",
        "En ninguna de las anteriores.",
      ],
      "c",
      "Dejar de asesorar y reincorporarse al Ayuntamiento son dos hechos distintos. Si ha solicitado el reingreso, Xabier sigue en servicios especiales hasta que vuelva efectivamente al servicio activo.",
    ),
    pregunta(
      "pregunta-09",
      "¿Qué órgano es el encargado de declarar una suspensión provisional de funciones durante la tramitación de un expediente disciplinario, según el artículo 154 de la Ley de Empleo Público Vasco?",
      [
        "El órgano competente para resolver el expediente disciplinario.",
        "El órgano competente para ordenar la incoación del expediente disciplinario.",
        "El órgano superior jerárquico del empleado público afectado por el expediente.",
        "El Instructor del expediente disciplinario.",
      ],
      "b",
      "En el expediente de Xabier, la medida provisional corresponde al órgano que puede ordenar que se abra el expediente. No hay que esperar al órgano que dictará la decisión final.",
    ),
    pregunta(
      "pregunta-10",
      "Según el artículo 154 de la Ley 1112022, de 1 de diciembre, de Empleo Público Vasco, respecto de la suspensión provisional de funciones:",
      [
        "La suspensión provisional implica la pérdida de las retribuciones básicas durante todo el tiempo que permanezca vigente.",
        "La suspensión provisional del personal funcionario sometido a un procedimiento judicial, será declarada por el juez que instruye el expediente judicial.",
        "El tiempo de suspensión provisional del personal funcionario sometido a procedimiento judicial podrá prolongarse durante toda la tramitación de la causa penal.",
        "La suspensión provisional tendrá, en todo caso, una duración máxima de tres meses, sin posibilidad de prórroga.",
      ],
      "c",
      "En la vía judicial la suspensión puede durar mientras se tramita la causa penal. Eso no significa que deba mantenerse siempre hasta el final ni que se apliquen sin más los plazos del expediente disciplinario.",
    ),
    pregunta(
      "pregunta-11",
      "Por otra parte, una amiga de Xavier, María, es funcionaria de carrera con una antigüedad de 8 años en la Administración General del Estado. Tras varios años de experiencia, conocimientos adquiridos y con una evaluación positiva de su desempeño, su Administración reconoce su progresión profesional mediante el acceso a un grado superior dentro del sistema de carrera establecido. María, sin embargo, se mantiene en el mismo Grupo y Subgrupo profesional y no accede a un puesto de trabajo diferente, aunque el reconocimiento de su progresión tiene efectos profesionales y retributivos. De acuerdo con los artículos 16 y 17 del TREBEP:",
      [
        "Se trata de carrera vertical, porque la progresión profesional implica un nivel superior y tiene efectos retributivos.",
        "Se trata de promoción interna vertical, porque María ha progresado profesionalmente dentro de su Administración.",
        "Se trata de carrera horizontal, porque María progresa profesionalmente sin necesidad de cambiar de puesto de trabajo.",
        "Se trata de promoción interna horizontal, porque María mantiene el mismo subgrupo de clasificación D profesional.",
      ],
      "c",
      "María progresa y mejora su posición profesional sin cambiar de puesto. «Horizontal» describe justo eso: avanzar dentro del puesto, aunque el reconocimiento tenga efectos en la nómina.",
    ),
    pregunta(
      "pregunta-12",
      "Finalmente, Alberto, es un funcionario de carrera del Ayuntamiento de Vitoria-Gasteiz y compañero de Xabier. Tras participar en un proceso selectivo para el acceso a una plaza de lnspector de Hacienda por el Turno Libre en la Diputación Foral de Álava, y no obtener plaza, le ofrecen un nombramiento como funcionario interino en esa administración. Desea aceptar ese nombramiento y solicita información sobre la situación administrativa en la que quedaría en el Ayuntamiento de Vitoria-Gasteiz:",
      [
        "Alberto será declarado en situación de servicio en otra administración pública.",
        "Alberto será declarado en situación de excedencia forzosa en su puesto de origen, al haber pasado a desempeñar otro puesto como funcionario interino.",
        "Alberto será declarado en situación de excedencia voluntaria para prestar servicios en el sector público respecto de su puesto de origen, en los términos previstos legalmente.",
        "Alberto pasará a una situación de excedencia voluntaria por interés particular, al ser el nuevo nombramiento de funcionario interino.",
      ],
      "c",
      "Alberto conservaría su condición de funcionario de carrera en el Ayuntamiento y ocuparía, si acepta, otro puesto como interino. Si no tiene compatibilidad ni encaja en otra situación preferente, la figura prevista en origen es la excedencia para prestar servicios en el sector público.",
    ),
  ],
};

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-empleo-publico-caso-21",
  numero: 8,
  titulo: "Supuesto práctico 8. Empleo público: interinidad, servicios especiales y reingreso (original n.º 21)",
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
    archivo: "supuesto-practico-empleo-publico-caso-21.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-08/supuesto-practico-empleo-publico-caso-21.pdf",
    paginas: 6,
  },
  casos: [caso],
});

export default casoPractico;
