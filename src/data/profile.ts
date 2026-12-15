export type Lang = 'es' | 'en';

export const SOCIAL_LINKS = {
  email: 'lic.crespoantonio@gmail.com',
  linkedin: 'https://www.linkedin.com/in/antonio-crespo89/',
  github: 'https://github.com/crespoantonio',
  mateRepo: 'https://github.com/mate-sdt/mate-sdt',
  mateExample: 'https://github.com/mate-sdt/mate-sdt-example',
  mateManifesto: 'https://github.com/mate-sdt/mate-sdt/blob/main/MANIFESTO.md',
  mateNpm: 'https://www.npmjs.com/package/mate-sdt',
  kofi: 'https://ko-fi.com/crespoantonio',
  youtubeChannel: 'https://www.youtube.com/@unjuniorenapuros',
  spotifyShow: '', // Ready to paste Spotify Show URL once live
};

export const SITE_COPY = {
  es: {
    meta: {
      title: 'Antonio "Tony" Crespo — Senior QA & AI Quality Engineering Lead | Creador de M.A.T.E.',
      description:
        'Presentación profesional de Antonio "Tony" Crespo: Senior QA Test Consultant, AI Quality Engineering Lead, creador del método M.A.T.E. (Spec-Driven Testing) y de Un Junior en Apuros.',
    },
    nav: {
      about: 'Quién Soy',
      mate: 'M.A.T.E.',
      experience: 'Trayectoria',
      stack: 'Arsenal & Certs',
      ujia: 'Un Junior en Apuros',
      contact: 'Hablemos',
      langSwitchLabel: 'EN',
      langSwitchTitle: 'Read in English',
    },
    hero: {
      locationBadge: 'Villa Giardino, Córdoba, Argentina · Remoto (Overlap US & EMEA)',
      antiCvTag: 'Más que un CV estático — Mi carta de presentación',
      greeting: 'Buenas, soy',
      name: 'Antonio "Tony" Crespo',
      roleLine:
        'Senior QA Test Consultant · AI Quality Engineering Lead · Creador de M.A.T.E.',
      headline:
        'Construyo ingeniería de calidad para que tu software sobreviva a producción, no solo para pintar el pipeline de verde.',
      lead: 'En vez de mandarte un PDF de dos páginas que suena igual a otros quinientos, armé este espacio para que veas cómo pienso, cómo trabajo en la trinchera y cómo ayudo a equipos de ingeniería a gobernar agentes de IA con especificaciones determinísticas — mate de por medio y cero humo corporativo.',
      ctaMate: 'Descubrí M.A.T.E. (npx mate-sdt)',
      ctaExperience: 'Ver trayectoria e impacto',
      ctaUjia: 'Ir a Un Junior en Apuros',
      stats: [
        {
          value: '7+ años',
          label: 'Liderando estrategia QA, automatización desde cero y calidad en sistemas críticos',
        },
        {
          value: 'M.A.T.E.',
          label: 'Creador del framework open-source de Spec-Driven Testing (20 AI Skills + 5 Gates)',
        },
        {
          value: 'Anthropic & AWS',
          label: 'Claude Code Certified Partner Badge (2026) · AWS Cloud Practitioner (CLF-C02)',
        },
        {
          value: 'Speaker & Docente',
          label: 'Orador en conferencias (Testear.la), mentor técnico y ex docente universitario',
        },
      ],
    },
    about: {
      eyebrow: 'Mi Impronta & Historia',
      title: 'De auditar riesgos reales en más de 100 industrias a gobernar enjambres de agentes de IA',
      paragraphs: [
        'No salí de un molde tradicional ni de repetir de memoria un manual de ISTQB. Mi base universitaria viene de la UTN (Licenciatura en Higiene y Seguridad en el Trabajo): pasé años auditando calidad operativa y riesgos críticos en planta en más de 100 empresas automotrices, industriales y de retail, y dando clases de sistemas de calidad (ISO 9001) y análisis de riesgo en la Universidad Nacional de Rafaela (UNRAF).',
        'Hace más de 7 años traje esa obsesión por el riesgo real al software de forma autodidacta. Arranqué metiéndome en el barro como único QA en plataformas farmacéuticas conectadas con robots dispensadores, pasé por integraciones B2B masivas en Avature y escalé en Endava desde Software Tester hasta Test Consultant liderando equipos en pagos enterprise, verificación biométrica de identidad global, plataformas de RRHH/ATS en EE.UU. y migraciones cloud completas de AWS a Azure.',
        'Hoy combino la arquitectura clásica de automatización determinística (Playwright, TypeScript, APIs, k6, CI/CD) con la nueva frontera de AI Quality Engineering: Spec-Driven Development (SDD), Context & Harness Engineering, evaluación de LLMs/RAGs y guardrails reales para que la velocidad de la IA no se convierta en deuda técnica explosiva.',
      ],
      pillarsTitle: 'Mis 5 Principios Innegociables en la Trinchera',
      pillars: [
        {
          icon: '🧭',
          title: 'Testing ≠ Checking',
          desc: 'Confirmar reglas binarias conocidas (checking) es trabajo para las máquinas en CI/CD. Explorar, dudar, hacer preguntas incómodas y descubrir riesgos ocultos (testing) es criterio humano insustituible.',
        },
        {
          icon: '📐',
          title: 'La Especificación manda (Cero Greenwashing)',
          desc: 'El código generado por IA es efímero; los contratos, las máquinas de estados y los oráculos determinísticos son el activo permanente. Si un requisito falla, jamás se maquilla el assert para pasar en verde.',
        },
        {
          icon: '⚙️',
          title: 'Context & Harness Engineering sobre "rezarle al prompt"',
          desc: 'Un agente suelto con 80.000 tokens de HTML alucina tests falopa. Rodeamos al modelo con contexto justo a tiempo (JIT) y compuertas mecánicas que auditan SOLID, cero sleeps y trazabilidad.',
        },
        {
          icon: '⚖️',
          title: 'Pragmatismo Radical ("Depende")',
          desc: 'Automatizar el 100% por vanidad es un hobby caro. Decidimos con ROI y riesgo de negocio qué va por API, qué por UI, qué queda manual y dónde metemos testing exploratorio + observabilidad en producción (Shift-Left + Shift-Right).',
        },
        {
          icon: '🤝',
          title: 'Empatía Radical: Chau guerra QA vs. Dev',
          desc: 'El QA que festeja cuando rompe el código de un compañero atrasa diez años. Construyo puentes entre Producto, Desarrollo y Negocio llevando evidencia limpia, logs reproducibles y ownership compartido.',
        },
      ],
    },
    mate: {
      eyebrow: 'Proyecto Insignia · Open Source',
      title: '🧉 M.A.T.E. Method (mate-sdt)',
      subtitle:
        'Spec-Driven Testing (SDT) Framework & Compañero Diario de Quality Engineering para la Era de los Agentes de IA',
      quote:
        '“El código de implementación generado por IA es efímero y descartable. La especificación, los oráculos determinísticos y el pensamiento crítico humano son los únicos activos permanentes de la ingeniería de software.”',
      problemTitle: '¿Por qué creé M.A.T.E.?',
      problemText:
        'Hoy cualquier agente escribe miles de líneas de código por minuto, pero cuando le pedís tests sin estructura te devuelve greenwashing: asserts cosméticos tipo expect(res).toBeDefined(), selectores inventados adentro de las specs y cero validación de reglas de negocio. M.A.T.E. invierte el paradigma: la especificación le pertenece a Ingeniería de Calidad y gobierna tanto a humanos como a agentes (Antigravity, Claude Code, Cursor, Windsurf, Copilot y Codex).',
      installLabel: 'Probá M.A.T.E. en cualquier repositorio en 10 segundos:',
      copyBtn: 'Copiar',
      copiedBtn: '¡Copiado!',
      aiFoundations: [
        {
          badge: 'Pilar IA 01 · Context Engineering',
          title: 'Write · Select · Compress · Isolate',
          desc: 'Evita el Context Rot y las alucinaciones manteniendo un mapa vivo (< 3.000 tokens en MATE-PROJECT-MAP.md), ruteo JIT por módulo (npx mate-sdt context) y snapshots semánticos ARIA vía @playwright/cli (< 800 tokens en vez de volcar el DOM crudo), separando hechos verificados [OBSERVED] de supuestos [INFERRED].',
        },
        {
          badge: 'Pilar IA 02 · Harness Engineering',
          title: 'Agent = Model + Harness + Knowledge',
          desc: 'Loop cerrado de verificación de 5 compuertas (npx mate-sdt gate --loop) que audita higiene de contexto, diseño previo de casos en 4 cuadrantes, arquitectura SOLID de 6 capas sin locators sueltos ni waitForTimeout, Ley Anti-Greenwashing con test.fail() y SLAs de performance en contenedores Podman.',
        },
      ],
      fourPillars: [
        {
          letter: 'M',
          name: 'Model',
          tag: 'Intención & FSM',
          desc: 'Máquinas de Estados Finitos (FSM), contratos estrictos sin any y Transiciones Explícitamente Prohibidas (donde vive el 90% de los bugs críticos) antes de escribir código.',
        },
        {
          letter: 'A',
          name: 'Assert',
          tag: 'Oráculos & Criterio ROI',
          desc: 'Invariantes de negocio determinísticos, arquitectura SOLID/DIP en Playwright y motor pragmático que clasifica qué va a [AUTOMATE_UI], [AUTOMATE_API], [MANUAL_TEST] o [EXPLORATORY_CHARTER].',
        },
        {
          letter: 'T',
          name: 'Threat & Trash',
          tag: 'Malicia, Caos & k6',
          desc: 'Idempotencia ante doble click en < 50ms, condiciones de carrera con Promise.all, fuzzing de payloads, BOLA/IDOR y oráculos de carga con Grafana k6 sobre Podman.',
        },
        {
          letter: 'E',
          name: 'Explore',
          tag: 'Juicio Humano & Veredicto',
          desc: 'Charters exploratorios time-boxed (SBTM), auditorías WCAG 2.1 AA y gobernanza formal de releases con veredictos PASS, CONCERNS (con waiver firmado) o FAIL.',
        },
      ],
      highlights: [
        '20 Skills Sinérgicas (16 Core QA + 4 AI Quality Pack para agentes y RAGs con Promptfoo, DeepEval, OWASP LLM Red Teaming y trazas OpenTelemetry)',
        '8 Workflows End-to-End listos para trinchera (/mate-flow-zero-to-one en 72h, /mate-flow-user-story, /mate-flow-brownfield, /mate-flow-ai-agent y más)',
        'CLI cero dependencias publicado en npm (npx mate-sdt install, validate, context, gate, audit, gc, heal, k6)',
      ],
      specTitle: 'Anatomía real de una especificación *.mate-spec.md',
      gatesTitle: 'Loop Cerrado de 5 Compuertas (npx mate-sdt gate)',
      gates: [
        { id: 'GATE-01', name: 'Context & Epistemic Hygiene', detail: 'Presupuesto de tokens, redacción PII y cero [INFERRED] sin verificar' },
        { id: 'GATE-02', name: 'Test-Design-First Alignment', detail: 'Matriz de 4 cuadrantes (UI / API / Manual / Charter) trazada a invariantes' },
        { id: 'GATE-03', name: 'SOLID & MATE-ANTI-08 AST', detail: '6 capas forward-only, DIP fixtures, cero locators crudos y cero sleeps' },
        { id: 'GATE-04', name: 'Anti-Greenwashing Execution', detail: 'Prohibido debilitar asserts; bugs reales van a test.fail() + BUG-*.md' },
        { id: 'GATE-05', name: 'Threat & Performance SLAs', detail: 'Concurrencia, fuzzing y umbrales p95 en Grafana k6 verificados' },
      ],
      links: {
        repo: 'Repositorio Oficial en GitHub',
        example: 'Ver Proyecto Ejemplo E2E',
        npm: 'Ver Paquete en npm',
        manifesto: 'Leer el Manifiesto',
      },
    },
    experience: {
      eyebrow: 'Trayectoria Real · Impacto Medible',
      title: 'Lo que hice en la trinchera (sin adornos de CV)',
      subtitle:
        'Más de 7 años liderando estrategia de calidad, construyendo frameworks desde cero y acompañando equipos distribuidos en EE.UU., Europa y Latinoamérica.',
      items: [
        {
          company: 'Endava',
          period: 'Octubre 2021 – Presente',
          progression: 'Crecimiento interno: Software Tester → Test Engineer → Senior Test Engineer → Test Consultant',
          roles: [
            {
              title: 'Test Consultant — Partner 360 Payments Onboarding Platform MVP',
              date: 'Jun 2026 – Presente',
              domain: 'Fintech & Enterprise Payments',
              bullets: [
                'Definí desde cero la estrategia de testing basada en riesgo y el plan de gobernanza del MVP (readiness gates, criterios Go/No-Go y gestión de datos/ambientes) para una plataforma enterprise que orquesta el onboarding de emisores, procesadores y BIN sponsors.',
                'Arquitecté el framework escalable E2E y de APIs en TypeScript + Playwright integrado en GitHub Actions con matriz de trazabilidad completa requerimiento-a-test en Zephyr (Jira).',
                'Establecí los guardrails corporativos de testing asistido por IA: herramientas aprobadas, revisión humana obligatoria, exposición cero de datos sensibles y verificación respaldada por trazas.',
              ],
            },
            {
              title: 'Test Consultant — Plataforma Global de Validación y Verificación de Identidad',
              date: 'Feb 2026 – Jun 2026',
              domain: 'Biometría, Liveness & SDD',
              bullets: [
                'Lideré un equipo de 4 QA Engineers bajo un flujo de Spec-Driven Development (SDD) para una plataforma multi-módulo global (captura documental, biometría facial, prueba de vida y listas de sanciones).',
                'Traduje especificaciones técnicas y diseños de Figma en ontologías estructuradas de testing, mapas de cobertura y preguntas bloqueantes antes de que arranque el desarrollo (Shift-Left nativo con IA).',
                'Co-construí una librería enterprise de AI Skills para Claude Code distribuida en toda la organización de ingeniería, y diseñé una arquitectura de compatibilidad hacia atrás para detectar drift antes de producción.',
              ],
            },
            {
              title: 'Test Consultant / QA Team Lead — Enterprise ATS, Workforce & AI Retail Mobile',
              date: 'Abr 2023 – Feb 2026',
              domain: 'HR Tech EE.UU. & Mobile IA',
              bullets: [
                'Dirigí estrategia QA, estimaciones y ejecución para una plataforma enterprise en EE.UU. de contratación, compliance legal y turnos; escalé suites E2E/API en Playwright y Cypress dentro de Azure DevOps.',
                'Lideré desde cero un equipo multidisciplinario interno para construir una app móvil con IA para retail que entrega insights operativos en tiempo real con acciones inmediatas in-app.',
                'Mentoreé testers manuales y pasantes en su salto a automatización moderna, diseñé arquitecturas de reportes en JasperSoft y participé en preventa técnica.',
              ],
            },
            {
              title: 'Test Engineer — Migración de Infraestructura Cloud (AWS → Azure) & Automatización Base',
              date: 'Oct 2021 – Abr 2023',
              domain: 'Cloud Migration & Resiliencia',
              bullets: [
                'Diseñé y ejecuté el plan integral de verificación E2E y evaluaciones Go/No-Go durante la migración completa de AWS a Microsoft Azure, más un sistema de alertas de errores de producción en tiempo real en Slack.',
                'Construí desde cero las primeras suites standalone de Cypress E2E y Postman API para blindar los flujos críticos del negocio.',
              ],
            },
          ],
        },
        {
          company: 'Avature',
          period: 'Enero 2021 – Octubre 2021',
          progression: 'QA Engineer — Enterprise ATS & CRM Integrations Team',
          roles: [
            {
              title: 'Validación de Integraciones B2B a Gran Escala & Observabilidad',
              date: 'Ene 2021 – Oct 2021',
              domain: 'B2B SaaS Integrations',
              bullets: [
                'Validé integraciones B2B complejas sincronizando datos con endpoints externos y transformé regresiones manuales en suites escalables con Java + Selenium y Postman.',
                'Impulsé una política estandarizada de códigos de estado internos a través de más de 1.000 integraciones de clientes y armé dashboards de salud en Kibana que redujeron drásticamente el tiempo de Root Cause Analysis (RCA).',
              ],
            },
          ],
        },
        {
          company: 'Consultor QA Independiente',
          period: 'Octubre 2019 – Febrero 2021',
          progression: 'QA Automation Engineer — Healthcare & Life Sciences',
          roles: [
            {
              title: 'Único QA Engineer desde Concepción hasta Lanzamiento MVP',
              date: 'Oct 2019 – Feb 2021',
              domain: 'Farma & Robótica Dispensadora',
              bullets: [
                'Definí la estrategia global de calidad para una plataforma mayorista farmacéutica regulada, integrada con sistemas robóticos de dispensación de medicamentos en centros de distribución, y armé la suite de regresión UI/API con Cypress + JavaScript en Azure DevOps.',
              ],
            },
          ],
        },
        {
          company: 'Raíces Académicas y Auditoría de Calidad Industrial',
          period: '2014 – 2022',
          progression: 'Docencia Universitaria & Más de 100 Empresas Auditadas',
          roles: [
            {
              title: 'Jefe de Trabajos Prácticos (UNRAF) · Auditor de Calidad y Riesgo Operativo (Galeno ART) · Licenciado UTN',
              date: '2014 – 2022',
              domain: 'ISO 9001, Riesgo Operativo & Docencia',
              bullets: [
                'Docente universitario en la Universidad Nacional de Rafaela (UNRAF) dictando Sistemas de Gestión de Calidad (ISO 9001), análisis de riesgo operativo y metodologías de ingeniería.',
                'Ejecuté auditorías presenciales de calidad de procesos, cumplimiento normativo y riesgo operativo en más de 100 corporaciones industriales, automotrices y de retail. Licenciado egresado de la Universidad Tecnológica Nacional (UTN).',
              ],
            },
          ],
        },
      ],
    },
    stack: {
      eyebrow: 'Arsenal Técnico & Credenciales',
      title: 'Herramientas con criterio, no palabras clave tiradas al azar',
      groups: [
        {
          title: 'AI Quality, Evals & Sistemas Agénticos',
          accent: 'orange',
          tags: [
            'Spec-Driven Testing (M.A.T.E.)',
            'Context & Harness Engineering',
            'Promptfoo & DeepEval',
            'RAG Triad Validation',
            'LLM-as-a-Judge Rubrics',
            'OWASP LLM Red Teaming',
            'Model Context Protocol (MCP)',
            'Claude Code & Antigravity Workflows',
            'OpenTelemetry / Langfuse Traces',
          ],
        },
        {
          title: 'Automatización, Lenguajes & Performance',
          accent: 'cyan',
          tags: [
            'Playwright (UI, API & @playwright/cli)',
            'TypeScript & JavaScript',
            'Grafana k6 (Performance SLAs)',
            'Cypress',
            'Java + Selenium + REST Assured',
            'Python',
            'SQL',
            'SOLID / Clean Test Architecture',
          ],
        },
        {
          title: 'CI/CD, Contenedores, Cloud & Observabilidad',
          accent: 'sage',
          tags: [
            'GitHub Actions',
            'Azure DevOps Pipelines',
            'Podman & Docker',
            'AWS (CLF-C02)',
            'Microsoft Azure',
            'Kibana / Datadog / Sentry',
            'PostgreSQL / Supabase / Qdrant',
            'Jira / Zephyr / Xray',
          ],
        },
      ],
      certsTitle: 'Certificaciones, Comunidad & Idiomas',
      certs: [
        {
          badge: 'Anthropic · 2026',
          title: 'Claude Partner Badge: Claude Code (Certified)',
          detail: 'Certificación enterprise de 8 cursos y capstone sobre arquitectura de Claude Code, custom skills, hooks, telemetría y MCP.',
        },
        {
          badge: 'AWS · 2024–2027',
          title: 'AWS Certified Cloud Practitioner (CLF-C02)',
          detail: 'Credencial oficial validando arquitectura cloud, seguridad, IAM, S3, Aurora y DynamoDB.',
        },
        {
          badge: 'Anthropic Skilljar & DeepLearning.AI',
          title: 'AI Engineering Track, MCP & RAG Evaluations',
          detail: 'Especialización práctica en Model Context Protocol, Agent Skills, bases vectoriales, búsqueda híbrida y pipelines de evaluación de LLMs.',
        },
        {
          badge: 'Comunidad & Idiomas',
          title: 'Tech Conference Speaker (Testear.la) · Español Nativo & Inglés C1',
          detail: 'Charlas técnicas y workshops universitarios sobre Spec-Driven Development, calidad asistida por IA y trabajo diario con equipos de EE.UU. y EMEA.',
        },
      ],
    },
    ujiaPreview: {
      eyebrow: 'Comunidad, Blog, YouTube & Spotify',
      title: '🎙️ Un Junior en Apuros',
      paradoxQuote:
        '¿Por qué "Un Junior en Apuros" si trabajo como Senior y lidero equipos? Porque en tecnología el cambio es tan vertiginoso que todos —incluso los Seniors— nos sentimos un junior en apuros frente a un paradigma nuevo. Y porque jamás me olvidé de lo que se siente tener miedo en tu primera daily.',
      description:
        'Este es mi laboratorio abierto de divulgación y reflexión sin cassette: artículos de trinchera acá en el blog, videos prácticos en YouTube y episodios hablados con mate de por medio en Spotify.',
      ctaHub: 'Entrar al espacio completo de Un Junior en Apuros',
      channels: [
        {
          icon: '📝',
          name: 'Blog & Artículos de Trinchera',
          status: 'Activo · Nuevo post inaugural',
          statusTone: 'live',
          desc: 'Opinión con fundamento, arquitectura real, carrera en IT y verdades incómodas sobre testing e IA sin humo corporativo.',
        },
        {
          icon: '📺',
          name: 'Canal de YouTube',
          status: 'En producción · Próximamente',
          statusTone: 'soon',
          desc: 'Series como "5 Conceptos en 5 Minutos", bootcamps de Playwright, k6, AI Evals con Promptfoo y el Método M.A.T.E. paso a paso.',
        },
        {
          icon: '🎧',
          name: 'Podcast en Spotify',
          status: 'Grabando Temp. 1 · Próximamente',
          statusTone: 'soon',
          desc: 'Charlas a fondo de 40 minutos como con tu Tech Lead de confianza: Testing ≠ Checking, entrevistas, síndrome del impostor y agentes.',
        },
      ],
    },
    contact: {
      eyebrow: '¿Charlamos?',
      title: 'Si buscás alguien que ponga orden, criterio y calidad real en la era de la IA, hablemos.',
      subtitle:
        'Ya sea para liderar estrategia de Quality Engineering, arquitectar automatización y AI Evals desde cero, dar una charla o simplemente compartir unos mates virtuales sobre ingeniería.',
      emailCta: 'Escribime por Email',
      linkedinCta: 'Conectemos en LinkedIn',
      githubCta: 'Mirá mi GitHub',
      footerNote: 'Hecho con 🧉 desde Villa Giardino, Córdoba, Argentina · Hosteado en GitHub Pages.',
    },
  },
  en: {
    meta: {
      title: 'Antonio "Tony" Crespo — Senior QA & AI Quality Engineering Lead | Creator of M.A.T.E.',
      description:
        'Personal engineering portfolio of Antonio "Tony" Crespo: Senior QA Test Consultant, AI Quality Engineering Lead, creator of the M.A.T.E. Spec-Driven Testing framework, and host of Un Junior en Apuros.',
    },
    nav: {
      about: 'About Me',
      mate: 'M.A.T.E.',
      experience: 'Track Record',
      stack: 'Stack & Certs',
      ujia: 'Un Junior en Apuros',
      contact: "Let's Talk",
      langSwitchLabel: 'ES',
      langSwitchTitle: 'Ver en Español',
    },
    hero: {
      locationBadge: 'Villa Giardino, Córdoba, Argentina · Remote (US & EMEA Overlap)',
      antiCvTag: 'Beyond a Static Resume — How I Think & Build',
      greeting: "Hey, I'm",
      name: 'Antonio "Tony" Crespo',
      roleLine:
        'Senior QA Test Consultant · AI Quality Engineering Lead · Creator of M.A.T.E.',
      headline:
        'I engineer quality systems so your software survives production—not just paints the CI pipeline green.',
      lead: 'Instead of sending you a static two-page PDF that reads like five hundred others, I built this page to show you how I reason about risk, what I architect in the trenches, and how I help engineering teams govern AI coding agents through deterministic specifications—zero corporate fluff, mate on my desk.',
      ctaMate: 'Explore M.A.T.E. (npx mate-sdt)',
      ctaExperience: 'See Career Impact',
      ctaUjia: 'Visit Un Junior en Apuros',
      stats: [
        {
          value: '7+ Years',
          label: 'Leading risk-based QA strategy, zero-to-one test architecture, and mission-critical releases',
        },
        {
          value: 'M.A.T.E.',
          label: 'Creator of the open-source Spec-Driven Testing framework (20 AI Skills + 5 Verification Gates)',
        },
        {
          value: 'Anthropic & AWS',
          label: 'Claude Code Certified Partner Badge (2026) · AWS Cloud Practitioner (CLF-C02)',
        },
        {
          value: 'Speaker & Lecturer',
          label: 'Conference speaker (Testear.la), engineering mentor, and former university lecturer',
        },
      ],
    },
    about: {
      eyebrow: 'My Background & Engineering DNA',
      title: 'From auditing operational risk across 100+ physical factories to governing swarms of AI agents',
      paragraphs: [
        'I did not come out of a cookie-cutter bootcamp reciting textbook definitions by heart. My academic roots come from Argentina’s National Technological University (UTN, Licentiate Degree in Occupational Health & Industrial Hygiene): I spent years auditing on-site process quality and operational risk across 100+ automotive, manufacturing, and retail corporations, while lecturing on ISO 9001 quality systems and risk analysis at the National University of Rafaela (UNRAF).',
        'Over 7 years ago, I brought that real-world risk-auditing discipline into software engineering as a self-taught builder. I started as the sole QA Engineer for a pharmaceutical platform integrated with robotic medication dispensers, scaled enterprise B2B integrations at Avature, and progressed at Endava from Software Tester to Test Consultant—leading QA across enterprise payments, global biometric identity verification, U.S. HR/ATS platforms, and full AWS-to-Azure cloud migrations.',
        'Today, I bridge battle-tested deterministic automation (Playwright, TypeScript, APIs, Grafana k6, CI/CD) with modern AI Quality Engineering: Spec-Driven Development (SDD), Context & Harness Engineering, LLM/RAG evaluation pipelines, and enterprise AI guardrails that keep velocity from turning into silent production disasters.',
      ],
      pillarsTitle: '5 Non-Negotiable Principles I Bring to Every Team',
      pillars: [
        {
          icon: '🧭',
          title: 'Testing ≠ Checking',
          desc: 'Confirming known binary rules (checking) belongs to fast, deterministic CI/CD machines. Exploring, questioning assumptions, and uncovering unknown failure modes (testing) requires human critical thinking.',
        },
        {
          icon: '📐',
          title: 'The Specification Owns the Truth (Zero Greenwashing)',
          desc: 'AI-generated implementation code is disposable; contracts, state machines, and deterministic oracles are permanent assets. We never weaken or delete a failing test just to turn a build green.',
        },
        {
          icon: '⚙️',
          title: 'Context & Harness Engineering Over Wishful Prompting',
          desc: 'Dumping 80,000 tokens of raw HTML into an LLM breeds brittle tests. We surround agents with Just-In-Time (JIT) context and closed-loop verification gates enforcing SOLID, zero arbitrary sleeps, and traceability.',
        },
        {
          icon: '⚖️',
          title: 'Radical Pragmatism ("It Depends")',
          desc: 'Automating 100% out of vanity is an expensive hobby. Every test earns its keep through business risk and ROI—combining Shift-Left spec reviews with Shift-Right production telemetry and observability.',
        },
        {
          icon: '🤝',
          title: 'Radical Empathy: No More QA vs. Dev Wars',
          desc: 'Celebrating when a teammate’s code breaks is toxic. Great Quality Engineers build bridges across Product, Dev, and Business with clean stack traces, reproducible evidence, and shared ownership.',
        },
      ],
    },
    mate: {
      eyebrow: 'Flagship Open-Source Project',
      title: '🧉 M.A.T.E. Method (mate-sdt)',
      subtitle:
        'Spec-Driven Testing (SDT) Framework & Daily Quality Engineering Companion for the Agentic AI Era',
      quote:
        '“AI-generated implementation code is ephemeral and disposable. The specification, deterministic oracles, and human critical thinking are the only permanent assets of software engineering.”',
      problemTitle: 'Why I Built M.A.T.E.',
      problemText:
        'AI coding agents generate thousands of lines of code per minute, yet AI-generated test suites are often a silent disaster—cosmetic assertions like expect(res).toBeDefined(), raw locators leaked inside spec files, and zero business-invariant validation. M.A.T.E. flips the paradigm: the specification belongs to Quality Engineering, governing both humans and AI agents (Antigravity, Claude Code, Cursor, Windsurf, Copilot, and Codex).',
      installLabel: 'Bootstrap M.A.T.E. in any repository in 10 seconds:',
      copyBtn: 'Copy',
      copiedBtn: 'Copied!',
      aiFoundations: [
        {
          badge: 'AI Foundation 01 · Context Engineering',
          title: 'Write · Select · Compress · Isolate',
          desc: 'Prevents Context Rot and selector hallucinations via a living project index (< 3,000 tokens in MATE-PROJECT-MAP.md), module-scoped JIT Context Packs (npx mate-sdt context), and @playwright/cli compact ARIA trees (< 800 tokens instead of raw DOM dumps), isolating [OBSERVED] facts from [INFERRED] guesses.',
        },
        {
          badge: 'AI Foundation 02 · Harness Engineering',
          title: 'Agent = Model + Harness + Knowledge',
          desc: 'A deterministic 5-Gate Closed Verification Loop (npx mate-sdt gate --loop) auditing token budgets, 4-quadrant Test-Design-First matrices, 6-layer forward-only SOLID Playwright code with zero sleeps, Anti-Greenwashing test.fail() traceability, and containerized k6 SLAs in Podman.',
        },
      ],
      fourPillars: [
        {
          letter: 'M',
          name: 'Model',
          tag: 'Intent & FSMs',
          desc: 'Finite State Machines (FSM), strict zero-any contracts, and Explicitly Forbidden Transitions (where 90% of critical exploits hide) modeled before code exists.',
        },
        {
          letter: 'A',
          name: 'Assert',
          tag: 'Oracles & ROI Engine',
          desc: 'Deterministic business invariants, SOLID/DIP Playwright suites, and a pragmatic decision engine classifying [AUTOMATE_UI], [AUTOMATE_API], [MANUAL_TEST], and [EXPLORATORY_CHARTER].',
        },
        {
          letter: 'T',
          name: 'Threat & Trash',
          tag: 'Adversity, Chaos & k6',
          desc: 'Sub-50ms double-click idempotency, race-condition concurrency via Promise.all, boundary payload fuzzing, BOLA/IDOR checks, and Grafana k6 SLA load testing via Podman.',
        },
        {
          letter: 'E',
          name: 'Explore',
          tag: 'Human Judgment & Verdict',
          desc: 'Time-boxed SBTM exploratory charters, WCAG 2.1 AA accessibility audits, and formal release governance verdicts: PASS, CONCERNS (with signed waiver), or FAIL.',
        },
      ],
      highlights: [
        '20 Synergistic Agent Skills (16 Core QE + 4 On-Demand AI Quality Pack skills for LLM/RAG apps using Promptfoo, DeepEval, OWASP LLM Red Teaming & OpenTelemetry traces)',
        '8 End-to-End Orchestrated Workflows (/mate-flow-zero-to-one 72h smoke shield, /mate-flow-user-story, /mate-flow-brownfield, /mate-flow-ai-agent, and more)',
        'Zero-dependency CLI published on npm (npx mate-sdt install, validate, context, gate, audit, gc, heal, k6)',
      ],
      specTitle: 'Anatomy of a real *.mate-spec.md contract',
      gatesTitle: '5-Gate Closed Verification Loop (npx mate-sdt gate)',
      gates: [
        { id: 'GATE-01', name: 'Context & Epistemic Hygiene', detail: 'Token budgets, PII redaction, and zero unverified [INFERRED] tags' },
        { id: 'GATE-02', name: 'Test-Design-First Alignment', detail: '4-quadrant matrix (UI / API / Manual / Charter) traced to spec invariants' },
        { id: 'GATE-03', name: 'SOLID & MATE-ANTI-08 AST', detail: '6-layer forward-only architecture, DIP fixtures, zero raw locators or sleeps' },
        { id: 'GATE-04', name: 'Anti-Greenwashing Execution', detail: 'Never weaken failing asserts; real defects map to test.fail() + BUG-*.md' },
        { id: 'GATE-05', name: 'Threat & Performance SLAs', detail: 'Concurrency probes, fuzzing, and Grafana k6 p95 thresholds verified' },
      ],
      links: {
        repo: 'Official GitHub Repository',
        example: 'Live E2E Reference Repo',
        npm: 'View Package on npm',
        manifesto: 'Read the Manifesto',
      },
    },
    experience: {
      eyebrow: 'Battle-Tested Track Record',
      title: 'Where I Have Delivered Impact in the Trenches',
      subtitle:
        '7+ years leading quality strategy, architecting automation frameworks from scratch, and shipping across U.S., European, and Latin American engineering organizations.',
      items: [
        {
          company: 'Endava',
          period: 'October 2021 – Present',
          progression: 'Internal Progression: Software Tester → Test Engineer → Senior Test Engineer → Test Consultant',
          roles: [
            {
              title: 'Test Consultant — Partner 360 Payments Onboarding Platform MVP',
              date: 'Jun 2026 – Present',
              domain: 'Fintech & Enterprise Payments',
              bullets: [
                'Defined the risk-based MVP test strategy and governance framework—scope readiness gates, Go/No-Go criteria, defect triage, and environment strategy—for an enterprise payments platform orchestrating issuer, processor, and BIN sponsor onboarding.',
                'Architected a scalable TypeScript + Playwright E2E and API automation framework integrated into GitHub Actions CI/CD with full requirement-to-test traceability in Zephyr (Jira).',
                'Established enterprise AI-assisted testing guardrails enforcing approved tooling, mandatory human code review, zero sensitive data exposure, and trace-backed verification.',
              ],
            },
            {
              title: 'Test Consultant — Global Identity Validation & Verification Platform',
              date: 'Feb 2026 – Jun 2026',
              domain: 'Biometrics, Liveness & SDD',
              bullets: [
                'Led a team of 4 QA engineers within a Spec-Driven Development (SDD) workflow for a multi-module verification orchestration platform (document capture, biometric liveness, facial matching, sanctions screening).',
                'Translated functional/technical specs and Figma designs into structured test ontologies, coverage maps, and blocking open questions prior to code implementation.',
                'Co-built an enterprise AI skills library distributed across the engineering organization for Claude Code workflows, and designed a backward-compatibility testing architecture to catch rollout drift pre-production.',
              ],
            },
            {
              title: 'Test Consultant / QA Team Lead — Enterprise ATS, Workforce & AI Retail Mobile',
              date: 'Apr 2023 – Feb 2026',
              domain: 'U.S. HR Tech & Applied AI Mobile',
              bullets: [
                'Directed QA strategy, estimation, and sprint execution for an enterprise U.S. hiring, legal compliance, and scheduling platform, scaling Playwright and Cypress E2E/API suites in Azure DevOps.',
                'Led a multidisciplinary internal engineering team from scratch to ship an AI-powered retail and workforce mobile app delivering real-time location insights with instant in-app actionability.',
                'Mentored manual testers and interns into modern automation engineering, designed JasperSoft reporting architectures, and supported technical presales.',
              ],
            },
            {
              title: 'Test Engineer — Cloud Infrastructure Migration (AWS → Azure) & Foundational Automation',
              date: 'Oct 2021 – Apr 2023',
              domain: 'Cloud Migration & Resilience',
              bullets: [
                'Designed and executed the end-to-end verification test plan and Go/No-Go governance during a full cloud migration from AWS to Microsoft Azure, plus a real-time Slack production error alerting pipeline.',
                'Architected the initial standalone Cypress E2E and Postman API automation suites from scratch to protect critical business workflows.',
              ],
            },
          ],
        },
        {
          company: 'Avature',
          period: 'January 2021 – October 2021',
          progression: 'QA Engineer — Enterprise ATS & CRM Integrations Team',
          roles: [
            {
              title: 'High-Scale B2B Platform Integrations & Observability',
              date: 'Jan 2021 – Oct 2021',
              domain: 'Enterprise B2B Integrations',
              bullets: [
                'Validated complex B2B integrations synchronizing job and applicant data across external vendor endpoints, transitioning manual regression into scalable Java + Selenium and Postman suites.',
                'Formulated a standardized internal status-code policy across 1,000+ client integrations and built Kibana health-monitoring dashboards that dramatically reduced Root Cause Analysis (RCA) time.',
              ],
            },
          ],
        },
        {
          company: 'Independent QA Consultant',
          period: 'October 2019 – February 2021',
          progression: 'QA Automation Engineer — Healthcare & Life Sciences',
          roles: [
            {
              title: 'Sole QA Engineer from Inception through MVP Launch',
              date: 'Oct 2019 – Feb 2021',
              domain: 'Pharma & Robotic Pharmacy Dispensing',
              bullets: [
                'Defined the global test strategy for a regulated pharmaceutical wholesale platform integrated with robotic pharmacy medication dispensing systems across distribution centers, building a Cypress + JavaScript API/UI regression suite in Azure DevOps.',
              ],
            },
          ],
        },
        {
          company: 'Academic Teaching & Industrial Quality Auditing Roots',
          period: '2014 – 2022',
          progression: 'University Lecturer & 100+ Corporations Audited',
          roles: [
            {
              title: 'Associate Professor (UNRAF) · Quality & Operational Risk Auditor (Galeno ART) · B.S. Equiv. (UTN)',
              date: '2014 – 2022',
              domain: 'ISO 9001, Operational Risk & Academia',
              bullets: [
                'Associate Professor (Jefe de Trabajos Prácticos) at Universidad Nacional de Rafaela (UNRAF), lecturing on ISO 9001 quality management systems, operational risk analysis, and engineering methodologies.',
                'Executed on-site process quality, regulatory compliance, and operational risk audits across 100+ corporations in manufacturing, automotive, and retail. Licentiate Degree from Universidad Tecnológica Nacional (UTN).',
              ],
            },
          ],
        },
      ],
    },
    stack: {
      eyebrow: 'Technical Arsenal & Credentials',
      title: 'Tools backed by architectural judgment, not keyword stuffing',
      groups: [
        {
          title: 'AI Quality, LLM Evals & Agentic Workflows',
          accent: 'orange',
          tags: [
            'Spec-Driven Testing (M.A.T.E.)',
            'Context & Harness Engineering',
            'Promptfoo & DeepEval',
            'RAG Triad Validation',
            'LLM-as-a-Judge Rubrics',
            'OWASP LLM Red Teaming',
            'Model Context Protocol (MCP)',
            'Claude Code & Antigravity Workflows',
            'OpenTelemetry / Langfuse Traces',
          ],
        },
        {
          title: 'Test Automation, Languages & Performance',
          accent: 'cyan',
          tags: [
            'Playwright (UI, API & @playwright/cli)',
            'TypeScript & JavaScript',
            'Grafana k6 (Performance SLAs)',
            'Cypress',
            'Java + Selenium + REST Assured',
            'Python',
            'SQL',
            'SOLID / Clean Test Architecture',
          ],
        },
        {
          title: 'CI/CD, Containers, Cloud & Observability',
          accent: 'sage',
          tags: [
            'GitHub Actions',
            'Azure DevOps Pipelines',
            'Podman & Docker',
            'AWS (CLF-C02)',
            'Microsoft Azure',
            'Kibana / Datadog / Sentry',
            'PostgreSQL / Supabase / Qdrant',
            'Jira / Zephyr / Xray',
          ],
        },
      ],
      certsTitle: 'Certifications, Speaking & Languages',
      certs: [
        {
          badge: 'Anthropic · 2026',
          title: 'Claude Partner Badge: Claude Code (Certified)',
          detail: '8-course enterprise certification and capstone covering Claude Code architecture, custom skills, hooks, telemetry, and MCP configuration.',
        },
        {
          badge: 'AWS · 2024–2027',
          title: 'AWS Certified Cloud Practitioner (CLF-C02)',
          detail: 'Official AWS credential validating cloud architecture, security, IAM, S3, Aurora, and DynamoDB foundations.',
        },
        {
          badge: 'Anthropic Skilljar & DeepLearning.AI',
          title: 'AI Engineering Track, MCP & RAG Evaluations',
          detail: 'Specialized training in Model Context Protocol, Agent Skills, vector embeddings, hybrid search, and multi-agent RAG evaluation pipelines.',
        },
        {
          badge: 'Community & Languages',
          title: 'Tech Conference Speaker (Testear.la) · Spanish (Native) & English (C1)',
          detail: 'Delivering practical talks and university workshops on Spec-Driven Development, AI-assisted quality engineering, and daily US/EMEA collaboration.',
        },
      ],
    },
    ujiaPreview: {
      eyebrow: 'Community, Blog, YouTube & Spotify',
      title: '🎙️ Un Junior en Apuros',
      paradoxQuote:
        'Why call it "Un Junior en Apuros" ("A Junior in Trouble") when I work as a Senior Consultant and lead teams? Because tech shifts so fast that all of us—Seniors included—feel like a junior in trouble when facing a brand-new paradigm. And because I never forgot what it feels like to be terrified in your very first standup.',
      description:
        'My open content hub and engineering journal: candid long-form articles right here on the blog, hands-on technical series on YouTube, and unfiltered mate-fueled conversations on Spotify.',
      ctaHub: 'Explore the Un Junior en Apuros Hub',
      channels: [
        {
          icon: '📝',
          name: 'Blog & Trench Notes',
          status: 'Live · Inaugural Post Out',
          statusTone: 'live',
          desc: 'Opinionated essays on Quality Engineering, AI agents, career growth, and uncomfortable industry truths—zero corporate fluff.',
        },
        {
          icon: '📺',
          name: 'YouTube Channel',
          status: 'In Production · Coming Soon',
          statusTone: 'soon',
          desc: 'Series like "5 Concepts in 5 Minutes", Playwright & k6 bootcamps, LLM Evals with Promptfoo, and deep dives on the M.A.T.E. Method.',
        },
        {
          icon: '🎧',
          name: 'Spotify Podcast',
          status: 'Recording Season 1 · Coming Soon',
          statusTone: 'soon',
          desc: '40-minute conversations like grabbing a mate with your trusted Tech Lead: Testing ≠ Checking, interviews, impostor syndrome, and AI.',
        },
      ],
    },
    contact: {
      eyebrow: "Let's Connect",
      title: 'Looking for someone to bring rigor, clarity, and real AI-era Quality Engineering? Let’s talk.',
      subtitle:
        'Whether you are scaling a QA organization, architecting deterministic automation & AI Evals from scratch, booking a conference talk, or just exchanging engineering war stories over a virtual mate.',
      emailCta: 'Send Me an Email',
      linkedinCta: 'Connect on LinkedIn',
      githubCta: 'Check My GitHub',
      footerNote: 'Built with 🧉 from Villa Giardino, Córdoba, Argentina · Hosted on GitHub Pages.',
    },
  },
} as const;

export const MATE_SPEC_SAMPLE = `---
module: payment-onboarding-lifecycle
version: 1.0.0
status: APPROVED
author: Tony Crespo (@crespoantonio)
---

# 🧉 MATE-SPEC: Partner Payment Onboarding

<intent_model>
  <!-- Finite State Machine & Strictly Forbidden Transitions -->
  PENDING_KYC -> SANCTIONS_CHECK -> UNDERWRITING -> ACTIVE
  ⛔ PENDING_KYC -> ACTIVE (Illegal compliance bypass)
  ⛔ REJECTED -> ACTIVE    (Terminal state is immutable)
</intent_model>

<invariants>
  - INV-01: Merchant cannot process transactions until status === 'ACTIVE'.
  - INV-02: Every rejected sanction screening emits an immutable audit event.
  - ORA-PERF: POST /api/onboarding P95 <= 350ms @ 250 RPS (Grafana k6 / Podman).
</invariants>

<threat_scenarios>
  - THR-01 (Idempotency): Double-submit within 50ms creates exactly ONE record.
  - THR-02 (BOLA/IDOR): Tenant A token cannot read Tenant B KYC documents.
</threat_scenarios>

<exploratory_charters>
  - EXP-01 (45m): Keyboard-only WCAG 2.1 AA + throttled 3G error recovery check.
</exploratory_charters>`;
