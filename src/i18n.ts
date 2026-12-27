// ─────────────────────────────────────────────────────────────
// i18n.ts — Todo el contenido de la web, en español e inglés.
// Para cambiar un texto, edítalo aquí: los componentes solo lo pintan.
// ─────────────────────────────────────────────────────────────

export type Lang = 'es' | 'en'

export interface Metric { value: string; label: string }

export interface FeaturedProject {
  name: string
  context: string
  summary: string
  role?: string
  bullets: string[]
  metrics: Metric[]
  stack: string[]
  image?: { src: string; alt: string; width: number; height: number }
  code?: string
  demo?: string
  note?: string
}

export interface OtherProject {
  name: string
  context: string
  desc: string
  stack: string[]
  code?: string
  note?: string
}

export interface Dict {
  meta: { title: string; description: string; locale: string }
  a11y: { skip: string; menu: string; theme: string; langSwitch: string; external: string }
  nav: { about: string; projects: string; research: string; experience: string; skills: string; education: string; contact: string }
  hero: {
    status: string
    greeting: string
    name: string
    role: string
    pitch: string
    badges: string[]
    btnProjects: string
    btnCV: string
    btnContact: string
    cvHref: string
    cvFile: string
  }
  about: { title: string; paragraphs: string[]; stats: Metric[] }
  projects: {
    title: string
    intro: string
    featuredLabel: string
    otherLabel: string
    contribution: string
    results: string
    code: string
    demo: string
    featured: FeaturedProject[]
    other: OtherProject[]
  }
  research: {
    title: string
    intro: string
    interestsLabel: string
    interests: string[]
    items: { kind: string; title: string; where: string; period: string; desc: string; tags: string[] }[]
  }
  experience: {
    title: string
    jobs: { role: string; company: string; period: string; location: string; bullets: string[] }[]
  }
  skills: {
    title: string
    intro: string
    usedIn: string
    groups: { name: string; items: string[]; evidence: string }[]
  }
  education: {
    title: string
    degreesLabel: string
    certsLabel: string
    degrees: { degree: string; school: string; period: string; notes?: string[]; detail?: string }[]
    certs: { name: string; issuer: string; year: string }[]
  }
  contact: {
    title: string
    subtitle: string
    email: string
    linkedin: string
    github: string
    formName: string
    formEmail: string
    formMessage: string
    formSend: string
    formSending: string
    formOk: string
    formError: string
  }
  footer: { built: string; source: string }
  notFound: { title: string; text: string; back: string }
}

const EMAIL = 'contact.davidpill@gmail.com'

export const ui: Record<Lang, Dict> = {
  // ──────────────────────────────────────────────────────────
  // ESPAÑOL
  // ──────────────────────────────────────────────────────────
  es: {
    meta: {
      title: 'David Pillco · Ingeniero en Computación · IA y sistemas interactivos',
      description:
        'Portfolio de David Pillco, ingeniero en computación en Madrid. Máster en Sistemas Interactivos Inteligentes (UAM). Proyectos de IA aplicada, sistemas adaptativos, accesibilidad y desarrollo de software.',
      locale: 'es_ES',
    },
    a11y: {
      skip: 'Saltar al contenido',
      menu: 'Abrir o cerrar el menú',
      theme: 'Cambiar entre tema claro y oscuro',
      langSwitch: 'Read this page in English',
      external: '(se abre en una pestaña nueva)',
    },
    nav: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      research: 'Investigación',
      experience: 'Experiencia',
      skills: 'Habilidades',
      education: 'Formación',
      contact: 'Contacto',
    },

    hero: {
      status: 'Abierto a nuevas oportunidades',
      greeting: 'Hola, soy',
      name: 'David Pillco',
      role: 'Ingeniero en Computación · IA aplicada y sistemas interactivos',
      pitch:
        'Aplico IA a problemas reales. Soy AI Developer en prácticas en HVR Energy, donde desarrollo modelos de mantenimiento predictivo y dashboards de monitorización, y curso el Máster en Sistemas Interactivos Inteligentes de la UAM con beca de excelencia, centrado en tutores inteligentes, LLMs y accesibilidad. Antes, más de 3 años en redes y soporte IT.',
      badges: ['Madrid, España', 'Beca de Excelencia · UAM', 'Español nativo · Inglés B2'],
      btnProjects: 'Ver proyectos',
      btnCV: 'Descargar CV',
      btnContact: 'Contactar',
      cvHref: '/cv-david-pillco.pdf',
      cvFile: 'CV_David_Pillco_Yaruqui_ES.pdf',
    },

    about: {
      title: 'Sobre mí',
      paragraphs: [
        'Empecé en Ecuador desplegando y manteniendo redes para clientes residenciales y empresariales, y después pasé al soporte IT. Ahí aprendí a resolver problemas reales con usuarios esperando la solución, y sigo trabajando así.',
        'Tras cursar asignaturas de Data Science en la Universidad Eötvös Loránd (Budapest), me trasladé a Madrid para el Máster en Sistemas Interactivos Inteligentes de la UAM. Me interesa el punto donde la IA se encuentra con las personas: modelado de usuario, sistemas adaptativos, accesibilidad y LLMs aplicados a la educación, un hilo que empezó en mi Trabajo Fin de Grado y continúa en mi TFM.',
        'Hoy combino el máster con mis prácticas como AI Developer en HVR Energy, una empresa de estaciones de repostaje de hidrógeno. Busco un equipo técnico exigente donde aportar desde el primer día y seguir aprendiendo, sin perder el contacto con la investigación.',
      ],
      stats: [
        { value: '3+', label: 'años de experiencia en IT' },
        { value: '3', label: 'países: Ecuador, Hungría y España' },
        { value: '60+', label: 'pruebas escritas en mi último proyecto' },
      ],
    },

    projects: {
      title: 'Proyectos',
      intro: 'Una selección de lo que he construido, con mi papel concreto en cada proyecto.',
      featuredLabel: 'Destacados',
      otherLabel: 'Otros proyectos',
      contribution: 'Mi aportación',
      results: 'Resultados',
      code: 'Código',
      demo: 'Demo',
      featured: [
        {
          name: 'RDS · Cita previa médica automatizada',
          context: 'Máster UAM · Equipo de 3 · 2026',
          summary:
            'Pedir una cita médica con seguro privado exige comprobar la póliza, buscar hueco y confirmar por separado. En equipo desarrollamos un sistema que lo resuelve en un único formulario: verifica el seguro, busca hueco en los hospitales y confirma la cita, en tres idiomas (es, en, zh) y solo con la biblioteca estándar de Python.',
          role: 'Responsable de 2 de los 4 dominios del sistema: verificación de seguros, y accesibilidad y móvil.',
          bullets: [
            'Implementé las reglas de seguros (periodo de carencia y autorización previa por especialidad con caducidad) sin modificar el contrato común entre dominios, con 23 pruebas propias.',
            'Llevé la interfaz a WCAG 2.1 AA: panel de accesibilidad propio (tamaño de texto, tema, contraste alto ≥ 7:1 y menos animaciones), errores por campo y revisión antes de reservar, con 39 pruebas de accesibilidad.',
            'Añadí la exportación de la cita al calendario (.ics generado en el navegador, sin datos personales) y su impresión.',
          ],
          metrics: [
            { value: '215', label: 'pruebas automatizadas (60+ mías)' },
            { value: 'AA', label: 'WCAG 2.1' },
            { value: '0', label: 'dependencias externas' },
          ],
          stack: ['Python', 'SQLite', 'JavaScript', 'HTML/CSS', 'unittest', 'GitHub Actions'],
          image: {
            src: '/projects/rds-cita-previa.webp',
            alt: 'Pantalla de cita confirmada en RDS, con el código de confirmación, la fecha, el centro y la especialidad.',
            width: 960,
            height: 696,
          },
          code: 'https://github.com/StarVoyager-code/rds-cita-previa',
          note: 'Repositorio del equipo',
        },
        {
          name: 'Yatoy · Avisos de llegada y salida en tiempo real',
          context: 'Proyecto individual · 2026',
          summary:
            'Saber si alguien ha llegado bien suele obligar a preguntar o a compartir la ubicación sin control. Diseñé un sistema que avisa automáticamente cuando alguien llega a sus lugares habituales o sale de ellos, con la ubicación compartida de forma voluntaria, siempre visible y que se puede pausar en cualquier momento.',
          role: 'Diseño, desarrollo y despliegue de principio a fin: app Android, web, servidor, base de datos y CI/CD.',
          bullets: [
            'App Android en Kotlin con servicio en primer plano y geocercas. Un detector propio, independiente de Android y cubierto por pruebas, confirma cada llegada o salida con varias mediciones para no avisar por los saltos del GPS.',
            'Servidor en Cloudflare Workers que verifica la identidad de Firebase en cada petición, gestiona invitaciones con código que caduca a las 48 h y envía notificaciones push (FCM). Una tarea programada avisa si un móvil deja de dar señal durante 2,5 h.',
            'Reglas de seguridad de Firestore probadas en emulador (solo el servidor crea grupos e invitaciones; nadie puede activar la ubicación de otra persona), web progresiva con mapa y widget de pantalla de inicio.',
            'Integración y despliegue continuos con GitHub Actions, incluida una prueba de extremo a extremo de la app en un Android virtual.',
          ],
          metrics: [
            { value: '48', label: 'pruebas automatizadas, más una E2E en Android' },
            { value: '3', label: 'capas: Android, web y servidor' },
            { value: '6', label: 'días del primer commit al despliegue' },
          ],
          stack: ['Kotlin', 'Android', 'Cloudflare Workers', 'Firebase', 'JavaScript', 'Leaflet', 'GitHub Actions'],
          note: 'Código privado · disponible bajo petición',
        },
        {
          name: 'Adaptech · Tutor inteligente adaptativo',
          context: 'Máster UAM · Proyecto individual',
          summary:
            'Los tutores de programación suelen tratar igual a todos los estudiantes y, para personalizar, dependen de cuestionarios que interrumpen. Adaptech es un tutor inteligente para aprender Python que infiere el perfil del estudiante a partir de cómo escribe y ejecuta código, y adapta en tiempo real los retos y la ayuda.',
          bullets: [
            'Registra en segundo plano los eventos del editor (ediciones, ejecuciones, pausas y pistas pedidas) y calcula 4 rasgos del modelo Alternative Five de Zuckerman.',
            'Clasifica al estudiante en 7 perfiles (bloqueado, ansioso, explorador, perfeccionista…) y ajusta la dificultad y el tipo de reto.',
            'Genera respuestas pedagógicas adaptadas a cada perfil con la API de Gemini.',
          ],
          metrics: [
            { value: '4', label: 'rasgos inferidos' },
            { value: '7', label: 'perfiles de estudiante' },
            { value: '12', label: 'retos en 3 niveles' },
          ],
          stack: ['JavaScript', 'Monaco Editor', 'Skulpt', 'Gemini API'],
          code: 'https://github.com/davidpill47/AdapTech',
        },
        {
          name: 'Predicción de demanda de bicicletas en Seúl',
          context: 'Máster UAM · Aprendizaje automático',
          summary:
            'Los sistemas de bicicletas compartidas necesitan anticipar la demanda para redistribuir las bicicletas a tiempo. Construí un modelo que predice la demanda horaria en Seúl a partir de variables meteorológicas, horarias y de calendario, con un R² de 0,82 en test.',
          bullets: [
            'El análisis exploratorio mostró que la temperatura (r = 0,54) y la hora del día (r = 0,41) influyen claramente en la demanda.',
            'Comparé Ridge, MLP (individual y en ensemble) y SVR con validación cruzada y búsqueda de hiperparámetros (GridSearchCV).',
            'El SVR fue el mejor modelo (R² = 0,82 en test) frente al 0,54 de Ridge: la relación con la demanda es claramente no lineal.',
          ],
          metrics: [
            { value: '0,82', label: 'R² en test con SVR' },
            { value: '0,54', label: 'R² con el modelo lineal' },
          ],
          stack: ['Python', 'scikit-learn', 'pandas', 'seaborn'],
          code: 'https://github.com/davidpill47/seoul-bike-sharing-prediction',
        },
      ],
      other: [
        {
          name: 'Informes técnicos por voz con IA en el dispositivo',
          context: 'Proyecto individual · 2026',
          desc: 'Redactar el informe de una intervención técnica lleva tiempo, y el dictado genérico falla con la terminología y depende de la conexión. Desarrollé una app Android en la que el técnico dicta el informe por apartados mientras trabaja y obtiene el texto listo para compartir, procesado por completo en el móvil: sin conexión y sin que el audio salga del dispositivo. Integré whisper.cpp en C++ mediante JNI, con tres modelos y carga de la librería optimizada según el procesador; diseñé un algoritmo de audio que acorta las pausas largas según el ruido de fondo para no perder frases, y añadí vocabulario técnico configurable y traducción al inglés. La CI compila la librería nativa y el APK, valida la transcripción con audio sintetizado y prueba la app en un Android virtual.',
          stack: ['Java', 'Android', 'C++', 'JNI', 'whisper.cpp', 'GitHub Actions'],
          note: 'Código privado',
        },
        {
          name: 'Robot cuadrúpedo con ROS2',
          context: 'Máster UAM · Proyecto en equipo',
          desc: 'Un robot cuadrúpedo que se desplaza de forma autónoma necesita detectar obstáculos y reaccionar a tiempo. En equipo desarrollamos el software de un robot perro real con arquitectura multinodo en ROS2 (visión con OpenCV, control por mando y telemetría de batería), desplegado con Docker en una Raspberry Pi. Mi parte: los nodos del sensor de ultrasonidos y de evasión de obstáculos, su integración con las acciones de movimiento y los avisos sonoros durante las maniobras.',
          stack: ['ROS2', 'Python', 'OpenCV', 'Docker', 'Raspberry Pi'],
          note: 'Repositorio privado del equipo',
        },
        {
          name: 'RoundTable · Decisiones en grupo',
          context: 'Máster UAM · Proyecto en equipo',
          desc: 'Tomar una decisión en grupo por mensajes se alarga y cuesta ver el consenso. En equipo desarrollamos una aplicación web progresiva para decidir en tiempo real: crear una mesa, invitar participantes, proponer opciones y votar. Desarrollé la fase de votación y la visualización de los resultados en tiempo real, y colaboré en el resto de la aplicación.',
          stack: ['Nuxt 4', 'Vue 3', 'Vuetify', 'Pinia', 'Firebase'],
          code: 'https://github.com/acevezl/roundtable-app',
        },
      ],
    },

    research: {
      title: 'Investigación',
      intro:
        'Mi línea de trabajo académico es la IA aplicada a la educación: cómo generar, adaptar y evaluar contenido de aprendizaje de forma automática.',
      interestsLabel: 'Intereses',
      interests: ['IA en educación', 'LLMs', 'Modelado de usuario', 'Sistemas adaptativos', 'Accesibilidad', 'Interacción persona-ordenador'],
      items: [
        {
          kind: 'Trabajo Fin de Máster',
          title: 'eduPy · Asistente con LLMs para crear ejercicios de programación',
          where: 'Escuela Politécnica Superior · UAM',
          period: 'En curso',
          desc: 'Crear buenos ejercicios de programación (enunciado, opciones incorrectas plausibles y retroalimentación) lleva mucho tiempo al profesorado. Desarrollo un asistente en Python que los genera con la API de OpenAI a partir de una descripción en lenguaje natural, dentro de la línea de investigación Wodel-EDU de la EPS-UAM, basada en ingeniería dirigida por modelos y mutación.',
          tags: ['Python', 'API de OpenAI', 'LLMs', 'Wodel-EDU'],
        },
        {
          kind: 'Trabajo Fin de Grado',
          title: 'Herramientas de IA para la educación K-12',
          where: 'UTPL · Ecuador',
          period: '2023',
          desc: 'Acercar el aprendizaje automático a primaria y secundaria requiere herramientas adecuadas para cada edad. Evalué tres de ellas (PictoBlox, Machine Learning for Kids y LearningML) y comparé su utilidad para la enseñanza en el aula.',
          tags: ['IA en educación', 'Aprendizaje automático'],
        },
      ],
    },

    experience: {
      title: 'Experiencia',
      jobs: [
        {
          role: 'AI Developer (prácticas)',
          company: 'HVR Energy',
          period: 'Nov 2026 – actualidad',
          location: 'Alcobendas, Madrid',
          bullets: [
            'Desarrollé un modelo predictivo en Python (regresión lineal) que estima cuándo deben sustituirse componentes de las estaciones de repostaje de hidrógeno, como las válvulas, a partir del uso, la temperatura y el clima, como base para el mantenimiento predictivo.',
            'Analizo datos y tendencias de operación con Python y SQL sobre bases de datos PostgreSQL.',
            'Construí un dashboard de monitorización en Grafana conectado a PostgreSQL, con extracción de datos y alertas automáticas.',
            'Automatizo procesos internos con Python, n8n, Make y Power Automate.',
          ],
        },
        {
          role: 'Técnico de Soporte IT (N1/N2)',
          company: 'Coopmego',
          period: 'Ene 2024 – Jul 2024',
          location: 'Loja, Ecuador',
          bullets: [
            'Resolví incidencias de hardware y software para más de 80 usuarios internos y mejoré la trazabilidad con flujos de tickets en GLPI y Jira.',
            'Coordiné con el equipo de desarrollo el despliegue de actualizaciones críticas sin interrumpir el servicio.',
            'Implanté el soporte remoto con TeamViewer y AnyDesk, lo que redujo los tiempos de resolución.',
            'Desarrollé un script en Python para analizar el consumo de internet de los cajeros automáticos y verificar cada factura del proveedor antes de pagarla; así detecté un cobro incorrecto, que el proveedor corrigió.',
          ],
        },
        {
          role: 'Prácticas IT · Bases de datos y software',
          company: 'UTPL',
          period: 'Oct 2022 – Abr 2023',
          location: 'Loja, Ecuador',
          bullets: [
            'Mantuve y optimicé bases de datos institucionales, garantizando la integridad y la disponibilidad de datos críticos.',
            'Mejoré procesos del software interno y reduje fricciones operativas del equipo de administración.',
          ],
        },
        {
          role: 'Técnico de Mantenimiento de Redes',
          company: 'Telydata Telecomunicaciones',
          period: 'Oct 2019 – Dic 2022',
          location: 'Loja, Ecuador',
          bullets: [
            'Desplegué infraestructura de red para clientes residenciales y empresariales: routers, switches y cableado estructurado.',
            'Diagnostiqué y resolví fallos de conectividad en campo y en remoto, reduciendo el tiempo de inactividad.',
            'Monitoricé la red de forma continua para anticipar incidencias y cumplir la normativa del sector.',
          ],
        },
      ],
    },

    skills: {
      title: 'Habilidades',
      intro: 'Agrupadas por área y ligadas al trabajo donde las he usado.',
      usedIn: 'Dónde',
      groups: [
        {
          name: 'IA y machine learning',
          items: ['Python', 'scikit-learn', 'PyTorch', 'TensorFlow / Keras', 'Hugging Face', 'OpenCV', 'Modelos predictivos', 'APIs de LLMs (OpenAI, Gemini)', 'Voz a texto (whisper.cpp)'],
          evidence: 'HVR Energy (mantenimiento predictivo), TFM, Adaptech, predicción en Seúl, informes técnicos por voz',
        },
        {
          name: 'Datos y automatización',
          items: ['pandas', 'SQL / PostgreSQL', 'Grafana', 'Power BI', 'Excel avanzado', 'n8n', 'Make', 'Power Automate', 'APIs REST'],
          evidence: 'HVR Energy, análisis de facturas en Coopmego',
        },
        {
          name: 'Ingeniería de software',
          items: ['Python', 'JavaScript', 'Kotlin / Android', 'C++', 'Git', 'Docker', 'Pruebas automatizadas', 'CI/CD con GitHub Actions', 'Agile / Scrum'],
          evidence: 'RDS (215 pruebas e integración continua), Yatoy (app Android y CI/CD), Adaptech',
        },
        {
          name: 'Web y accesibilidad',
          items: ['HTML y CSS', 'Astro', 'Nuxt / Vue', 'Firebase', 'Cloudflare Workers', 'WCAG 2.1 AA', 'PWA'],
          evidence: 'RDS, Yatoy, RoundTable, este portfolio',
        },
        {
          name: 'Robótica y sistemas embebidos',
          items: ['ROS2', 'Docker', 'Raspberry Pi', 'GPIO', 'Sensores de ultrasonidos', 'Visión por computador'],
          evidence: 'Robot cuadrúpedo con ROS2 (evasión de obstáculos)',
        },
        {
          name: 'Infraestructura y soporte IT',
          items: ['Linux', 'Windows Server', 'Cisco', 'TCP/IP', 'LAN/WAN', 'VPN', 'Virtualización', 'Zabbix', 'ITIL', 'Jira', 'GLPI'],
          evidence: 'Telydata, Coopmego',
        },
      ],
    },

    education: {
      title: 'Formación',
      degreesLabel: 'Estudios',
      certsLabel: 'Cursos y formación complementaria',
      degrees: [
        {
          degree: 'Máster en Sistemas Interactivos Inteligentes',
          school: 'Universidad Autónoma de Madrid (UAM)',
          period: 'Sep 2025 – Jun 2027 (previsto)',
          notes: ['Beca de Excelencia', 'Matrícula de Honor en Interacción Persona-Ordenador'],
          detail: 'TFM sobre generación automática de ejercicios de programación con LLMs.',
        },
        {
          degree: 'Movilidad internacional · Asignaturas del Máster en Data Science',
          school: 'Eötvös Loránd University (ELTE), Budapest',
          period: 'Sep 2024 – Feb 2025',
          detail: 'Docencia en inglés.',
        },
        {
          degree: 'Ingeniería en Ciencias de la Computación',
          school: 'Universidad Técnica Particular de Loja (UTPL), Ecuador',
          period: '2018 – 2023',
          notes: ['Beca por excelencia académica y deportiva'],
          detail: 'TFG sobre herramientas de IA para la educación K-12.',
        },
      ],
      certs: [
        { name: 'ITIL 4 Foundation · curso de preparación (20 h)', issuer: 'Integra45', year: '2024' },
        { name: 'CCNA: Switching, Routing & Wireless Essentials', issuer: 'Cisco Networking Academy', year: '2022' },
        { name: 'Gestión de Proyectos y Metodología Agile', issuer: 'Santander Open Academy', year: '2024' },
        { name: 'Transformación Digital', issuer: 'Santander Open Academy · MIT Professional Education', year: '2024' },
      ],
    },

    contact: {
      title: 'Hablemos',
      subtitle:
        'Estoy abierto a empleo y colaboraciones en IA, datos y desarrollo de software. Escríbeme por email o desde el formulario.',
      email: EMAIL,
      linkedin: 'linkedin.com/in/dapillco47',
      github: 'github.com/davidpill47',
      formName: 'Nombre',
      formEmail: 'Email',
      formMessage: 'Mensaje',
      formSend: 'Enviar mensaje',
      formSending: 'Enviando…',
      formOk: 'Mensaje enviado. Te responderé lo antes posible.',
      formError: `No se ha podido enviar. Inténtalo de nuevo o escríbeme a ${EMAIL}.`,
    },

    footer: { built: 'Hecho con Astro', source: 'Código fuente' },
    notFound: { title: 'Página no encontrada', text: 'La dirección que buscas no existe o ha cambiado.', back: 'Volver al inicio' },
  },

  // ──────────────────────────────────────────────────────────
  // ENGLISH
  // ──────────────────────────────────────────────────────────
  en: {
    meta: {
      title: 'David Pillco · Computer Science Engineer · Applied AI & Interactive Systems',
      description:
        'Portfolio of David Pillco, a computer science engineer based in Madrid. MSc in Intelligent Interactive Systems (UAM). Projects in applied AI, adaptive systems, accessibility and software development.',
      locale: 'en_US',
    },
    a11y: {
      skip: 'Skip to content',
      menu: 'Open or close the menu',
      theme: 'Switch between light and dark theme',
      langSwitch: 'Leer esta página en español',
      external: '(opens in a new tab)',
    },
    nav: {
      about: 'About',
      projects: 'Projects',
      research: 'Research',
      experience: 'Experience',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
    },

    hero: {
      status: 'Open to new opportunities',
      greeting: "Hi, I'm",
      name: 'David Pillco',
      role: 'Computer Science Engineer · Applied AI & Interactive Systems',
      pitch:
        "I apply AI to real problems. I'm an AI Developer intern at HVR Energy, building predictive-maintenance models and monitoring dashboards, and I'm studying the MSc in Intelligent Interactive Systems at UAM on an excellence scholarship, focused on intelligent tutors, LLMs and accessibility. Before that, 3+ years in networking and IT support.",
      badges: ['Madrid, Spain', 'Excellence Scholarship · UAM', 'Native Spanish · English B2'],
      btnProjects: 'View projects',
      btnCV: 'Download CV',
      btnContact: 'Get in touch',
      cvHref: '/cv-david-pillco-en.pdf',
      cvFile: 'CV_David_Pillco_Yaruqui_EN.pdf',
    },

    about: {
      title: 'About me',
      paragraphs: [
        'I started in Ecuador, deploying and maintaining networks for residential and business clients, and then moved into IT support. That is where I learned to solve real problems while real users were waiting for the fix, and I still work that way.',
        "After taking Data Science courses at Eötvös Loránd University in Budapest, I moved to Madrid for the MSc in Intelligent Interactive Systems at UAM. I'm most interested in where AI meets people: user modelling, adaptive systems, accessibility and LLMs for education. That thread started with my bachelor's thesis and continues in my master's thesis.",
        "Today I combine the master's with an internship as an AI Developer at HVR Energy, a company that runs hydrogen refueling stations. I'm looking for a demanding engineering team where I can contribute from day one and keep learning, while staying close to research.",
      ],
      stats: [
        { value: '3+', label: 'years of IT experience' },
        { value: '3', label: 'countries: Ecuador, Hungary and Spain' },
        { value: '60+', label: 'tests written in my latest project' },
      ],
    },

    projects: {
      title: 'Projects',
      intro: "A selection of what I've built, with my specific role in each one.",
      featuredLabel: 'Featured',
      otherLabel: 'More projects',
      contribution: 'My contribution',
      results: 'Results',
      code: 'Code',
      demo: 'Demo',
      featured: [
        {
          name: 'RDS · Automated Medical Appointment Booking',
          context: "UAM Master's · Team of 3 · 2026",
          summary:
            'Booking a medical appointment with private insurance means checking the policy, finding a slot and confirming separately. As a team, we built a system that handles it in a single form: it verifies the insurance, finds a free slot across hospitals and confirms the appointment, in three languages (es, en, zh) using only the Python standard library.',
          role: 'Owner of 2 of the 4 system domains: insurance verification, and accessibility & mobile.',
          bullets: [
            'Implemented the insurance rules (waiting periods and per-specialty prior authorization with expiry) without changing the shared contract between domains, backed by 23 tests of my own.',
            'Brought the interface to WCAG 2.1 AA: a custom accessibility panel (text size, theme, high contrast ≥ 7:1 and reduced motion), per-field errors and a review step before booking, with 39 accessibility tests.',
            'Added calendar export (an .ics file generated in the browser, with no personal data) and printing for confirmed appointments.',
          ],
          metrics: [
            { value: '215', label: 'automated tests (60+ mine)' },
            { value: 'AA', label: 'WCAG 2.1' },
            { value: '0', label: 'external dependencies' },
          ],
          stack: ['Python', 'SQLite', 'JavaScript', 'HTML/CSS', 'unittest', 'GitHub Actions'],
          image: {
            src: '/projects/rds-cita-previa.webp',
            alt: 'Confirmed-appointment screen in RDS, showing the confirmation code, date, hospital and specialty.',
            width: 960,
            height: 696,
          },
          code: 'https://github.com/StarVoyager-code/rds-cita-previa',
          note: 'Team repository',
        },
        {
          name: 'Yatoy · Real-time arrival and departure alerts',
          context: 'Solo project · 2026',
          summary:
            'Knowing whether someone has arrived safely usually means asking, or sharing a location with no control over it. I designed a system that automatically lets a trusted group know when someone arrives at or leaves their usual places, with location sharing that is voluntary, always visible and can be paused at any time.',
          role: 'Designed, built and deployed end to end: Android app, web app, backend, database and CI/CD.',
          bullets: [
            'Android app in Kotlin with a foreground service and geofences. A custom detector, independent of Android and covered by tests, confirms each arrival or departure across several readings so GPS jumps do not trigger false alerts.',
            'Backend on Cloudflare Workers that verifies the Firebase identity on every request, manages invite codes that expire after 48 h and sends push notifications (FCM). A scheduled job alerts the group if a phone stops reporting for 2.5 h.',
            'Firestore security rules tested in the emulator (only the server creates groups and invites; nobody can turn on someone else’s location), plus a progressive web app with a map and a home-screen widget.',
            'Continuous integration and deployment with GitHub Actions, including an end-to-end test of the app on a virtual Android device.',
          ],
          metrics: [
            { value: '48', label: 'automated tests, plus an Android E2E test' },
            { value: '3', label: 'layers: Android, web and backend' },
            { value: '6', label: 'days from first commit to deployment' },
          ],
          stack: ['Kotlin', 'Android', 'Cloudflare Workers', 'Firebase', 'JavaScript', 'Leaflet', 'GitHub Actions'],
          note: 'Private code · available on request',
        },
        {
          name: 'Adaptech · Adaptive Intelligent Tutor',
          context: "UAM Master's · Solo project",
          summary:
            'Programming tutors tend to treat every student the same and rely on disruptive questionnaires to personalize. Adaptech is an intelligent tutor for learning Python that infers the student\'s profile from how they write and run code, and adapts challenges and help in real time.',
          bullets: [
            "Silently logs editor events (edits, runs, pauses and hint requests) and computes 4 traits from Zuckerman's Alternative Five model.",
            'Classifies the student into 7 profiles (stuck, anxious, explorer, perfectionist…) and adjusts difficulty and challenge type.',
            'Generates profile-specific pedagogical feedback with the Gemini API.',
          ],
          metrics: [
            { value: '4', label: 'inferred traits' },
            { value: '7', label: 'student profiles' },
            { value: '12', label: 'challenges across 3 levels' },
          ],
          stack: ['JavaScript', 'Monaco Editor', 'Skulpt', 'Gemini API'],
          code: 'https://github.com/davidpill47/AdapTech',
        },
        {
          name: 'Seoul Bike-Sharing Demand Prediction',
          context: "UAM Master's · Machine Learning",
          summary:
            'Bike-sharing systems need to anticipate demand to rebalance bikes in time. I built a model that predicts hourly demand in Seoul from weather, time and calendar features, reaching R² = 0.82 on the test set.',
          bullets: [
            'Exploratory analysis showed that temperature (r = 0.54) and hour of day (r = 0.41) clearly drive demand.',
            'Compared Ridge, MLP (single and ensemble) and SVR using cross-validation and hyperparameter search (GridSearchCV).',
            'SVR was the best model (R² = 0.82 on test) versus 0.54 for Ridge, showing that the relationship is clearly non-linear.',
          ],
          metrics: [
            { value: '0.82', label: 'test R² with SVR' },
            { value: '0.54', label: 'test R² with the linear model' },
          ],
          stack: ['Python', 'scikit-learn', 'pandas', 'seaborn'],
          code: 'https://github.com/davidpill47/seoul-bike-sharing-prediction',
        },
      ],
      other: [
        {
          name: 'On-device AI voice reports for technical support',
          context: 'Solo project · 2026',
          desc: 'Writing up a technical intervention takes time, and generic dictation struggles with technical terms and needs a connection. I built an Android app where the technician dictates the report section by section while working and gets text ready to share, processed entirely on the phone: offline, and the audio never leaves the device. I integrated whisper.cpp in C++ through JNI, with three models and automatic loading of the library optimized for the phone’s processor; designed an audio algorithm that shortens long pauses based on background noise so no sentence is lost; and added a configurable technical vocabulary and translation into English. CI builds the native library and the APK, validates the transcription with synthesized audio and tests the app on a virtual Android device.',
          stack: ['Java', 'Android', 'C++', 'JNI', 'whisper.cpp', 'GitHub Actions'],
          note: 'Private code',
        },
        {
          name: 'ROS2 Quadruped Robot',
          context: "UAM Master's · Team project",
          desc: "A quadruped robot that moves autonomously needs to detect obstacles and react in time. As a team, we built the software for a real robot dog with a multi-node ROS2 architecture (OpenCV vision, gamepad control and battery telemetry), deployed with Docker on a Raspberry Pi. My part: the ultrasonic sensor and obstacle-avoidance nodes, their integration with the robot's movement actions, and audio cues during manoeuvres.",
          stack: ['ROS2', 'Python', 'OpenCV', 'Docker', 'Raspberry Pi'],
          note: 'Private team repository',
        },
        {
          name: 'RoundTable · Group Decision-Making',
          context: "UAM Master's · Team project",
          desc: 'Making a group decision over chat drags on and makes consensus hard to see. As a team, we built a progressive web app for deciding in real time: create a table, invite participants, propose options and vote. I built the voting phase and the real-time results view, and contributed to the rest of the app.',
          stack: ['Nuxt 4', 'Vue 3', 'Vuetify', 'Pinia', 'Firebase'],
          code: 'https://github.com/acevezl/roundtable-app',
        },
      ],
    },

    research: {
      title: 'Research',
      intro:
        'My academic focus is AI for education: how to generate, adapt and assess learning content automatically.',
      interestsLabel: 'Interests',
      interests: ['AI in education', 'LLMs', 'User modelling', 'Adaptive systems', 'Accessibility', 'Human-computer interaction'],
      items: [
        {
          kind: "Master's thesis",
          title: 'eduPy · LLM assistant for creating programming exercises',
          where: 'Escuela Politécnica Superior · UAM',
          period: 'In progress',
          desc: "Writing good programming exercises (problem statement, plausible wrong answers and feedback) takes teachers a lot of time. I am building a Python assistant that generates them with the OpenAI API from a natural-language description, within the Wodel-EDU research line at UAM's Escuela Politécnica Superior, which builds on model-driven engineering and mutation.",
          tags: ['Python', 'OpenAI API', 'LLMs', 'Wodel-EDU'],
        },
        {
          kind: "Bachelor's thesis",
          title: 'AI tools for K-12 education',
          where: 'UTPL · Ecuador',
          period: '2023',
          desc: 'Bringing machine learning into primary and secondary school requires tools suited to each age group. I evaluated three of them (PictoBlox, Machine Learning for Kids and LearningML) and compared how useful they are for classroom teaching.',
          tags: ['AI in education', 'Machine learning'],
        },
      ],
    },

    experience: {
      title: 'Experience',
      jobs: [
        {
          role: 'AI Developer (Intern)',
          company: 'HVR Energy',
          period: 'Nov 2026 – present',
          location: 'Alcobendas, Madrid',
          bullets: [
            'Built a predictive model in Python (linear regression) that estimates when hydrogen refueling station components, such as valves, need replacing based on usage, temperature and weather, as the basis for predictive maintenance.',
            'Analyze operational data and trends with Python and SQL on PostgreSQL databases.',
            'Built a Grafana monitoring dashboard connected to PostgreSQL, with data extraction and automated alerts.',
            'Automate internal processes with Python, n8n, Make and Power Automate.',
          ],
        },
        {
          role: 'IT Support Technician (L1/L2)',
          company: 'Coopmego',
          period: 'Jan 2024 – Jul 2024',
          location: 'Loja, Ecuador',
          bullets: [
            'Resolved hardware and software incidents for 80+ internal users and improved traceability with ticketing workflows in GLPI and Jira.',
            'Coordinated critical update rollouts with the development team without service interruptions.',
            'Introduced remote support with TeamViewer and AnyDesk, which reduced resolution times.',
            'Wrote a Python script to analyze ATM internet usage and check each provider invoice before payment, which uncovered an incorrect charge that the provider then corrected.',
          ],
        },
        {
          role: 'IT Intern · Databases & Software',
          company: 'UTPL',
          period: 'Oct 2022 – Apr 2023',
          location: 'Loja, Ecuador',
          bullets: [
            'Maintained and optimized institutional databases, ensuring the integrity and availability of critical data.',
            'Improved internal software processes, reducing operational friction for the administration team.',
          ],
        },
        {
          role: 'Network Maintenance Technician',
          company: 'Telydata Telecomunicaciones',
          period: 'Oct 2019 – Dec 2022',
          location: 'Loja, Ecuador',
          bullets: [
            'Deployed network infrastructure for residential and business clients: routers, switches and structured cabling.',
            'Diagnosed and fixed connectivity failures on site and remotely, reducing client downtime.',
            'Monitored the network continuously to anticipate incidents and meet industry regulations.',
          ],
        },
      ],
    },

    skills: {
      title: 'Skills',
      intro: "Grouped by area and linked to the work where I've used them.",
      usedIn: 'Used in',
      groups: [
        {
          name: 'AI & machine learning',
          items: ['Python', 'scikit-learn', 'PyTorch', 'TensorFlow / Keras', 'Hugging Face', 'OpenCV', 'Predictive models', 'LLM APIs (OpenAI, Gemini)', 'Speech-to-text (whisper.cpp)'],
          evidence: "HVR Energy (predictive maintenance), master's thesis, Adaptech, Seoul demand prediction, on-device voice reports",
        },
        {
          name: 'Data & automation',
          items: ['pandas', 'SQL / PostgreSQL', 'Grafana', 'Power BI', 'Advanced Excel', 'n8n', 'Make', 'Power Automate', 'REST APIs'],
          evidence: 'HVR Energy, invoice analysis at Coopmego',
        },
        {
          name: 'Software engineering',
          items: ['Python', 'JavaScript', 'Kotlin / Android', 'C++', 'Git', 'Docker', 'Automated testing', 'CI/CD with GitHub Actions', 'Agile / Scrum'],
          evidence: 'RDS (215 tests and continuous integration), Yatoy (Android app and CI/CD), Adaptech',
        },
        {
          name: 'Web & accessibility',
          items: ['HTML & CSS', 'Astro', 'Nuxt / Vue', 'Firebase', 'Cloudflare Workers', 'WCAG 2.1 AA', 'PWA'],
          evidence: 'RDS, Yatoy, RoundTable, this portfolio',
        },
        {
          name: 'Robotics & embedded systems',
          items: ['ROS2', 'Docker', 'Raspberry Pi', 'GPIO', 'Ultrasonic sensors', 'Computer vision'],
          evidence: 'ROS2 quadruped robot (obstacle avoidance)',
        },
        {
          name: 'Infrastructure & IT support',
          items: ['Linux', 'Windows Server', 'Cisco', 'TCP/IP', 'LAN/WAN', 'VPN', 'Virtualization', 'Zabbix', 'ITIL', 'Jira', 'GLPI'],
          evidence: 'Telydata, Coopmego',
        },
      ],
    },

    education: {
      title: 'Education',
      degreesLabel: 'Degrees',
      certsLabel: 'Courses & additional training',
      degrees: [
        {
          degree: 'MSc in Intelligent Interactive Systems',
          school: 'Universidad Autónoma de Madrid (UAM)',
          period: 'Sep 2025 – Jun 2027 (expected)',
          notes: ['Excellence Scholarship', 'Highest distinction (Matrícula de Honor) in Human-Computer Interaction'],
          detail: "Master's thesis on automatic generation of programming exercises with LLMs.",
        },
        {
          degree: "International exchange · Courses from the MSc in Data Science",
          school: 'Eötvös Loránd University (ELTE), Budapest',
          period: 'Sep 2024 – Feb 2025',
          detail: 'Taught in English.',
        },
        {
          degree: 'BSc in Computer Science Engineering',
          school: 'Universidad Técnica Particular de Loja (UTPL), Ecuador',
          period: '2018 – 2023',
          notes: ['Academic and sports merit scholarship'],
          detail: "Bachelor's thesis on AI tools for K-12 education.",
        },
      ],
      certs: [
        { name: 'ITIL 4 Foundation · exam-prep course (20 h)', issuer: 'Integra45', year: '2024' },
        { name: 'CCNA: Switching, Routing & Wireless Essentials', issuer: 'Cisco Networking Academy', year: '2022' },
        { name: 'Project Management & Agile Methodology', issuer: 'Santander Open Academy', year: '2024' },
        { name: 'Digital Transformation', issuer: 'Santander Open Academy · MIT Professional Education', year: '2024' },
      ],
    },

    contact: {
      title: "Let's talk",
      subtitle:
        "I'm open to jobs and collaborations in AI, data and software development. Email me or use the form.",
      email: EMAIL,
      linkedin: 'linkedin.com/in/dapillco47',
      github: 'github.com/davidpill47',
      formName: 'Name',
      formEmail: 'Email',
      formMessage: 'Message',
      formSend: 'Send message',
      formSending: 'Sending…',
      formOk: "Message sent. I'll get back to you as soon as I can.",
      formError: `The message couldn't be sent. Please try again or email me at ${EMAIL}.`,
    },

    footer: { built: 'Built with Astro', source: 'Source code' },
    notFound: { title: 'Page not found', text: "The page you're looking for doesn't exist or has moved.", back: 'Back to home' },
  },
}
