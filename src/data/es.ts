import type { SiteContent } from './types';

export const es: SiteContent = {
  meta: {
    home: {
      title: 'RENOVO — AI Web Studio: rediseño e IA',
      description:
        'Modernizamos sitios web desactualizados, creamos webs con asistente de IA integrado y desarrollamos aplicaciones con backend real. En semanas.',
    },
    relaunch: {
      title: 'Rediseño y modernización web | RENOVO',
      description:
        'Su web se ve y carga como si fuera de hace años. La reconstruimos con estándares actuales: rápida, mobile-first y multilingüe, normalmente en tres a cinco semanas.',
    },
    ai: {
      title: 'Sitios web con asistente de IA integrado | RENOVO',
      description:
        'Creamos sitios web que incluyen un asistente de chat basado en su propio contenido, que responde preguntas sobre servicios, precios y horarios las 24 horas.',
    },
    apps: {
      title: 'Aplicaciones web con backend real | RENOVO',
      description:
        'Sistemas de reservas, portales, dashboards y MVPs. Aplicaciones full-stack con base de datos, API y autenticación: software de producción, no prototipos.',
    },
    work: {
      title: 'Proyectos — sitios web del estudio | RENOVO',
      description:
        'Proyectos en línea: centros de terapia, una tienda de camas, una escuela con área de miembros, una marca de glamping, un cantautor y lo que construimos ahora.',
    },
    'case-physio': {
      title: 'Caso: web para una clínica de fisioterapia | RENOVO',
      description:
        'Diseño y desarrollo web para una clínica de fisioterapia en Fürth, Alemania — cada tratamiento explicado con claridad y construido mobile-first.',
    },
    'case-bauernfeind': {
      title: "Caso: Betten Bauernfeind — rediseño de una tienda de camas",
      description:
        "Rediseño para una tienda familiar de camas en Fürth, Alemania: un sitio nuevo cuyas ofertas, horarios y novedades edita la propia tienda. Sin cookies.",
    },
    'case-homemed': {
      title: "Caso: HomeMed — sitio web con área de miembros | RENOVO",
      description:
        "De Wix a un sitio con área de miembros propia: videos, seminarios en vivo, preparación del examen y foro para una escuela de naturopatía en Alemania.",
    },
    'case-brickwater': {
      title: "Caso: Brickwater — la web de un cantautor",
      description:
        "Rediseño de la web de Brickwater, un proyecto solista de indie, folk y punk de Núremberg: lanzamientos con letras, videos y fechas de conciertos en alemán e inglés, sin cookies.",
    },
    'case-kreisel': {
      title: 'Caso: Therapiezentrum am Kreisel — rediseño de un centro de terapia',
      description:
        'Rediseño de un centro de fisioterapia y terapia ocupacional en Herzogenaurach con enfoque en neurología: de Wix a una web rápida en alemán e inglés sin cookies.',
    },
    'case-ikuna': {
      title: 'Caso: Ikuna Glamping — marca y web | RENOVO',
      description:
        'Marca y sitio web visual para un refugio de glamping en Antioquia — rápido en conexiones móviles rurales y con la atmósfera para vender la experiencia.',
    },
    about: {
      title: 'El estudio — así trabaja RENOVO | AI Web Studio',
      description:
        'Un estudio web AI-first entre Alemania y Colombia. Cómo trabajamos, en qué creemos al construir sitios web y quién está detrás del estudio.',
    },
    contact: {
      title: 'Iniciar un proyecto — revisión web gratuita | RENOVO',
      description:
        'Envíenos su sitio web actual y reciba una valoración honesta de qué lo está frenando. Respondemos personalmente en español, inglés o alemán.',
    },
    check: {
      title: 'Análisis web gratuito — velocidad y SEO | RENOVO',
      description:
        'Analice su web gratis: velocidad, accesibilidad, calidad técnica y preparación para buscadores, medido por Google PageSpeed Insights y explicado claro.',
    },
    pricing: {
      title: 'Precios — lo que cuesta una web o una aplicación web | RENOVO',
      description:
        'Lo que cuesta una web con nosotros: 1.200 € fijos hasta seis páginas, desde 1.900 € con gestor de contenidos, aplicaciones web desde 4.900 €. Mantenimiento 39 € al mes.',
    },
    imprint: {
      title: 'Aviso legal — información según § 5 DDG | RENOVO',
      description:
        'Aviso legal de RENOVO AI Web Studio conforme al § 5 DDG: prestador del servicio, datos de contacto, información fiscal y responsabilidad editorial.' },
    privacy: {
      title: 'Política de privacidad — sin cookies | RENOVO',
      description: 'Cómo trata los datos RENOVO: sin cookies, sin analítica, fuentes propias, y qué transmiten el análisis web y el asistente de chat. Sus derechos bajo el RGPD.',
    },
  },

  nav: {
    items: [
      { page: 'relaunch', label: 'Rediseño' },
      { page: 'ai', label: 'Asistente IA' },
      { page: 'apps', label: 'Aplicaciones' },
      { page: 'work', label: 'Proyectos' },
      { page: 'home', hash: 'references', label: 'Referencias' },
      { page: 'pricing', label: 'Precios' },
      { page: 'about', label: 'Estudio' },
      { page: 'check', label: 'Análisis gratis' },
    ],
    cta: 'Iniciar un proyecto',
    menuLabel: 'Navegación principal',
    langsLabel: 'Idioma',
    homeAria: 'RENOVO — inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },

  footer: {
    blurb:
      'Un estudio web AI-first. Reconstruimos sitios web desactualizados, integramos asistentes de IA y desarrollamos aplicaciones con backend real.',
    servicesLabel: 'Servicios',
    studioLabel: 'Estudio',
    contactLabel: 'Contacto',
    locations: 'Fürth · área metropolitana de Núremberg ↔ Medellín, Colombia',
    legalImprint: 'Aviso legal',
    legalPrivacy: 'Privacidad',
    colophon: 'Hecho a mano con un flujo de trabajo AI-first. Sin rastreadores, sin cookies.',
  },

  whatsapp: {
    label: 'WhatsApp',
    aria: 'Escríbanos por WhatsApp',
    prefill: 'Hola RENOVO — tengo una pregunta sobre mi sitio web.',
  },

  home: {
    eyebrow: 'Rediseño web · Asistentes de IA · Aplicaciones web',
    headline: ['Sitios web modernos.', 'Aplicaciones web reales.'],
    sub: 'Modernizamos sitios web desactualizados, creamos webs con un asistente de IA que responde a sus clientes a toda hora, y desarrollamos aplicaciones con backend real — en semanas, no en trimestres.',
    ctaPrimary: 'Pedir una revisión gratuita',
    ctaSecondary: 'Ver proyectos',
    checkNote: 'Gratis, sin registro. Las mediciones de Google en unos 30 segundos.',
    checkPrivacyNote:
      'No se envía nada hasta que pulse el botón. Entonces la dirección y su dirección IP se envían a Google PageSpeed Insights.',
    facts: [
      { value: '3–5 semanas', label: 'del inicio al lanzamiento' },
      { value: '100/100', label: 'puntuación Lighthouse habitual' },
      { value: 'ES · EN · DE', label: 'multilingüe de fábrica' },
    ],
    transformer: {
      before: 'Antes',
      after: 'Después',
      showBefore: 'mostrar el sitio antiguo',
      showAfter: 'mostrar el sitio nuevo',
      hint: 'Arrastre para comparar — a la izquierda el sitio antiguo, a la derecha el que construimos.',
      pickLabel: 'Elija un rediseño para comparar',
      projects: [
        { key: 'kreisel', label: 'Therapiezentrum am Kreisel', status: 'En vivo', alt: 'La página de inicio antigua y la nueva del Therapiezentrum am Kreisel, un centro de terapia en Herzogenaurach', link: { label: 'therapie-am-kreisel.de', url: 'https://www.therapie-am-kreisel.de' } },
        { key: 'physio', label: 'Physio & Ergo Fürth', status: 'En vivo', alt: 'La página de inicio antigua y la nueva de Physio & Ergo am Fürther Hauptbahnhof, un centro de terapia en Fürth', link: { label: 'physio-und-ergo-fuerth.de', url: 'https://www.physio-und-ergo-fuerth.de' } },
        { key: 'bauernfeind', label: 'Betten Bauernfeind', status: 'En vivo', alt: 'La página de inicio antigua y la nueva de Betten Bauernfeind, una tienda de camas en Fürth', link: { label: 'bettenbauernfeind.de', url: 'https://bettenbauernfeind.de' } },
        { key: 'homemed', label: 'HomeMed', status: 'En vivo', alt: 'La página de inicio antigua y la nueva de HomeMed, una escuela de naturopatía', link: { label: 'homemed.info', url: 'https://homemed.info' } },
        { key: 'davidleutert', label: 'David Leutert', status: 'En revisión del cliente', alt: 'La página de inicio antigua y la nueva de David Leutert, ilustrador y rotulista en Berlín' },
      ],
    },
    services: {
      eyebrow: 'Qué hacemos',
      title: 'Cómo creamos, optimizamos y modernizamos su presencia web.',
      intro:
        'Cada proyecto empieza con la misma pregunta: ¿qué necesita realmente su negocio para ganar más clientes en línea?',
      more: 'Saber más',
    },
    work: {
      eyebrow: 'Proyectos seleccionados',
      title: 'Proyectos reales. Vea exactamente qué construimos.',
      intro: 'Sitios web en línea y en uso todos los días, desde consultorios de terapia hasta un cantautor.',
      more: 'Todos los proyectos',
    },
    process: {
      eyebrow: 'Cómo funciona',
      title: 'Cuatro pasos. Sin sobrecoste de agencia.',
      steps: [
        {
          title: 'Revisión gratuita',
          body: 'Envíenos su sitio actual. Recibe una valoración honesta de qué vale la pena cambiar — y qué no.',
        },
        {
          title: 'Propuesta cerrada',
          body: 'Alcance, precio y fecha de lanzamiento en lenguaje claro. Sin facturación por horas ni sorpresas al final.',
        },
        {
          title: 'Construcción',
          body: 'Ve el resultado real desde la primera semana, y cada semana después. Sus comentarios entran de inmediato.',
        },
        {
          title: 'Lanzamiento y entrega',
          body: 'Desplegado, documentado y suyo. Seguimos disponibles para cambios si así lo quiere.',
        },
      ],
    },
    references: {
      title: 'Lo que dicen nuestros clientes.',
      intro: 'En sus propias palabras, de las personas cuyos sitios web hemos creado.',
      pause: 'Pausar',
      play: 'Reanudar',
      items: [
        {
          key: 'kreisel',
          client: 'Therapiezentrum am Kreisel',
          approvedOn: '2026-12-18',
          logo: { width: 180, height: 192 },
          url: 'https://www.therapie-am-kreisel.de',
          quote:
            'Nuestro nuevo sitio web por fin muestra lo que somos: neurología, fisioterapia y terapia ocupacional, de forma clara y moderna. Participamos en cada paso, y fue más rápido de lo que creíamos posible.',
        },
        {
          key: 'physio',
          client: 'Physio & Ergo am Fürther Hauptbahnhof',
          approvedOn: '2026-12-18',
          logo: { width: 751, height: 192 },
          url: 'https://www.physio-und-ergo-fuerth.de',
          quote:
            'Trabajar juntos fue sencillo y siempre cercano. Cada semana veíamos la versión actual y podíamos opinar enseguida. El resultado se ve de alta calidad y es igual de claro en el móvil que en el ordenador.',
        },
        {
          key: 'bauernfeind',
          client: 'Betten Bauernfeind',
          approvedOn: '2026-12-18',
          logo: { width: 489, height: 192 },
          url: 'https://bettenbauernfeind.de',
          quote:
            'Después de más de 70 años en el negocio, queríamos una web a la altura de nuestro oficio. Eso es exactamente lo que recibimos, con mucha atención al detalle. Y ahora podemos cambiar ofertas y horarios nosotros mismos.',
        },
        {
          key: 'homemed',
          client: 'HomeMed Heilpraktikerschule',
          approvedOn: '2026-12-18',
          logo: { width: 334, height: 192 },
          url: 'https://homemed.info',
          quote:
            'Sitio web, área de miembros, gestión de cursos: un proyecto grande, y aun así la comunicación fue siempre clara y de igual a igual. Nuestras ideas se tomaron en serio y se pusieron en práctica rápido.',
        },
        {
          key: 'ikuna',
          client: 'Ikuna Glamping',
          approvedOn: '2026-12-18',
          logo: { width: 316, height: 192 },
          url: 'https://ikunaglamping.com',
          quote:
            'Construyeron nuestra marca y nuestra web al mismo tiempo, y se nota: todo transmite la calma de la montaña. Siempre nos sentimos parte del proceso, y el resultado superó lo que imaginábamos.',
        },
      ],
    },
  },

  cms: {
    cardTitle: "Sitios web que usted mismo edita",
    cardDesc: "Cambie textos, ofertas, horarios o su equipo cuando quiera, en un gestor de contenidos hecho a la medida de su sitio, no en uno genérico y sobrecargado.",
    title: "Un sitio web que usted mismo puede editar.",
    body: "Si su contenido cambia a menudo, construimos su sitio con su propio sistema de gestión de contenidos. Usted inicia sesión, cambia lo que necesita y publica, sin programador y sin esperas. Lo configuramos según sus páginas reales: ve los campos que usa y nada más.",
    points: [
      "Textos, imágenes, ofertas y horarios, editados por usted",
      "Configurado según sus páginas: solo los campos que realmente usa",
      "Necesita un backend, por eso empieza en 1.900 €; el precio final queda fijado por escrito antes de empezar",
    ],
    exampleTitle: "Ejemplo: Betten Bauernfeind",
    exampleText: "Una tienda familiar de camas en Fürth, hecha con Wagtail: los dueños pueden actualizar ofertas y horarios ellos mismos.",
    exampleLink: "Ver el proyecto",
  },

  services: {
    relaunch: {
      navLabel: 'Rediseño',
      cardTitle: 'Rediseño y modernización web',
      cardDesc:
        'Su sitio parece de 2014 y carga igual. Lo reconstruimos — el mismo negocio, con estándares actuales y, si quiere, un sistema para editarlo usted mismo.',
      eyebrow: 'Servicio 01',
      title: 'Un sitio web que por fin está a la altura de su negocio.',
      lead: 'La mayoría de los sitios web de empresa se hicieron hace años, por alguien que ya no está. Cargan lento, se rompen en el móvil y mandan clientes a la competencia sin que usted se entere. Los reconstruimos desde cero — para clínicas, oficios, despachos y comercios en Fürth, Núremberg y su área metropolitana, y en remoto para clientes de cualquier lugar.',
      problem: {
        title: 'Lo que le cuesta una web desactualizada',
        body: 'Los visitantes deciden en segundos. Un sitio lento, recargado o roto en el móvil dice que su negocio se quedó atrás, sea verdad o no. Los buscadores lo posicionan más abajo, así que menos gente lo encuentra. Y cada consulta que no llega es invisible: al cliente que se fue nunca lo ve.',
      },
      solution: {
        title: 'Qué hacemos al respecto',
        body: 'Conservamos lo que funciona de su negocio y reconstruimos todo lo demás: estructura clara, textos honestos, código moderno y rápido, y un diseño que se ve actual durante años, no meses. Su contenido se conserva, su posicionamiento queda protegido, y el nuevo sitio se construye para que alguien sin perfil técnico pueda mantenerlo. Si quiere cambiar textos, ofertas u horarios usted mismo, construimos el sitio con su propio sistema de gestión de contenidos — hecho a la medida de su contenido, sin nada que nunca vaya a usar.',
      },
      includesLabel: 'Qué incluye',
      includes: [
        'Diseño y desarrollo de una sola mano',
        'Mobile-first, probado en dispositivos reales',
        'Excelentes Core Web Vitals y SEO técnico',
        'Multilingüe donde lo necesite (ES / EN / DE)',
        'Contenido existente migrado, sin perder nada',
        'Marcado accesible y hosting respetuoso con los datos',
        'Despliegue, documentación y entrega',
      ],
      forWhomLabel: 'Encaja bien si',
      forWhom: [
        'Su sitio se rediseñó por última vez hace más de cuatro años',
        'Se ve mal o es difícil de usar en el móvil',
        'Le da reparo enviar el enlace a un cliente nuevo',
        'Nadie en la empresa sabe cómo cambiar los textos',
      ],
      faqLabel: 'Preguntas frecuentes',
      faq: [
        {
          q: '¿Cuánto tarda un rediseño?',
          a: 'La mayoría de sitios de empresa pasan del inicio al lanzamiento en tres a cinco semanas. Los sitios grandes, con muchas páginas o varios idiomas, tardan más — en cualquier caso recibe una fecha cerrada en la propuesta.',
        },
        {
          q: '¿Perderemos nuestro posicionamiento en Google?',
          a: 'No. Las URLs existentes se mapean y redirigen, el contenido y los metadatos se conservan, y el sitio nuevo es técnicamente más sólido que el anterior. El posicionamiento suele mejorar, no caer.',
        },
        {
          q: '¿Podemos editar el sitio nosotros mismos?',
          a: 'Sí. Acordamos desde el principio qué partes quiere cambiar usted. Para unas pocas líneas de texto basta una solución sencilla; si actualiza contenido con frecuencia, construimos el sitio con su propio sistema de gestión de contenidos: páginas, ofertas, horarios o equipo como formularios claros, nada más que aprender. La tienda de camas Betten Bauernfeind, por ejemplo, tiene uno para sus ofertas y horarios. Se lo explicamos todo en la entrega. Un sitio con su propio sistema de edición necesita un backend; empieza en 1.900 €.',
        },
        {
          q: '¿Cuánto cuesta?',
          a: 'El rediseño de una web de hasta seis páginas cuesta 1.200 € fijos; con su propio sistema de gestión de contenidos empieza en 1.900 €. Los precios están publicados, así que puede verlos antes de escribirnos. Los rediseños más grandes o complejos se presupuestan aparte, y también en ese caso recibe un precio cerrado antes de empezar.',
        },
      ],
    },

    ai: {
      navLabel: 'Asistente IA',
      cardTitle: 'Sitios web con asistente de IA integrado',
      cardDesc:
        'Su nuevo sitio puede incluir un asistente de chat que responde preguntas de clientes desde su propio contenido, de día y de noche.',
      eyebrow: 'Servicio 02',
      title: 'Un sitio web que responde preguntas mientras usted duerme.',
      lead: 'Las mismas preguntas llegan una y otra vez: qué ofrecen, cuánto cuesta, cuál es el horario, atienden mi seguro. Construimos sitios web con un asistente de chat que las responde desde su propio contenido — sus clientes reciben respuesta al instante y usted recupera sus noches.',
      problem: {
        title: 'Las preguntas no paran',
        body: 'Cada consulta que la web podría haber respondido termina en una llamada, un correo o un cliente perdido que no tuvo ganas de preguntar. Fuera del horario es peor: quien mira su sitio a las nueve de la noche simplemente se va, y usted nunca se entera.',
      },
      solution: {
        title: 'Un asistente que sí conoce su negocio',
        body: 'Cuando construimos su sitio, podemos incluir un asistente de chat basado en su propio contenido: servicios, precios, horarios y preguntas frecuentes. Responde en el idioma del visitante, lo lleva a la página correcta y le indica cómo contactarles cuando una pregunta necesita una persona. Usted controla qué sabe y qué dice.',
      },
      includesLabel: 'Qué incluye',
      includes: [
        'Un asistente de chat integrado en el sitio que entregamos',
        'Basado en sus servicios, precios y preguntas frecuentes',
        'Responde en español, inglés y alemán',
        'Deriva a correo o teléfono cuando corresponde',
        'Usted define el tono y los límites',
        'Fácil de actualizar cuando su negocio cambia',
      ],
      forWhomLabel: 'Encaja bien si',
      forWhom: [
        'Responde las mismas preguntas todas las semanas',
        'Sus clientes visitan la web fuera del horario comercial',
        'Sus servicios necesitan explicación antes de que alguien reserve',
        'Atiende clientes en más de un idioma',
      ],
      faqLabel: 'Preguntas frecuentes',
      faq: [
        {
          q: '¿Pueden añadir un asistente a nuestra web actual?',
          a: 'Nos enfocamos en construir sitios nuevos que incluyen el asistente desde el principio — así encaja con el diseño, el contenido y la estructura. Si ya tiene un sitio, la recomendación honesta suele ser un rediseño con el asistente incluido.',
        },
        {
          q: '¿Se inventa respuestas?',
          a: 'Responde a partir del contenido que usted le da y está configurado para decir que no sabe y derivar a un contacto real, en lugar de inventar. Eso lo probamos juntos antes del lanzamiento.',
        },
        {
          q: '¿Cumple con la protección de datos?',
          a: 'La configuración se elige teniendo en cuenta los requisitos de protección de datos alemanes y europeos, se declara en su política de privacidad y se limita a los datos mínimos necesarios. Revisamos los detalles con usted antes de lanzar.',
        },
        {
          q: '¿Cuánto cuesta mantenerlo?',
          a: 'Hay un coste mensual reducido por el asistente, según cuántas conversaciones atienda. En la propuesta recibe una estimación realista.',
        },
      ],
    },

    apps: {
      navLabel: 'Aplicaciones',
      cardTitle: 'Aplicaciones web con backend real',
      cardDesc:
        'Sistemas de reservas, portales de clientes, dashboards, MVPs — software de producción con base de datos detrás, no prototipos.',
      eyebrow: 'Servicio 03',
      title: 'Cuando una web ya no alcanza.',
      lead: 'Algunos negocios necesitan software, no páginas: algo que guarde datos, tenga usuarios, envíe correos y haga trabajo real. Construimos aplicaciones web full-stack — con base de datos, API y autenticación — y las llevamos a producción.',
      problem: {
        title: 'Las hojas de cálculo dejan de escalar',
        body: 'Las reservas viven en el calendario de una sola persona. Los datos de clientes están en una hoja en la que nadie confía. Los procesos existen solo en la cabeza de alguien. Funciona hasta que deja de funcionar — y el software estándar o no encaja con su forma de trabajar, o cuesta más cada año a medida que crece.',
      },
      solution: {
        title: 'Software hecho a la medida de su negocio',
        body: 'Construimos la aplicación que su negocio realmente necesita: reservas y agenda, portales de clientes, dashboards internos, o la primera versión de un producto que quiere llevar al mercado. Un flujo de trabajo AI-first significa que lo que antes le tomaba un trimestre a un equipo ahora toma semanas — con los fundamentos de ingeniería intactos debajo: modelo de datos serio, autenticación, pruebas y un despliegue confiable.',
      },
      includesLabel: 'Qué incluye',
      includes: [
        'Desarrollo full-stack: frontend, API, base de datos',
        'Cuentas de usuario y autenticación donde haga falta',
        'Alcance honesto con hitos fijos',
        'Despliegue en producción, monitoreo y copias de seguridad',
        'Documentación y una entrega de verdad',
        'Construido para crecer más allá de sus primeros cien clientes',
      ],
      forWhomLabel: 'Encaja bien si',
      forWhom: [
        'Lleva el negocio con hojas de cálculo y calendarios',
        'El software estándar casi encaja, pero no del todo',
        'Es fundador y necesita una primera versión frente a usuarios',
        'Su equipo repite el mismo proceso manual todos los días',
      ],
      faqLabel: 'Preguntas frecuentes',
      faq: [
        {
          q: '¿Cuánto tarda un MVP?',
          a: 'Una primera versión enfocada suele tomar de cuatro a ocho semanas. Recortamos el alcance a propósito hasta lo más pequeño que sea genuinamente útil, y seguimos construyendo cuando usuarios reales ya lo han tocado.',
        },
        {
          q: '¿De quién es el código?',
          a: 'Suyo, por completo. Todo se entrega con documentación y nada queda atado a nosotros.',
        },
        {
          q: '¿Qué tecnología usan?',
          a: 'Herramientas probadas y sanamente aburridas: TypeScript, frameworks web modernos, PostgreSQL, despliegue en contenedores. El stack se elige según el proyecto y para que cualquier desarrollador competente pueda mantenerlo después.',
        },
        {
          q: '¿Pueden retomar un proyecto existente?',
          a: 'A menudo sí. Empezamos con una revisión breve del código y le decimos honestamente si continuar o reconstruir es la mejor inversión.',
        },
      ],
    },
  },

  work: {
    eyebrow: 'Proyectos',
    title: 'Sitios web en uso cada día.',
    intro:
      'Sitios web en línea que diseñamos y construimos para negocios, profesionales independientes y artistas — y lo que el estudio está construyendo ahora.',
    visitLabel: 'Ver sitio en vivo',
    readLabel: 'Leer el caso',
    casesEyebrow: 'Trabajo en vivo',
    casesTitle: 'Varios clientes confían hoy en estos sitios',
    casesIntro:
      'Estos sitios están en línea y en uso diario. Lea cómo se construyeron — o visítelos directamente.',
    liveBadge: 'En vivo',
    buildsEyebrow: 'Proyectos actuales',
    buildsTitle: 'Lo que estamos construyendo ahora',
    capabilities: {
      title: "Lo que pueden hacer estos proyectos.",
      intro: "Más allá del diseño: funciones que hemos construido y probado en los proyectos de arriba, y que también podemos construir para usted.",
      proofLabel: "En",
      items: [
        { title: "Reservas en línea", desc: "Calendario de disponibilidad, proceso de reserva y un calendario que se sincroniza con Airbnb.", proof: "Ikuna Glamping" },
        { title: "Áreas de miembros y cursos en línea", desc: "Inicio de sesión, acceso a cursos según la reserva, lecciones en video, seminarios en vivo con invitación de calendario y un foro.", proof: "HomeMed" },
        { title: "Salir de un creador de sitios web", desc: "Cada dirección antigua se redirige, para que los enlaces y resultados de búsqueda sigan funcionando.", proof: "Therapiezentrum am Kreisel · Physio & Ergo Fürth · HomeMed · Fritz Lösel" },
        { title: "Sin cookies ni rastreo", desc: "Sin solicitudes a terceros: mapas y recorridos 360° se cargan solo cuando el visitante hace clic.", proof: "Therapiezentrum am Kreisel · Fritz Lösel" },
        { title: "Accesibilidad comprobada", desc: "Pruebas WCAG automáticas en cada página, en modo claro y oscuro, y una declaración de accesibilidad.", proof: "Therapiezentrum am Kreisel" },
        { title: "Blog y ofertas de empleo", desc: "Artículos en dos idiomas con feed RSS y una página de empleo.", proof: "Physio & Ergo Fürth" },
        { title: "Multilingüe", desc: "Alemán, inglés, español, con direcciones de página traducidas para los buscadores.", proof: "Physio & Ergo Fürth · Ikuna Glamping · Yo Soy Tattoo" },
        { title: "Inicios de sesión seguros y copias de seguridad", desc: "Acceso con dos factores, bloqueo tras intentos fallidos, copias nocturnas cifradas con prueba de restauración.", proof: "Betten Bauernfeind · HomeMed" },
        { title: "IA más allá del chat", desc: "Agentes de IA en un tablero de proyectos que se conecta con Claude, y análisis de imágenes con IA que ayuda a cotizar tatuajes.", proof: "Kanbot · Trazo" },
      ],
    },
    buildsIntro:
      'Proyectos de clientes en curso y los productos que desarrollamos internamente. Pregúntenos por cualquiera de ellos.',
    newTab: 'se abre en una pestaña nueva',
    builds: [
      {
        key: 'davidleutert',
        client: 'David Leutert',
        sector: 'Ilustración y lettering · Berlín',
        desc: 'Un portafolio y archivo bilingüe para un ilustrador y artista de lettering de Berlín: cerca de 190 páginas de trabajo por encargo y personal, con una portada que reproduce su proceso real de dibujo — boceto a lápiz, tinta, color plano, impresión final.',
        status: 'En revisión del cliente',
        imageAlt: 'Página de inicio del portafolio de David Leutert con una impresión de lettering a mano',
      },
      {
        key: 'fritzloesel',
        client: 'Fritz Lösel',
        sector: 'Consulta de terapia · Fürth',
        desc: 'Relanzamiento completo para una consulta de terapia sistémica y sexual: serena, clara, en alemán e inglés. Sin cookies, sin rastreadores y sin ninguna petición externa — por eso el sitio no necesita aviso de cookies.',
        status: 'Lista para lanzar',
        preview: { url: 'https://micromegass.github.io/fritzloesel/', label: 'Ver la vista previa' },
        imageAlt: 'Página de inicio del sitio de la consulta de terapia de Fritz Lösel',
      },
      {
        key: 'yosoytattoo',
        client: 'Yo Soy Tattoo Medellín',
        sector: 'Estudio y academia de tatuaje · Medellín',
        desc: 'Un sitio en español con espejo en inglés para un estudio y academia de tatuaje — con un asistente de IA integrado que responde sobre cursos, servicios y ubicación, y deriva a WhatsApp en lugar de adivinar.',
        status: 'Lista para lanzar',
        imageAlt: 'Página de inicio del sitio de Yo Soy Tattoo con el botón del asistente de chat',
      },
      {
        key: 'harmonia',
        client: 'Harmonia Baila',
        sector: 'Academia de baile · Medellín',
        desc: 'Un sitio bilingüe español–inglés para una academia de baile dirigida por una bailarina profesional con formación universitaria: salsa, bachata y más ritmos, clases para niños y adultos, horarios, galería y reserva de la clase de prueba por WhatsApp.',
        status: 'En revisión del cliente',
        preview: { url: 'https://micromegass.github.io/harmonia/es/', label: 'Ver la vista previa' },
        imageAlt: 'Página de inicio del sitio de la academia de baile Harmonia Baila, con una pareja bailando junto al titular',
      },
      {
        key: 'trazo',
        client: 'Trazo',
        sector: 'Producto del estudio · interno',
        desc: 'Software de precios para tatuadores profesionales. Convierte horas, materiales y complejidad en un rango de precio defendible, muestra exactamente cómo llegó ahí y exporta una cotización con marca propia. Tres idiomas, tres monedas.',
        status: 'En desarrollo',
        imageAlt: 'Una cotización de Trazo que muestra cómo se evaluó y calculó el precio de un tatuaje',
      },
      {
        key: 'kanbot',
        client: 'Kanbot',
        sector: 'Producto propio del estudio',
        desc: 'Tableros Kanban donde los agentes de IA son parte del equipo. Una columna de agente toma tickets — investigación, borradores, planes —, publica su resultado como comentario y pregunta cuando se atasca. Nada sale del tablero sin que una persona lo apruebe.',
        status: 'En uso · en desarrollo',
        imageAlt: 'Un tablero de Kanbot: columnas To Do, In Progress y Done junto a una columna de agente de IA que trabaja sus tickets',
      },
    ],
  },

  cases: {
    physio: {
      client: 'Physio & Ergo am Fürther Hauptbahnhof',
      sector: 'Salud · Alemania',
      url: 'https://www.physio-und-ergo-fuerth.de',
      urlLabel: 'physio-und-ergo-fuerth.de',
      imageAlt: 'Sala de tratamiento de la clínica de fisioterapia en Fürth',
      cardTitle: 'La web de una clínica de terapia en Fürth',
      cardDesc:
        'Web y presencia digital para una clínica de fisioterapia y terapia ocupacional en Fürth — cada tratamiento y cada terapeuta, en lenguaje claro.',
      metrics: [
        { value: 'Web', label: 'diseño y desarrollo' },
        { value: 'Mobile-first', label: 'pensada para el móvil' },
      ],
      title: 'La web de una clínica de terapia en Fürth',
      summary:
        'Una clínica de fisioterapia y terapia ocupacional junto a la estación central de Fürth necesitaba más que una tarjeta de presentación en línea. Diseñamos y construimos la web: toda la oferta de tratamientos explicada en lenguaje claro, el equipo presentado de forma personal y todo fácil de encontrar en el móvil.',
      specs: [
        { label: 'Sector', value: 'Salud · Alemania' },
        { label: 'Alcance', value: 'Diseño y desarrollo web' },
        { label: 'Idiomas', value: 'Alemán' },
        { label: 'Estado', value: 'En vivo' },
      ],
      sections: [
        {
          heading: '¿Qué problema quería resolver la clínica?',
          body: 'Quien busca una clínica de terapia quiere saber tres cosas rápido: qué tratan, quién lo trata y cómo contactarlos. La mayoría de webs de clínicas entierra las tres. El sitio tenía que responderlas de inmediato, en el lenguaje que usa un paciente y no en abreviaturas clínicas.',
        },
        {
          heading: '¿Qué construyó RENOVO para la clínica?',
          body: 'Una web rápida, cálida y mobile-first con toda la oferta de fisioterapia y terapia ocupacional, el equipo presentado de forma personal y los datos de contacto siempre a mano. La mayoría de pacientes llega desde el móvil, así que el diseño, las áreas táctiles y la carga se pensaron primero para eso.',
        },
        {
          heading: '¿Por qué funciona?',
          body: 'Cada decisión vino del lado de la clínica, no del diseño: qué tratamientos destacar, cómo formular las preguntas sobre seguros y prescripciones, qué necesita saber un paciente nuevo antes de escribir. El sitio está estructurado para que la clínica añada tratamientos y personas más adelante sin llamar a un desarrollador.',
        },
      ],
      outcomeLabel: 'Lo que hace la web',
      outcomes: [
        'Explica cada tratamiento en un lenguaje que los pacientes entienden',
        'Presenta a todo el equipo y cada especialidad con claridad',
        'Funciona bien en los móviles desde los que llegan los pacientes',
      ],
    },
    ikuna: {
      client: 'Ikuna Glamping',
      sector: 'Hospitalidad · Colombia',
      url: 'https://ikunaglamping.com',
      urlLabel: 'ikunaglamping.com',
      imageAlt: 'El logotipo de Ikuna Glamping en la página de inicio que construimos, sobre un fondo oscuro con textura',
      cardTitle: 'Un refugio de montaña con puerta digital',
      cardDesc:
        'Marca y sitio de reservas visual para un refugio de glamping en Antioquia — rápido para el campo, con la atmósfera suficiente para vender la sensación.',
      metrics: [
        { value: 'Marca + Web', label: 'nuestro alcance' },
        { value: 'Español', label: 'hecho para su mercado' },
      ],
      title: 'Un refugio de montaña con puerta digital',
      summary:
        'Ikuna es un refugio de glamping en las montañas de San Vicente Ferrer, Antioquia, a una hora de Medellín. La marca y el sitio se construyeron juntos: una experiencia calmada y visual, en español, que convierte las ganas de escaparse en reservas.',
      specs: [
        { label: 'Sector', value: 'Hospitalidad · Colombia' },
        { label: 'Alcance', value: 'Marca · Web · Flujo de reservas' },
        { label: 'Idiomas', value: 'Español' },
        { label: 'Estado', value: 'En vivo y operando' },
      ],
      sections: [
        {
          heading: '¿Qué problema quería resolver el refugio?',
          body: 'El glamping vende una sensación. Un sitio lento y recargado la destruye antes de que el huésped vea las montañas. El sitio tenía que ser atmosférico, rápido en las conexiones móviles rurales que la gente realmente usa, e inconfundiblemente local en vez de una plantilla genérica de reservas.',
        },
        {
          heading: '¿Qué construyó RENOVO para Ikuna?',
          body: 'Un sitio visual, en español primero, construido para el rendimiento: primero la historia del lugar, después los detalles prácticos, y la reserva siempre a un toque. Cada fotografía, palabra y sección sirven a la misma calma que el refugio mismo.',
        },
        {
          heading: '¿Por qué funciona?',
          body: 'Nadie reserva un retiro por una lista de características. Reservan porque la página les hizo sentir el lugar — así que el diseño gasta su presupuesto en atmósfera y velocidad, y elimina todo lo que compita con la decisión de venir.',
        },
      ],
      outcomeLabel: 'Lo que aporta al negocio',
      outcomes: [
        'Los huéspedes llegan al paso de reserva ya convencidos',
        'Corre rápido en las conexiones móviles que los huéspedes realmente tienen',
        'La marca, del nombre a la tipografía, nació junto con el sitio',
      ],
    },
    kreisel: {
      client: 'Therapiezentrum am Kreisel',
      sector: 'Salud · Alemania',
      url: 'https://www.therapie-am-kreisel.de',
      urlLabel: 'therapie-am-kreisel.de',
      imageAlt: 'Página de inicio del nuevo sitio del Therapiezentrum am Kreisel, con una foto de entrenamiento de marcha en un marco redondo',
      cardTitle: 'El rediseño de un centro de terapia en Herzogenaurach',
      cardDesc:
        'De un viejo sitio en Wix a una web rápida y bilingüe que muestra en qué se especializa el centro: fisioterapia y terapia ocupacional con enfoque en neurología.',
      metrics: [
        { value: 'Rediseño', label: 'en lugar de Wix' },
        { value: 'DE · EN', label: 'dos idiomas' },
      ],
      title: 'El rediseño de un centro de terapia en Herzogenaurach',
      summary:
        'El Therapiezentrum am Kreisel ofrece fisioterapia y terapia ocupacional con un enfoque adicional en neurología. Su viejo sitio en Wix escondía esa especialización entre textos largos. Reconstruimos el sitio desde cero, en alemán e inglés; está en línea desde noviembre de 2026.',
      specs: [
        { label: 'Sector', value: 'Salud · Alemania' },
        { label: 'Alcance', value: 'Rediseño · diseño y desarrollo · hosting' },
        { label: 'Idiomas', value: 'Alemán, inglés' },
        { label: 'Estado', value: 'En vivo' },
      ],
      sections: [
        {
          heading: '¿Qué problema quería resolver el centro?',
          body: 'El centro trata accidentes cerebrovasculares, Parkinson y otras enfermedades neurológicas, con equipos como una cinta de marcha con descarga de peso. El sitio anterior no lo mostraba: páginas tituladas “My Site”, sin horarios, textos teóricos largos. Los pacientes — a menudo mayores, a menudo en el celular con ayuda de un familiar — necesitan tres respuestas rápidas: ¿pueden tratar mi enfermedad?, ¿cómo llego?, ¿cómo pido una cita?',
        },
        {
          heading: '¿Qué construyó RENOVO para el centro?',
          body: 'Un sitio tranquilo y rápido en alemán e inglés. Cada servicio se explica con palabras sencillas; horarios, dirección y facturación están en la primera pantalla; el recorrido 360° y el mapa solo cargan tras un clic; y no hay cookies ni rastreo. Funciona en el servidor propio del centro, y los cambios se publican solos en cuanto pasan sus comprobaciones.',
        },
        {
          heading: '¿Por qué funciona?',
          body: 'Está hecho para quienes lo usan: llamar con un toque, estructura clara y buen contraste, modo claro y oscuro, y una versión en inglés para las familias internacionales de la zona. Y solo dice lo que el centro puede respaldar — la ley alemana de publicidad sanitaria prohíbe prometer curaciones, así que el sitio no promete ninguna.',
        },
      ],
      outcomeLabel: 'Lo que hace el sitio',
      outcomes: [
        'Muestra la especialización neurológica a primera vista',
        'Horarios, dirección y llamada con un toque en la primera pantalla',
        'Atiende a visitantes en alemán e inglés sin cookies ni rastreo',
      ],
    },
    bauernfeind: {
      client: "Betten Bauernfeind",
      sector: "Comercio · Alemania",
      url: 'https://bettenbauernfeind.de',
      urlLabel: 'bettenbauernfeind.de',
      imageAlt: "Página de inicio del nuevo sitio de Betten Bauernfeind: el logo escrito a mano y plumas flotando sobre un fondo azul profundo",
      cardTitle: "El rediseño de una tienda familiar de camas en Fürth",
      cardDesc:
        "Un sitio nuevo para una tienda de camas con más de 70 años de historia. La familia puede cambiar ofertas, horarios y novedades por su cuenta, en un gestor de contenidos hecho para la tienda.",
      metrics: [
        { value: "Rediseño", label: "diseño y desarrollo" },
        { value: "CMS", label: "editado por la tienda" },
      ],
      title: "El rediseño de una tienda familiar de camas en Fürth",
      summary:
        "Betten Bauernfeind es un negocio familiar en Fürth desde 1954: camas, colchones y somieres, con limpieza propia de plumas y taller de costura. Reconstruimos el sitio desde cero, con un sistema de gestión de contenidos que la familia puede usar sin programador. Está en línea desde diciembre de 2026.",
      specs: [
        { label: "Sector", value: "Comercio · Alemania" },
        { label: "Alcance", value: "Rediseño · diseño y desarrollo · gestor de contenidos" },
        { label: "Idiomas", value: "Alemán" },
        { label: "Estado", value: "En vivo" },
      ],
      sections: [
        {
          heading: "¿Qué necesitaba la tienda?",
          body: "Los clientes suelen buscar tres cosas: el teléfono, la dirección y si la tienda está abierta en ese momento. En el sitio anterior, los días de cierre especiales estaban dentro del texto, y las ofertas solo existían como PDF para descargar, así que ni productos ni precios se podían leer en la página. Y como las ofertas cambian con regularidad, la familia tenía que poder publicarlas por su cuenta.",
        },
        {
          heading: "¿Qué construyó RENOVO?",
          body: "Un sitio en el azul de la tienda, con la pluma de su logo flotando en la primera pantalla. La familia inicia sesión en un gestor de contenidos hecho para esta tienda, donde ofertas, horarios, días de cierre, novedades y productos son formularios sencillos. Cada oferta tiene una fecha de fin y desaparece sola cuando termina, y los festivos de Baviera cuentan como cerrados sin que nadie los registre.",
        },
        {
          heading: "¿Por qué funciona?",
          body: "Pone la llamada en primer lugar, porque así es como la tienda prefiere hablar con sus clientes. Las ofertas aparecen en la página como texto que pueden leer las personas y los buscadores. No hay cookies, ni rastreo, ni peticiones a terceros: hasta el mapa es un dibujo hecho para este sitio. Y quien prefiera una página quieta puede detener las plumas con un botón.",
        },
      ],
      outcomeLabel: "Lo que hace el sitio",
      outcomes: [
        "Muestra en cada página si la tienda está abierta en ese momento",
        "La familia cambia ofertas, horarios y novedades sin programador",
        "Funciona sin cookies, rastreo ni peticiones a terceros",
      ],
    },
    homemed: {
      client: "HomeMed Heilpraktikerschule",
      sector: "Educación · Alemania",
      url: 'https://homemed.info',
      urlLabel: 'homemed.info',
      imageAlt: "Página de inicio del nuevo sitio de HomeMed: un profesor dando clase, con el titular sobre la preparación del examen de naturópata",
      cardTitle: "Sitio web y área de miembros de una escuela de naturopatía",
      cardDesc:
        "De Wix a un sitio con su propia área de miembros: videos, material del curso, seminarios en vivo y un foro tras un inicio de sesión, gestionados por la propia escuela.",
      metrics: [
        { value: "App web", label: "sitio con área de miembros" },
        { value: "14", label: "días de curso en línea" },
      ],
      title: "Sitio web y área de miembros de una escuela de naturopatía",
      summary:
        "La HomeMed Heilpraktikerschule prepara para el examen alemán de naturópata (Heilpraktiker), en línea y de forma presencial. Reemplazamos su sitio en Wix por una web nueva y un área de miembros construida según la forma de enseñar de la escuela. Ambas están en línea desde diciembre de 2026.",
      specs: [
        { label: "Sector", value: "Educación · Alemania" },
        { label: "Alcance", value: "Rediseño · aplicación web · área de miembros" },
        { label: "Idiomas", value: "Alemán" },
        { label: "Estado", value: "En vivo" },
      ],
      sections: [
        {
          heading: "¿Qué necesitaba la escuela?",
          body: "Los estudiantes reservan cosas distintas: el curso en línea, un curso intensivo, la preparación del examen o un solo día de curso. Cada reserva abre videos, documentos y seminarios en vivo diferentes. La escuela necesitaba un solo lugar para todo, y una forma de manejarlo a diario sin programador.",
        },
        {
          heading: "¿Qué construyó RENOVO?",
          body: "Un sitio público con cursos, fechas y precios, y un área de miembros tras el inicio de sesión: 14 días de curso con videos y PDF, grabaciones de los seminarios en vivo, preparación del examen, un foro y un calendario personal. El equipo da a cada miembro acceso a lo que reservó y gestiona cursos, fechas y precios en su propia administración. Los recordatorios antes de los seminarios en vivo salen automáticamente.",
        },
        {
          heading: "¿Por qué funciona?",
          body: "El acceso sigue a la reserva: cada página y cada descarga comprueba a qué tiene derecho el miembro, y el equipo inicia sesión con doble factor. Las direcciones del antiguo sitio en Wix se redirigen, así que los enlaces existentes siguen funcionando. Cada noche se hace una copia de seguridad cifrada, y una prueba semanal comprueba que se puede restaurar.",
        },
      ],
      outcomeLabel: "Lo que hace el sitio",
      outcomes: [
        "Da a cada miembro el contenido que reservó",
        "El equipo gestiona miembros, cursos, fechas y precios por su cuenta",
        "Los enlaces antiguos siguen funcionando tras dejar Wix",
      ],
    },
    brickwater: {
      client: 'Brickwater',
      sector: "Música · Alemania",
      url: 'https://www.brickwater.de',
      urlLabel: 'brickwater.de',
      imageAlt: "Página de inicio de la web de Brickwater: el nombre en tonos de acuarela, la fecha del próximo concierto, un reproductor de canciones y una foto en blanco y negro del cantante al micrófono",
      cardTitle: "La web de un cantautor de Núremberg",
      cardDesc:
        "Un rediseño para el proyecto solista de indie-folk Brickwater: música, letras, videos y fechas de conciertos en alemán e inglés, con los colores de la portada del disco.",
      metrics: [
        { value: "Rediseño", label: "reemplaza una página única de 2018" },
        { value: "DE · EN", label: "dos idiomas" },
      ],
      title: "La web de un cantautor de Núremberg",
      summary:
        "Brickwater es el proyecto solista de indie, folk y punk de un cantautor de Núremberg. La web anterior era una sola página de 2018. La reconstruimos como un sitio bilingüe en torno a la música: lanzamientos con letras, videos, una galería y fechas de conciertos. Está en línea desde septiembre de 2026.",
      specs: [
        { label: "Sector", value: "Música · Alemania" },
        { label: "Alcance", value: "Rediseño · diseño y desarrollo" },
        { label: "Idiomas", value: "Alemán, inglés" },
        { label: "Estado", value: "En vivo" },
      ],
      sections: [
        {
          heading: "¿Qué necesitaba el artista?",
          body: "La web de un músico tiene pocas tareas claras: que la gente escuche las canciones, lea las letras, vea cuándo es el próximo concierto y pueda escribir para contratarlo. La página única de 2018 hacía poco de eso, y mantener las fechas al día no debería requerir un programador.",
        },
        {
          heading: "¿Qué construyó RENOVO?",
          body: "Un sitio que se ve como el disco. Cada color está tomado de la portada del álbum, y cada lanzamiento usa los colores de su propia portada. Cada canción abre su letra en un panel, una canción se puede reproducir arriba en la página de inicio, y una galería muestra las fotos. Las fechas de conciertos vienen directamente del perfil del artista en Bandsintown: él registra un concierto allí y aparece en la web en unos quince minutos.",
        },
        {
          heading: "¿Por qué funciona?",
          body: "Respeta tanto al artista como al visitante. El artista actualiza sus conciertos donde ya los gestiona, y no hay nada más que mantener. Los visitantes reciben un sitio rápido sin cookies, sin rastreo y sin banner de consentimiento: los videos y el reproductor de música se cargan solo después de un clic. Está alojado en Alemania.",
        },
      ],
      outcomeLabel: "Lo que hace la web",
      outcomes: [
        "Presenta cada lanzamiento con su lista de canciones y sus letras",
        "Muestra los próximos conciertos sin que nadie edite el sitio",
        "Funciona en alemán e inglés sin cookies ni rastreo",
      ],
    },
  },

  caseMeta: {
    eyebrow: 'Caso de estudio',
    specLabel: 'El proyecto de un vistazo',
    backLabel: 'Todos los proyectos',
    nextLabel: 'Siguiente caso',
  },

  about: {
    eyebrow: 'El estudio',
    title: 'Estudio pequeño. Trabajo senior. Flujo AI-first.',
    lead: 'RENOVO es un estudio web deliberadamente pequeño que trabaja entre Alemania y Colombia. Pequeño significa que siempre habla con la persona que construye su proyecto. AI-first significa que lo que antes le tomaba un trimestre a un equipo ahora toma semanas — sin renunciar a los fundamentos de ingeniería que hay debajo.',
    principlesLabel: 'Cómo trabajamos',
    principles: [
      {
        title: 'Le decimos qué no construiríamos',
        body: 'A veces la respuesta honesta es que necesita menos software del que esperaba, o algo distinto por completo. Esa respuesta llega antes que la factura.',
      },
      {
        title: 'Ve el resultado real desde temprano',
        body: 'Nada de presentaciones haciendo las veces de progreso. Desde la primera semana hay un sitio o una aplicación funcionando en una URL real, y mejora cada semana.',
      },
      {
        title: 'Lenguaje claro, siempre',
        body: 'Nunca debería necesitar un traductor para entender qué está pagando. Cada propuesta, actualización y entrega se escribe para que un dueño sin perfil técnico la siga.',
      },
      {
        title: 'La velocidad es una ventaja',
        body: 'Cada sitio que entregamos apunta a las mejores puntuaciones de Lighthouse. La velocidad no es vanidad: decide su posicionamiento, cuánto se quedan los visitantes y cuántos se vuelven clientes.',
      },
    ],
    personEyebrow: 'Detrás del estudio',
    personTitle: 'Axel Braunschweiger',
    personLead:
      'Profesor, docente universitario, desarrollador, fundador — el camino hasta aquí no fue una línea recta, y resulta que ese es justamente el punto. Dirigir dos negocios enseña qué tiene que rendir el software; enseñar enseña a explicarlo sin jerga.',
    portraitAlt: 'Retrato de Axel Braunschweiger, fundador de RENOVO',
    timelineLabel: 'El camino hasta aquí',
    timeline: [
      {
        period: 'La base',
        title: 'Profesor de inglés, economía y filosofía',
        body: 'Estudió inglés, economía y filosofía, y luego enseñó. Pararse frente a un salón enseña algo que ningún bootcamp puede: cómo hacer que algo complejo aterrice de verdad. Esa habilidad aparece todos los días, en las propuestas y al explicar IA a empresarios escépticos.',
      },
      {
        period: 'Medellín',
        title: 'Docente en la Universidad EAFIT, Colombia',
        body: 'Dos años enseñando en la Universidad EAFIT de Medellín. En algún punto entre clases llegaron las primeras líneas de código — y después el bootcamp presencial de Make it Real: doce semanas intensivas de Ruby, Rails, JavaScript y proyectos reales.',
      },
      {
        period: 'Alemania',
        title: 'Desarrollador full-stack en heatbeat engineering',
        body: 'Desarrollo full-stack en heatbeat engineering GmbH: Python, Django, PostgreSQL, React, Docker. Responsabilidad sobre funcionalidades en todo el ciclo — arquitectura, APIs, visualización de datos, despliegue. Software de producción, responsabilidad de producción.',
      },
      {
        period: 'Fundación',
        title: 'Dos empresas, dos sitios web',
        body: 'Fundó una clínica de fisioterapia y terapia ocupacional en Fürth y cofundó Ikuna Glamping en las montañas colombianas, construyendo la presencia digital de ambas. Dirigir negocios cambia cómo se construye software: se empieza a pensar en ingresos, operaciones y confianza del cliente, no en funcionalidades.',
      },
      {
        period: 'Hoy',
        title: 'RENOVO',
        body: 'El estudio junta las dos mitades: fundamentos sólidos de ingeniería con un flujo de trabajo AI-first, dirigido a negocios que necesitan que su presencia web por fin haga su trabajo. Este sitio está construido exactamente así.',
      },
    ],
    facts: [
      { label: 'Con base en', value: 'Fürth, Alemania ↔ Medellín, Colombia' },
      { label: 'Idiomas de trabajo', value: 'Español · Inglés · Alemán' },
      { label: 'Enfoque', value: 'Rediseños · Asistentes de IA · Aplicaciones' },
      { label: 'Método', value: 'AI-first, con base de ingeniería' },
    ],
  },

  contact: {
    eyebrow: 'Contacto',
    title: 'Envíenos su sitio web. Reciba una valoración honesta.',
    body: 'Basta un correo con la dirección de su sitio actual y qué le molesta de él. Recibe una revisión breve y gratuita de qué lo está frenando y qué implicaría realmente un rediseño — sin presentación de ventas, sin compromiso.',
    emailLabel: 'Escriba a',
    availability: 'Actualmente aceptando proyectos',
    languagesNote: 'En español, inglés o alemán — el que le resulte más fácil.',
    reviewTitle: 'Qué cubre la revisión gratuita',
    reviewBody:
      'Velocidad y comportamiento en el móvil, cómo aparece en las búsquedas, qué tan claro explica el sitio lo que usted hace, y los dos o tres cambios que más diferencia harían. Si un rediseño no le conviene, se lo diremos.',
    includeTitle: 'Qué incluir en su primer correo',
    include: [
      'La dirección de su web actual, si la tiene',
      'Qué hace su negocio, en una o dos frases',
      'Qué le molesta hoy del sitio',
      'Más o menos cuándo querría lanzarlo',
      'Si necesita más de un idioma',
    ],
    nextTitle: 'Qué pasa después',
    next: [
      {
        title: 'Respuesta, normalmente en un día hábil',
        body: 'De la persona que construiría el proyecto, no de un buzón comercial. Si no somos lo que necesita, se lo decimos pronto y le indicamos otra opción.',
      },
      {
        title: 'Una llamada corta si tiene sentido',
        body: 'Treinta minutos para entender el negocio detrás de la web. Sin presentación, sin presión y sin coste.',
      },
      {
        title: 'Una propuesta escrita con precio cerrado',
        body: 'Alcance, precio y fecha de lanzamiento en lenguaje claro, para que decida con todo delante.',
      },
    ],
  },

  cta: {
    eyebrow: 'Siguiente paso',
    title: 'Averigüemos qué podría estar haciendo su web por usted.',
    body: 'Un rediseño, un asistente de IA, una aplicación web — o simplemente una segunda opinión honesta. La primera conversación es gratis y refrescantemente libre de jerga.',
    button: 'Iniciar un proyecto',
  },

  pricing: {
    eyebrow: 'Precios',
    title: 'Lo que cuesta una web con nosotros.',
    lead: 'Publicamos nuestros precios: uno fijo para sitios web y precios de partida para todo lo que lleva backend. Usted sabe antes de la primera llamada si encajamos en su presupuesto — sin facturación por horas y sin sorpresas en la factura final.',
    promise: 'El precio que decimos es el que paga. Si durante el proyecto vemos que su web necesita más de lo acordado, se lo decimos y usted decide — nunca lo añadimos en silencio.',
    buildsLabel: 'Sitios y aplicaciones web',
    tiers: [
      {
        name: 'Sitio web',
        price: '1.200 €',
        priceNote: 'precio fijo, más impuestos',
        links: [
          { label: 'Therapiezentrum am Kreisel', url: 'https://www.therapie-am-kreisel.de' },
          { label: 'Physio & Ergo Fürth', url: 'https://www.physio-und-ergo-fuerth.de' },
        ],
        desc: 'Un sitio web completo de hasta seis páginas, sin backend: servicios, equipo, precios, contacto. Hecho igual que nuestros sitios para el Therapiezentrum am Kreisel y Physio & Ergo Fürth.',
        timeLabel: 'Plazo habitual',
        time: '2–4 semanas',
        includesLabel: 'Incluido',
        includes: [
          'Diseño hecho para su negocio, no una plantilla',
          'Hasta seis páginas, cada una diseñada para su función',
          'La estructura la definimos con usted antes de construir',
          'Programado a mano, funciona en cualquier móvil y pantalla',
          'Contacto, horarios, mapa y cómo llegar',
          'Páginas legales configuradas',
          'Velocidad, accesibilidad y bases de SEO bien hechas',
          'Dominio conectado, web publicada, dos rondas de cambios',
        ],
        featured: true,
      },
      {
        name: 'Sitio web con gestor de contenidos',
        from: 'desde',
        price: '1.900 €',
        priceNote: 'precio de partida, más impuestos',
        links: [{ label: 'Betten Bauernfeind', url: 'https://bettenbauernfeind.de' }],
        desc: 'Todo lo del sitio web, más un sistema de gestión de contenidos hecho a medida de sus páginas: entra con su usuario y cambia textos, imágenes, ofertas y horarios usted mismo. Nuestro ejemplo es la tienda de camas Betten Bauernfeind.',
        timeLabel: 'Plazo habitual',
        time: '3–6 semanas',
        includesLabel: 'Incluido',
        includes: [
          'Todo lo del sitio web',
          'Su propio acceso para cambiar textos, imágenes, ofertas y horarios',
          'Solo los campos que de verdad usa, nada más que aprender',
          'Backend y base de datos configurados y protegidos',
          'Una explicación guiada en la entrega',
          'El precio final depende de cuánto quiera editar, y queda fijado por escrito antes de empezar',
        ],
      },
      {
        name: 'Aplicación web',
        from: 'desde',
        price: '4.900 €',
        priceNote: 'precio de partida, más impuestos',
        desc: 'Software con backend real: portales de clientes, sistemas de reservas, áreas de miembros, herramientas internas. Ninguna se parece a otra, así que primero hablamos y luego le damos un precio fijo.',
        timeLabel: 'Cómo funciona',
        time: 'Primera conversación gratis y luego un precio fijo',
        includesLabel: 'Cómo lo presupuestamos',
        includes: [
          'Hablamos de lo que el software tiene que hacer de verdad',
          'Recibe un alcance por escrito con un precio fijo antes de empezar',
          'Los proyectos grandes se dividen en etapas en las que puede parar',
          'Aquí tampoco facturamos por horas',
        ],
      },
    ],
    tiersNote: 'Las tiendas en línea y los sitios con nuestro asistente de IA integrado no tienen precio de lista: dependen demasiado de los detalles, así que los presupuestamos tras una conversación.',
    talkLabel: 'Hablemos',
    talkCta: 'Cuéntenos su proyecto',
    careEyebrow: 'Después del lanzamiento',
    careTitle: 'Y mantenerla en línea.',
    careIntro: "Después del lanzamiento solo paga lo que mantiene la web en línea. La web es suya en cualquier caso — nunca queda atado a nosotros y puede llevarla a su propio hosting cuando quiera.",
    care: [
      {
        name: "Hosting",
        estimate: "aprox.",
        price: "10–15 €",
        priceNote: "al mes, más impuestos — estimación aproximada, cancelable cada mes",
        desc: "Ponemos su web en un servidor, conectamos su dominio y mantenemos ambos funcionando. Lo que paga depende de lo que realmente cuestan el servidor y el dominio de su web; la cifra exacta está en su propuesta antes de que se comprometa.",
        includesLabel: "Incluido",
        includes: [
          "Servidor y dominio, configurados y renovados por nosotros",
          "Certificado de seguridad (https)",
          "Una sola factura, sin permanencia",
          "Con gestor de contenidos o backend la web necesita su propio servidor y copias de seguridad: unos 15–25 €",
          "¿Prefiere su propia cuenta de hosting? Instalamos la web allí y usted paga directamente al proveedor, normalmente 5–10 € al mes",
        ],
      },
      {
        name: 'Mantenimiento',
        price: '39 €',
        priceNote: 'al mes, más impuestos — cancelable cada mes',
        desc: 'Para las webs que construimos: todo lo que debe pasar en silencio de fondo para que siga rápida, al día y en línea.',
        includesLabel: 'Incluido',
        includes: [
          'Hosting incluido: servidor, dominio y certificado',
          'Actualizaciones de seguridad y de dependencias',
          'Monitoreo de disponibilidad y copias de seguridad',
          '30 minutos de cambios pequeños al mes',
          'Respondemos en dos días hábiles',
        ],
      },
      {
        name: 'Más que eso',
        price: null,
        priceNote: '',
        desc: 'Tiempos de respuesta más rápidos, un presupuesto mensual mayor para cambios, landings nuevas con regularidad o un acuerdo de servicio que su negocio necesita por escrito.',
        includesLabel: 'Normalmente significa',
        includes: [
          'Tiempos de respuesta acordados, no según disponibilidad',
          'Varias horas de cambios al mes',
          'Publicamos contenidos por usted',
          'Un contacto fijo para su equipo',
        ],
      },
    ],
    compare: {
      title: "Alquilar su web o que sea suya.",
      intro: "Con un creador de sitios web usted alquila: una cuota mensual mientras exista el sitio, y lo construye usted mismo. Con nosotros paga la construcción una vez y después solo lo que mantiene la web en línea. Cifras habituales, sin impuestos:",
      head: ["", "Creador de sitios web", "Hecho por nosotros"],
      rows: [
        { label: "Quién la construye", builder: "Usted, en su propio tiempo", ours: "Nosotros, normalmente en dos a cuatro semanas" },
        { label: "Coste único", builder: "Ninguno", ours: "1.200 € fijos, desde 1.900 € con gestor de contenidos" },
        { label: "Cada mes", builder: "Unos 10–15 € en el plan básico, 20–35 € para vender en línea o quitar límites", ours: "Unos 10–15 € por servidor y dominio, o 39 € con mantenimiento" },
        { label: "Contrato", builder: "Normalmente un año, pagado por adelantado", ours: "Mensual, cancelable cuando quiera" },
        { label: "Si se va", builder: "El sitio se queda atrás y usted empieza de nuevo", ours: "Se la lleva: el código, el diseño y el dominio son suyos" },
      ],
      note: "Un creador de sitios es el camino más barato si quiere construir la web usted mismo y su tiempo no cuesta nada — y si ese es su caso, se lo diremos. Estamos para negocios que quieren hacerlo bien una vez y que el resultado sea suyo. Cifras de los creadores: tarifas publicadas habituales en Alemania, diciembre de 2026, sin impuestos. Nuestra cifra de hosting es una estimación.",
    },
    notesLabel: 'Bueno saberlo',
    notes: [
      '¿Está en Colombia? Hablemos — ajustamos la propuesta al mercado local.',
      'Todos los precios son netos, sin impuestos.',
      'Una «página» es una página con su propia dirección y su propio contenido — una sección más abajo en la misma página no es una página.',
      'Todo lo que construimos es suyo: el código, el diseño y el dominio.',
      "Las cifras de hosting son estimaciones. El importe real lo deciden el servidor y el dominio que su web necesita, y lo ve en su propuesta antes de comprometerse.",
      'Los textos y las imágenes los pone usted. Si prefiere que escribamos los textos, dígalo pronto y lo presupuestamos aparte.',
    ],
    faqLabel: 'Preguntas sobre el precio',
    faq: [
      {
        q: '¿Por qué es más barato que la agencia de al lado?',
        a: 'Porque no hay una agencia alrededor. Sin ejecutivo de cuenta, sin jefe de proyecto, sin oficina que pagar — quien habla con usted es quien construye su web. Además usamos IA en serio en nuestro propio flujo de trabajo, y eso nos hace más rápidos. Se nota en el plazo y en el precio, no en una web peor.',
      },
      {
        q: '¿Ese es de verdad el precio final?',
        a: 'Sí, para el alcance que acordamos por escrito antes de empezar. El precio solo cambia si pide algo que no estaba en ese alcance — y entonces le decimos lo que cuesta antes de hacerlo, nunca después.',
      },
      {
        q: '¿Por qué «desde» en el gestor de contenidos y las aplicaciones web?',
        a: 'Porque dos proyectos con el mismo nombre pueden ser muy distintos: un formulario para sus horarios no es un catálogo entero de productos. El precio de partida es lo que cuesta la versión más pequeña que tiene sentido. Tras una primera conversación recibe un precio fijo por escrito, y ese es el precio que paga.',
      },
      {
        q: '¿Y si no sé cuál necesito?',
        a: 'Envíenos su web actual o describa su negocio. Le diremos con honestidad cuál encaja — incluso cuando la respuesta sea que no nos necesita.',
      },
      {
        q: '¿Se puede pagar por partes?',
        a: 'La mitad al empezar y la mitad cuando la web sale en línea. En proyectos grandes acordamos las etapas por adelantado.',
      },
      {
        q: '¿Cuánto cuesta mantenerla después?',
        a: "Unos 10–15 € al mes por servidor y dominio si nosotros la alojamos, o 39 € al mes con mantenimiento, hosting incluido. Si prefiere tener usted la cuenta de hosting, paga directamente al proveedor — normalmente 5–10 € al mes — y nada a nosotros. Una web con gestor de contenidos o backend necesita su propio servidor y copias de seguridad; ahí calcule unos 15–25 € de hosting.",
      },
    ],
    updated: 'Precios actualizados: diciembre de 2026',
  },

  check: {
    eyebrow: 'Análisis web gratuito',
    title: '¿Qué tan sana está su web, de verdad?',
    lead: 'Escriba su dirección y reciba en aproximadamente medio minuto las mediciones de Google: velocidad de carga, accesibilidad, calidad técnica y preparación para buscadores — con los mayores problemas explicados en lenguaje claro.',
    inputLabel: 'La dirección de su web',
    placeholder: 'su-empresa.com',
    submit: 'Analizar',
    running: 'Analizando…',
    runningNote:
      'Cargando su sitio en un móvil simulado. Suele tardar entre 20 y 40 segundos.',
    doneNote: 'El análisis ha terminado. Encontrará sus resultados más abajo.',
    privacyNote:
      'Solo al iniciar el análisis se envían la dirección que escriba y su dirección IP a la API de Google PageSpeed Insights. Nosotros no guardamos ninguna de las dos.',
    privacyLink: 'Cómo tratamos sus datos',
    scoresLabel: 'Puntuaciones',
    categories: {
      performance: 'Velocidad',
      accessibility: 'Accesibilidad',
      bestPractices: 'Calidad técnica',
      seo: 'Buscadores',
    },
    vitalsLabel: 'Lo que experimentan los visitantes',
    vitals: {
      lcp: 'Contenido principal visible',
      cls: 'Estabilidad del diseño',
      tbt: 'Tiempo de interacción bloqueado',
      si: 'Visualmente completo',
    },
    opportunitiesLabel: 'Mayores oportunidades',
    opportunitiesNone: 'No se encontraron problemas técnicos importantes — buen punto de partida.',
    opportunitiesNoStandout: 'Ninguna mejora concreta destaca por sí sola — las puntuaciones de arriba muestran dónde se pierde el tiempo.',
    savingsLabel: 'de ahorro potencial',
    scale: { good: 'Bien', ok: 'Mejorable', poor: 'Deficiente', na: 'No se pudo medir' },
    errorCta: 'Envíenos la dirección por correo',
    errorSubject: 'Análisis web — háganlo por mí, por favor',
    errors: {
      empty: 'Introduzca primero la dirección de su web — por ejemplo su-empresa.com.',
      invalid: 'Eso no parece una dirección válida. Pruebe con algo como su-empresa.com.',
      failed: 'No se pudo completar el análisis. Inténtelo de nuevo en un momento.',
      quota:
        'La cuota gratuita de análisis de Google está agotada en este momento: es un límite de Google, no un problema de su sitio web. Inténtelo más tarde o escríbanos y lo hacemos por usted.',
      unreachable:
        'Google no pudo cargar esa dirección. Revise la ortografía y compruebe que el sitio sea accesible públicamente.',
    },
    resultFor: 'Resultados para',
    explainTitle: 'Qué significan realmente las cuatro puntuaciones',
    explain: [
      {
        term: 'Velocidad',
        body: 'Con qué rapidez la página se vuelve utilizable en un móvil de gama media con una conexión normal. Por debajo de 50, los visitantes esperan lo suficiente como para que una parte medible se marche antes de ver nada. Google usa la experiencia de página como señal de posicionamiento desde 2021: las páginas lentas pierden dos veces, porque se quedan menos visitantes y llegan menos.',
      },
      {
        term: 'Accesibilidad',
        body: 'Si las personas que usan lector de pantalla, teclado o mucho zoom pueden usar el sitio de verdad. Los fallos habituales son imágenes sin texto alternativo, campos de formulario sin etiqueta y textos con poco contraste. Cada vez es más una cuestión legal además de una cortesía, tanto en la UE como en Latinoamérica.',
      },
      {
        term: 'Calidad técnica',
        body: 'Higiene técnica: certificado HTTPS válido, sin errores de consola, imágenes bien dimensionadas, sin APIs obsoletas. Una puntuación baja rara vez cuesta posiciones por sí sola, pero es una señal fiable de que el sitio lleva tiempo sin mantenimiento.',
      },
      {
        term: 'Buscadores',
        body: 'Si un buscador puede rastrear la página, entender de qué trata y mostrarla bien: título, meta descripción, indexabilidad, enlaces que funcionan y tamaños de letra legibles. Comprueba que están los fundamentos, no si su contenido merece posicionar — eso lo tiene que juzgar una persona.',
      },
    ],
    afterTitle: 'Los números son solo la mitad de la historia.',
    afterBody:
      'Una puntuación no dice si su web explica bien su negocio, si la encuentra la gente adecuada o si convierte visitantes en clientes. Envíenos la dirección y la miramos en serio — gratis y en lenguaje claro.',
    afterButton: 'Pedir la revisión humana',
    disclaimer:
      'Medido por Google PageSpeed Insights en un móvil de gama media simulado. Los resultados varían entre ejecuciones.',
  },

  chat: {
    launch: 'Pregunte al estudio',
    launchAria: 'Pregunte al estudio — abrir el asistente',
    title: 'Asistente del estudio',
    subtitle: 'El mismo tipo de asistente que integramos en los sitios de clientes.',
    intro:
      'Hola: respondo preguntas sobre lo que hace el estudio, cómo funciona un proyecto y qué hemos construido. Pregunte lo que quiera, o escriba directamente a Axel si se trata de su propio proyecto.',
    suggestionsLabel: 'Para empezar',
    suggestions: [
      '¿Qué incluye el rediseño de mi sitio web?',
      '¿Cómo funciona el asistente de IA integrado?',
      '¿Cuánto suele durar un proyecto?',
    ],
    inputLabel: 'Su pregunta',
    placeholder: 'Escriba su pregunta…',
    send: 'Enviar',
    close: 'Cerrar el asistente',
    thinking: 'Pensando…',
    replyReady: 'El asistente ha respondido.',
    privacyNote: 'Sus mensajes se envían a Anthropic en EE. UU. para generar la respuesta.',
    privacyLink: 'Qué significa esto',
    disclaimer: 'El asistente puede equivocarse. Nada de esto es vinculante.',
    errors: {
      failed: 'Algo ha fallado de nuestro lado. Inténtelo de nuevo o escríbanos un correo.',
      busy: 'El asistente está ocupado ahora mismo. Inténtelo de nuevo en un momento.',
      rateLimited: 'Son muchas preguntas en una hora. Escríbanos un correo, por favor.',
      tooLong:
        'Esta conversación se ha alargado. Recargue la página para empezar una nueva o escríbanos un correo.',
      offline: 'No se puede contactar con el asistente. Escríbanos un correo, por favor.',
    },
  },

  legal: {
    imprint: {
      title: 'Aviso legal',
      intro: 'Información legal según § 5 DDG (Ley alemana de Servicios Digitales).',
      sections: [
        {
          heading: 'Prestador del servicio',
          body: [
            'RENOVO — AI Web Studio', // TODO-CONTENT: denominación exacta si difiere
            'Titular: Axel Braunschweiger', // TODO-CONTENT: la dirección postal completa es obligatoria por ley
            '[Calle y número]',
            '[Código postal] Fürth, Alemania',
          ],
        },
        {
          heading: 'Contacto',
          body: [
            'Correo: axelbraunschweiger@gmail.com', // TODO-CONTENT: correo profesional + teléfono
            'Teléfono: [obligatorio — debe indicarse un teléfono u otro canal igual de directo]',
          ],
        },
        {
          heading: 'IVA',
          body: [
            'Número de identificación a efectos del IVA según § 27a UStG: [NIF-IVA]', // TODO-CONTENT
            'Si aplica el régimen de pequeño empresario del § 19 UStG, no se repercute IVA y aquí debería figurar esa indicación.',
          ],
        },
        {
          heading: 'Responsable editorial',
          body: ['Axel Braunschweiger, dirección indicada arriba (§ 18 párr. 2 MStV).'],
        },
        {
          heading: 'Resolución de litigios',
          body: [
            'La Comisión Europea facilita una plataforma de resolución de litigios en línea: https://ec.europa.eu/consumers/odr',
            'No estamos obligados ni dispuestos a participar en procedimientos de resolución de litigios ante una junta de arbitraje de consumo (§ 36 VSBG).',
          ],
        },
        {
          heading: 'Responsabilidad por los contenidos',
          body: [
            'Como prestador de servicios somos responsables de los contenidos propios de estas páginas conforme al § 7 párr. 1 DDG y a la legislación general. Según los §§ 8 a 10 DDG no estamos obligados a supervisar la información de terceros transmitida o almacenada, ni a investigar circunstancias que apunten a una actividad ilícita.',
            'Las obligaciones de retirar o bloquear el uso de información conforme a la legislación general no se ven afectadas. Una responsabilidad al respecto solo es posible desde el momento en que se conoce una infracción concreta. Al tener conocimiento de tales infracciones, retiraremos los contenidos de inmediato.',
          ],
        },
        {
          heading: 'Responsabilidad por los enlaces',
          body: [
            'Nuestro sitio contiene enlaces a webs externas sobre cuyo contenido no tenemos influencia, por lo que no podemos asumir responsabilidad alguna sobre esos contenidos ajenos. Del contenido de las páginas enlazadas responde siempre su respectivo prestador u operador.',
            'Las páginas enlazadas se revisaron en busca de posibles infracciones en el momento de enlazarlas; no se detectaron contenidos ilícitos. Un control permanente de las páginas enlazadas no es exigible sin indicios concretos de infracción. Al conocer infracciones, retiraremos dichos enlaces de inmediato.',
          ],
        },
        {
          heading: 'Derechos de autor',
          body: [
            'Los contenidos y obras creados por nosotros en estas páginas están sujetos a la ley alemana de derechos de autor. La reproducción, edición, distribución y cualquier forma de explotación fuera de los límites del derecho de autor requieren nuestro consentimiento por escrito.',
            'Las imágenes de proyectos se publican con permiso de las empresas correspondientes y siguen siendo de su propiedad.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Política de privacidad',
      intro:
        'Este sitio está construido para recoger la menor cantidad de datos posible. No usa cookies, no ejecuta analítica ni rastreo, y no carga fuentes ni scripts desde servidores de terceros. Hay dos excepciones, ambas descritas en detalle más abajo: la herramienta de análisis web y el asistente de chat. Ninguna transmite nada hasta que usted la inicia activamente.',
      updated: 'Última actualización: diciembre de 2026',
      sections: [
        {
          heading: '1. Responsable del tratamiento',
          body: [
            'Axel Braunschweiger, RENOVO — AI Web Studio, [dirección como en el aviso legal], Alemania.', // TODO-CONTENT
            'Correo: axelbraunschweiger@gmail.com',
            'No se ha designado un delegado de protección de datos; en este caso no existe obligación legal de hacerlo.',
          ],
        },
        {
          heading: '2. Alojamiento y archivos de registro',
          body: [
            'Este sitio está alojado en [proveedor de hosting, dirección].', // TODO-CONTENT
            'Al visitar el sitio, el proveedor registra automáticamente datos técnicos de acceso: su dirección IP, la fecha y hora de la solicitud, la página solicitada, la página de referencia e información sobre su navegador y sistema operativo.',
            'Finalidad y base jurídica: este tratamiento es necesario para entregar el sitio de forma fiable y para detectar y repeler ataques. La base jurídica es nuestro interés legítimo en el funcionamiento seguro y estable del sitio, art. 6 apdo. 1 lit. f RGPD.',
            'Conservación: los registros se eliminan según el calendario del proveedor de hosting, por regla general tras un máximo de 30 días. No se cruzan con otras fuentes ni se utilizan para identificarle personalmente.',
          ],
        },
        {
          heading: '3. Herramienta de análisis web (Google PageSpeed Insights)',
          body: [
            'En nuestra página de inicio y en nuestra página de análisis web puede introducir la dirección de un sitio y hacer que se analice. El análisis no lo realizamos nosotros: al pulsar el botón, su navegador envía la dirección introducida directamente a la API de Google PageSpeed Insights, operada por Google Ireland Limited, Gordon House, Barrow Street, Dublín 4, Irlanda.',
            'En ese proceso, su dirección IP y los datos técnicos de la solicitud de su navegador se transmiten a Google y pueden transferirse a servidores en Estados Unidos. Google trata estos datos conforme a su propia política de privacidad: https://policies.google.com/privacy',
            'Finalidad y base jurídica: el análisis se realiza únicamente a petición expresa suya, por lo que la base jurídica es su consentimiento conforme al art. 6 apdo. 1 lit. a RGPD, otorgado al iniciar activamente el análisis. Puede retirar su consentimiento en cualquier momento con efectos para el futuro simplemente no utilizando la herramienta. Sin iniciar un análisis, no se envía ningún dato a Google.',
            'Transferencia internacional: Google LLC está certificada bajo el Marco de Privacidad de Datos UE-EE. UU., para el que la Comisión Europea reconoció un nivel adecuado de protección mediante decisión de adecuación de 10 de julio de 2023. Google se apoya además en las cláusulas contractuales tipo de la Comisión Europea.',
            'Nosotros no almacenamos ni evaluamos las direcciones que introduce ni los resultados del análisis. En nuestro lado no se guarda nada.',
          ],
        },
        {
          heading: '4. Asistente del estudio (chat)',
          body: [
            'Nuestro sitio web ofrece un asistente de chat que responde preguntas sobre el estudio. Solo se inicia cuando usted lo abre activamente; no se envía nada hasta que usted manda un mensaje.',
            'Al enviar un mensaje, ese mensaje y el desarrollo previo de la conversación se transmiten a nuestra propia función de servidor y, desde allí, a Anthropic PBC, 548 Market St, PMB 90375, San Francisco, CA 94104, EE. UU., que genera la respuesta con el modelo de lenguaje Claude. Su dirección IP la procesa nuestra función de servidor para prevenir abusos y no se comunica a Anthropic.',
            'Finalidad y base jurídica: el asistente solo funciona a petición expresa suya, por lo que la base jurídica es su consentimiento conforme al art. 6.1.a RGPD, otorgado al enviar activamente un mensaje. Puede retirar su consentimiento en cualquier momento con efectos para el futuro simplemente dejando de usar el asistente. Además, existe nuestro interés legítimo en la prevención de abusos descrita, art. 6.1.f RGPD.',
            'Transferencia a terceros países: Anthropic PBC está certificada en el Marco de Privacidad de Datos UE-EE. UU., respecto del cual la Comisión Europea ha reconocido un nivel de protección adecuado (decisión de adecuación de 10 de julio de 2023). Con Anthropic existe además un contrato de encargo de tratamiento conforme al art. 28 RGPD.',
            'Conservación: nosotros no almacenamos la conversación. Existe en su navegador mientras la ventana de chat está abierta y desaparece al cerrar o recargar la página. Anthropic conserva entradas y salidas durante un tiempo limitado para detectar abusos y no las utiliza para entrenar sus modelos. Nuestra función de servidor guarda un contador por dirección IP durante un máximo de 65 minutos, únicamente para aplicar un límite de uso.',
            'Le rogamos que no introduzca en el chat categorías especiales de datos personales (por ejemplo, datos de salud) ni información confidencial. Para asuntos sensibles, escríbanos por correo electrónico.',
            'El asistente genera sus respuestas de forma automatizada y puede equivocarse. Sus respuestas no son jurídicamente vinculantes y no se adopta ninguna decisión con efectos jurídicos para usted sobre la base de la conversación.',
          ],
        },
        {
          heading: '5. Contacto por correo electrónico',
          body: [
            'Si nos escribe, los datos que facilite — su dirección de correo, su nombre si lo indica y el contenido de su mensaje — se tratan exclusivamente para atender su consulta.',
            'Base jurídica: art. 6 apdo. 1 lit. b RGPD cuando su mensaje se refiera al inicio o la ejecución de un contrato; en caso contrario, nuestro interés legítimo en responder a las consultas que se nos dirigen, art. 6 apdo. 1 lit. f RGPD.',
            'Conservación: las consultas se eliminan una vez atendidas de forma concluyente, siempre que no existan obligaciones legales de conservación, en particular de derecho mercantil y fiscal.',
            'Tenga en cuenta que el correo electrónico no viaja cifrado de forma predeterminada. Para información confidencial, pídanos un canal alternativo.',
          ],
        },
        {
          heading: '6. Contacto por WhatsApp',
          body: [
            'Este sitio enlaza a WhatsApp para que pueda escribirnos directamente. El enlace solo abre WhatsApp — la mera carga de nuestras páginas no establece ninguna conexión con WhatsApp ni con Meta, y no incrustamos ningún widget ni píxel de seguimiento.',
            'Si decide escribirnos allí, la conversación es tratada por WhatsApp Ireland Limited y, según la configuración del servicio, por Meta Platforms, Inc. en Estados Unidos. No tenemos influencia sobre ese tratamiento; WhatsApp recibe su número de teléfono, el contenido de sus mensajes y metadatos sobre la comunicación. La información de privacidad de Meta se aplica de forma complementaria.',
            'Base jurídica: su consentimiento, otorgado al abrir deliberadamente el chat y escribirnos, art. 6.1.a RGPD; si su mensaje se refiere a la preparación o ejecución de un contrato, además art. 6.1.b RGPD.',
            'Transferencia a un tercer país: Meta Platforms, Inc. está certificada en el Marco de Privacidad de Datos UE-EE. UU., que la Comisión Europea ha reconocido como nivel de protección adecuado (decisión de adecuación de 10 de julio de 2023).',
            'Conservación: los mensajes se eliminan una vez resuelta definitivamente su consulta, salvo obligaciones legales de conservación. Si prefiere no usar WhatsApp, el correo electrónico funciona igual de bien.',
          ],
        },
        {
          heading: '7. Fuentes y otros recursos',
          body: [
            'Todas las fuentes, imágenes, scripts y hojas de estilo se sirven desde el propio servidor de este sitio. En particular, no se utiliza el CDN de Google Fonts, ninguna red de distribución de contenidos ni complementos de redes sociales. Al navegar por el sitio no se establece ninguna conexión con servidores de terceros.',
          ],
        },
        {
          heading: '8. Cookies, analítica y rastreo',
          body: [
            'Este sitio no utiliza cookies ni tecnologías de analítica, rastreo, remarketing o elaboración de perfiles. Su preferencia de idioma y de tema de color, si las cambia, se guardan localmente en su navegador y nunca se nos transmiten.',
          ],
        },
        {
          heading: '9. Sus derechos',
          body: [
            'Tiene derecho a obtener información sobre los datos personales que tratamos sobre usted (art. 15 RGPD), a la rectificación de datos inexactos (art. 16), a la supresión (art. 17), a la limitación del tratamiento (art. 18), a la portabilidad (art. 20) y a retirar en cualquier momento el consentimiento otorgado con efectos para el futuro (art. 7 apdo. 3).',
            'Derecho de oposición: tiene derecho a oponerse en cualquier momento, por motivos relacionados con su situación particular, al tratamiento basado en el art. 6 apdo. 1 lit. f RGPD (art. 21 RGPD).',
            'Para ejercer cualquiera de estos derechos basta con un correo informal a la dirección indicada arriba.',
          ],
        },
        {
          heading: '10. Derecho a presentar una reclamación',
          body: [
            'Tiene derecho a presentar una reclamación ante una autoridad de control de protección de datos, en particular en el Estado miembro de su residencia habitual, lugar de trabajo o del lugar de la supuesta infracción (art. 77 RGPD).',
            'La autoridad competente para nosotros es la Oficina Estatal Bávara de Supervisión de Protección de Datos (Bayerisches Landesamt für Datenschutzaufsicht), Promenade 18, 91522 Ansbach, Alemania.', // TODO-CONTENT
          ],
        },
        {
          heading: '11. Cambios en esta política',
          body: [
            'Actualizamos esta política cuando los cambios en el sitio o en la legislación lo hacen necesario. Siempre rige la versión publicada aquí.',
          ],
        },
      ],
    },
  },

  notFound: {
    title: 'Esta página se movió o nunca existió.',
    body: 'Puede que el enlace esté desactualizado. Todo lo que hace el estudio está a un clic desde la página de inicio.',
    link: 'Volver al inicio',
  },
};
