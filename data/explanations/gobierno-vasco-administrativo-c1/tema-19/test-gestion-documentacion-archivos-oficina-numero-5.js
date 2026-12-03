import { blockReference, defineExplanationSet } from "../../explanation-schema.js";

const clasificacion = blockReference("clasificacion", "4.1. Clasificación");
const ordenacion = blockReference("ordenacion", "4.2. Ordenación");
const descripcion = blockReference("descripcion", "4.3. Describir");
const archivadoDeExpedientes = blockReference("archivado-de-expedientes", "4.4 Archivar expedientes");
const instalacion = blockReference("instalacion", "4.5. Instalar");
const transferencia = blockReference("transferencia", "4.6. Transferir");
const tareasPreviasALaTransferencia = blockReference("tareas-previas-a-la-transferencia", "4.6.1. Tareas previas a la Transferencia");
const consulta = blockReference("consulta", "4.7. Consultar");
const expurgo = blockReference("expurgo", "4.8. Expurgar");

const explanations = {
  testId: "test-gestion-documentacion-archivos-oficina-numero-5",
  preguntas: [
    {
      preguntaId: 1,
      justificacion: "Clasificar consiste en agrupar elementos en clases o series que encajan en una estructura común.",
      descartes: {
        b: "Ordenar sitúa los elementos según un criterio una vez agrupados.",
        c: "Instalar organiza su ubicación y las unidades que los contienen.",
        d: "Describir identifica y representa el contenido para facilitar el acceso.",
      },
    },
    {
      preguntaId: 2,
      justificacion: "Las funciones de una oficina se plasman en una o varias series; distintas líneas de subvenciones, por ejemplo, pueden dar lugar a series distintas.",
      descartes: {
        a: "El fondo reúne la documentación de una gran área de competencia, no de cada actividad.",
        b: "La sección refleja la estructura orgánica de la Administración.",
        d: "La serie es el nivel que el apartado vincula con las funciones de la oficina.",
      },
    },
    {
      preguntaId: 3,
      justificacion: "Ante una nueva actividad, oficina productora y Archivo General la analizan para decidir si necesita una serie nueva o cabe en una existente.",
      descartes: {
        a: "Crear una serie es posible, pero solo si el análisis lo aconseja.",
        b: "Usar una serie existente también es posible, aunque no se hace de manera automática.",
        d: "El apartado considera expresamente los dos resultados.",
      },
    },
    {
      preguntaId: 4,
      justificacion: "Primero se agrupa por series y después se ordena dentro de cada serie según el tipo de documentación.",
      descartes: {
        a: "El fondo identifica un conjunto documental de nivel superior.",
        b: "La sección es un nivel de clasificación, no la unidad dentro de la que se aplica aquí el patrón.",
        d: "C identifica el ámbito en el que se ordenan los documentos ya agrupados.",
      },
    },
    {
      preguntaId: 5,
      justificacion: "La ordenación cronológica utiliza la fecha y resulta útil para series como correspondencia, actas y circulares.",
      descartes: {
        b: "La secuencia descrita va de mayor a menor: año, mes y día.",
        c: "La utilidad expuesta en A es cierta, pero B invierte la secuencia.",
        d: "La ficha sí pone como ejemplos las series recogidas en A.",
      },
    },
    {
      preguntaId: 6,
      justificacion: "La ordenación onomástica sigue primer apellido, segundo apellido y nombre, respetando la grafía de origen; es útil para expedientes de personal.",
      descartes: {
        a: "Seleccionar el apellido identifica esta modalidad alfabética, pero no concreta su aplicación.",
        b: "El orden de los componentes es correcto; no indica para qué documentación se recomienda.",
        c: "El ejemplo y el criterio lingüístico complementan la secuencia de B.",
      },
    },
    {
      preguntaId: 7,
      justificacion: "Usar topónimos da lugar a una ordenación geográfica; habitualmente se pasa de agrupaciones espaciales mayores a menores.",
      descartes: {
        b: "La teoría dice «normalmente», no que la jerarquía espacial sea obligatoria siempre.",
        c: "La denominación de A encaja, pero la generalización de B impide elegir ambas.",
        d: "La elección de nombres de lugar define la modalidad geográfica.",
      },
    },
    {
      preguntaId: 8,
      justificacion: "La ordenación numérica utiliza guarismos consecutivos y se emplea con frecuencia en documentación contable. La mixta combina criterios, por ejemplo, número y año.",
      descartes: {
        a: "La secuencia ascendente define la ordenación numérica, pero no incluye su aplicación ni la definición de la mixta.",
        b: "El uso contable ejemplifica el criterio numérico descrito en A.",
        c: "Combinar criterios caracteriza la mixta, sin contradecir las afirmaciones sobre la numérica.",
      },
    },
    {
      preguntaId: 9,
      justificacion: "La descripción identifica el contenido archivístico y lo representa con precisión para que la información pueda localizarse y consultarse.",
      descartes: {
        b: "El texto relaciona el documento o expediente con las personas interesadas, no lo define por el vínculo con el emisor.",
        c: "La descripción parte de lo general y avanza hacia lo particular, no al revés.",
        d: "B altera la relación descrita y C invierte su dirección.",
      },
    },
    {
      preguntaId: 10,
      justificacion: "El módulo de oficina de AKS/SGA describe documentos, expedientes y unidades de instalación dentro de su serie; admite papel y soporte electrónico.",
      descartes: {
        a: "El módulo facilita el control de lo producido por la oficina, pero falta concretar qué describe.",
        b: "Los tres tipos de objetos describibles precisan el alcance funcional del módulo.",
        c: "El soporte no impide describir los documentos; esta opción solo cubre ese aspecto.",
      },
    },
    {
      preguntaId: 11,
      justificacion: "El archivo de oficina incorpora expedientes una vez finalizada su tramitación. El apartado no exige una espera adicional.",
      descartes: {
        a: "No se establece una demora de cinco años para el ingreso en la oficina.",
        b: "Tampoco se establece un plazo de cuatro años desde la finalización.",
        d: "La finalización sí es el hito que fija el bloque.",
      },
    },
    {
      preguntaId: 12,
      justificacion: "Los documentos están en el Archivo Digital y la información de tramitación, en los sistemas de gestión. El archivero de oficina usa el módulo correspondiente para ingresar el expediente finalizado en AKS/SGA.",
      descartes: {
        a: "Ubicar documentos y datos de tramitación explica el punto de partida, no cómo se archiva el expediente.",
        b: "El módulo hace posible el ingreso; no sustituye al perfil encargado de realizarlo.",
        c: "El perfil identifica a la persona responsable, no el sistema ni el destino de los expedientes.",
      },
    },
    {
      preguntaId: 13,
      justificacion: "La política citada en la ficha denomina Dokusi al archivo electrónico único que forma parte del Sistema de Gestión de Archivo.",
      descartes: {
        a: "AKS es parte del nombre de la aplicación de gestión archivística.",
        b: "SGA es la sigla castellana del sistema de gestión, no el nombre del archivo electrónico único.",
        d: "AKS y SGA no son denominaciones alternativas del archivo electrónico único en el texto.",
      },
    },
    {
      preguntaId: 14,
      justificacion: "Se mantiene B porque identifica el soporte. Para el expediente en papel, la unidad de instalación del apartado es la caja normalizada; las carpetas se colocan dentro.",
      descartes: {
        a: "Para los expedientes totalmente electrónicos se usa una caja digital.",
        c: "La misma unidad de instalación no se aplica indistintamente a ambos soportes.",
        d: "B identifica el soporte, aunque el enunciado no emplea el nombre exacto del contenedor.",
      },
      notaRevision: {
        tipo: "discrepancia-teorica",
        titulo: "Matiz entre la clave del test y la teoría",
        texto: "La clave B coincide en el soporte, pero el enunciado dice «carpeta normalizada»: el apartado 4.5 dice «caja normalizada» y especifica que las carpetas van dentro.",
      },
    },
    {
      preguntaId: 15,
      justificacion: "Desde el Archivo de Oficina, la documentación se transfiere al Archivo General o al Central Institucional, según de quién dependa la oficina.",
      descartes: {
        a: "El General es un destino posible, no el único.",
        b: "El Central Institucional recibe la documentación de las oficinas que dependen de él.",
        d: "El apartado enuncia ambos destinos de forma expresa.",
      },
    },
    {
      preguntaId: 16,
      justificacion: "El archivero de oficina gestiona con AKS/SGA la transferencia de expedientes en papel, electrónicos o mixtos.",
      descartes: {
        a: "Identifica la herramienta, pero no los soportes ni el perfil responsable.",
        b: "La aplicación admite los tres formatos; el enunciado también pregunta por la gestión del proceso.",
        c: "El perfil de archivero identifica a la persona encargada, además de lo señalado sobre la aplicación.",
      },
    },
    {
      preguntaId: 17,
      justificacion: "Antes de remitir expedientes, quien lleva el Archivo de Oficina prepara y selecciona su documentación.",
      descartes: {
        b: "El Archivo General puede recibir la transferencia, pero no prepara por la oficina la remisión.",
        c: "El Archivo Central Institucional es receptor en los casos que corresponden, no el responsable de las tareas previas.",
        d: "La teoría asigna esas tareas al encargado del archivo remitente.",
      },
    },
    {
      preguntaId: 18,
      justificacion: "El calendario de conservación sirve a la oficina para decidir qué documentación ya puede transferir.",
      descartes: {
        b: "Se admiten originales o copias auténticas; las fotocopias de apoyo sí se depuran.",
        c: "Tampoco se admite documentación suelta, además de excluir expedientes incompletos o sin terminar.",
        d: "El criterio se escoge según contenido y codificación; puede ser alfabético, cronológico, numérico o mixto.",
      },
    },
    {
      preguntaId: 19,
      justificacion: "En papel se retiran clips, gomas y otros materiales que dificulten la conservación antes de transferir los expedientes.",
      descartes: {
        a: "La ficha indica precisamente no aceptar rótulos ambiguos como «varios» o «documentación general».",
        c: "El temario distingue la individualización del expediente en carpetillas de la instalación de la documentación en unidades normalizadas.",
        d: "La admisión de identificaciones ambiguas de A impide aceptar el conjunto.",
      },
    },
    {
      preguntaId: 20,
      justificacion: "El ejemplo identifica primero el departamento, luego la unidad productora y la serie documental y, al final, el identificador de la unidad de instalación.",
      descartes: {
        b: "Antepone la unidad productora al departamento; el ejemplo empieza por Cultura y Política Lingüística.",
        c: "Invierte los primeros campos y coloca el identificador antes de la serie.",
        d: "Conserva los dos primeros campos, pero la serie precede al identificador.",
      },
    },
    {
      preguntaId: 21,
      justificacion: "El identificador del ejemplo tiene diez caracteres: dos de departamento, tres de serie y cinco del número correlativo.",
      descartes: {
        b: "Quince no coincide con la suma de los tres tramos del identificador.",
        c: "Veinte duplicaría la longitud de la estructura descrita.",
        d: "El texto indica expresamente diez caracteres alfanuméricos.",
      },
    },
    {
      preguntaId: 22,
      justificacion: "Consultar es acceder a los datos de uno o varios documentos para conocer su información.",
      descartes: {
        a: "Clasificar agrupa documentación en clases o series.",
        b: "Transferir cambia el nivel de archivo que recibe la documentación y asume su custodia.",
        d: "Expurgar elimina documentación de forma que no pueda reconstruirse ni volver a usarse.",
      },
    },
    {
      preguntaId: 23,
      justificacion: "Mientras los documentos permanecen en el Archivo de Oficina, este gestiona sus consultas y préstamos con AKS/SGA.",
      descartes: {
        b: "El bloque acota esta gestión a la etapa anterior a la transferencia al Archivo General.",
        c: "El Archivo Central Institucional puede intervenir después de recibir los expedientes, no en esta fase de oficina.",
        d: "La pregunta se refiere a la documentación que todavía está en el archivo de oficina, no a todos los niveles.",
      },
    },
    {
      preguntaId: 24,
      justificacion: "El expurgo elimina la documentación de manera irreversible: no basta retirarla de un listado si aún se puede reconstruir.",
      descartes: {
        a: "Clasificar conserva los documentos y los agrupa.",
        b: "Transferir traslada la custodia, pero no elimina los documentos.",
        c: "Consultar da acceso a la información, que sigue existiendo.",
      },
    },
    {
      preguntaId: 25,
      justificacion: "El apartado señala que AKS/SGA puede gestionar las tareas de expurgo realizadas a nivel de Archivo de Oficina.",
      descartes: {
        b: "El Archivo General puede intervenir en otros procesos de expurgo, pero este apartado se refiere al nivel de oficina.",
        c: "El texto no identifica aquí el nivel central, sino el de la unidad que aún custodia los fondos.",
        d: "El alcance de este pasaje no es una enumeración de todos los niveles.",
      },
    },
  ],
};

export default defineExplanationSet(explanations, {
  theoryResourceId: "tema-19-gobierno-vasco",
  references: {
    1: clasificacion,
    2: clasificacion,
    3: clasificacion,
    4: ordenacion,
    5: ordenacion,
    6: ordenacion,
    7: ordenacion,
    8: ordenacion,
    9: descripcion,
    10: descripcion,
    11: archivadoDeExpedientes,
    12: archivadoDeExpedientes,
    13: archivadoDeExpedientes,
    14: instalacion,
    15: transferencia,
    16: transferencia,
    17: tareasPreviasALaTransferencia,
    18: tareasPreviasALaTransferencia,
    19: tareasPreviasALaTransferencia,
    20: tareasPreviasALaTransferencia,
    21: tareasPreviasALaTransferencia,
    22: consulta,
    23: consulta,
    24: expurgo,
    25: expurgo,
  },
});
