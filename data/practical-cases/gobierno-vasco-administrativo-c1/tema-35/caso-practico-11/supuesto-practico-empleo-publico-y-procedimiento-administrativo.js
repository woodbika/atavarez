import {
  buildPracticalCase,
  practicalQuestion as pregunta,
} from "../../../practical-case-builder.js";

const casos = [
  {
    id: "empleo-publico",
    numero: 1,
    titulo: "Selección y situaciones administrativas",
    supuesto:
      "María M. participa en un proceso selectivo convocado por la Diputación Foral de Álava, para el acceso a la condición de funcionaria de carrera en la escala de administración especial, subescala técnica, económicas/empresariales, por el sistema de concurso-oposición.\n\nLas bases de la convocatoria prevén una puntuación máxima alcanzable de 20 puntos para la fase de oposición y de 8,25 puntos para la fase de concurso.\n\nPublicada con la lista definitiva de admitidos la composición del tribunal de la convocatoria, María M. comprueba que forma parte del Tribunal D. José J, cuñado de otra persona aspirante que concurre en el mismo proceso selectivo.\n\nFinalizado el proceso selectivo y superado el periodo de prácticas, Dña. María M. es nombrada funcionaria de carrera. Se le reconocen como servicios prestados en otras administraciones 9 años.\n\nTres años después participa en un concurso de traslados en el que se prevé para la cobertura de algunos puestos en los que está interesada, y como una fase más del proceso selectivo, la realización de una entrevista conductual estructurada.\n\nCelebradas elecciones municipales Pedro P. funcionario de carrera de la Diputación Foral de Álava, perteneciente a la escala de administración general, subescala administrativa, en la que lleva prestando sus servicios durante los últimos 8 años, es nombrado concejal, con carácter retribuido y dedicación exclusiva, en el Ayuntamiento de VG.\n\nAños después al haber sido propuesto para su nombramiento como presidente de una Mutualidad de Funcionarios, con alta en la Seguridad Social en el Grupo de Cotización 1 como Gerente en razón a su retribución, Pedro P. solicita la compatibilidad para poder desempeñar dicho cargo.\n\nEn un momento posterior se produce una reestructuración en la Administración que le supone a Pedro P. que se suprime su puesto de trabajo y no es posible concederle otro destino.\n\nPosteriormente, ya reingresado, producido el fallecimiento de su suegra, en una localidad situada a 150 kilómetros de su residencia, Pedro P. solicita un permiso.\n\nPedro P. necesita cuidar a una hija por razón de padecer la misma una enfermedad muy grave, lo cual acredita debidamente, planteando si pudiera tener algún permiso por la citada causa.\n\nTiempo después, habiendo permanecido en Incapacidad Temporal durante un periodo de tiempo prolongado Pedro P. se jubila por el reconocimiento por el Instituto Nacional de la Seguridad Social de una pensión de incapacidad permanente total para su profesión u oficio, teniendo en ese momento 53 años.\n\nTres años después del reconocimiento de la Incapacidad Permanente el Instituto Nacional de la Seguridad Social revisa el mismo estimando que no tiene derecho a la pensión por mejoría en su estado físico que ya no le impide realizar ningún tipo de trabajo.",
    preguntas: [
      pregunta(
        "pregunta-01",
        "¿ES CORRECTO EL PORCENTAJE DE VALORACIÓN QUE ESTABLECEN LAS BASES EN LA FASE DE CONCURSO EN LA CONVOCATORIA EN LA QUE PARTICIPA MARÍA M.?",
        [
          "No, ya que supera el 40 por ciento que prevé como máximo la normativa de aplicación.",
          "Sí, ya que no existe un porcentaje que la normativa determine como de obligado cumplimiento.",
          "Sí, ya que no supera el 45 por ciento que la normativa exige como de obligado cumplimiento.",
          "No, ya que supera el 30 por ciento que prevé como máximo la normativa de aplicación.",
        ],
        "c",
        "Los 8,25 puntos de méritos representan el 41,25 % de los 20 que se pueden obtener en la oposición. El límite es el 45 % de la oposición, es decir, 9 puntos en este caso: las bases no lo rebasan.",
      ),
      pregunta(
        "pregunta-02",
        "¿PUEDE RECUSAR DÑA. MARIA M. AD JOSÉ J. COMO MIEMBRO DEL TRIBUNAL CALIFICADOR?",
        [
          "Sí, porqué cualquier tipo de parentesco de un miembro del Tribunal con una persona participante en la convocatoria debe obligarle a abstenerse de participar en el mismo y puede ser recusado.",
          "No, ya que en los procesos selectivos solo puede recusarse a padres, hijos y hermanos.",
          "No, porque solo cabe la recusación cuando el grado de parentesco alcance al primer grado de afinidad.",
          "Sí porque el grado de parentesco por afinidad del miembro del Tribunal D. José J. determina su obligación de abstenerse y no participar en el Tribunal, pudiendo por tanto ser recusado.",
        ],
        "d",
        "Un cuñado está en segundo grado de afinidad, dentro del límite previsto para la abstención. Como el familiar participa en el proceso, el vocal debe apartarse y María puede recusarlo si no lo hace (arts. 23 y 24 de la Ley 40/2015).",
      ),
      pregunta(
        "pregunta-03",
        "¿TIENE VALIDEZ LA INCLUSIÓN DE UNA ENTREVISTA EN UN PROCEDIMIENTO DE PROVISIÓN COMO EL CONCURSO DE TRASLADOS?",
        [
          "No, ya que solo está previsto cuando la provisión se efectúa por el sistema de libre designación.",
          "No, ya que no garantiza la objetividad del procedimiento.",
          "Sí, ya que, en atención a la naturaleza de los puestos a proveer, la correspondiente convocatoria podrá establecer la realización de entrevistas personales.",
          "Sí cabe la inclusión de una entrevista, si así lo decide por mayoría la comisión de valoración prevista en la convocatoria del concurso de traslados.",
        ],
        "c",
        "El concurso ya anuncia la entrevista estructurada para puestos que lo justifican por sus funciones. Eso permite usarla como instrumento de valoración; la comisión no podría añadirla por su cuenta una vez iniciado el concurso.",
      ),
      pregunta(
        "pregunta-04",
        "¿QUÉ SITUACIÓN ADMINISTRATIVA CORRESPONDE UNA VEZ QUE PEDRO P. LO SOLICITA EN VIRTUD DE SU NOMBRAMIENTO COMO CONCEJAL DEL AYUNTAMIENTO DE VG?",
        [
          "Excedencia forzosa.",
          "Servicios especiales.",
          "Servicio en otras administraciones públicas.",
          "Expectativa de destino.",
        ],
        "b",
        "Pedro va a ejercer un cargo electivo municipal con sueldo y dedicación exclusiva. Ese cambio encaja en servicios especiales: no es un traslado como funcionario de la Diputación al Ayuntamiento.",
      ),
      pregunta(
        "pregunta-05",
        "UNA VEZ QUE DEJA DE SER CONCEJAL DEL AYUNTAMIENTO DE VG, SOLICITA EL REINGRESO DOS MESES DESPUÉS. ¿QUÉ EFECTO TIENE DICHA SOLICITUD?",
        [
          "Tiene derecho a reingresar a una vacante propia de su cuerpo o escala.",
          "Tiene derecho a reingresar al puesto que tenía reservado.",
          "Pasaría a la situación de expectativa de destino.",
          "Pasaría a la situación administrativa de excedencia por interés particular.",
        ],
        "d",
        "Pedro dejó pasar los 30 días naturales que tenía para pedir volver al servicio activo. Solicitarlo dos meses después no conserva el derecho a reincorporarse por esta vía: procede declararlo de oficio en excedencia voluntaria por interés particular.",
      ),
      {
        ...pregunta(
          "pregunta-06",
          "¿EN QUÉ SENTIDO DEBE RESOLVERSE LA SOLICITUD DE COMPATIBILIDAD FORMULADA POR PEDRO P.?",
          [
            "Debe desestimarse ya que el cargo es retribuido.",
            "Debe desestimarse por deber ser dado de alta en el grupo 1 de cotización.",
            "Debe estimarse ya que quedan exceptuadas del régimen de incompatibilidades el ejercicio del cargo de Presidente, Vocal o miembro de Juntas rectoras de Mutualidades o Patronatos de Funcionarios.",
            "Debe estimarse por tratarse de una actividad relacionada con la función pública.",
          ],
          "a",
          "El dato que descarta la excepción es que Pedro cobraría por el cargo. La presidencia de una mutualidad de funcionarios solo queda fuera del régimen de incompatibilidades si no es retribuida (art. 19.e de la Ley 53/1984); el grupo de cotización no es lo que marca la diferencia. Al ser retribuido, habría que examinar también el régimen ordinario antes de decidir si cabe autorizarlo.",
        ),
        notaRevision: {
          tipo: "discrepancia-teorica",
          titulo: "Pregunta 6: que el cargo sea retribuido excluye la excepción, pero no resuelve por sí solo la solicitud",
          texto:
            "La A da por hecha la denegación. El artículo 19.e solo dice cuándo no se aplica el régimen de incompatibilidades; para resolver una solicitud concreta por un cargo retribuido, harían falta datos como la naturaleza de la mutualidad, las retribuciones, el horario y las limitaciones aplicables al puesto público.",
        },
      },
      pregunta(
        "pregunta-07",
        "¿CUÁL ES LA SITUACIÓN ADMINISTRATIVA QUE LE CORRESPONDE CUANDO SE SUPRIME EL PUESTO QUE OCUPA PEDRO P?",
        [
          "Suspensión transitoria.",
          "Excedencia temporal.",
          "Expectativa de destino.",
          "Excedencia forzosa.",
        ],
        "d",
        "La supresión del puesto, por sí sola, no decide la situación. La pista es que tampoco se le puede asignar otro destino: si procedía una adscripción provisional pero no hay una vacante adecuada, el supuesto encaja en la excedencia forzosa del artículo 151.1.a de la Ley de Empleo Público Vasco.",
      ),
    ],
  },
  {
    id: "reclamacion-patrimonial",
    numero: 2,
    titulo: "Reclamación por los daños en carretera",
    supuesto:
      "Miren circula el 1 de septiembre de 2017 por una carretera del Territorio Histórico de Álava y sufre un accidente debido, a su juicio, a la existencia de una mancha de aceite en la calzada.\n\nCon fecha de 20 de agosto de 2018 su representante presenta en el registro de las juntas generales de Álava una reclamación dirigida a la Diputación Foral de Álava por los daños sufridos en su vehículo, valorados en 3.000 euros. Con posterioridad, el 5 de septiembre de 2018, su representante presenta la reclamación en el registro general de la Diputación Foral de Álava.\n\nUna vez recibida reclamación por el Departamento de Carreteras se observa que su representante no acredita la representación, por lo que el 1 de octubre de 2018 se le requiere a través del portal de notificaciones electrónicas existente en la Diputación Foral la subsanación de la acreditación de la representación.\n\nSu representante aporta el 15 de octubre de 2018 la documentación requerida a través del registro electrónico de la sede electrónica de la Diputación Foral.\n\nEl 1 de marzo de 2019 la Diputación resuelve desestimando la solicitud, siendo notificada el 10 de marzo.",
    preguntas: [
      pregunta(
        "pregunta-08",
        "¿PODÍA PRESENTAR LA RECLAMACIÓN EN EL REGISTRO DE LAS JUNTAS GENERALES DE ÁLAVA?",
        [
          "Sí, ya que las juntas generales de Álava son una entidad pública del Territorio Histórico de Álava.",
          "Sí, ya que las juntas generales de Álava controlan a la diputación foral de Álava.",
          "No, ya que las juntas generales no se encuentran entre los lugares o registros en que cabe presentar documentos dirigidos a las Administraciones.",
          "Sí, ya que las administraciones públicas están obligadas a colaborar entre sí.",
        ],
        "c",
        "Las Juntas Generales y la Diputación son órganos distintos. Ni pertenecer al mismo territorio ni ejercer control sobre la Diputación convierte el registro de las Juntas en un canal general para dirigirle una reclamación. El caso no indica que ese registro estuviera habilitado para ello.",
      ),
      pregunta(
        "pregunta-09",
        "¿PRESENTÓ EN PLAZO LA RECLAMACIÓN EN EL REGISTRO GENERAL DE LA DIPUTACIÓN FORAL DE ÁLAVA?",
        [
          "No, porque han transcurrido más de seis meses desde el accidente.",
          "No, porque ha transcurrido más de un año desde el accidente.",
          "Sí, porque los daños son inferiores a 5.000 euros.",
          "Sí, porque se trata exclusivamente de daños materiales del vehículo.",
        ],
        "b",
        "El vehículo sufrió los daños el 1 de septiembre de 2017 y la reclamación llegó al registro de la Diputación el 5 de septiembre de 2018. El plazo era de un año (art. 67.1 de la Ley 39/2015); la segunda presentación queda fuera incluso contando el siguiente día hábil si el vencimiento era inhábil.",
      ),
      pregunta(
        "pregunta-10",
        "¿CABÍA EL REQUERIMIENTO DE LA SUBSANACIÓN DE LA FALTA DE ACREDITACIÓN DE LA REPRESENTACIÓN A TRAVÉS DEL PORTAL DE NOTIFICACIONES ELECTRÓNICAS DE LA DIPUTACIÓN FORAL?",
        [
          "Sí, porque las notificaciones electrónicas son obligatorias para todas las personas a partir de la entrada en vigor de la Ley 39/2015.",
          "No, porque las notificaciones electrónicas no son obligatorias para las personas físicas.",
          "Sí, porque las notificaciones deben ser puestas a disposición del interesado en la sede electrónica de la Diputación Foral para que pueda acceder al contenido de las mismas de forma voluntaria.",
          "No, porque las notificaciones electrónicas serán obligatorias para todas las personas a partir del 2 de octubre de 2020.",
        ],
        "c",
        "Era posible ofrecer el requerimiento en la sede electrónica para que el representante lo abriera voluntariamente. Eso no es lo mismo que imponerle esa vía: si no estaba obligado ni la había elegido y no accedía, la mera puesta a disposición no sustituía la notificación por el medio que correspondiera.",
      ),
      pregunta(
        "pregunta-11",
        "¿ERA POSIBLE LA PRESENTACIÓN DE LA DOCUMENTACIÓN REQUERIDA A TRAVÉS DE LOS REGISTROS PRESENCIALES DE LA DIPUTACIÓN FORAL?",
        [
          "No, porque la presentación de documentos dirigidos a la Diputación Foral a través de los registros electrónicos previstos en la ley 39/2015 era obligatoria a partir de la entrada en vigor de la misma.",
          "Sí, porque la presentación de documentos dirigidos a la Diputación Foral a través de los registros electrónicos previstos en la ley 39/2015 es obligatoria en los procedimientos de responsabilidad patrimonial.",
          "Sí, porque la presentación de documentos dirigidos a la Diputación Foral a través de registros electrónicos previstos en la ley 39/2015 es obligatoria para las personas físicas.",
          "Sí, porque la presentación de documentos dirigidos a la Diputación Foral a través de registros electrónicos previstos en la ley 39/2015 no es obligatoria para personas físicas.",
        ],
        "d",
        "Si el representante era una persona física no obligada a relacionarse electrónicamente, podía llevar los documentos a una oficina de asistencia en materia de registros. Que los presentara por internet no convierte el canal electrónico en obligatorio para él; el relato no indica que pertenezca a un colectivo obligado.",
      ),
      pregunta(
        "pregunta-12",
        "¿EN LOS PROCEDIMIENTOS DE RESPONSABILIDAD PATRIMONIAL, CUÁNDO SE REALIZA EL TRÁMITE DE AUDIENCIA AL INTERESADO?",
        [
          "Inmediatamente antes de redactar la propuesta de resolución.",
          "Inmediatamente antes de dictar la resolución.",
          "Inmediatamente antes de solicitar el Dictamen del Consejo de Estado u órgano consultivo equivalente de la Comunidad Autónoma.",
          "Inmediatamente antes de notificar la resolución.",
        ],
        "a",
        "La audiencia sirve para alegar una vez instruido el expediente y antes de que la Administración redacte su propuesta. No se espera hasta que la resolución esté dictada o lista para notificar; si hay dictamen preceptivo, la audiencia también va antes de pedirlo.",
      ),
    ],
  },
];

const casoPractico = buildPracticalCase({
  schemaVersion: 1,
  id: "supuesto-practico-empleo-publico-y-procedimiento-administrativo",
  numero: 11,
  titulo: "Supuesto práctico 11. Empleo público y procedimiento administrativo",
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
    archivo: "supuesto-practico-empleo-publico-y-procedimiento-administrativo.pdf",
    url: "./data/practical-cases/gobierno-vasco-administrativo-c1/tema-35/caso-practico-11/supuesto-practico-empleo-publico-y-procedimiento-administrativo.pdf",
    paginas: 5,
  },
  casos,
});

export default casoPractico;
