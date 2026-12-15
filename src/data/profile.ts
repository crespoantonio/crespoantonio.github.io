export type Lang = 'es' | 'en';

export const SOCIAL_LINKS = {
  email: 'lic.crespoantonio@gmail.com',
  linkedin: 'https://www.linkedin.com/in/antonio-crespo89/',
  github: 'https://github.com/crespoantonio',
  mateRepo: 'https://github.com/mate-sdt/mate-sdt',
  mateExample: 'https://github.com/mate-sdt/mate-sdt-example',
  mateManifesto: 'https://github.com/mate-sdt/mate-sdt/blob/main/MANIFESTO.md',
  mateNpm: 'https://www.npmjs.com/package/mate-sdt',
  clanomyRepo: 'https://github.com/crespoantonio/clanomy',
  llmEvalsRepo: 'https://github.com/crespoantonio/llm-evals-typescript-poc',
  k6Repo: 'https://github.com/crespoantonio/perfomance-k6-with-agents',
  glossaryRepo: 'https://github.com/crespoantonio/testing-glossary',
  internshipRepo: 'https://github.com/crespoantonio/QA-Internship-End-to-End-Final-Project',
  cypressRepo: 'https://github.com/crespoantonio/cypress_typescript_ui',
  seleniumRepo: 'https://github.com/crespoantonio/selenium-java-example',
  kofi: 'https://ko-fi.com/crespoantonio',
  youtubeChannel: 'https://www.youtube.com/@unjuniorenapuros',
  spotifyShow: '', // Ready to paste Spotify Show URL once live
};

export const SITE_COPY = {
  es: {
    meta: {
      title:
        'Antonio "Tony" Crespo — Quality & AI Systems Architect · Principal SDET & Full-Stack Builder',
      description:
        'Presentación profesional de Antonio "Tony" Crespo: Quality & AI Systems Architect, Principal SDET, Full-Stack Builder, creador de M.A.T.E. (Spec-Driven Testing) y de Un Junior en Apuros.',
    },
    nav: {
      about: 'Quién Soy',
      mate: 'M.A.T.E.',
      builder: 'Lo Que Construyo',
      experience: 'Trayectoria',
      human: 'Cómo Trabajo',
      ujia: 'Un Junior en Apuros',
      contact: 'Hablemos',
      langSwitchLabel: 'EN',
      langSwitchTitle: 'Read in English',
    },
    hero: {
      locationBadge: 'Villa Giardino, Córdoba, Argentina · Remoto (Overlap US & EMEA)',
      antiCvTag: 'Más que un CV — Quién soy, cómo pienso y qué construyo',
      targetRolesBadge: 'Foco actual: Staff / Principal QA · SDET · AI Quality Engineering Lead',
      greeting: 'Buenas, soy',
      name: 'Antonio "Tony" Crespo',
      roleLine:
        'Quality & AI Systems Architect · Principal SDET · Full-Stack Builder · Creador de M.A.T.E.',
      headline:
        'Lidero ingeniería de calidad y además construyo los sistemas completos: backends, agentes de IA, apps y arneses determinísticos.',
      lead: 'En vez de mandarte un CV estático de dos páginas, armé esta presentación para mostrarte mi diferencial real: no miro el código desde afuera. Diseño estrategias de calidad enterprise, frameworks desde cero y plataformas de AI Evals con la misma soltura con la que arquitecto backends hexagonales, pipelines RAG, apps web/mobile y simuladores multi-turno — mate de por medio y cero humo corporativo.',
      ctaMate: 'Ver M.A.T.E. (npx mate-sdt)',
      ctaBuilder: 'Sistemas & IA que construyo',
      ctaUjia: 'Ir a Un Junior en Apuros',
      stats: [
        {
          value: '7+ años + Builder',
          label: 'Liderando QA/SDET enterprise mientras diseño y construyo productos full-stack e IA de punta a punta',
        },
        {
          value: 'M.A.T.E.',
          label: 'Creador del framework open-source de Spec-Driven Testing (Context & Harness Engineering · 20 Skills)',
        },
        {
          value: 'Full-Cycle AI',
          label: 'Motores propios de LLM Evals, RAG, protocolo A2A, simuladores de +500 charlas multi-turno y Podman',
        },
        {
          value: 'Anthropic & AWS',
          label: 'Claude Code Certified Partner Badge (2026) · AWS CLF-C02 · Speaker (Testear.la) y ex docente universitario',
        },
      ],
    },
    about: {
      eyebrow: 'Mi ADN Técnico & Historia',
      title: 'De auditar riesgos reales en más de 100 industrias a arquitectar sistemas, agentes de IA y calidad sin fisuras',
      paragraphs: [
        'No salí de un molde tradicional ni me quedé en el casillero del tester que solo ejecuta casos o tira scripts aislados. Mi formación universitaria viene de la UTN (Licenciatura en Higiene y Seguridad en el Trabajo): pasé años auditando calidad de procesos y riesgo operativo en planta en más de 100 corporaciones automotrices, industriales y de retail, y dando clases de Sistemas de Gestión de Calidad (ISO 9001) y análisis de riesgo en la Universidad Nacional de Rafaela (UNRAF).',
        'Hace más de 7 años traje esa mentalidad sistémica al software como autodidacta obsesivo. Arranqué como único QA en plataformas farmacéuticas conectadas con robots dispensadores, escalé integraciones B2B masivas en Avature y crecí en Endava desde Software Tester hasta Test Consultant liderando equipos en pagos enterprise, verificación biométrica de identidad global bajo Spec-Driven Development (SDD), plataformas de RRHH/ATS en EE.UU. y migraciones cloud completas de AWS a Azure.',
        'Pero mi verdadero diferencial como Staff/Principal SDET o AI Quality Lead es que soy Builder: para saber dónde se rompe una arquitectura distribuida o un agente autónomo, también construyo backends en Fastify y FastAPI con Arquitectura Hexagonal y cifrado AES-256, bases PostgreSQL/PostGIS/Supabase con RLS, apps en React 19, Next.js y React Native (Expo), motores propios de evaluación de LLMs y stacks locales completos sobre Podman.',
      ],
      pillarsTitle: 'Mis 5 Principios Innegociables de Ingeniería',
      pillars: [
        {
          icon: '🧭',
          title: 'Testing ≠ Checking',
          desc: 'Confirmar reglas binarias conocidas (checking) es trabajo para máquinas rápidas en CI/CD. Explorar, cuestionar arquitectura, modelar estados prohibidos y descubrir riesgos ocultos (testing) es ingeniería humana.',
        },
        {
          icon: '🏗️',
          title: 'Para gobernar calidad a nivel Principal, hay que saber construir el sistema',
          desc: 'Hablo de igual a igual con Staff Devs y AI Engineers porque escribo código de producción con los mismos estándares: SOLID, Inversión de Dependencias, contratos Zod estrictos, SQL y contenedores rootless.',
        },
        {
          icon: '📐',
          title: 'La Especificación manda (Cero Greenwashing)',
          desc: 'El código generado por IA es descartable; los contratos, las máquinas de estados y los oráculos determinísticos son el activo permanente. Si hay un bug real, jamás se maquilla un assert para pintar el pipeline de verde.',
        },
        {
          icon: '⚙️',
          title: 'Context & Harness Engineering sobre "rezarle al prompt"',
          desc: 'Tanto desarrollando productos como testeando agentes conversacionales, rodeamos a los modelos con contexto justo a tiempo (JIT), puentes de simulación herméticos, evaluación estadística y compuertas mecánicas.',
        },
        {
          icon: '⚖️',
          title: 'Pragmatismo Radical ("Depende") y Empatía Técnica',
          desc: 'Automatizar el 100% por vanidad es un hobby caro. Decido por ROI y riesgo de negocio (Shift-Left en diseño + Shift-Right en observabilidad), y construyo puentes entre Producto, Dev y Negocio sin burocracia.',
        },
      ],
    },
    mate: {
      eyebrow: 'Proyecto Estrella · Open Source',
      title: '🧉 M.A.T.E. Method (mate-sdt)',
      subtitle:
        'Spec-Driven Testing (SDT) Framework & Compañero Diario de Quality Engineering para la Era de los Agentes de IA',
      quote:
        '“El código de implementación generado por IA es efímero y descartable. La especificación, los oráculos determinísticos y el pensamiento crítico humano son los únicos activos permanentes de la ingeniería de software.”',
      problemTitle: '¿Por qué creé M.A.T.E.?',
      problemText:
        'Hoy cualquier agente escribe miles de líneas de código por minuto, pero cuando le pedís tests sin estructura te devuelve greenwashing: asserts cosméticos tipo expect(res).toBeDefined(), selectores crudos acoplados adentro de las specs y cero validación de invariantes del dominio. M.A.T.E. invierte el paradigma: la especificación le pertenece a Ingeniería de Calidad y gobierna mecánicamente tanto a humanos como a agentes (Antigravity, Claude Code, Cursor, Windsurf, Copilot y Codex).',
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
    builderLab: {
      eyebrow: 'Músculo de Ingeniería · Full-Stack & AI Builder',
      title: 'Sistemas, Plataformas de IA y Arquitecturas que Construyo',
      subtitle:
        'Además de M.A.T.E., diseño y programo sistemas completos de punta a punta. Esta capacidad de construir software real —desde el modelo de base de datos y el backend hasta el motor de IA y los arneses de simulación— es lo que llevo a cada rol de liderazgo en Quality Engineering.',
      publicHeading: 'Repositorios Públicos Seleccionados (Open Source)',
      privateHeading: 'Arquitecturas Privadas & Sistemas End-to-End en Trinchera',
      publicProjects: [
        {
          name: 'Clanomy',
          tag: 'Applied AI · FinTech · Privacy-First',
          stack: 'Python 3.12 · FastAPI · AES-256 Zero-Knowledge · Faster-Whisper · Ollama / Groq · Notion API · Podman',
          desc: 'Copiloto financiero familiar multi-tenant con cifrado de campo AES-256 en capa de aplicación antes de tocar la base de datos. Registra gastos e ingresos por notas de voz o texto natural bilingüe, ejecuta slash-commands SQL determinísticos en < 40ms con $0 costo de IA, sincroniza bidireccionalmente con Notion y cumple portabilidad/borrado GDPR.',
          url: SOCIAL_LINKS.clanomyRepo,
          cta: 'Ver repo en GitHub ↗',
        },
        {
          name: 'LLM Evaluation Platform (TypeScript)',
          tag: 'AI Quality · Statistical Evals · FinOps',
          stack: 'TypeScript · Multi-LLM (OpenAI, Claude, Gemini, HF, Ollama) · Redis Cache · SQLite · T-Tests',
          desc: 'Motor de evaluación de LLMs inspirado en OpenAI Evals que escala desde CLI hasta quality gates enterprise: evaluadores determinísticos, LLM-as-a-Judge y similitud semántica, caché inteligente con ahorro de hasta 80% en APIs, A/B testing estadístico con intervalos de confianza, control de presupuesto en vivo y dashboard histórico.',
          url: SOCIAL_LINKS.llmEvalsRepo,
          cta: 'Ver repo en GitHub ↗',
        },
        {
          name: 'Containerized Performance Framework (k6 + Podman)',
          tag: 'Shift-Left Performance · SLA Governance',
          stack: 'TypeScript · Grafana k6 · Podman Rootless · Custom Metrics · GitHub Actions',
          desc: 'Arquitectura tipada para pruebas de Load, Stress, Spike y Endurance ejecutada 100% en contenedores Podman sin instalar binarios locales, con manejo inteligente de rate-limits, métricas de negocio y validación estricta de umbrales p95 por entorno.',
          url: SOCIAL_LINKS.k6Repo,
          cta: 'Ver repo en GitHub ↗',
        },
        {
          name: 'Arquitecturas Base & Formación QA/SDET',
          tag: 'Clean Automation · Mentorship & Hiring',
          stack: 'Playwright · Cypress · Java + Selenium · CI/CD · Capstones & Glosario Abierto',
          desc: 'Ecosistema de frameworks de referencia construidos desde cero aplicando SOLID/POM, junto con proyectos finales end-to-end de pasantías y un glosario abierto de ingeniería de calidad pensado para elevar el estándar técnico de equipos y juniors.',
          url: SOCIAL_LINKS.glossaryRepo,
          cta: 'Explorar recursos en GitHub ↗',
        },
      ],
      privateArchitectures: [
        {
          icon: '💬',
          domain: 'SaaS Conversacional Multi-Tenant & Simulación IA',
          title: 'Backend Hexagonal + Puente de Simulación de +500 Conversaciones Multi-Turno',
          stack: 'Fastify · TypeScript · Hexagonal Ports & Adapters · Supabase RLS · Gemini / Ollama · Playwright',
          desc: 'Arquitectura multi-comercio con aislamiento estricto Row-Level Security en PostgreSQL, cálculo aritmético determinístico al centavo y máquinas de estado de derivación humana (handoff). Incluye un Simulation Bridge propio que inyecta +500 escenarios (+700 turnos con lunfardo, errores de tipeo, regateo y horarios) validando contratos y latencia sin hardware físico de WhatsApp.',
        },
        {
          icon: '🗺️',
          domain: 'Plataforma Distribuida Geoespacial & Mobile Offline-First',
          title: 'Ecosistema Multi-Repo Sincronizado por Contratos Compartidos',
          stack: 'Fastify v5 (Composition Root DIP) · PostgreSQL + PostGIS · Drizzle · Zod Contracts · React 19 · Expo (React Native) · S3/R2',
          desc: 'Plataforma distribuida en 3 capas desacopladas (API geoespacial, Command Center web en React 19 y app móvil iOS/Android en Expo) unidas por un paquete central de contratos Zod, URLs prefirmadas S3 para streaming de audio, motor GPS headless en segundo plano y estrategia de almacenamiento network-first con fallback offline.',
        },
        {
          icon: '🤖',
          domain: 'Sistemas Multi-Agente, RAG Industrial & IA Local Soberana',
          title: 'Protocolo Agent-to-Agent (A2A v1.0), Vector Search & Orquestación en Podman',
          stack: 'A2A Protocol (/.well-known/agent.json) · ChromaDB · Multi-Provider Embeddings · n8n · FastAPI · Ollama · Elasticsearch',
          desc: 'Implementación de microservicios colaborativos bajo el estándar abierto A2A, motores RAG configurables en TypeScript con umbrales de relevancia y rate-limiting, stacks de automatización 100% locales en Podman Compose (n8n + scrapers FastAPI + modelos locales) y plantillas de observabilidad en Elasticsearch/Kibana.',
        },
      ],
    },
    experience: {
      eyebrow: 'Trayectoria Corporativa · Impacto en Empresas',
      title: 'Dónde lideré estrategia y calidad en producción',
      subtitle:
        'Más de 7 años liderando Quality Engineering, arquitectando frameworks desde cero y destrabando entregas críticas para clientes de EE.UU., Europa y Latinoamérica.',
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
                'Definí desde cero la estrategia de testing basada en riesgo y el plan de gobernanza del MVP (readiness gates, criterios Go/No-Go y estrategia de datos/ambientes) para una plataforma enterprise de pagos que orquesta emisores, procesadores y BIN sponsors.',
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
                'Co-construí una librería enterprise de AI Skills para Claude Code distribuida en toda la organización de ingeniería, diseñé una arquitectura de compatibilidad hacia atrás para detectar drift pre-producción y construí una web app interna de QA Tools.',
              ],
            },
            {
              title: 'Test Consultant / QA Team Lead — Enterprise ATS, Workforce & AI Retail Mobile',
              date: 'Abr 2023 – Feb 2026',
              domain: 'HR Tech EE.UU. & Mobile IA',
              bullets: [
                'Dirigí estrategia QA, estimaciones y ejecución para una plataforma enterprise en EE.UU. de contratación, compliance legal y turnos; escalé suites E2E/API en Playwright y Cypress dentro de Azure DevOps.',
                'Lideré desde cero un equipo multidisciplinario interno para construir una app móvil con IA para retail que entrega insights operativos en tiempo real con accionabilidad inmediata in-app.',
                'Mentoreé testers manuales y pasantes en su transición a automatización moderna, diseñé arquitecturas de reportes en JasperSoft y participé activamente en preventa técnica.',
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
    humanBehind: {
      eyebrow: 'Detrás del Teclado · Cultura & Liderazgo',
      title: 'Quién soy cuando trabajamos juntos el lunes a las 9 de la mañana',
      subtitle:
        'Las herramientas se aprenden en semanas; la forma de encarar problemas complejos, destrabar equipos y hacerse cargo del riesgo es lo que realmente define a un rol Staff / Principal.',
      cards: [
        {
          icon: '⛰️',
          title: 'Mentalidad Builder desde las Sierras de Córdoba',
          desc: 'Vivo en Villa Giardino (Córdoba) y trabajo remoto hace años con equipos de EE.UU. y Europa. Soy autodidacta crónico y constructor por reflejo: si necesito preparar una arquitectura de certificación de IA, organizar desde semana cero una huerta hidropónica familiar con diagnósticos de agua o calcular por etapas la ampliación de mi casa, termino diseñando una aplicación web interactiva a medida. No solo uso herramientas; las construyo.',
        },
        {
          icon: '🎯',
          title: 'El Ojo del Entrevistador Técnico y Formador',
          desc: 'Estuve decenas de veces del otro lado de la mesa evaluando candidatos QA/SDET, diseñando repositorios reales de entrevistas técnicas, liderando pasantías y formando testers manuales hasta verlos pushear arquitectura limpia. Sumado a mi paso por la docencia universitaria, sé detectar rápido la diferencia entre repetir teoría y tener calle técnica, y disfruto multiplicar el nivel de quienes trabajan conmigo.',
        },
        {
          icon: '🛠️',
          title: 'Cero Burocracia · Hablo Idioma Código e Idioma Negocio',
          desc: 'No soy un policía de procesos ni mido equipos por "cantidad de bugs o tests" (eso rompe culturas). Me meto en los repos, leo PRs de backend/frontend, reviso trazas en Kibana/OpenTelemetry y traduzco el riesgo técnico a impacto real del negocio para tomar decisiones Go/No-Go claras y rápidas.',
        },
      ],
      roleFitTitle: '¿Dónde sumo mayor impacto hoy?',
      roleFitBody:
        'Busco desafíos como Staff / Principal QA Engineer, Principal SDET o AI Quality Engineering Lead en equipos de producto o ingeniería donde la calidad requiera arquitectura seria, criterio de negocio y gobernanza real sobre sistemas modernos e inteligencia artificial.',
    },
    stack: {
      eyebrow: 'Arsenal Técnico Completo & Credenciales',
      title: 'De los arneses de calidad y AI Evals hasta el backend y la infraestructura',
      groups: [
        {
          title: 'AI Quality, Evals & Sistemas Agénticos',
          accent: 'orange',
          tags: [
            'Spec-Driven Testing (M.A.T.E.)',
            'Context & Harness Engineering',
            'Promptfoo & DeepEval',
            'Custom LLM Eval Engines & A/B T-Tests',
            'RAG Triad & Multi-Turn Simulators',
            'OWASP LLM Red Teaming',
            'Model Context Protocol (MCP) & A2A v1.0',
            'Claude Code, Antigravity & BMAD',
            'OpenTelemetry / Langfuse Traces',
          ],
        },
        {
          title: 'Quality Engineering, Automation & Performance',
          accent: 'cyan',
          tags: [
            'Playwright (UI, API & @playwright/cli)',
            'TypeScript & JavaScript',
            'Grafana k6 (Podman SLA Runners)',
            'Cypress',
            'Java + Selenium + REST Assured',
            'Contract & BOLA/Fuzzing Suites',
            'WCAG 2.1 AA & Exploratory SBTM',
            'GitHub Actions & Azure DevOps',
          ],
        },
        {
          title: 'Full-Stack Builder, Datos & Cloud',
          accent: 'sage',
          tags: [
            'Node.js / Fastify v5 (Hexagonal & DIP)',
            'Python 3.12 / FastAPI',
            'React 19 / Next.js / Expo (React Native)',
            'PostgreSQL / PostGIS / Drizzle / Supabase RLS',
            'ChromaDB / Qdrant / pgvector',
            'AES-256 Zero-Knowledge & Zod Contracts',
            'Podman / n8n / Ollama Local Stacks',
            'AWS (CLF-C02) / Azure / Kibana / Datadog',
          ],
        },
      ],
      certsTitle: 'Certificaciones, Conferencias & Idiomas',
      certs: [
        {
          badge: 'Anthropic · 2026',
          title: 'Claude Partner Badge: Claude Code (Certified)',
          detail: 'Certificación oficial enterprise de 8 cursos y capstone sobre arquitectura de Claude Code, custom skills, hooks, telemetría y MCP.',
        },
        {
          badge: 'AWS · 2024–2027',
          title: 'AWS Certified Cloud Practitioner (CLF-C02)',
          detail: 'Credencial oficial validando arquitectura cloud, seguridad, IAM, S3, Aurora y DynamoDB.',
        },
        {
          badge: 'Anthropic Skilljar & DeepLearning.AI',
          title: 'AI Engineering Track, MCP, Vector DBs & LLM Evaluations',
          detail: 'Especialización práctica en Model Context Protocol, Agent Skills, bases vectoriales, búsqueda híbrida y pipelines de evaluación de sistemas RAG.',
        },
        {
          badge: 'Comunidad & Idiomas',
          title: 'Tech Conference Speaker (Testear.la) · Español Nativo & Inglés C1',
          detail: 'Orador en conferencias nacionales y workshops universitarios sobre Spec-Driven Development, calidad en sistemas de IA y colaboración diaria con EE.UU. y EMEA.',
        },
      ],
    },
    ujiaPreview: {
      eyebrow: 'Comunidad, Blog, YouTube & Spotify',
      title: '🎙️ Un Junior en Apuros',
      paradoxQuote:
        '¿Por qué "Un Junior en Apuros" si trabajo como Senior/Architect y lidero equipos? Porque en tecnología el cambio es tan vertiginoso que todos —incluso los Seniors— nos sentimos un junior en apuros frente a un paradigma nuevo. Y porque jamás me olvidé de lo que se siente tener miedo en tu primera daily.',
      description:
        'Mi laboratorio abierto de divulgación y reflexión sin cassette: artículos de trinchera acá en el blog, series prácticas en YouTube y episodios hablados con mate de por medio en Spotify.',
      ctaHub: 'Entrar al espacio completo de Un Junior en Apuros',
      channels: [
        {
          icon: '📝',
          name: 'Blog & Artículos de Trinchera',
          status: 'Activo · Post inaugural publicado',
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
      eyebrow: '¿Hablamos?',
      title: 'Si buscás un Staff / Principal SDET o AI Quality Lead con verdadero músculo de Builder, charlemos.',
      subtitle:
        'Ya sea para escalar arquitectura de calidad y AI Evals en tu producto, gobernar flujos de desarrollo con agentes, sumar liderazgo técnico sin burocracia o compartir unos mates virtuales.',
      emailCta: 'Escribime por Email',
      linkedinCta: 'Conectemos en LinkedIn',
      githubCta: 'Mirá mi GitHub',
      footerNote: 'Hecho con 🧉 desde Villa Giardino, Córdoba, Argentina · Hosteado en GitHub Pages.',
    },
  },
  en: {
    meta: {
      title:
        'Antonio "Tony" Crespo — Quality & AI Systems Architect · Principal SDET & Full-Stack Builder',
      description:
        'Engineering portfolio of Antonio "Tony" Crespo: Quality & AI Systems Architect, Principal SDET, Full-Stack Builder, creator of the M.A.T.E. Spec-Driven Testing framework, and host of Un Junior en Apuros.',
    },
    nav: {
      about: 'About Me',
      mate: 'M.A.T.E.',
      builder: 'Systems I Build',
      experience: 'Track Record',
      human: 'How I Work',
      ujia: 'Un Junior en Apuros',
      contact: "Let's Talk",
      langSwitchLabel: 'ES',
      langSwitchTitle: 'Ver en Español',
    },
    hero: {
      locationBadge: 'Villa Giardino, Córdoba, Argentina · Remote (US & EMEA Overlap)',
      antiCvTag: 'Beyond a Static Resume — Who I Am, How I Think & What I Build',
      targetRolesBadge: 'Targeting: Staff / Principal QA · SDET · AI Quality Engineering Lead',
      greeting: "Hey, I'm",
      name: 'Antonio "Tony" Crespo',
      roleLine:
        'Quality & AI Systems Architect · Principal SDET · Full-Stack Builder · Creator of M.A.T.E.',
      headline:
        'I lead enterprise Quality Engineering—and I build the full-stack & AI systems underneath.',
      lead: 'Instead of sending you a static two-page PDF, I built this page to show my real unfair advantage: I never audit engineering from the sidelines. I design enterprise QA strategies, zero-to-one test frameworks, and LLM evaluation platforms with the exact same fluency I use to architect hexagonal backends, RAG pipelines, web/mobile apps, and 500-turn AI simulation bridges—zero corporate fluff, mate on my desk.',
      ctaMate: 'Explore M.A.T.E. (npx mate-sdt)',
      ctaBuilder: 'Systems & AI I Build',
      ctaUjia: 'Visit Un Junior en Apuros',
      stats: [
        {
          value: '7+ Yrs + Builder',
          label: 'Leading enterprise QA/SDET while architecting and shipping full-stack & AI systems end-to-end',
        },
        {
          value: 'M.A.T.E.',
          label: 'Creator of the open-source Spec-Driven Testing framework (Context & Harness Engineering · 20 Skills)',
        },
        {
          value: 'Full-Cycle AI',
          label: 'Custom LLM Eval engines, RAG pipelines, A2A agents, 500+ multi-turn AI simulators, and Podman stacks',
        },
        {
          value: 'Anthropic & AWS',
          label: 'Claude Code Certified Partner Badge (2026) · AWS CLF-C02 · Conference Speaker & former university lecturer',
        },
      ],
    },
    about: {
      eyebrow: 'My Engineering DNA & Story',
      title: 'From auditing operational risk across 100+ physical factories to architecting distributed software, AI agents, and airtight quality',
      paragraphs: [
        'I did not come out of a cookie-cutter bootcamp, nor did I stay inside the narrow box of a tester who merely runs scripts over the wall. My university foundation comes from Argentina’s National Technological University (UTN, Licentiate Degree in Occupational Health & Industrial Hygiene): I spent years executing on-site process quality and operational risk audits across 100+ automotive, manufacturing, and retail corporations, while lecturing on ISO 9001 quality management systems and risk analysis at the National University of Rafaela (UNRAF).',
        'Over 7 years ago, I brought that systems-auditing rigor into software as a relentless self-taught engineer. I started as the sole QA Engineer for a pharmaceutical platform integrated with robotic medication dispensers, scaled enterprise B2B integrations at Avature, and progressed at Endava from Software Tester to Test Consultant—leading QA across enterprise payments, global biometric identity verification under Spec-Driven Development (SDD), U.S. HR/ATS platforms, and full AWS-to-Azure cloud migrations.',
        'What truly sets me apart as a Staff/Principal SDET or AI Quality Engineering Lead is that I am a Builder: to know where distributed systems or autonomous agents fail under pressure, I also architect and ship Fastify and FastAPI backends with Hexagonal Architecture and AES-256 zero-knowledge encryption, PostgreSQL/PostGIS/Supabase RLS data layers, React 19, Next.js, and React Native (Expo) apps, custom TypeScript LLM Evaluation platforms, and sovereign local AI stacks on Podman.',
      ],
      pillarsTitle: '5 Non-Negotiable Engineering Principles',
      pillars: [
        {
          icon: '🧭',
          title: 'Testing ≠ Checking',
          desc: 'Confirming known binary rules (checking) belongs to fast deterministic CI/CD machines. Exploring architecture, modeling forbidden state transitions, and uncovering unknown risks (testing) requires human engineering judgment.',
        },
        {
          icon: '🏗️',
          title: 'Principal-Level Quality Requires Real Builder Fluency',
          desc: 'I collaborate eye-to-eye with Staff Backend, Frontend, and AI Engineers because I build production systems using their exact patterns: SOLID, Dependency Inversion, shared Zod contracts, SQL, and rootless containers.',
        },
        {
          icon: '📐',
          title: 'The Specification Owns the Truth (Zero Greenwashing)',
          desc: 'AI-generated implementation code is disposable; contracts, state machines, and deterministic oracles are permanent assets. We never weaken or delete a failing test just to turn a CI build green.',
        },
        {
          icon: '⚙️',
          title: 'Context & Harness Engineering Over Wishful Prompting',
          desc: 'Whether governing coding agents or testing multi-turn conversational AI, we surround probabilistic models with Just-In-Time (JIT) context, hermetic simulation bridges, statistical evals, and deterministic gates.',
        },
        {
          icon: '⚖️',
          title: 'Radical Pragmatism ("It Depends") & Technical Empathy',
          desc: 'Automating 100% out of vanity is an expensive hobby. Every test earns its keep via business risk and ROI (Shift-Left spec ontologies + Shift-Right live observability), building bridges across Product and Engineering.',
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
        'AI coding agents generate thousands of lines of code per minute, yet AI-generated test suites are often a silent disaster—cosmetic assertions like expect(res).toBeDefined(), raw locators leaked inside spec files, and zero business-invariant validation. M.A.T.E. flips the paradigm: the specification belongs to Quality Engineering, mechanically governing both humans and AI agents (Antigravity, Claude Code, Cursor, Windsurf, Copilot, and Codex).',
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
    builderLab: {
      eyebrow: 'Engineering Depth · Full-Stack & AI Systems Builder',
      title: 'Production Systems, AI Engines & Architectures I Build',
      subtitle:
        'Alongside M.A.T.E., I architect and code complete systems end-to-end. Being able to build the database schema, hexagonal API, AI pipeline, and simulation harness myself is the exact force multiplier I bring to Staff / Principal Quality Engineering roles.',
      publicHeading: 'Selected Open-Source Proof (Public Repositories)',
      privateHeading: 'Private & Production End-to-End Architectures',
      publicProjects: [
        {
          name: 'Clanomy',
          tag: 'Applied AI · FinTech · Privacy-First',
          stack: 'Python 3.12 · FastAPI · AES-256 Zero-Knowledge · Faster-Whisper · Ollama / Groq · Notion API · Podman',
          desc: 'Multi-tenant AI household financial copilot enforcing application-layer AES-256 field encryption before database persistence. Supports bilingual voice/text logging, < 40ms deterministic SQL fast-path commands ($0 AI overhead), two-way encrypted Notion sync, GDPR portability/erasure, and rootless Podman self-hosting.',
          url: SOCIAL_LINKS.clanomyRepo,
          cta: 'View on GitHub ↗',
        },
        {
          name: 'LLM Evaluation Platform (TypeScript)',
          tag: 'AI Quality · Statistical Evals · FinOps',
          stack: 'TypeScript · Multi-LLM (OpenAI, Claude, Gemini, HF, Ollama) · Redis Cache · SQLite · Statistical T-Tests',
          desc: 'Production-grade TypeScript evaluation framework inspired by OpenAI Evals: deterministic, LLM-as-a-Judge, and semantic grading across cloud/local providers, intelligent Redis caching (-80% API spend), statistical A/B model comparisons with confidence intervals, real-time budget guards, and historical regression analytics.',
          url: SOCIAL_LINKS.llmEvalsRepo,
          cta: 'View on GitHub ↗',
        },
        {
          name: 'Containerized Performance Framework (k6 + Podman)',
          tag: 'Shift-Left Performance · SLA Governance',
          stack: 'TypeScript · Grafana k6 · Rootless Podman · Custom Business Metrics · GitHub Actions',
          desc: 'Type-safe Load, Stress, Spike, and Endurance testing architecture executing zero-install inside Podman containers—complete with smart rate-limit handling, custom business metrics, and environment-scoped p95 SLA quality gates.',
          url: SOCIAL_LINKS.k6Repo,
          cta: 'View on GitHub ↗',
        },
        {
          name: 'Reference Automation Architectures & QA Education',
          tag: 'Clean Automation · Mentorship & Hiring',
          stack: 'Playwright · Cypress · Java + Selenium · CI/CD · Internship Capstones & Open Glossary',
          desc: 'Clean-room SOLID/POM reference frameworks built from scratch across multiple language stacks, paired with end-to-end QA internship capstones and an open software testing glossary used to mentor engineers.',
          url: SOCIAL_LINKS.glossaryRepo,
          cta: 'Explore on GitHub ↗',
        },
      ],
      privateArchitectures: [
        {
          icon: '💬',
          domain: 'Multi-Tenant Conversational AI SaaS & Simulation Harness',
          title: 'Hexagonal Backend + 500+ Multi-Turn Conversational Simulation Bridge',
          stack: 'Fastify · TypeScript · Hexagonal Ports & Adapters · Supabase RLS · Gemini / Ollama · Playwright',
          desc: 'Multi-merchant platform with strict PostgreSQL Row-Level Security tenant isolation, cent-accurate deterministic quoting arithmetic, and human-handoff state machines—verified by a custom Inbound Simulation Bridge running 500+ multi-turn dialogues (700+ turns covering regional slang, typos, bargaining, and latency SLAs) without physical WhatsApp hardware.',
        },
        {
          icon: '🗺️',
          domain: 'Distributed Geospatial Platform & Offline-First Mobile Ecosystem',
          title: 'Multi-Repository System Synchronized via Shared Contract Packages',
          stack: 'Fastify v5 (Composition Root DIP) · PostgreSQL + PostGIS · Drizzle · Zod Contracts · React 19 · Expo (React Native) · S3/R2',
          desc: 'Three-tier distributed ecosystem (geospatial REST API, React 19 governance dashboard, and Expo iOS/Android client) strictly synchronized through shared Zod core-contracts, presigned S3/R2 audio streaming, headless background GPS tasks, and network-first/offline-fallback storage.',
        },
        {
          icon: '🤖',
          domain: 'Multi-Agent Protocols, Industrial RAG & Sovereign Local AI',
          title: 'Agent-to-Agent (A2A v1.0) Microservices, Vector Search & Podman Stacks',
          stack: 'A2A Protocol (/.well-known/agent.json) · ChromaDB · Multi-Provider Embeddings · n8n · FastAPI · Ollama · Elasticsearch',
          desc: 'Autonomous microservices collaborating over the open A2A v1.0 protocol, configuration-driven TypeScript RAG pipelines with ChromaDB and local Ollama inference, 100% local Podman Compose orchestration stacks (n8n + FastAPI + local LLMs), and Elasticsearch/Kibana observability templates.',
        },
      ],
    },
    experience: {
      eyebrow: 'Enterprise Track Record',
      title: 'Where I Have Led Quality Strategy & Delivery in Production',
      subtitle:
        '7+ years leading quality engineering, architecting automation frameworks from scratch, and protecting mission-critical releases across U.S., European, and Latin American organizations.',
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
                'Co-built an enterprise AI skills library distributed across the engineering organization for Claude Code workflows, designed a backward-compatibility drift testing architecture, and built an internal QA Tools web app.',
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
    humanBehind: {
      eyebrow: 'Behind the Keyboard · Culture & Leadership',
      title: 'Who You Are Getting on Monday Morning at 9 AM',
      subtitle:
        'Frameworks can be learned in weeks; how an engineer structures ambiguity, elevates teammates, and owns systemic risk is what defines a Staff / Principal hire.',
      cards: [
        {
          icon: '⛰️',
          title: 'Builder Mindset from the Hills of Córdoba',
          desc: 'I live in Villa Giardino (Córdoba, Argentina) working remotely across U.S. and European time zones. Building systems is my default reflex for everything: whether I am preparing for an AI architecture exam with interactive math simulators, running a zero-assumption family hydroponics system in Next.js 16 with live water-chemistry diagnostics, or modeling a phased home expansion, I build custom software for it.',
        },
        {
          icon: '🎯',
          title: 'Technical Interviewer’s Eye & Force-Multiplier Mentor',
          desc: 'Having sat on the interviewer side evaluating dozens of QA/SDET candidates, authored technical interview repositories and internship capstones, lectured at university, and mentored manual testers into clean-code engineers, I know how to spot real judgment over buzzwords—and how to raise an entire team’s engineering bar without ego.',
        },
        {
          icon: '🛠️',
          title: 'Zero Bureaucracy · Fluent in Both Code & Business Risk',
          desc: 'I never play "ticket police" or measure teams by vanity bug counts (Goodhart’s Law destroys culture). I dive straight into backend/frontend PRs, inspect Kibana/OpenTelemetry traces, install mechanical CI guardrails instead of red tape, and translate technical risk into clear executive Go/No-Go decisions.',
        },
      ],
      roleFitTitle: 'Where I Deliver the Highest Leverage',
      roleFitBody:
        'I am looking for high-ownership challenges as a Staff / Principal QA Engineer, Principal SDET, or AI Quality Engineering Lead—partnering with engineering organizations that treat quality, architecture, and AI governance as first-class competitive advantages.',
    },
    stack: {
      eyebrow: 'Full Technical Arsenal & Credentials',
      title: 'From deterministic test harnesses & AI Evals down to backend & cloud infrastructure',
      groups: [
        {
          title: 'AI Quality, LLM Evals & Agentic Systems',
          accent: 'orange',
          tags: [
            'Spec-Driven Testing (M.A.T.E.)',
            'Context & Harness Engineering',
            'Promptfoo & DeepEval',
            'Custom LLM Eval Engines & A/B T-Tests',
            'RAG Triad & Multi-Turn Simulators',
            'OWASP LLM Red Teaming',
            'Model Context Protocol (MCP) & A2A v1.0',
            'Claude Code, Antigravity & BMAD',
            'OpenTelemetry / Langfuse Traces',
          ],
        },
        {
          title: 'Quality Engineering, Automation & Performance',
          accent: 'cyan',
          tags: [
            'Playwright (UI, API & @playwright/cli)',
            'TypeScript & JavaScript',
            'Grafana k6 (Podman SLA Runners)',
            'Cypress',
            'Java + Selenium + REST Assured',
            'Contract & BOLA/Fuzzing Suites',
            'WCAG 2.1 AA & Exploratory SBTM',
            'GitHub Actions & Azure DevOps',
          ],
        },
        {
          title: 'Full-Stack Builder, Data & Infrastructure',
          accent: 'sage',
          tags: [
            'Node.js / Fastify v5 (Hexagonal & DIP)',
            'Python 3.12 / FastAPI',
            'React 19 / Next.js / Expo (React Native)',
            'PostgreSQL / PostGIS / Drizzle / Supabase RLS',
            'ChromaDB / Qdrant / pgvector',
            'AES-256 Zero-Knowledge & Zod Contracts',
            'Podman / n8n / Ollama Local Stacks',
            'AWS (CLF-C02) / Azure / Kibana / Datadog',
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
          title: 'AI Engineering Track, MCP, Vector DBs & RAG Evaluations',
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
        'Why call it "Un Junior en Apuros" ("A Junior in Trouble") when I work as a Senior Architect and lead teams? Because tech shifts so fast that all of us—Seniors included—feel like a junior in trouble when facing a brand-new paradigm. And because I never forgot what it feels like to be terrified in your very first standup.',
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
      title: 'Looking for a Staff / Principal SDET or AI Quality Lead with real Full-Stack Builder muscle? Let’s talk.',
      subtitle:
        'Whether you are scaling deterministic automation & AI Evals from scratch, governing agentic engineering workflows, hiring high-ownership technical leadership, or sharing engineering war stories over a virtual mate.',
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
