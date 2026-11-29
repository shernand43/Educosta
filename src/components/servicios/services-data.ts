import revistas from "@/assets/servicio-revistas.jpg";
import edicion from "@/assets/servicio-edicion.jpg";
import metricas from "@/assets/servicio-metricas.jpg";

export function serviceIndexFromHash(hash: string) {
  const match = /^#servicio-(\d{2})$/.exec(hash);
  if (!match) return -1;
  return services.findIndex((service) => service.number === match[1]);
}

export type Service = {
  slug: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  technicalSubtitle: string;
  deepDescription: string[];
  methodology: { title: string; description: string }[];
  deliverables: string[];
  specifications: { label: string; value: string }[];
  useCases: { title: string; description: string }[];
  scopeNote: string;
};

export const services: Service[] = [
  {
    number: "01",
    slug: "articulos-cientificos",
    tag: "Artículos",
    title: "Asesoría y redacción de artículos científicos",
    description: "Te acompañamos en la escritura de artículos con rigor metodológico y listos para postularse a revistas indexadas.",
    features: ["Estructura IMRyD y redacción académica", "Revisión de estilo y normas de citación", "Selección de la revista adecuada", "Respuesta a evaluadores"],
    image: revistas,
    imageAlt: "Escritorio editorial con revistas científicas",
    technicalSubtitle: "Estructuración IMRyD, trazabilidad metodológica y preparación para evaluación por pares",
    deepDescription: [
      "Acompañamiento editorial especializado para convertir resultados de investigación en un manuscrito coherente, verificable y ajustado a las instrucciones de una revista científica. El trabajo articula pregunta de investigación, objetivos, método, resultados y discusión; no se limita a la corrección lingüística.",
      "Revisamos la correspondencia entre afirmaciones y evidencia, la presentación de tablas y figuras, la pertinencia de las referencias y las limitaciones del estudio. La autoría, la interpretación de los resultados y la veracidad de los datos permanecen bajo responsabilidad del equipo investigador.",
      "La preparación para envío incluye el ajuste al alcance de la revista y la organización de los documentos de postulación. Cuando existen dictámenes, estructuramos una respuesta punto por punto que vincula cada observación con el cambio realizado o su justificación técnica.",
      "El acompañamiento se articula con el fortalecimiento de competencias en producción científica: tipologías de artículos, estructura IMRyD, buenas prácticas de escritura y uso ético de inteligencia artificial. Orientamos la selección de revistas por pertinencia temática y calidad editorial, y la revisión de aspectos de propiedad intelectual en coordinación con la unidad institucional competente, cuando corresponda.",
    ],
    methodology: [
      { title: "Diagnóstico del manuscrito", description: "Inventario de resultados, evaluación de consistencia metodológica y detección de vacíos de argumentación, documentación o reporte." },
      { title: "Arquitectura del artículo", description: "Definición del hilo argumental y de la estructura IMRyD o del formato requerido por la disciplina; organización de resultados y material gráfico." },
      { title: "Revisión técnica y editorial", description: "Trabajo iterativo sobre precisión terminológica, discusión de hallazgos, citas, referencias y correspondencia entre texto, tablas y figuras." },
      { title: "Preparación de la postulación", description: "Verificación de instrucciones para autores, elaboración de documentos de envío y matriz de respuesta a evaluadores cuando corresponda." },
    ],
    deliverables: ["Manuscrito revisado en formato editable y versión limpia.", "Informe de observaciones técnicas y editoriales con cambios trazables.", "Lista de comprobación de requisitos de la revista seleccionada.", "Borrador de carta de presentación y matriz de respuesta a pares, según la fase del artículo."],
    specifications: [
      { label: "Estructura de reporte", value: "IMRyD y guías aplicables al diseño del estudio, como CONSORT, PRISMA o STROBE cuando corresponda." },
      { label: "Referencias y formatos", value: "APA, Vancouver u otra norma solicitada; archivos editables compatibles con Word o el entorno acordado." },
      { label: "Integridad académica", value: "Declaraciones de autoría, conflictos de interés, aprobación ética y disponibilidad de datos según los requisitos de la revista." },
    ],
    useCases: [
      { title: "Resultados de tesis", description: "Adaptación de una investigación concluida al alcance y extensión de un artículo, sin trasladar íntegramente el documento de tesis." },
      { title: "Manuscrito con observaciones", description: "Reorganización de un artículo y preparación de respuestas documentadas a los dictámenes recibidos." },
      { title: "Primera postulación", description: "Preparación de un envío consistente con la línea temática y los requisitos formales de la revista objetivo." },
    ],
    scopeNote: "La aceptación depende de la revista y de sus evaluadores. El servicio no garantiza publicación, no fabrica datos ni sustituye la autoría del investigador.",
  },
  {
    number: "02",
    slug: "proyectos-de-investigacion",
    tag: "Proyectos",
    title: "Asesoría y redacción de proyectos de investigación",
    description: "Formulamos contigo proyectos sólidos y competitivos para convocatorias institucionales y nacionales.",
    features: ["Planteamiento del problema y objetivos", "Diseño metodológico", "Presupuesto y cronograma", "Ajuste a términos de convocatoria"],
    image: metricas,
    imageAlt: "Asesora explicando métricas de citación a un investigador",
    technicalSubtitle: "Formulación científica, diseño metodológico y alineación con términos de convocatoria",
    deepDescription: [
      "Acompañamos la formulación de proyectos desde la delimitación del problema hasta la planificación operativa. La propuesta se construye alrededor de una relación explícita entre pregunta, objetivos, antecedentes, metodología y productos esperados, atendiendo a la naturaleza disciplinar de la investigación.",
      "Traducimos los términos de la convocatoria en una matriz de requisitos y verificamos la correspondencia entre actividades, recursos, tiempos e indicadores. El diseño metodológico documenta población o unidades de análisis, criterios de selección, instrumentos, técnicas de análisis y consideraciones éticas pertinentes.",
      "La revisión integra viabilidad científica y ejecución: identifica dependencias, riesgos y necesidades de acceso a datos o infraestructura. El presupuesto y el cronograma se formulan con información aportada y validada por la institución o el equipo proponente.",
    ],
    methodology: [
      { title: "Lectura de la convocatoria", description: "Análisis de elegibilidad, criterios de evaluación, rubros financiables, productos exigidos y documentación de soporte." },
      { title: "Diseño de la propuesta", description: "Construcción de problema, justificación, estado del arte, objetivos y estrategia metodológica con una matriz de coherencia." },
      { title: "Planificación de la ejecución", description: "Desagregación de actividades, hitos, responsables, recursos y riesgos; elaboración del presupuesto y cronograma." },
      { title: "Verificación y ajuste", description: "Revisión cruzada contra los términos de referencia y preparación de anexos y formatos requeridos para la postulación." },
    ],
    deliverables: ["Documento técnico del proyecto en formato editable.", "Matriz de coherencia entre objetivos, actividades, métodos y productos.", "Presupuesto desagregado y cronograma con hitos.", "Matriz de requisitos, riesgos y anexos de postulación acordados."],
    specifications: [
      { label: "Diseño metodológico", value: "Enfoques cuantitativos, cualitativos o mixtos según la pregunta y los recursos disponibles." },
      { label: "Plan de trabajo", value: "Cronograma tipo Gantt, matriz de indicadores y presupuesto en hojas de cálculo editables." },
      { label: "Cumplimiento", value: "Términos de referencia institucionales o nacionales, gestión de datos y requisitos éticos aplicables." },
    ],
    useCases: [
      { title: "Convocatorias de financiación", description: "Formulación o ajuste de propuestas a criterios de evaluación y formatos específicos." },
      { title: "Proyectos institucionales", description: "Estructuración de iniciativas de grupos de investigación con actividades y productos verificables." },
      { title: "Propuestas por reformular", description: "Revisión de inconsistencias o de observaciones recibidas en una evaluación anterior." },
    ],
    scopeNote: "La financiación y aprobación son decisiones de la entidad convocante. Los avales, permisos y soportes institucionales deben ser suministrados por el proponente.",
  },
  {
    number: "03",
    slug: "revistas-academicas",
    tag: "Revistas",
    title: "Producción y publicación de revistas académicas",
    description: "Gestionamos el ciclo editorial completo de tu revista, desde la recepción de manuscritos hasta su publicación.",
    features: ["Implementación en Open Journal Systems", "Gestión de evaluación por pares", "Diagramación y marcación XML", "Asignación de DOI"],
    image: revistas,
    imageAlt: "Escritorio editorial con revistas científicas",
    technicalSubtitle: "Gestión del flujo editorial, publicación digital e interoperabilidad de revistas",
    deepDescription: [
      "Organizamos el ciclo editorial de una revista académica desde la recepción de originales hasta la publicación del número o de artículos continuos. El servicio articula políticas editoriales, revisión por pares, preparación de contenidos y publicación en una plataforma con metadatos consistentes.",
      "Configuramos el flujo de trabajo en Open Journal Systems (OJS) según las responsabilidades del equipo editorial. La evaluación exige trazabilidad de decisiones y separación de funciones; la selección de pares y las decisiones científicas corresponden a los editores de la revista.",
      "La producción transforma manuscritos aprobados en versiones publicables y verifica correspondencia entre autores, afiliaciones, resúmenes, referencias y archivos finales. La marcación XML y los depósitos de identificadores se definen según los requisitos de los sistemas de difusión seleccionados.",
      "El modelo institucional de EDUCOSTA integra diagnóstico inicial, formación de equipos editoriales, implementación de plataformas y fortalecimiento de la visibilidad. El plan de capacitación aborda autoría, acceso abierto, derechos de autor, prevención del plagio, reproducibilidad, roles e internacionalización de comités, guías para autores y revisión por pares. Para portales de libros y memorias, la implementación puede extenderse a Open Monograph Press (OMP), según el alcance contratado.",
    ],
    methodology: [
      { title: "Diagnóstico editorial", description: "Revisión de periodicidad, políticas, roles, instrucciones para autores, formularios de evaluación y estado del archivo de la revista." },
      { title: "Configuración y formación editorial", description: "Instalación o ajuste de OJS en el servidor institucional, personalización de interfaz y metadatos, definición de roles, plantillas y etapas; capacitación técnica y editorial del equipo responsable." },
      { title: "Producción de contenidos", description: "Corrección, diagramación, revisión de pruebas, marcación XML cuando se acuerde y validación de metadatos." },
      { title: "Publicación y control", description: "Carga de galeradas, comprobación de enlaces e identificadores y entrega del registro de publicación y pendientes." },
    ],
    deliverables: ["Flujo editorial configurado y documentado en OJS.", "Artículos y galeradas finales en los formatos de publicación acordados.", "Metadatos normalizados y archivos XML cuando estén incluidos en el alcance.", "Lista de control de publicación e informe de producción del número o conjunto de artículos."],
    specifications: [
      { label: "Plataformas editoriales", value: "Open Journal Systems (OJS) para revistas y Open Monograph Press (OMP) para portales de libros y memorias cuando se incluya; servidor institucional, versión, mantenimiento y migración sujetos al diagnóstico técnico." },
      { label: "Interoperabilidad", value: "Metadatos Dublin Core, exposición OAI-PMH y XML JATS según los destinos de difusión definidos." },
      { label: "Identificadores", value: "Integración con Crossref para DOI y ORCID para autores; afiliación, credenciales y tarifas de registro se acuerdan por separado." },
    ],
    useCases: [
      { title: "Nueva revista", description: "Definición del flujo de trabajo y preparación de la plataforma para un primer ciclo editorial." },
      { title: "Producción de un número", description: "Coordinación editorial de manuscritos aceptados y publicación de sus versiones finales." },
      { title: "Modernización digital", description: "Normalización de metadatos y adecuación de formatos para mejorar la interoperabilidad del archivo publicado." },
    ],
    scopeNote: "La publicación requiere manuscritos aprobados por la revista. El servicio no garantiza indexación; alojamiento, licencias y tarifas de identificadores deben definirse en el alcance.",
  },
  {
    number: "04",
    slug: "edicion-de-publicaciones",
    tag: "Edición",
    title: "Edición de libros, cartillas, manuales y textos académicos",
    description: "Convertimos tu obra en una publicación profesional, impresa y digital, con estándares editoriales.",
    features: ["Corrección de estilo y ortotipográfica", "Diagramación y diseño de portadas", "Registro ISBN y depósito legal", "Publicación impresa y digital"],
    image: edicion,
    imageAlt: "Editor revisando pruebas impresas de un libro académico",
    technicalSubtitle: "Edición integral, diseño editorial y preparación de originales para impresión y distribución digital",
    deepDescription: [
      "Convertimos originales académicos en publicaciones con una estructura editorial consistente y archivos preparados para su medio de distribución. El proceso contempla libros, cartillas, manuales y textos de enseñanza, respetando las particularidades de su audiencia y propósito.",
      "La edición distingue revisión de estructura, corrección de estilo y corrección ortotipográfica. Definimos una hoja de estilo para títulos, referencias, notas, tablas e ilustraciones; luego integramos el contenido en una maqueta con criterios de legibilidad y jerarquía visual.",
      "La salida impresa y la digital se preparan de acuerdo con especificaciones diferentes. La gestión de ISBN y depósito legal se acompaña con la información del titular editorial y los requisitos vigentes; el tiraje, la impresión y la distribución se determinan en el alcance de cada proyecto.",
      "El portafolio comprende contenidos académicos, científicos e institucionales: libros resultado de investigación, guías, manuales, cartillas, memorias y publicaciones especializadas. Según la naturaleza de la obra, gestionamos el registro ante la Dirección Nacional de Derecho de Autor (DNDA), la asignación de ISBN y el proceso de evaluación por pares académicos. Cada trámite y etapa se define de acuerdo con las características de la publicación y la documentación disponible.",
    ],
    methodology: [
      { title: "Evaluación del original", description: "Inventario de capítulos, imágenes y permisos; diagnóstico de estructura, extensión, audiencia y formatos de salida. Definición y coordinación de evaluación por pares académicos cuando corresponda a la naturaleza de la obra." },
      { title: "Corrección y normalización", description: "Revisión lingüística y ortotipográfica, unificación de referencias y definición de una hoja de estilo acordada con el autor." },
      { title: "Diseño y composición", description: "Desarrollo de maqueta, portada y jerarquías; diagramación de texto, tablas, fórmulas e ilustraciones." },
      { title: "Pruebas y archivos finales", description: "Revisión de pruebas con el autor, control de calidad de archivos y preparación de documentación para registros editoriales." },
    ],
    deliverables: ["Original corregido y hoja de estilo editorial.", "Publicación diagramada y diseño de portada aprobado.", "Archivos finales para impresión y edición digital según los formatos contratados.", "Ficha bibliográfica y documentación de apoyo para ISBN, registro ante la DNDA y depósito legal, cuando aplique.", "Registro de dictámenes y ajustes derivados de la evaluación por pares académicos, cuando esté incluida."],
    specifications: [
      { label: "Salida impresa", value: "PDF de imprenta con tamaño, sangrado, resolución y perfil de color acordados con el proveedor; PDF/X cuando se requiera." },
      { label: "Salida digital", value: "PDF de lectura o EPUB según el contenido y el alcance; navegación, enlaces y comprobación de integridad del archivo." },
      { label: "Materiales de origen", value: "Textos editables, imágenes con resolución suficiente y permisos de reproducción aportados por el titular de la obra." },
    ],
    useCases: [
      { title: "Libro de investigación", description: "Edición de una obra individual o colectiva con coherencia de capítulos y aparato bibliográfico." },
      { title: "Manual o cartilla", description: "Organización didáctica de procedimientos, recursos gráficos y contenidos para una audiencia definida." },
      { title: "Reedición digital", description: "Preparación de una obra existente para un nuevo formato o una actualización editorial." },
    ],
    scopeNote: "La aprobación del contenido y los derechos de reproducción corresponden al autor o titular. Impresión, tiraje, distribución y tasas de registro se acuerdan expresamente.",
  },
  {
    number: "05",
    slug: "seguimiento-produccion-cientifica",
    tag: "Seguimiento",
    title: "Asesoría y seguimiento a la producción académica y científica",
    description: "Acompañamos de forma continua a investigadores y grupos para fortalecer su producción científica.",
    features: ["Planes de producción por grupo", "Seguimiento de productos en curso", "Registro en CvLAC y GrupLAC", "Informes de avance"],
    image: metricas,
    imageAlt: "Asesora explicando métricas de citación a un investigador",
    technicalSubtitle: "Planificación de productos, trazabilidad de evidencias y seguimiento de grupos de investigación",
    deepDescription: [
      "Diseñamos un acompañamiento continuo para organizar la producción académica de investigadores y grupos. Partimos de un inventario de productos existentes y en desarrollo para construir un plan de trabajo con responsables, evidencias, hitos y prioridades.",
      "El seguimiento identifica cuellos de botella en escritura, evaluación, edición, publicación y registro. Cada producto se vincula a su soporte verificable —por ejemplo, un enlace, identificador o certificado— y a los criterios de la convocatoria o modelo de evaluación que resulte aplicable.",
      "Apoyamos la revisión y actualización de información en CvLAC y GrupLAC cuando corresponda, procurando consistencia entre perfiles, productos y evidencias. No sustituimos las certificaciones institucionales ni atribuimos productos que no cumplan las condiciones de reconocimiento.",
      "La gestión parte de la identificación de capacidades institucionales y su articulación con los perfiles y planes de trabajo de los profesores. El seguimiento contempla productos de nuevo conocimiento, desarrollo tecnológico, formación de recurso humano y apropiación social del conocimiento, vinculados con las líneas de investigación institucionales. El fortalecimiento de competencias atiende los requerimientos de Minciencias para grupos e investigadores y las categorías junior, asociado, senior y emérito, según el modelo vigente.",
    ],
    methodology: [
      { title: "Línea base de producción", description: "Inventario de productos y soportes; identificación de duplicados, vacíos documentales y estados de avance." },
      { title: "Plan por investigador o grupo", description: "Articulación de capacidades, líneas de investigación y planes de trabajo de profesores; priorización de productos, metas verificables, responsables y fechas. Identificación de necesidades de capacitación en producción científica." },
      { title: "Revisión periódica", description: "Actualización del estado de productos, detección de bloqueos y acuerdos de acciones correctivas con el equipo." },
      { title: "Registro y consolidación", description: "Comprobación de evidencias y consistencia en plataformas; elaboración de informes para la coordinación del grupo." },
    ],
    deliverables: ["Inventario consolidado de productos y evidencias.", "Plan de producción con metas, hitos y responsables.", "Matriz de seguimiento y registro de acuerdos.", "Informe de avance y recomendaciones de actualización de CvLAC y GrupLAC."],
    specifications: [
      { label: "Plataformas de referencia", value: "CvLAC y GrupLAC, según acceso autorizado y requisitos vigentes de los sistemas de información." },
      { label: "Trazabilidad", value: "Matriz editable con identificador del producto, responsable, estado, hito y vínculo al soporte documental." },
      { label: "Evaluación", value: "Tipologías de nuevo conocimiento, desarrollo tecnológico, formación de recurso humano y apropiación social; requisitos vigentes de Minciencias para grupos e investigadores y periodicidad definida en el plan de acompañamiento." },
    ],
    useCases: [
      { title: "Organización de un grupo", description: "Consolidación de producción dispersa entre investigadores y definición de una agenda común." },
      { title: "Preparación de evaluación", description: "Revisión de evidencias y registros antes de una convocatoria de reconocimiento o medición." },
      { title: "Seguimiento institucional", description: "Consolidación de avances y pendientes para responsables de investigación y coordinación académica." },
    ],
    scopeNote: "El reconocimiento y clasificación dependen de la entidad evaluadora. Las actualizaciones requieren autorización del titular y evidencias válidas de los productos.",
  },
  {
    number: "06",
    slug: "indexacion-de-revistas",
    tag: "Indexación",
    title: "Asesoría en procesos de indexación en bases de datos de alto impacto",
    description: "Preparamos tu revista para ingresar y mantenerse en bases de datos y sistemas de indexación reconocidos.",
    features: ["Diagnóstico de requisitos", "Scopus, SciELO, DOAJ y Latindex", "Políticas editoriales y de ética", "Acompañamiento en la postulación"],
    image: revistas,
    imageAlt: "Escritorio editorial con revistas científicas",
    technicalSubtitle: "Diagnóstico de criterios, fortalecimiento editorial y preparación de solicitudes de indexación",
    deepDescription: [
      "Evaluamos la preparación de una revista frente a los criterios de bases de datos, directorios y sistemas de indexación seleccionados. El análisis distingue requisitos formales, calidad editorial, regularidad de publicación, transparencia ética, visibilidad e interoperabilidad técnica.",
      "Construimos una matriz de brechas con evidencias y acciones priorizadas. Los criterios de Scopus, Web of Science (WoS), SciELO, DOAJ y Latindex no son equivalentes: cada destino requiere revisar sus condiciones vigentes, ámbito de cobertura y procedimiento de evaluación antes de recomendar una postulación.",
      "El acompañamiento se enfoca en mejoras verificables: políticas públicas y coherentes, composición del equipo editorial, documentación de revisión por pares, metadatos, preservación y cumplimiento de periodicidad. La solicitud se prepara cuando existen soportes suficientes para los requisitos del destino elegido.",
      "La ruta de fortalecimiento incluye internacionalización de comités, publicación en español e inglés cuando sea pertinente y acciones legítimas de visibilidad y citación. De acuerdo con la trayectoria de la revista, se revisa también su preparación para DOAJ, Latindex, Redalyc y Dialnet. Estos sistemas tienen funciones y criterios diferentes; el objetivo es construir una secuencia de difusión e indexación sustentada en calidad editorial, estándares éticos y continuidad de publicación.",
    ],
    methodology: [
      { title: "Definición del destino", description: "Selección de sistemas pertinentes a la disciplina, modalidad de acceso, trayectoria y objetivos de la revista." },
      { title: "Auditoría de criterios", description: "Contraste de requisitos vigentes con el sitio web, archivo publicado, políticas, metadatos y documentación editorial." },
      { title: "Plan de mejora", description: "Priorización de brechas, responsables y evidencias; acompañamiento en ajustes editoriales y técnicos." },
      { title: "Preparación de solicitud", description: "Organización de formularios y soportes, control previo de cumplimiento y revisión de observaciones de la entidad evaluadora." },
    ],
    deliverables: ["Diagnóstico de elegibilidad por sistema seleccionado.", "Matriz de requisitos, brechas y evidencias.", "Plan de mejora editorial y técnica con prioridades.", "Expediente de postulación o informe de preparación, según el nivel de cumplimiento alcanzado."],
    specifications: [
      { label: "Sistemas de referencia", value: "Scopus, Web of Science (WoS), SciELO, DOAJ, Latindex, Redalyc y Dialnet; cobertura, tipo de sistema y criterios verificados para el destino y momento de la solicitud." },
      { label: "Calidad y transparencia", value: "Políticas de revisión, ética, conflictos de interés, licencias, autoría, correcciones y retractaciones." },
      { label: "Comprobación técnica", value: "ISSN, identificadores, metadatos, acceso a contenidos y preservación digital según los requisitos aplicables." },
    ],
    useCases: [
      { title: "Primera indexación", description: "Diagnóstico de preparación y secuencia de mejoras antes de iniciar una solicitud." },
      { title: "Solicitud con observaciones", description: "Análisis de un dictamen y organización de acciones y evidencias para una futura revisión." },
      { title: "Mantenimiento de estándares", description: "Seguimiento de condiciones editoriales y técnicas en revistas que ya forman parte de un sistema." },
    ],
    scopeNote: "La inclusión y permanencia son decisiones independientes de cada sistema. No se garantizan indexación, plazos de evaluación ni posiciones de impacto.",
  },
  {
    number: "07",
    slug: "metricas-cientificas",
    tag: "Métricas",
    title: "Asesoría en el análisis y seguimiento de métricas de publicaciones científicas",
    description: "Medimos y potenciamos el alcance de tu producción con análisis bibliométricos y estrategias de visibilidad.",
    features: ["Análisis bibliométrico y de citación", "Perfiles ORCID, Google Scholar y Scopus", "Indicadores de impacto", "Informes personalizados"],
    image: metricas,
    imageAlt: "Asesora explicando métricas de citación a un investigador",
    technicalSubtitle: "Análisis bibliométrico, normalización de perfiles e interpretación contextual de indicadores",
    deepDescription: [
      "Analizamos la producción y visibilidad científica de investigadores, grupos o publicaciones a partir de fuentes y ventanas de observación explícitas. El diagnóstico combina calidad de los registros, cobertura de las bases de datos y lectura contextual de los indicadores, evitando comparaciones entre universos incompatibles.",
      "La preparación de datos incluye desambiguación de autores y afiliaciones, detección de duplicados y revisión de identificadores. Documentamos las consultas, fechas de extracción y criterios de inclusión para que los resultados puedan ser auditados y comprendidos dentro de sus limitaciones.",
      "El análisis puede abordar evolución de publicaciones y citas, colaboración, áreas temáticas y perfiles de autor. Las recomendaciones de visibilidad se centran en registros consistentes y difusión legítima; las métricas no se presentan como una medida única de calidad científica.",
      "En el ámbito institucional, identificamos áreas de conocimiento más productivas y analizamos la relación de las publicaciones con las líneas de investigación y los planes de desarrollo nacional, departamental y distrital, cuando existen evidencias para esa lectura. La divulgación contempla redes académicas y sociales y la inclusión en el repositorio institucional conforme a las políticas editoriales y los permisos de la obra. La formación puede abordar CiteScore, SJR y métricas alternativas de atención, distinguiendo indicadores de revista, citación e interacción pública.",
    ],
    methodology: [
      { title: "Delimitación del análisis", description: "Definición de unidad de estudio, periodo, fuentes, consultas y preguntas que orientan el informe." },
      { title: "Obtención y depuración", description: "Recopilación de exportaciones autorizadas, normalización de nombres y afiliaciones, deduplicación y revisión de identificadores." },
      { title: "Cálculo e interpretación", description: "Análisis de producción, citación y colaboración; exposición de cobertura, sesgos y límites de cada indicador." },
      { title: "Recomendaciones y seguimiento", description: "Revisión de perfiles, propuesta de acciones de visibilidad y definición de indicadores para futuras actualizaciones." },
    ],
    deliverables: ["Informe bibliométrico con periodo, fuentes y método documentados.", "Conjunto de registros depurados en formato tabular, cuando las licencias permitan su entrega.", "Tablas y visualizaciones de indicadores con interpretación y limitaciones.", "Diagnóstico de perfiles y plan de mejora de visibilidad científica."],
    specifications: [
      { label: "Fuentes y perfiles", value: "ORCID, Google Scholar y Scopus según disponibilidad, permisos y cobertura; no se equiparan sus recuentos." },
      { label: "Indicadores", value: "Publicaciones, citas, índice h y colaboración; CiteScore y SJR para revistas y altmetrics cuando estén disponibles. Fuente, unidad de análisis y ventana temporal declaradas, sin equiparar impacto de revista con calidad de un artículo." },
      { label: "Procesamiento", value: "Exportaciones CSV u hojas de cálculo, normalización de identificadores y redes bibliométricas cuando sean pertinentes al estudio." },
    ],
    useCases: [
      { title: "Perfil de investigador", description: "Identificación de registros dispersos o incorrectos y análisis contextual de la trayectoria publicada." },
      { title: "Diagnóstico de grupo", description: "Comparación de producción y colaboración dentro de un conjunto y periodo definidos." },
      { title: "Visibilidad de una revista", description: "Análisis de patrones de citación y cobertura para orientar acciones editoriales y de difusión." },
    ],
    scopeNote: "Los resultados dependen de la cobertura y fecha de consulta de las fuentes. El servicio no garantiza aumento de citas, índice h ni acceso a bases de datos de pago.",
  },
];

export function getServiceNavigation(slug?: string) {
  const foundIndex = services.findIndex((service) => service.slug === slug);
  const index = Math.max(0, foundIndex);
  return {
    index,
    service: services[index],
    previous: services[index - 1],
    next: services[index + 1],
  };
}
