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
      lead: 'En vez de mandarte un PDF estático de dos páginas, armé este espacio para mostrarte cómo pienso y qué hago en la práctica: no audito el software mirando desde afuera. Diseño estrategias de calidad y frameworks de automatización con la misma soltura con la que programo arquitecturas de backend, motores de evaluación de IA y productos completos — mate de por medio y cero humo corporativo.',
      ctaMate: 'Ver M.A.T.E. (npx mate-sdt)',
      ctaBuilder: 'Sistemas & IA que construyo',
      ctaUjia: 'Ir a Un Junior en Apuros',
      stats: [
        {
          value: '7+ años en IT',
          label: 'Liderando estrategia QA, automatización desde cero y calidad en plataformas críticas',
        },
        {
          value: 'M.A.T.E.',
          label: 'Creador del framework open-source de Spec-Driven Testing para gobernar agentes de IA',
        },
        {
          value: 'Builder E2E',
          label: 'Desarrollo propio de backends, motores de LLM Evals/RAG, apps web/mobile y simuladores',
        },
        {
          value: 'US & EMEA',
          label: 'Trabajo remoto diario con equipos internacionales (Español nativo · Inglés C1)',
        },
      ],
    },
    about: {
      eyebrow: 'Mi Historia & ADN Técnico',
      title: 'De auditar riesgos reales en terreno a arquitectar calidad, sistemas y agentes de IA',
      paragraphs: [
        'No salí de un molde tradicional ni de repetir de memoria un manual de ISTQB. Mi formación universitaria de base viene de la UTN (Licenciatura en Higiene y Seguridad en el Trabajo): durante años recorrí y audité procesos y riesgos operativos reales en más de 100 empresas de diferentes actividades —como industrias manufactureras, obras en construcción, comercios y servicios—, y además trabajé durante un año como Jefe de Trabajos Prácticos (JTP) en la Universidad Nacional de Rafaela (UNRAF), en la cátedra "Condiciones y Medio Ambiente de Trabajo".',
        'Hace más de 7 años traje esa obsesión por entender cómo fallan los sistemas reales al mundo del software de manera autodidacta. Arranqué desde las bases en testing, fui armando arquitecturas de automatización desde cero y crecí hasta liderar equipos y estrategias de calidad para productos globales. En ese recorrido confirmé lo que hoy más me define: para diseñar calidad a nivel Staff o Principal no alcanza con probar desde la superficie; hay que entender y saber construir el sistema por dentro.',
        'Hoy combino la ingeniería de automatización determinística con el desarrollo full-stack y la nueva frontera de calidad aplicada a IA (Spec-Driven Development, Context & Harness Engineering y evaluación rigurosa de modelos), asegurando que la velocidad de los agentes no termine en deuda técnica explosiva. Y cuando surge la oportunidad también disfruto compartir experiencias con la comunidad —como haber participado de speaker en la primera edición de Testear.la, dar charlas invitadas en universidades o lo que estoy empezando a construir en Un Junior en Apuros.',
      ],
      pillarsTitle: 'Mis 5 Principios Innegociables de Ingeniería',
      pillars: [
        {
          icon: '🧭',
          title: 'Testing ≠ Checking',
          desc: 'Confirmar reglas binarias conocidas (checking) es tarea para máquinas rápidas en CI/CD. Explorar, cuestionar supuestos de diseño, modelar estados prohibidos y destapar riesgos desconocidos (testing) es criterio humano.',
        },
        {
          icon: '🏗️',
          title: 'Para liderar calidad en serio, hay que saber construir',
          desc: 'Hablo de igual a igual con desarrolladores Backend, Frontend e ingenieros de IA porque programo sistemas completos bajo sus mismos principios de arquitectura limpia, contratos estrictos e infraestructura reproducible.',
        },
        {
          icon: '📐',
          title: 'La Especificación manda (Cero Greenwashing)',
          desc: 'El código que escupe una IA es descartable; los contratos, las máquinas de estados y los oráculos determinísticos son el activo permanente. Si un requisito falla, jamás se maquilla un assert para pasar en verde.',
        },
        {
          icon: '⚙️',
          title: 'Context & Harness Engineering sobre "rezarle al prompt"',
          desc: 'Un modelo sin contexto curado ni arneses mecánicos alucina soluciones frágiles. Rodeamos a la IA con contexto justo a tiempo (JIT), simuladores herméticos y compuertas de verificación automática.',
        },
        {
          icon: '⚖️',
          title: 'Pragmatismo Radical ("Depende") y Empatía Técnica',
          desc: 'Automatizar el 100% por vanidad es un hobby caro. Decido según ROI y riesgo de negocio (prevención en diseño + observabilidad en producción), tendiendo puentes entre Producto, Desarrollo y Negocio.',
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
        'Además de M.A.T.E., diseño y programo sistemas completos de punta a punta. Esta práctica real —desde modelar la base de datos y el backend hasta los pipelines de IA y los puentes de simulación— es el respaldo técnico que llevo a cada desafío de Quality Engineering.',
      publicHeading: 'Repositorios Públicos Seleccionados (Open Source)',
      privateHeading: 'Arquitecturas Privadas & Sistemas End-to-End en Trinchera',
      publicProjects: [
        {
          name: 'Clanomy',
          tag: 'Applied AI · FinTech · Privacy-First',
          stack: 'Python 3.12 · FastAPI · AES-256 Zero-Knowledge · Faster-Whisper · Ollama / Groq · Notion API · Podman',
          desc: 'Copiloto financiero familiar multi-tenant con cifrado de campo AES-256 en capa de aplicación antes de persistir datos. Registra movimientos por notas de voz o texto natural bilingüe, resuelve comandos SQL determinísticos en < 40ms con $0 costo de IA, sincroniza bidireccionalmente con Notion y soporta self-hosting completo.',
          url: SOCIAL_LINKS.clanomyRepo,
          cta: 'Ver repo en GitHub ↗',
        },
        {
          name: 'LLM Evaluation Platform (TypeScript)',
          tag: 'AI Quality · Statistical Evals · FinOps',
          stack: 'TypeScript · Multi-LLM (OpenAI, Claude, Gemini, HF, Ollama) · Redis Cache · SQLite · T-Tests',
          desc: 'Plataforma de evaluación de LLMs inspirada en OpenAI Evals: evaluadores determinísticos, LLM-as-a-Judge y similitud semántica multi-modelo, caché inteligente con ahorro de hasta 80% en llamadas a APIs, A/B testing estadístico con intervalos de confianza, límites de presupuesto en tiempo real y dashboard histórico.',
          url: SOCIAL_LINKS.llmEvalsRepo,
          cta: 'Ver repo en GitHub ↗',
        },
        {
          name: 'Containerized Performance Framework (k6 + Podman)',
          tag: 'Shift-Left Performance · SLA Governance',
          stack: 'TypeScript · Grafana k6 · Podman Rootless · Custom Metrics · GitHub Actions',
          desc: 'Framework tipado para pruebas de Load, Stress, Spike y Endurance ejecutado en contenedores Podman sin instalar binarios locales, con manejo de rate-limits, métricas de negocio personalizadas y validación automática de umbrales p95 por ambiente.',
          url: SOCIAL_LINKS.k6Repo,
          cta: 'Ver repo en GitHub ↗',
        },
        {
          name: 'Arquitecturas Base & Formación QA/SDET',
          tag: 'Clean Automation · Mentorship & Hiring',
          stack: 'Playwright · Cypress · Java + Selenium · CI/CD · Capstones & Glosario Abierto',
          desc: 'Repositorios de referencia armados desde cero aplicando principios SOLID, junto con proyectos integradores end-to-end para pasantías y un glosario abierto de testing utilizado para acompañar la formación técnica de equipos.',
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
          desc: 'Plataforma multi-comercio con aislamiento Row-Level Security en PostgreSQL, motor de cotización determinístico exacto al centavo y máquinas de estado para derivación humana. Gobernada por un Simulation Bridge propio que ejecuta +500 diálogos (+700 turnos con modismos, errores de tipeo, regateo y horarios) sin depender de teléfonos físicos.',
        },
        {
          icon: '🗺️',
          domain: 'Plataforma Distribuida Geoespacial & Mobile Offline-First',
          title: 'Ecosistema Multi-Repo Sincronizado por Contratos Compartidos',
          stack: 'Fastify v5 (Composition Root DIP) · PostgreSQL + PostGIS · Drizzle · Zod Contracts · React 19 · Expo (React Native) · S3/R2',
          desc: 'Sistema distribuido en tres capas desacopladas (API geoespacial, panel de administración en React 19 y cliente móvil iOS/Android en Expo) sincronizadas por un paquete único de contratos Zod, streaming vía URLs prefirmadas S3, tareas GPS headless en segundo plano y caché con fallback offline.',
        },
        {
          icon: '🤖',
          domain: 'Sistemas Multi-Agente, RAG Industrial & IA Local Soberana',
          title: 'Protocolo Agent-to-Agent (A2A v1.0), Vector Search & Orquestación en Podman',
          stack: 'A2A Protocol (/.well-known/agent.json) · ChromaDB · Multi-Provider Embeddings · n8n · FastAPI · Ollama · Elasticsearch',
          desc: 'Microservicios de agentes colaborativos bajo el estándar abierto A2A, pipelines RAG en TypeScript con Embedding Factory multi-proveedor y ChromaDB, stacks locales en Podman Compose (n8n + FastAPI + modelos locales) y plantillas de observabilidad en Elasticsearch/Kibana.',
        },
      ],
    },
    experience: {
      eyebrow: 'Trayectoria Profesional',
      title: 'Dónde lideré estrategia y calidad en producción',
      subtitle:
        'Recorrido cronológico acompañando equipos de producto e ingeniería en proyectos de EE.UU., Europa y Latinoamérica.',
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
                'Traduje especificaciones funcionales/técnicas y diseños de Figma en ontologías estructuradas de testing, mapas de cobertura y preguntas bloqueantes antes del desarrollo.',
                'Co-construí una librería enterprise de AI Skills para Claude Code distribuida en la organización de ingeniería, diseñé una arquitectura de compatibilidad hacia atrás para detectar drift pre-producción y armé una web app interna de QA Tools.',
              ],
            },
            {
              title: 'Test Consultant / QA Team Lead — Enterprise ATS, Workforce & AI Retail Mobile',
              date: 'Abr 2023 – Feb 2026',
              domain: 'HR Tech EE.UU. & Mobile IA',
              bullets: [
                'Dirigí estrategia QA, estimaciones y ejecución para una plataforma enterprise en EE.UU. de contratación, compliance legal y turnos; escalé suites E2E/API en Playwright y Cypress dentro de Azure DevOps.',
                'Lideré desde cero un equipo multidisciplinario interno para construir una app móvil con IA para retail que entrega insights operativos en tiempo real con accionabilidad inmediata in-app.',
                'Mentoreé testers manuales y pasantes hacia automatización moderna, diseñé arquitecturas de reportes en JasperSoft y colaboré en preventa técnica.',
              ],
            },
            {
              title: 'Test Engineer — Migración de Infraestructura Cloud (AWS → Azure) & Automatización Base',
              date: 'Oct 2021 – Abr 2023',
              domain: 'Cloud Migration & Resiliencia',
              bullets: [
                'Diseñé y ejecuté el plan integral de verificación E2E y evaluaciones Go/No-Go durante la migración completa de AWS a Microsoft Azure, más un sistema de alertas de errores de producción en tiempo real en Slack.',
                'Construí desde cero las primeras suites standalone de Cypress E2E y Postman API para proteger los flujos críticos del negocio.',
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
                'Validé integraciones B2B complejas sincronizando datos con endpoints externos y migré regresiones manuales hacia suites automatizadas con Java + Selenium y Postman.',
                'Definí e implementé una política estandarizada de códigos de estado internos para más de 1.000 integraciones de clientes y construí dashboards de salud en Kibana para acelerar el análisis de causa raíz (RCA).',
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
                'Definí la estrategia global de calidad desde el día cero para una plataforma mayorista farmacéutica regulada, integrada con robots dispensadores de medicamentos en centros de distribución, construyendo su suite de regresión UI/API con Cypress + JavaScript en Azure DevOps.',
              ],
            },
          ],
        },
        {
          company: 'Etapa Previa: Auditoría Operativa y Docencia Universitaria',
          period: '2015 – 2021',
          progression: 'Base en Riesgo Operativo, Cumplimiento Normativo y Cátedra Universitaria',
          roles: [
            {
              title: 'Auditor en Galeno ART · Jefe de Trabajos Prácticos en UNRAF',
              date: 'Etapa Previa a IT',
              domain: 'Riesgo Operativo & Docencia',
              bullets: [
                'Galeno ART (Jul 2015 – Oct 2021): Ejecuté auditorías presenciales de calidad de procesos, cumplimiento normativo y riesgo operativo en más de 100 empresas de diferentes actividades (industrias, obras en construcción, comercios y servicios), elaborando informes ejecutivos de remediación.',
                'Universidad Nacional de Rafaela (UNRAF): Desempeñé durante 1 año el rol de Jefe de Trabajos Prácticos (JTP) en la cátedra "Condiciones y Medio Ambiente de Trabajo".',
              ],
            },
          ],
        },
      ],
    },
    humanBehind: {
      eyebrow: 'Detrás del Teclado · Cultura & Liderazgo',
      title: 'Cómo trabajo con un equipo el lunes a las 9 de la mañana',
      subtitle:
        'Las herramientas cambian todo el tiempo; la manera de encarar la incertidumbre, destrabar entregas y elevar a quienes tenés al lado es lo que define el impacto real.',
      cards: [
        {
          icon: '⛰️',
          title: 'Autodidacta y Constructor por Reflejo',
          desc: 'Vivo en Villa Giardino, en las sierras de Córdoba. Cuando quiero aprender algo profundo o resolver un problema cotidiano —desde simular fundamentos matemáticos para una certificación de arquitectura de IA hasta gestionar desde cero una huerta hidropónica familiar o planificar por etapas una obra en casa— mi reflejo natural es modelar el problema y programar una aplicación interactiva a medida.',
        },
        {
          icon: '🎯',
          title: 'El Ojo del Entrevistador Técnico y Mentor',
          desc: 'Me tocó estar muchas veces del lado del entrevistador evaluando perfiles QA/SDET, armando desafíos técnicos reales y guiando a testers manuales o pasantes hasta verlos pushear código limpio. Sé distinguir rápido a quien entiende el porqué de las cosas frente a quien repite fórmulas, y disfruto elevar la vara técnica del equipo sin ego.',
        },
        {
          icon: '🛠️',
          title: 'Cero Burocracia · Puente entre Código y Negocio',
          desc: 'No creo en ser "policía de tickets" ni en medir equipos por cantidad de bugs o tests escritos (eso destruye la colaboración). Me meto en los repositorios, reviso PRs y trazas en vivo, automatizo guardrails en CI/CD en vez de sumar reuniones y traduzco el riesgo técnico a decisiones Go/No-Go claras para el negocio.',
        },
      ],
      roleFitTitle: '¿Dónde sumo mayor impacto hoy?',
      roleFitBody:
        'Apunto a desafíos como Staff / Principal QA Engineer, Principal SDET o AI Quality Engineering Lead en organizaciones donde la calidad pida arquitectura sólida, criterio de producto y gobernanza real sobre sistemas modernos e inteligencia artificial.',
    },
    stack: {
      eyebrow: 'Arsenal Técnico & Credenciales',
      title: 'Tecnologías, certificaciones y formación que respaldan el trabajo diario',
      groups: [
        {
          title: 'AI Quality, Evals & Sistemas Agénticos',
          accent: 'orange',
          tags: [
            'Spec-Driven Testing (M.A.T.E.)',
            'Context & Harness Engineering',
            'Promptfoo & DeepEval',
            'Custom LLM Evals & Statistical T-Tests',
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
            'AWS / Azure / Kibana / Datadog / Sentry',
          ],
        },
      ],
      certsTitle: 'Certificaciones & Formación Académica',
      certs: [
        {
          badge: 'Anthropic · 2026',
          title: 'Claude Partner Badge: Claude Code (Certified)',
          detail: 'Certificación oficial enterprise de 8 cursos y proyecto integrador sobre arquitectura de Claude Code, custom skills, hooks, telemetría y configuración MCP.',
        },
        {
          badge: 'AWS · 2024–2027',
          title: 'AWS Certified Cloud Practitioner (CLF-C02)',
          detail: 'Credencial oficial validando fundamentos de arquitectura cloud, seguridad, IAM, S3, Aurora y DynamoDB.',
        },
        {
          badge: 'Anthropic Skilljar & DeepLearning.AI',
          title: 'AI Engineering Track, MCP, Vector DBs & LLM Evaluations',
          detail: 'Formación especializada en Model Context Protocol, Agent Skills, embeddings vectoriales, búsqueda híbrida y evaluación de pipelines RAG.',
        },
        {
          badge: 'Grado Universitario · UTN (2014–2017)',
          title: 'Licenciatura en Higiene y Seguridad en el Trabajo',
          detail: 'Universidad Tecnológica Nacional — formación de grado enfocada en auditoría de sistemas, cumplimiento normativo y gestión de riesgo operativo.',
        },
      ],
    },
    ujiaPreview: {
      eyebrow: 'Comunidad, Blog, YouTube & Spotify',
      title: '🎙️ Un Junior en Apuros',
      paradoxQuote:
        '¿Por qué "Un Junior en Apuros" después de años liderando equipos y arquitectura? Porque en tecnología el cambio es tan vertiginoso que todos —incluso los más Seniors— nos volvemos a sentir un junior en apuros frente a un paradigma nuevo. Y porque jamás me olvidé de lo que se siente tener miedo en tu primera daily.',
      description:
        'Mi espacio abierto de divulgación y reflexión sin cassette: artículos de trinchera acá en el blog, series prácticas en YouTube y episodios hablados con mate de por medio en Spotify.',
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
      lead: 'Instead of sending you a static two-page PDF, I built this space to show how I think and operate in practice: I never audit software from the sidelines. I design enterprise quality strategies and automation frameworks with the exact same fluency I use to build backend architectures, AI evaluation engines, and complete products—zero corporate fluff, mate on my desk.',
      ctaMate: 'Explore M.A.T.E. (npx mate-sdt)',
      ctaBuilder: 'Systems & AI I Build',
      ctaUjia: 'Visit Un Junior en Apuros',
      stats: [
        {
          value: '7+ Yrs in Tech',
          label: 'Leading risk-based QA strategy, zero-to-one automation, and mission-critical releases',
        },
        {
          value: 'M.A.T.E.',
          label: 'Creator of the open-source Spec-Driven Testing framework governing AI coding agents',
        },
        {
          value: 'E2E Builder',
          label: 'Hands-on builder of backends, custom LLM Evals/RAG engines, web/mobile apps, and simulators',
        },
        {
          value: 'US & EMEA',
          label: 'Daily remote collaboration with distributed teams (Native Spanish · C1 English)',
        },
      ],
    },
    about: {
      eyebrow: 'My Story & Engineering DNA',
      title: 'From auditing real-world operational risk on the ground to architecting quality, software systems, and AI agents',
      paragraphs: [
        'I did not come out of a traditional mold or start by memorizing ISTQB definitions. My university foundation comes from Argentina’s National Technological University (UTN, Licentiate Degree in Occupational Health & Industrial Hygiene): for years I audited on-site processes and operational risks across more than 100 companies in diverse sectors—such as manufacturing industries, construction sites, commerce, and services—and worked for one year as Teaching Assistant (Jefe de Trabajos Prácticos) at Universidad Nacional de Rafaela (UNRAF) in the "Working Conditions and Environment" course.',
        'Over 7 years ago, I brought that obsession with understanding how real systems fail into software engineering as a self-taught builder. Starting from the ground up in testing, I built automation frameworks from scratch and grew into leading quality strategy and engineering teams across global platforms. Along the way, one conviction shaped my career: to drive quality at a Staff or Principal level, testing from the outside is not enough—you need to know how to architect and build the system from within.',
        'Today I combine deterministic test automation with full-stack product engineering and modern AI Quality Engineering (Spec-Driven Development, Context & Harness Engineering, and rigorous model evaluation) so agentic speed never turns into explosive technical debt. Whenever I get the chance, I also enjoy giving back to the community—from speaking at the very first edition of Testear.la and delivering guest talks at universities, to what I am now building with Un Junior en Apuros.',
      ],
      pillarsTitle: '5 Non-Negotiable Engineering Principles',
      pillars: [
        {
          icon: '🧭',
          title: 'Testing ≠ Checking',
          desc: 'Confirming known binary rules (checking) belongs to fast deterministic CI/CD machines. Exploring design assumptions, modeling forbidden state transitions, and uncovering unknown risks (testing) requires human judgment.',
        },
        {
          icon: '🏗️',
          title: 'Principal-Level Quality Requires Real Builder Fluency',
          desc: 'I collaborate eye-to-eye with Backend, Frontend, and AI Engineers because I write production software following the same clean architecture, strict contract, and reproducible container standards.',
        },
        {
          icon: '📐',
          title: 'The Specification Owns the Truth (Zero Greenwashing)',
          desc: 'AI-generated implementation code is disposable; contracts, state machines, and deterministic oracles are permanent assets. We never weaken or delete a failing assertion just to turn a build green.',
        },
        {
          icon: '⚙️',
          title: 'Context & Harness Engineering Over Wishful Prompting',
          desc: 'An unconstrained LLM hallucinates fragile solutions. We surround models with Just-In-Time (JIT) context, hermetic simulation bridges, and automated closed-loop verification gates.',
        },
        {
          icon: '⚖️',
          title: 'Radical Pragmatism ("It Depends") & Technical Empathy',
          desc: 'Automating 100% out of vanity is an expensive hobby. Every test justifies its existence through business risk and ROI (design-time prevention + live production observability), building bridges across teams.',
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
        'Alongside M.A.T.E., I architect and code complete systems end-to-end. Hands-on fluency across data layers, backend APIs, AI pipelines, and simulation harnesses is the technical foundation I bring to every Quality Engineering leadership role.',
      publicHeading: 'Selected Open-Source Proof (Public Repositories)',
      privateHeading: 'Private & Production End-to-End Architectures',
      publicProjects: [
        {
          name: 'Clanomy',
          tag: 'Applied AI · FinTech · Privacy-First',
          stack: 'Python 3.12 · FastAPI · AES-256 Zero-Knowledge · Faster-Whisper · Ollama / Groq · Notion API · Podman',
          desc: 'Multi-tenant AI household financial copilot enforcing application-layer AES-256 field encryption before persistence. Supports bilingual voice/text logging, < 40ms deterministic SQL fast-path commands ($0 AI cost), two-way encrypted Notion sync, and full container self-hosting.',
          url: SOCIAL_LINKS.clanomyRepo,
          cta: 'View on GitHub ↗',
        },
        {
          name: 'LLM Evaluation Platform (TypeScript)',
          tag: 'AI Quality · Statistical Evals · FinOps',
          stack: 'TypeScript · Multi-LLM (OpenAI, Claude, Gemini, HF, Ollama) · Redis Cache · SQLite · Statistical T-Tests',
          desc: 'TypeScript LLM evaluation platform inspired by OpenAI Evals: deterministic, LLM-as-a-Judge, and semantic grading across cloud/local models, intelligent Redis caching (up to 80% API cost savings), statistical A/B comparisons with confidence intervals, budget guards, and historical regression analytics.',
          url: SOCIAL_LINKS.llmEvalsRepo,
          cta: 'View on GitHub ↗',
        },
        {
          name: 'Containerized Performance Framework (k6 + Podman)',
          tag: 'Shift-Left Performance · SLA Governance',
          stack: 'TypeScript · Grafana k6 · Rootless Podman · Custom Business Metrics · GitHub Actions',
          desc: 'Type-safe Load, Stress, Spike, and Endurance testing framework executing zero-install inside Podman containers, featuring smart rate-limit handling, custom business metrics, and environment-scoped p95 SLA thresholds.',
          url: SOCIAL_LINKS.k6Repo,
          cta: 'View on GitHub ↗',
        },
        {
          name: 'Reference Automation Architectures & QA Education',
          tag: 'Clean Automation · Mentorship & Hiring',
          stack: 'Playwright · Cypress · Java + Selenium · CI/CD · Internship Capstones & Open Glossary',
          desc: 'Clean-room SOLID/POM reference frameworks built from scratch across multiple stacks, paired with end-to-end QA internship capstones and an open testing glossary created to level up engineering teams.',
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
          desc: 'Multi-merchant platform with strict PostgreSQL Row-Level Security isolation, cent-accurate deterministic quoting arithmetic, and human-handoff state machines—governed by a custom Inbound Simulation Bridge running 500+ multi-turn dialogues (700+ turns covering regional slang, typos, bargaining, and operating hours) without physical phone hardware.',
        },
        {
          icon: '🗺️',
          domain: 'Distributed Geospatial Platform & Offline-First Mobile Ecosystem',
          title: 'Multi-Repository System Synchronized via Shared Contract Packages',
          stack: 'Fastify v5 (Composition Root DIP) · PostgreSQL + PostGIS · Drizzle · Zod Contracts · React 19 · Expo (React Native) · S3/R2',
          desc: 'Three-tier distributed ecosystem (geospatial REST API, React 19 admin command center, and Expo iOS/Android client) synchronized through a shared Zod contracts package, presigned S3/R2 audio streaming, headless background GPS tasks, and offline-fallback caching.',
        },
        {
          icon: '🤖',
          domain: 'Multi-Agent Protocols, Industrial RAG & Sovereign Local AI',
          title: 'Agent-to-Agent (A2A v1.0) Microservices, Vector Search & Podman Stacks',
          stack: 'A2A Protocol (/.well-known/agent.json) · ChromaDB · Multi-Provider Embeddings · n8n · FastAPI · Ollama · Elasticsearch',
          desc: 'Collaborative agent microservices implementing the open A2A v1.0 standard, configuration-driven TypeScript RAG pipelines with ChromaDB and local Ollama inference, local Podman Compose orchestration stacks (n8n + FastAPI + local models), and Elasticsearch/Kibana telemetry templates.',
        },
      ],
    },
    experience: {
      eyebrow: 'Professional Track Record',
      title: 'Where I Have Led Quality Strategy & Delivery in Production',
      subtitle:
        'Chronological career progression partnering with product and engineering teams across U.S., European, and Latin American engagements.',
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
                'Defined the risk-based MVP test strategy and governance plan—scope readiness gates, Go/No-Go criteria, defect triage, and environment strategy—for an enterprise payments platform orchestrating issuer, processor, and BIN sponsor onboarding.',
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
                'Translated functional/technical specifications and Figma designs into structured test ontologies, coverage maps, and blocking open questions prior to development.',
                'Co-built an enterprise AI skills library distributed across the engineering organization for Claude Code workflows, designed a backward-compatibility drift testing architecture, and built an internal QA Tools web app.',
              ],
            },
            {
              title: 'Test Consultant / QA Team Lead — Enterprise ATS, Workforce & AI Retail Mobile',
              date: 'Apr 2023 – Feb 2026',
              domain: 'U.S. HR Tech & Applied AI Mobile',
              bullets: [
                'Directed QA strategy, estimation, and sprint execution for an enterprise U.S. hiring, legal compliance, and scheduling platform, scaling Playwright and Cypress E2E/API suites in Azure DevOps.',
                'Led a multidisciplinary internal engineering team from scratch to build an AI-powered retail and workforce mobile app delivering real-time location insights with instant in-app actionability.',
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
                'Formulated and rolled out a standardized internal status-code policy across 1,000+ client integrations and built Kibana health-monitoring dashboards to accelerate Root Cause Analysis (RCA).',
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
                'Defined the global test strategy from day zero for a regulated pharmaceutical wholesale platform integrated with robotic pharmacy medication dispensing systems across distribution centers, building its Cypress + JavaScript API/UI regression suite in Azure DevOps.',
              ],
            },
          ],
        },
        {
          company: 'Earlier Career: Operational Risk Auditing & University Teaching',
          period: '2015 – 2021',
          progression: 'Foundation in Process Auditing, Regulatory Compliance & Academia',
          roles: [
            {
              title: 'Operational Quality & Safety Auditor (Galeno ART) · Teaching Assistant (UNRAF)',
              date: 'Pre-IT Foundation',
              domain: 'Operational Risk & Teaching',
              bullets: [
                'Galeno ART (Jul 2015 – Oct 2021): Executed on-site process quality, regulatory compliance, and operational risk audits across 100+ companies in diverse activities (manufacturing industries, construction sites, commerce, and services), authoring executive remediation reports.',
                'Universidad Nacional de Rafaela (UNRAF): Served for 1 year as Teaching Assistant (Jefe de Trabajos Prácticos — JTP) in the "Working Conditions and Environment" (Condiciones y Medio Ambiente de Trabajo) course.',
              ],
            },
          ],
        },
      ],
    },
    humanBehind: {
      eyebrow: 'Behind the Keyboard · Culture & Leadership',
      title: 'How I Operate with a Team on Monday Morning at 9 AM',
      subtitle:
        'Tools evolve constantly; how an engineer structures ambiguity, unblocks delivery, and elevates teammates is what defines real Staff / Principal impact.',
      cards: [
        {
          icon: '⛰️',
          title: 'Self-Taught Builder by Reflex',
          desc: 'I live in Villa Giardino, in the hills of Córdoba. Whenever I want to master a deep technical topic or solve an everyday problem—from simulating math foundations for an AI architecture exam to running a zero-assumption family hydroponics setup or planning a phased home expansion—my natural reflex is to model the domain and build a custom interactive web app for it.',
        },
        {
          icon: '🎯',
          title: 'Technical Interviewer’s Eye & Mentor',
          desc: 'I have sat across the table evaluating dozens of QA/SDET candidates, designing hands-on technical interview repositories, and coaching manual testers or interns until they ship clean architecture. I quickly distinguish genuine engineering judgment from memorized buzzwords, and I love raising a team’s technical bar without ego.',
        },
        {
          icon: '🛠️',
          title: 'Zero Bureaucracy · Bridge Between Code & Business',
          desc: 'I never play "ticket police" or measure teams by vanity bug or test counts (Goodhart’s Law breaks engineering culture). I jump straight into repositories, review PRs and live traces, automate CI/CD guardrails instead of adding meetings, and translate technical risk into clear Go/No-Go business decisions.',
        },
      ],
      roleFitTitle: 'Where I Deliver the Highest Leverage',
      roleFitBody:
        'I target high-ownership roles as a Staff / Principal QA Engineer, Principal SDET, or AI Quality Engineering Lead—partnering with organizations where quality demands serious architecture, product judgment, and real governance over modern software and AI.',
    },
    stack: {
      eyebrow: 'Technical Arsenal & Credentials',
      title: 'Technologies, certifications, and academic foundation backing day-to-day execution',
      groups: [
        {
          title: 'AI Quality, LLM Evals & Agentic Systems',
          accent: 'orange',
          tags: [
            'Spec-Driven Testing (M.A.T.E.)',
            'Context & Harness Engineering',
            'Promptfoo & DeepEval',
            'Custom LLM Evals & Statistical T-Tests',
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
            'AWS / Azure / Kibana / Datadog / Sentry',
          ],
        },
      ],
      certsTitle: 'Certifications & University Degree',
      certs: [
        {
          badge: 'Anthropic · 2026',
          title: 'Claude Partner Badge: Claude Code (Certified)',
          detail: 'Official 8-course enterprise certification and capstone covering Claude Code architecture, custom skills, hooks, telemetry, and MCP configuration.',
        },
        {
          badge: 'AWS · 2024–2027',
          title: 'AWS Certified Cloud Practitioner (CLF-C02)',
          detail: 'Official AWS credential validating cloud architecture, security, IAM, S3, Aurora, and DynamoDB foundations.',
        },
        {
          badge: 'Anthropic Skilljar & DeepLearning.AI',
          title: 'AI Engineering Track, MCP, Vector DBs & RAG Evaluations',
          detail: 'Specialized training in Model Context Protocol, Agent Skills, vector embeddings, hybrid search, and RAG evaluation pipelines.',
        },
        {
          badge: 'University Degree · UTN (2014–2017)',
          title: 'Licentiate Degree in Occupational Health & Industrial Hygiene (B.S. Equiv.)',
          detail: 'Universidad Tecnológica Nacional — university degree focused on systems auditing, regulatory compliance, and operational risk management.',
        },
      ],
    },
    ujiaPreview: {
      eyebrow: 'Community, Blog, YouTube & Spotify',
      title: '🎙️ Un Junior en Apuros',
      paradoxQuote:
        'Why call it "Un Junior en Apuros" ("A Junior in Trouble") after years leading teams and architecture? Because tech shifts so fast that all of us—Seniors included—feel like a junior in trouble again when facing a brand-new paradigm. And because I never forgot what it feels like to be terrified in your very first standup.',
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
