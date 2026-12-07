/* Portfolio static catalog (zero build step, zero runtime allocations on idle) */
window.PORTFOLIO_DATA = Object.freeze({
  stage: {
    erp: {
      url: 'inventory-store-app-six.vercel.app',
      code: '01 · ERP & POS MULTI-ALMACÉN',
      stack: 'Flutter Wasm · Laravel 12 · Supabase',
      title: 'DANILORE ONE ERP — Control Multi-Almacén',
      desc: 'Kardex multialmacén, alertas de lotes, punto de venta, créditos, compras y tesorería multi-tenant.',
      img: 'assets/images/projects/danilore-erp-dashboard.jpg',
      alt: 'Dashboard operativo de DANILORE ONE ERP con control de stock, alertas de lotes y tesorería en tiempo real',
      demoUrl: 'https://inventory-store-app-six.vercel.app/',
      demoLabel: 'Abrir demo',
      projectId: 'erp'
    },
    barber: {
      url: 'barbershop-management-one.vercel.app',
      code: '02 · ERP & PORTAL VIP PWA',
      stack: 'Angular 22 · Supabase · PWA',
      title: 'BarberTrack PRO — Gestión & Fidelización',
      desc: 'Panel administrativo con paleta de comandos, arqueo de caja atómico y vista dual hacia Portal VIP de sellos.',
      img: 'assets/images/projects/barbertrack-dashboard.jpg',
      alt: 'Panel general administrativo de BarberTrack PRO con métricas operativas y turnos',
      demoUrl: 'https://barbershop-management-one.vercel.app/',
      demoLabel: 'Abrir BarberTrack',
      projectId: 'barbertrack'
    },
    invitaciones: {
      url: 'invitaciones-danilore.vercel.app',
      code: '03 · PRODUCTO COMERCIAL EVENTOS',
      stack: 'HTML5 · CSS3 · JS · QR Modo Puerta',
      title: 'LD Invitaciones — Eventos & Control de Puerta',
      desc: 'Apertura 3D, enlace nominal por invitado, Yape QR y panel de anfitriones en tiempo real.',
      img: 'assets/images/projects/ld-invitaciones-hero-v2.jpg',
      alt: 'Portada de LD Invitaciones con vista previa interactiva móvil para eventos',
      demoUrl: 'https://invitaciones-danilore.vercel.app/',
      demoLabel: 'Abrir LD Invitaciones',
      projectId: 'invitaciones'
    },
    store: {
      url: 'danilore-store.vercel.app',
      code: '04 · E-COMMERCE PWA PERÚ',
      stack: 'Next.js · React · Tailwind · PWA',
      title: 'Danilore Store — E-Commerce en Producción',
      desc: 'Catálogo público en S/ PEN con filtros por stock y variantes, combos -10% y cálculo de envío Shalom.',
      img: 'assets/images/projects/danilore-store-hero.jpg',
      alt: 'Tienda online Danilore Store desarrollada en Next.js, React y Tailwind CSS',
      demoUrl: 'https://danilore-store.vercel.app/',
      demoLabel: 'Abrir tienda',
      projectId: 'store'
    }
  },

  projects: {
    erp: {
      code: '01 · ERP / POS MULTI-TENANT',
      title: 'DANILORE ONE ERP',
      summary: 'Plataforma empresarial adaptable a distintos giros comerciales combinando un backend SaaS multi-tenant (Database-per-tenant, Laravel 12, Vue 3, OCI, Redis) con una app Flutter Web (Wasm/Skwasm) y Mobile bajo Clean Architecture y BLoC, ya desplegada también para operación comercial real.',
      highlights: [
        'Control de stock por lotes (Kardex multialmacén) con alertas automáticas de stock mínimo y vencimientos.',
        'Turnos de caja contables, cartera de créditos por cobrar/pagar, compras y liquidez de tesorería.',
        'Aislamiento de datos con Supabase RLS / Database-per-tenant y módulos activables por negocio.'
      ],
      tags: ['Flutter Web (Wasm)', 'Flutter Mobile', 'BLoC / Cubit', 'Clean Architecture', 'Laravel 12', 'Vue.js 3', 'Supabase RLS', 'Docker', 'Redis', 'OCI'],
      images: [
        { src: 'assets/images/projects/danilore-erp-dashboard.jpg', alt: 'Dashboard operativo de DANILORE ONE ERP con KPIs y alertas' },
        { src: 'assets/images/projects/danilore-erp-login.jpg', alt: 'Pantalla de acceso inteligente de DANILORE ONE ERP' },
        { src: 'assets/images/projects/danilore-erp-clean.jpg', alt: 'Vista administrativa general de inventario en DANILORE ONE' }
      ],
      links: [
        { label: 'Demo en vivo', url: 'https://inventory-store-app-six.vercel.app/', primary: true },
        { label: 'Repo Flutter', url: 'https://github.com/TheDanilore/inventory_store_app', primary: false },
        { label: 'Repo SaaS', url: 'https://github.com/TheDanilore/danilore-one', primary: false }
      ],
      whatsappText: 'Hola Lorenzo, vi DANILORE ONE ERP y quiero cotizar un sistema ERP/POS similar para mi negocio.'
    },
    barbertrack: {
      code: '02 · WEB & PWA VIP',
      title: 'BarberTrack PRO (ERP/CRM & Portal VIP)',
      summary: 'Solución web empresarial construida en Angular 22 con arquitectura modular por features y lazy-loading, respaldada por Supabase (PostgreSQL 15+ y RLS) y soporte PWA.',
      highlights: [
        'Panel administrativo con paleta de comandos (⌘K), atajos de teclado y arqueo de caja atómico.',
        'Vista dual Barber/Cliente con tarjeta digital de 10 sellos de lealtad y beneficios desbloqueables.',
        'Agenda de citas asíncrona, boletas digitales y soporte de Web APIs.'
      ],
      tags: ['Angular 22', 'TypeScript 5.x', 'Supabase', 'PostgreSQL 15+', 'Vitest', 'PWA'],
      images: [
        { src: 'assets/images/projects/barbertrack-dashboard.jpg', alt: 'Panel administrativo principal de BarberTrack PRO' },
        { src: 'assets/images/projects/barbertrack-portal.jpg', alt: 'Portal principal de clientes en BarberTrack PRO' },
        { src: 'assets/images/projects/barbertrack-loyalty.jpg', alt: 'Tarjeta digital de sellos del club de lealtad en BarberTrack PRO' }
      ],
      links: [
        { label: 'Abrir BarberTrack PRO', url: 'https://barbershop-management-one.vercel.app/', primary: true }
      ],
      whatsappText: 'Hola Lorenzo, vi BarberTrack PRO y me interesa cotizar un sistema de reservas y fidelización para mi negocio.'
    },
    invitaciones: {
      code: '03 · PRODUCTO COMERCIAL',
      title: 'LD Invitaciones & Panel de Anfitriones',
      summary: 'Plataforma comercial de invitaciones web interactivas a medida para bodas, XV años y eventos en todo el Perú, sin que el invitado tenga que instalar aplicaciones.',
      highlights: [
        'Tres demos públicas en producción: Nahomy & Jerry (anillos 3D), Ingrid Mis XV (sobre lacrado) y Mensaje del Polo Norte.',
        'Enlace nominal por invitado, pase con código QR en PDF y sección de regalos con Yape QR.',
        'Panel de anfitriones en tiempo real para gestionar confirmaciones y validar ingresos con Modo Puerta.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Experiencias 3D', 'QR Dinámico', 'Modo Puerta'],
      images: [
        { src: 'assets/images/projects/ld-invitaciones-hero-v2.jpg', alt: 'Portada comercial de LD Invitaciones' },
        { src: 'assets/images/projects/ld-invitaciones-demos-v2.jpg', alt: 'Catálogo de demos reales publicados en LD Invitaciones' },
        { src: 'assets/images/projects/ld-invitaciones-panel.jpg', alt: 'Panel Control de Invitados en tiempo real con Modo Puerta' },
        { src: 'assets/images/projects/ld-invitaciones-mobile.jpg', alt: 'Vista móvil vertical de invitación de boda' }
      ],
      links: [
        { label: 'Visitar LD Invitaciones', url: 'https://invitaciones-danilore.vercel.app/', primary: true }
      ],
      whatsappText: 'Hola Lorenzo, quiero cotizar una invitación web interactiva con panel de invitados en LD Invitaciones.'
    },
    store: {
      code: '04 · E-COMMERCE PWA PERÚ',
      title: 'Danilore Store — Tienda Online en Perú',
      summary: 'Tienda online pública construida con Next.js (App Router + Turbopack), React y Tailwind CSS para venta de accesorios en acero 316L, regalos y tecnología en S/ PEN.',
      highlights: [
        'Catálogo filtrable en vivo por categoría, disponibilidad en stock, ofertas y rango de precios.',
        'Selector inline de tallas/variantes, combos con descuento -10% y bolsa de compras con pedido por WhatsApp.',
        'Calculadora automática de envíos Shalom según peso y dimensiones del paquete en todo el Perú.'
      ],
      tags: ['Next.js (App Router)', 'React', 'Turbopack', 'Tailwind CSS', 'Lucide Icons', 'PWA'],
      images: [
        { src: 'assets/images/projects/danilore-store-hero.jpg', alt: 'Portada principal de Danilore Store con selector de producto destacado' },
        { src: 'assets/images/projects/danilore-store-catalog.jpg', alt: 'Catálogo completo de Danilore Store con filtros y variantes' }
      ],
      links: [
        { label: 'Visitar tienda en vivo', url: 'https://danilore-store.vercel.app/', primary: true }
      ],
      whatsappText: 'Hola Lorenzo, vi Danilore Store y quiero cotizar una tienda online moderna en Next.js y React.'
    },
    safety: {
      code: '05 · APP MÓVIL GEOLOCALIZADA',
      title: 'Safety — Aplicación de Rutas Seguras',
      summary: 'Aplicación móvil en Flutter diseñada para ayudar a los ciudadanos a desplazarse por rutas seguras, identificar zonas de riesgo y autenticarse rápido mediante redes y Firebase.',
      highlights: [
        'Visualización de rutas y marcadores de riesgo mediante integración con Google Maps API.',
        'Autenticación social y persistencia en tiempo real con Firebase.',
        'Flujos de automatización de eventos de seguridad integrados con Magic Loops.'
      ],
      tags: ['Flutter', 'Dart', 'Firebase', 'Google Maps API', 'Magic Loops'],
      images: [
        { src: 'assets/images/projects/app-safety.webp', alt: 'Pantallas móviles de autenticación y bienvenida de la app Safety' }
      ],
      links: [
        { label: 'Ver repositorio en GitHub', url: 'https://github.com/TheDanilore/Safety-App', primary: true }
      ],
      whatsappText: 'Hola Lorenzo, vi tu app móvil Safety y quiero conversar sobre desarrollo móvil en Flutter.'
    },
    churninsight: {
      code: '06 · MONOREPO MICROSERVICIOS & ML',
      title: 'ChurnInsight — Sistema de Predicción de Churn',
      summary: 'Monorepo orquestado en Docker que separa la lógica transaccional corporativa en Java 21 (Spring Boot) de la inferencia predictiva en Python 3.13 (FastAPI), con frontend en Vue.js 3.',
      highlights: [
        'Backend Core en Java 21 + Spring Boot con API REST principal y reglas de negocio.',
        'Microservicio independiente de Machine Learning en Python FastAPI conectado al núcleo Java.',
        'Persistencia relacional en PostgreSQL 15 y caché / colas en Redis Alpine.'
      ],
      tags: ['Java 21', 'Spring Boot', 'Python 3.13', 'FastAPI', 'Vue.js 3', 'PostgreSQL 15', 'Redis Alpine', 'Docker'],
      images: [],
      links: [
        { label: 'Ver repositorio en GitHub', url: 'https://github.com/TheDanilore/churn-insight-project', primary: true }
      ],
      whatsappText: 'Hola Lorenzo, vi ChurnInsight y quiero conversar sobre arquitectura de microservicios o Machine Learning.'
    },
    middleware: {
      code: '07 · INTEGRACIÓN B2B (MADRID)',
      title: 'Middleware de Integración B2B (Shopify ↔ HiOffice)',
      summary: 'Middleware empresarial desarrollado para ALPHA Digital Consulting (Madrid, España) encargado de sincronizar en tiempo real catálogo, inventario y pedidos entre tiendas Shopify y el ERP corporativo HiOffice.',
      highlights: [
        'Procesamiento desacoplado de alta concurrencia mediante Workers y Colas asíncronas en Redis.',
        'Recepción segura de Webhooks de Shopify y conciliación bidireccional hacia MySQL 8.0 / HiOffice.',
        'Despliegue contenerizado con Docker para estabilidad continua en operación B2B.'
      ],
      tags: ['Laravel 12', 'Redis Queues', 'MySQL 8.0', 'Docker', 'Webhooks', 'Shopify API'],
      images: [
        { src: 'assets/images/projects/middleware-shopify.jpg', alt: 'Pantalla de inicio de sesión del Middleware HiOffice-Shopify' }
      ],
      links: [],
      whatsappText: 'Hola Lorenzo, necesito cotizar una integración o middleware entre mi tienda online y mi ERP.'
    },
    polonorte: {
      code: '08 · EXPERIENCIA INTERACTIVA',
      title: 'Mensaje del Polo Norte — Carta Mágica Interactiva',
      summary: 'Experiencia digital narrativa personalizada con sobres del Taller de Papá Noel, sello de lacre, control de música, nieve animada y recorrido paso a paso.',
      highlights: [
        'Navegación guiada en 5 etapas con transición entre sobre interactivo, video personalizado y lista oficial.',
        'URL nominal con código único por destinatario para máxima recordación emocional.'
      ],
      tags: ['HTML/CSS/JS', 'Animación Web', 'Audio Interactivo', 'Vercel'],
      images: [
        { src: 'assets/images/projects/polo-norte.jpg', alt: 'Escena principal de Mensaje del Polo Norte para Anaju' }
      ],
      links: [
        { label: 'Abrir experiencia en vivo', url: 'https://mensajedelpolonorteanaju.vercel.app/', primary: true }
      ],
      whatsappText: 'Hola Lorenzo, vi Mensaje del Polo Norte y quiero cotizar una experiencia web interactiva personalizada.'
    },
    remotion: {
      code: '09 · CREATIVE TECH & VIDEO',
      title: 'Fábrica de Videos Comerciales y Narrativos (Remotion)',
      summary: 'Flujo de producción audiovisual basado en código con React, TypeScript, Remotion y Playwright para generar videos verticales animados de storytelling y anuncios de software ERP.',
      highlights: [
        'Escenas vectoriales, subtítulos sincronizados y transiciones deterministas versionadas en código.',
        'Exportación automatizada en MP4 lista para Reels, TikTok y campañas comerciales.'
      ],
      tags: ['Remotion', 'React', 'TypeScript', 'Playwright', 'FFmpeg'],
      images: [
        { src: 'assets/images/projects/remotion-video-frame.jpg', alt: 'Fotograma de video narrativo animado producido en Remotion' }
      ],
      links: [],
      whatsappText: 'Hola Lorenzo, quiero cotizar producción de videos comerciales animados con Remotion.'
    },
    odontologia: {
      code: '10 · GESTIÓN CLÍNICA',
      title: 'Sistema Integral de Consultorio Odontológico',
      summary: 'Sistema completo para clínicas dentales que automatiza historiales médicos, agenda de citas y facturación, con backend REST en Spring Boot + PostgreSQL y cliente de escritorio.',
      highlights: [
        'Autenticación y autorización basada en roles (RBAC), control de usuarios y permisos granulares.',
        'Reducción significativa de tiempos operativos en recepción y consulta médica.'
      ],
      tags: ['Spring Boot', 'Java', 'PostgreSQL', 'Docker', 'Postman'],
      images: [
        { src: 'assets/images/projects/consultorio-odontologico.jpg', alt: 'Vista del Sistema Integral de Consultorio Odontológico' }
      ],
      links: [
        { label: 'Ver código en GitHub', url: 'https://github.com/TheDanilore/ConsultorioOdontologicoBackend', primary: true },
        { label: 'Ver demo en YouTube', url: 'https://www.youtube.com/watch?v=DfnC0RiEaDs&ab_channel=TheDanilore', primary: false }
      ],
      whatsappText: 'Hola Lorenzo, vi tu Sistema de Consultorio Odontológico y quiero cotizar una solución para clínica.'
    },
    etibot: {
      code: '11 · CHATBOT & WEBSOCKETS',
      title: 'ETIBOT — Chatbot Inteligente 24/7',
      summary: 'Ecosistema Full-Stack que combina un motor de procesamiento de lenguaje natural en el backend (Laravel + IBM Watson Assistant) con una interfaz reactiva en React conectada por WebSockets.',
      highlights: [
        'Atención conversacional continua 24/7 mediante canales en tiempo real.',
        'Integración desacoplada entre API Laravel, WebSockets y frontend React.'
      ],
      tags: ['React', 'Laravel', 'IBM Watson Assistant', 'WebSockets'],
      images: [
        { src: 'assets/images/projects/etibot-chatbot.jpg', alt: 'Interfaz del chatbot ETIBOT conectado con Watson Assistant' }
      ],
      links: [
        { label: 'Ver código en GitHub', url: 'https://github.com/TheDanilore/EtiBot', primary: true },
        { label: 'Ver demo en YouTube', url: 'https://www.youtube.com/watch?v=Sq_N1_yPn9I&t=1s&ab_channel=TheDanilore', primary: false }
      ],
      whatsappText: 'Hola Lorenzo, vi ETIBOT y me interesa implementar un chatbot o asistente web.'
    },
    rifas: {
      code: '12 · E-COMMERCE & SORTEOS',
      title: 'Danilore Rifas — Plataforma con Premios Progresivos',
      summary: 'Plataforma web Full-Stack donde los participantes desbloquean premios progresivos conforme avanza la venta de tickets, con panel administrativo e integración Yape/Plin.',
      highlights: [
        'Dashboard administrativo completo con analítica de ventas e historial de tickets.',
        'Backend Laravel 12 con Sanctum, frontend Vue.js 3 y despliegue en Docker Compose.'
      ],
      tags: ['Laravel 12', 'Vue.js 3', 'Docker Compose', 'MySQL', 'Sanctum'],
      images: [
        { src: 'assets/images/projects/danilore-rifas.jpg', alt: 'Interfaz de la plataforma Danilore Rifas' }
      ],
      links: [
        { label: 'Ver repositorio Backend', url: 'https://github.com/TheDanilore/rifas-backend', primary: true }
      ],
      whatsappText: 'Hola Lorenzo, vi Danilore Rifas y me interesa cotizar una plataforma web transaccional.'
    }
  },

  certificates: {
    oci: {
      title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
      meta: 'Oracle University · Cloud & Infraestructura · 2025',
      desc: 'Certificación oficial en fundamentos de arquitectura cloud, cómputo, almacenamiento, redes, seguridad e identidad en Oracle Cloud Infrastructure (OCI 2025).',
      items: [
        {
          label: 'Insignia Oficial OCI 2025',
          img: 'assets/images/skills/oracle-oci-2025.svg',
          alt: 'Insignia oficial Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
          pdf: '',
          verifyUrl: 'https://www.credly.com/users/lorenzo-daniel-arteaga-gordillo.8973a840',
          verifyLabel: 'Verificar en Credly ↗'
        }
      ]
    },
    ccna: {
      title: 'CCNA: Introduction to Networks',
      meta: 'CISCO Systems · Credly ID: 36ebba3b-f898-4324-85ac-d18380303b58',
      desc: 'Fundamentos de redes empresariales, direccionamiento IPv4/IPv6, modelo OSI/TCP-IP, configuración de routers, switches y seguridad básica de conectividad.',
      items: [
        {
          label: 'Certificado CCNA',
          img: 'assets/docs/certificates/cisco-ccna.png',
          alt: 'Certificado oficial CISCO CCNA Introduction to Networks',
          pdf: 'assets/docs/certificates/cisco-ccna.pdf',
          verifyUrl: 'https://www.credly.com/badges/36ebba3b-f898-4324-85ac-d18380303b58',
          verifyLabel: 'Verificar en Credly ↗'
        }
      ]
    },
    alura: {
      title: 'Programa ONE Tech Foundation G8 — Data Science & ML',
      meta: 'Oracle / Alura Latam · Agosto 2025 · ID: 1251dea1-101d-4a20-9105-3e92b5ee082b',
      desc: 'Especialización completa en análisis exploratorio con Python y Pandas, estadística aplicada, visualización y modelado predictivo de Machine Learning.',
      items: [
        {
          label: 'Diploma Programa ONE G8',
          img: 'assets/docs/certificates/alura-one-g8-datascience.jpg',
          alt: 'Certificado Programa ONE Tech Foundation G8 Data Science - Alura Latam',
          pdf: 'assets/docs/certificates/alura-one-g8-datascience.pdf',
          verifyUrl: 'https://app.aluracursos.com/program/certificate/1251dea1-101d-4a20-9105-3e92b5ee082b?lang',
          verifyLabel: 'Verificar en Alura ↗'
        }
      ]
    },
    mtpe: {
      title: 'Desarrollo Back-End & Desarrollo Front-End',
      meta: 'Ministerio de Trabajo y Promoción del Empleo (MTPE) · Diciembre 2024',
      desc: 'Doble certificación nacional oficial cubriendo arquitectura de servidores, APIs y bases de datos (Back-End) junto con interfaces web modernas y responsivas (Front-End).',
      items: [
        {
          label: 'Diploma Back-End',
          img: 'assets/docs/certificates/mtpe-backend.jpg',
          alt: 'Certificado MTPE Desarrollo Back-End',
          pdf: 'assets/docs/certificates/mtpe-backend.pdf',
          verifyUrl: 'https://capacitate.trabajo.gob.pe/mod/customcert/verify_certificate.php?contextid=284555&code=XDmImeMw3E&qrcode=1',
          verifyLabel: 'Verificar Back-End ↗'
        },
        {
          label: 'Diploma Front-End',
          img: 'assets/docs/certificates/mtpe-frontend.jpg',
          alt: 'Certificado MTPE Desarrollo Web Front-End',
          pdf: 'assets/docs/certificates/mtpe-frontend.pdf',
          verifyUrl: 'https://capacitate.trabajo.gob.pe/mod/customcert/verify_certificate.php?contextid=259504&code=9fgxz6BqPy&qrcode=1',
          verifyLabel: 'Verificar Front-End ↗'
        }
      ]
    },
    umng: {
      title: 'Programación Avanzada & Comercio Electrónico',
      meta: 'Universidad Militar Nueva Granada · Diciembre 2024',
      desc: 'Certificación universitaria internacional en técnicas avanzadas de desarrollo de software e implementación de soluciones de comercio electrónico.',
      items: [
        {
          label: 'Certificado UMNG',
          img: 'assets/docs/certificates/umng-avanzada-ecommerce.jpg',
          alt: 'Certificación Universidad Militar Nueva Granada',
          pdf: 'assets/docs/certificates/umng-avanzada-ecommerce.pdf',
          verifyUrl: '',
          verifyLabel: ''
        }
      ]
    },
    java: {
      title: 'Curso Profesional de JAVA',
      meta: 'Código Facilito · Noviembre 2024 · ID: d0600f1d-cf2d-41e7-945a-507c732bb2b6',
      desc: 'Dominio de programación orientada a objetos, colecciones, expresiones lambda, Streams API y patrones para aplicaciones Java empresariales.',
      items: [
        {
          label: 'Certificado JAVA',
          img: 'assets/docs/certificates/codigo-facilito-java.jpg',
          alt: 'Certificado Curso Profesional de JAVA en Código Facilito',
          pdf: 'assets/docs/certificates/codigo-facilito-java.pdf',
          verifyUrl: 'https://codigofacilito.com/certificates/d0600f1d-cf2d-41e7-945a-507c732bb2b6',
          verifyLabel: 'Verificar en Código Facilito ↗'
        }
      ]
    },
    ingles: {
      title: 'Certificado en Inglés A2 (MCER)',
      meta: 'Universidad Tecnológica del Perú (UTP) · Agosto 2024 · SIST007-0729-2024',
      desc: 'Acreditación oficial de dominio de inglés nivel A2 bajo el Marco Común Europeo de Referencia para documentación y comunicación técnica.',
      items: [
        {
          label: 'Certificado UTP Inglés A2',
          img: 'assets/docs/certificates/utp-ingles-a2.jpg',
          alt: 'Certificado oficial de Inglés A2 MCER UTP',
          pdf: 'assets/docs/certificates/utp-ingles-a2.pdf',
          verifyUrl: '',
          verifyLabel: ''
        }
      ]
    }
  },

  whatsappIntents: {
    erp: {
      label: 'Abrir WhatsApp: Sistema ERP / POS',
      msg: 'Hola Lorenzo, me interesa cotizar un Sistema ERP o POS a medida para mi negocio.'
    },
    ecommerce: {
      label: 'Abrir WhatsApp: E-Commerce / Next.js',
      msg: 'Hola Lorenzo, quiero cotizar una Tienda Online o plataforma web moderna en React / Next.js.'
    },
    app: {
      label: 'Abrir WhatsApp: App Móvil Flutter',
      msg: 'Hola Lorenzo, quiero cotizar el desarrollo de una App Móvil en Flutter (Android/iOS).'
    },
    b2b: {
      label: 'Abrir WhatsApp: Integración B2B / API',
      msg: 'Hola Lorenzo, necesito integrar sistemas (Shopify, ERP o APIs) o automatizar procesos.'
    },
    invitacion: {
      label: 'Abrir WhatsApp: LD Invitaciones',
      msg: 'Hola Lorenzo, quiero cotizar una invitación web interactiva con pase QR y panel de invitados.'
    },
    video: {
      label: 'Abrir WhatsApp: Video Remotion',
      msg: 'Hola Lorenzo, me interesa cotizar videos comerciales animados con Remotion.'
    },
    empleo: {
      label: 'Abrir WhatsApp: Oportunidad Laboral',
      msg: 'Hola Lorenzo, vi tu portafolio y CV y me gustaría conversar sobre una oportunidad laboral.'
    }
  }
});
