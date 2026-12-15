export type Lang = 'es' | 'en';

export const SOCIAL_LINKS = {
  email: 'lic.crespoantonio@gmail.com',
  linkedin: 'https://www.linkedin.com/in/antonio-crespo89/',
  github: 'https://github.com/crespoantonio',
  cvPdf: '/Antonio_Crespo_CV.pdf',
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
};

export const SITE_COPY = {
  es: {
    meta: {
      title: 'Antonio "Tony" Crespo — Quality & AI Systems Architect',
      description:
        'Presentación personal y profesional de Antonio "Tony" Crespo: Quality & AI Systems Architect, AI Engineering, creador de M.A.T.E. (Spec-Driven Testing) y divulgador.',
    },
    nav: {
      about: 'Quién Soy',
      mate: 'M.A.T.E.',
      builder: 'Lo Que Construyo',
      experience: 'Trayectoria',
      human: 'Cómo Trabajo',
      talks: 'Charlas',
      contact: 'Hablemos',
      langSwitchLabel: 'EN',
      langSwitchTitle: 'Read in English',
    },
    hero: {
      locationBadge: 'Villa Giardino, Córdoba, Argentina · 100% Remoto (Overlap US & EMEA)',
      antiCvTag: 'Mi presentación real — Más allá de un CV estático',
      targetRolesBadge: 'Quality & AI Systems · Liderazgo Técnico · AI Engineering',
      greeting: 'Buenas, soy',
      name: 'Antonio "Tony" Crespo',
      roleLine: 'Quality & AI Systems Architect',
      headline:
        'Me adapto rápido a lo que me pongas enfrente, entiendo el negocio sin vueltas y diseño soluciones simples con fundamentos.',
      lead: 'Trabajo asegurando que los sistemas hagan exactamente lo que prometen —si una cuenta tiene que bloquearse al tercer intento fallido, que pase al tercero, ni al segundo ni al cuarto— y hoy combino esa mirada generalista con Inteligencia Artificial entendiendo cómo funciona por dentro. Si algo no lo sé de memoria, sé exactamente cómo investigarlo, meterme al código y volver con una respuesta sólida.',
      ctaMate: 'Conocé M.A.T.E. (npx mate-sdt)',
      ctaBuilder: 'Lo que construyo',
      ctaCvPdf: 'Descargar CV en PDF',
      stats: [
        {
          value: 'Adaptabilidad',
          label: 'Lo que más destacan quienes trabajaron conmigo: entender rápido el negocio y dónde están los cuellos de botella',
        },
        {
          value: 'Simplicidad',
          label: 'Mi principio innegociable: un sistema innecesariamente complejo fracasa porque nadie lo quiere usar ni mantener',
        },
        {
          value: 'M.A.T.E.',
          label: 'Creador del framework open-source de Spec-Driven Testing pensado para construir proyectos escalables en la era IA',
        },
        {
          value: 'Generalista + IA',
          label: 'Visión integral del sistema potenciada por AI Engineering: menos silos rígidos, más capacidad real de resolver',
        },
      ],
    },
    about: {
      eyebrow: 'Mi Historia & Cómo Pienso',
      title: 'Muchas etapas en una sola carrera: de la escuela técnica y auditar más de 100 empresas a la ingeniería de calidad e IA',
      paragraphs: [
        'Mi primer acercamiento al código fue en una escuela secundaria técnica con orientación en informática (épocas de QBasic, Visual Basic y Fox). Aunque hoy no recuerde aquella sintaxis, ahí me quedó grabada la forma lógica de pensar los sistemas. Después trabajé varios años fuera de IT —el último tramo en un estudio contable liquidando e yendo al banco todos los días a pagar impuestos de clientes— hasta que decidí estudiar a fondo Higiene y Seguridad: obtuve el título intermedio de Técnico Superior en Gestión Ambiental, Laboral y de la Calidad y me recibí de Licenciado en Higiene y Seguridad en el Trabajo (UTN). Durante 6 años recorrí más de 100 empresas de diferentes actividades (industrias, obras en construcción, comercios y servicios) como auditor para una ART y responsable de servicios, además de trabajar 1 año como Jefe de Trabajos Prácticos (JTP) en UNRAF en la cátedra "Condiciones y Medio Ambiente de Trabajo".',
        'Cuando decidí dar el volantazo profesional, mi mejor amigo —ingeniero en sistemas— me volvió a acercar al software. Elegí entrar por Quality Assurance y arranqué probando mano a mano en proyectos independientes con él: al estar solo, experimenté con distintos lenguajes y frameworks (como Selenium en múltiples stacks) y forjé un perfil deliberadamente generalista. Siempre preferí rodearme de especialistas aportando la visión global del negocio, detectando rápido los cuellos de botella y animándome a hablar y preguntar desde el día uno.',
        'Hoy la Inteligencia Artificial convirtió ese perfil generalista en un superpoder. No solo la uso: me formo en AI Engineering para entender cómo funciona por dentro. Creo firmemente que los títulos estancos (BA, QA, Dev, DevOps) van camino a fundirse en profesionales capaces de entender el problema y direccionar modelos con buen contexto: hoy, muchas veces cuando encuentro un bug en ambientes bajos, en vez de solo tirar un ticket me meto al código, armo la solución asistido por IA y se la paso al desarrollador para que la revalide.',
      ],
      pillarsTitle: 'En Qué Creo a la Hora de Construir Software',
      pillars: [
        {
          icon: '✨',
          title: 'La Simplicidad es lo único realmente innegociable',
          desc: 'Soy de cuestionar dogmas y hacer challenge sobre lo establecido, pero hay una regla que no negocio: las cosas tienen que ser simples. Si armás un sistema innecesariamente complejo, nadie lo va a usar.',
        },
        {
          icon: '🎯',
          title: 'Precisión en lo que importa (ni al 2° intento ni al 4°)',
          desc: 'Calidad no es llenar planillas ni pintar un pipeline de verde con asserts cosméticos: es garantizar que las reglas reales del negocio se cumplan con exactitud y sin sorpresas en producción.',
        },
        {
          icon: '🧩',
          title: 'Menos silos, más resolución con Contexto + IA',
          desc: 'Con un contexto bien diseñado y criterio técnico, la barrera entre "encontrar el problema" y "proponer el fix en el código" se achica. Entender cómo guiar y evaluar a los modelos es clave.',
        },
        {
          icon: '🔄',
          title: 'No quedarme con la primera respuesta superficial',
          desc: 'Cuando aparece un problema doy una respuesta fundamentada para destrabar, pero me lo llevo en la cabeza: si al día siguiente encuentro una vuelta mejor o más simple, la vuelvo a poner sobre la mesa.',
        },
        {
          icon: '🗣️',
          title: 'Cero miedo a la pregunta "pava" y comunicación clara',
          desc: 'Hacer a tiempo la pregunta que nadie se anima a hacer ahorra semanas de retrabajo. Comunico con transparencia en español e inglés qué estamos haciendo, qué nos bloquea y qué decisiones faltan.',
        },
      ],
    },
    mate: {
      eyebrow: 'Uno de Mis Mayores Logros · Open Source',
      title: '🧉 M.A.T.E. Method (mate-sdt)',
      subtitle:
        'Spec-Driven Testing (SDT) Framework — Todo lo que vengo aprendiendo y aplicando para ayudar a QAs y equipos a armar proyectos realmente escalables con IA',
      quote:
        '“El código de implementación generado por IA es efímero y descartable. La especificación, los oráculos determinísticos y el pensamiento crítico humano son los únicos activos permanentes de la ingeniería de software.”',
      problemTitle: '¿Por qué creé M.A.T.E.?',
      problemText:
        'Hoy cualquier agente escribe miles de líneas por minuto, pero cuando le pedís tests sin estructura te devuelve greenwashing: asserts cosméticos tipo expect(res).toBeDefined(), selectores crudos desparramados y cero validación del negocio. En M.A.T.E. volqué mi experiencia reciente para ordenar ese caos: la especificación gobierna tanto a humanos como a agentes (Antigravity, Claude Code, Cursor, Windsurf, Copilot y Codex) con simplicidad y estructura.',
      installLabel: 'Probá M.A.T.E. en cualquier repositorio en 10 segundos:',
      copyBtn: 'Copiar',
      copiedBtn: '¡Copiado!',
      aiFoundations: [
        {
          badge: 'Pilar IA 01 · Context Engineering',
          title: 'Write · Select · Compress · Isolate',
          desc: 'Evita alucinaciones manteniendo un mapa compacto (< 3.000 tokens en MATE-PROJECT-MAP.md), contexto justo a tiempo por módulo (npx mate-sdt context) y snapshots semánticos ARIA vía @playwright/cli (< 800 tokens en vez de HTML crudo), separando hechos verificados [OBSERVED] de supuestos [INFERRED].',
        },
        {
          badge: 'Pilar IA 02 · Harness Engineering',
          title: 'Agent = Model + Harness + Knowledge',
          desc: 'Loop cerrado de 5 compuertas (npx mate-sdt gate --loop) que audita higiene de contexto, matriz de casos en 4 cuadrantes, arquitectura limpia sin locators sueltos ni sleeps arbitrarios, Ley Anti-Greenwashing con test.fail() y SLAs de carga con Grafana k6 en contenedores Podman.',
        },
      ],
      fourPillars: [
        {
          letter: 'M',
          name: 'Model',
          tag: 'Intención & FSM',
          desc: 'Máquinas de Estados Finitos (FSM), contratos claros y Transiciones Explícitamente Prohibidas antes de escribir código.',
        },
        {
          letter: 'A',
          name: 'Assert',
          tag: 'Oráculos & Criterio ROI',
          desc: 'Invariantes de negocio reales y decisión pragmática de qué va a [AUTOMATE_UI], [AUTOMATE_API], [MANUAL_TEST] o [EXPLORATORY_CHARTER].',
        },
        {
          letter: 'T',
          name: 'Threat & Trash',
          tag: 'Adversidad & k6',
          desc: 'Idempotencia ante doble click, concurrencia, fuzzing de bordes, permisos BOLA/IDOR y performance en Podman.',
        },
        {
          letter: 'E',
          name: 'Explore',
          tag: 'Juicio Humano',
          desc: 'Charters exploratorios time-boxed, accesibilidad WCAG 2.1 AA y veredicto claro de salida: PASS, CONCERNS o FAIL.',
        },
      ],
      highlights: [
        '20 Skills Sinérgicas (16 Core QA + 4 AI Quality Pack para agentes y RAGs con Promptfoo, DeepEval, OWASP LLM Red Teaming y trazas OpenTelemetry)',
        '8 Workflows End-to-End listos para usar (/mate-flow-zero-to-one, /mate-flow-user-story, /mate-flow-brownfield, /mate-flow-ai-agent y más)',
        'CLI sin dependencias pesadas publicado en npm (npx mate-sdt install, validate, context, gate, audit, gc, heal, k6)',
      ],
      specTitle: 'Anatomía de una especificación *.mate-spec.md',
      gatesTitle: 'Loop Cerrado de 5 Compuertas (npx mate-sdt gate)',
      gates: [
        { id: 'GATE-01', name: 'Context & Epistemic Hygiene', detail: 'Presupuesto de tokens, redacción PII y cero [INFERRED] sin verificar' },
        { id: 'GATE-02', name: 'Test-Design-First Alignment', detail: 'Matriz de 4 cuadrantes (UI / API / Manual / Charter) trazada a invariantes' },
        { id: 'GATE-03', name: 'Clean Test Architecture', detail: 'Capas ordenadas, fixtures DIP, cero locators crudos y cero sleeps' },
        { id: 'GATE-04', name: 'Anti-Greenwashing Execution', detail: 'Prohibido maquillar asserts; bugs reales van a test.fail() + BUG-*.md' },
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
      eyebrow: 'Práctica Real · Generalista Potenciado por IA',
      title: 'Sistemas, Evaluadores de IA y Proyectos que Armo',
      subtitle:
        'Nunca tuve miedo de meterme en el código. Combinar visión generalista de sistemas con AI Engineering me permite construir desde herramientas de evaluación y performance hasta productos completos.',
      publicHeading: 'Repositorios Públicos Seleccionados (Open Source)',
      privateHeading: 'Arquitecturas & Simuladores Construidos en Proyectos Privados',
      publicProjects: [
        {
          name: 'Clanomy',
          tag: 'Applied AI · FinTech · Privacy-First',
          stack: 'Python 3.12 · FastAPI · AES-256 Zero-Knowledge · Faster-Whisper · Ollama / Groq · Notion API · Podman',
          desc: 'Asistente financiero familiar multi-tenant con cifrado AES-256 a nivel aplicación. Registra movimientos por voz o texto bilingüe, ejecuta consultas SQL determinísticas en < 40ms con $0 gasto de IA, sincroniza con Notion y se puede autohostear en Podman.',
          url: SOCIAL_LINKS.clanomyRepo,
          cta: 'Ver repo en GitHub ↗',
        },
        {
          name: 'LLM Evaluation Platform (TypeScript)',
          tag: 'AI Quality · Statistical Evals · Cost Control',
          stack: 'TypeScript · Multi-LLM (OpenAI, Claude, Gemini, HF, Ollama) · Redis Cache · SQLite · T-Tests',
          desc: 'Plataforma para evaluar modelos con checks determinísticos, LLM-as-a-Judge y similitud semántica, caché para ahorrar costos de API, comparativas A/B estadísticas y seguimiento histórico de regresiones.',
          url: SOCIAL_LINKS.llmEvalsRepo,
          cta: 'Ver repo en GitHub ↗',
        },
        {
          name: 'Containerized Performance Framework (k6 + Podman)',
          tag: 'Performance · SLA Thresholds',
          stack: 'TypeScript · Grafana k6 · Podman · Custom Metrics · GitHub Actions',
          desc: 'Framework simple y reproducible de pruebas de carga, estrés y picos corriendo directo sobre contenedores Podman sin ensuciar el entorno local, con métricas de negocio y validación de SLAs.',
          url: SOCIAL_LINKS.k6Repo,
          cta: 'Ver repo en GitHub ↗',
        },
        {
          name: 'Frameworks Base & Recursos Abiertos de QA',
          tag: 'Automation · Mentorship',
          stack: 'Playwright · Cypress · Java + Selenium · CI/CD · Proyectos de Pasantía & Glosario',
          desc: 'Arquitecturas limpias creadas desde cero en distintos stacks junto con proyectos integradores de formación y un glosario abierto de testing para ayudar a quienes están creciendo en el área.',
          url: SOCIAL_LINKS.glossaryRepo,
          cta: 'Explorar en GitHub ↗',
        },
      ],
      privateArchitectures: [
        {
          icon: '💬',
          domain: 'IA Conversacional & Testing Multi-Turno',
          title: 'Backend Multi-Comercio + Simulador de +500 Conversaciones Reales',
          stack: 'Fastify · TypeScript · Arquitectura Hexagonal · Supabase RLS · Gemini / Ollama · Playwright',
          desc: 'Plataforma con aislamiento por comercio, cotización determinística al centavo y derivación humana, validada por un puente de simulación propio que corre +500 charlas (+700 turnos con modismos, errores de tipeo y horarios) sin requerir teléfonos físicos.',
        },
        {
          icon: '🗺️',
          domain: 'Sistemas Distribuidos & Mobile Offline-First',
          title: 'API Geoespacial, Panel Web y App Móvil Sincronizados por Contratos',
          stack: 'Fastify v5 · PostgreSQL + PostGIS · Drizzle · Zod Contracts · React 19 · Expo (React Native) · S3/R2',
          desc: 'Tres aplicaciones desacopladas conectadas por un paquete único de contratos tipados en Zod, streaming de audio por URLs prefirmadas, GPS en segundo plano y soporte offline.',
        },
        {
          icon: '🤖',
          domain: 'Agentes, RAG & Automatización Local',
          title: 'Protocolo Agent-to-Agent (A2A), Motores RAG y Stacks en Podman',
          stack: 'A2A v1.0 · ChromaDB · Embeddings · n8n · FastAPI · Ollama · Elasticsearch',
          desc: 'Experimentos y herramientas reales integrando comunicación entre agentes bajo estándar A2A, búsqueda vectorial RAG en TypeScript con modelos locales y flujos automatizados en contenedores Podman.',
        },
      ],
    },
    experience: {
      eyebrow: 'Trayectoria Profesional',
      title: 'Mi recorrido en equipos y proyectos reales',
      subtitle:
        'Más de 7 años trabajando en calidad de sistemas, liderando estrategias críticas y colaborando con equipos de EE.UU., Europa y Latinoamérica.',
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
                'Definí la estrategia de testing basada en riesgo y la gobernanza del MVP (readiness gates, criterios Go/No-Go y manejo de ambientes/datos) para una plataforma de onboarding de pagos enterprise.',
                'Arquitecté el framework E2E y de APIs en TypeScript + Playwright integrado en GitHub Actions con trazabilidad completa en Zephyr (Jira).',
                'Establecí lineamientos seguros de testing asistido por IA con revisión humana obligatoria, cuidado de datos sensibles y verificación respaldada por evidencia.',
              ],
            },
            {
              title: 'Test Consultant — Plataforma Global de Validación y Verificación de Identidad',
              date: 'Feb 2026 – Jun 2026',
              domain: 'Biometría, Liveness & SDD',
              bullets: [
                'Lideré un equipo de 4 QAs trabajando bajo Spec-Driven Development (SDD) en una plataforma global multi-módulo (captura documental, biometría, prueba de vida y sanciones).',
                'Transformé especificaciones y diseños de Figma en ontologías de prueba, mapas de cobertura y preguntas abiertas bloqueantes antes de pasar a código.',
                'Co-construí una librería compartida de AI Skills para Claude Code, diseñé validaciones de compatibilidad hacia atrás para evitar drift entre módulos y armé una web app interna de QA Tools.',
              ],
            },
            {
              title: 'Test Consultant / QA Team Lead — Enterprise ATS, Workforce & AI Retail Mobile',
              date: 'Abr 2023 – Feb 2026',
              domain: 'HR Tech EE.UU. & Mobile IA',
              bullets: [
                'Dirigí estrategia QA, estimaciones y ejecución para una plataforma en EE.UU. de contrataciones, compliance legal y gestión de turnos, escalando Playwright y Cypress en Azure DevOps.',
                'Lideré desde cero un equipo multidisciplinario interno para crear una app móvil con IA para retail con insights operativos y acciones inmediatas.',
                'Acompañé a testers manuales y pasantes en su paso a automatización, armé reportes en JasperSoft y colaboré en preventa técnica.',
              ],
            },
            {
              title: 'QA Lead de Migración Cloud (AWS → Azure) & Automatización Base',
              date: 'Oct 2021 – Abr 2023',
              domain: 'Hito Clave · Cloud Migration Go/No-Go',
              bullets: [
                'Uno de los logros más importantes de mi carrera: lideré desde QA la migración completa del proyecto de un proveedor cloud a otro (AWS a Microsoft Azure), diseñando el plan integral de verificación y siendo una de las voces responsables de definir el Go / No-Go de salida.',
                'Implementé alertas en tiempo real en Slack ante errores productivos y construí desde cero las primeras suites automatizadas en Cypress y Postman.',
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
              title: 'Integraciones B2B a Gran Escala & Monitoreo',
              date: 'Ene 2021 – Oct 2021',
              domain: 'B2B SaaS Integrations',
              bullets: [
                'Validé integraciones B2B complejas contra sistemas externos y pasé regresiones manuales a suites automatizadas con Java + Selenium y Postman.',
                'Impulsé una política unificada de códigos de estado a través de más de 1.000 integraciones de clientes y armé tableros en Kibana para acortar tiempos de diagnóstico.',
              ],
            },
          ],
        },
        {
          company: 'Profesional Independiente',
          period: 'Octubre 2019 – Febrero 2021',
          progression: 'Quality Assurance & Test Automation',
          roles: [
            {
              title: 'Estrategia de Calidad y Automatización desde Cero en Proyectos Independientes',
              date: 'Oct 2019 – Feb 2021',
              domain: 'QA & Multi-Stack Automation',
              bullets: [
                'Trabajé de manera independiente acompañando proyectos desde su concepción hasta salida a producción: definí estrategias de prueba completas, experimenté e implementé automatización con múltiples lenguajes y herramientas (Selenium en distintos stacks, Cypress + JavaScript y pruebas de API/UI integradas en CI/CD).',
              ],
            },
          ],
        },
        {
          company: 'Etapa Previa: Auditoría en Higiene y Seguridad & Docencia',
          period: '2015 – 2021',
          progression: '6 Años en Terreno + Cátedra Universitaria',
          roles: [
            {
              title: 'Auditor y Responsable de Servicios (ART) · Jefe de Trabajos Prácticos (UNRAF)',
              date: 'Etapa Previa a Sistemas',
              domain: 'Auditoría Real & Docencia',
              bullets: [
                'Durante 6 años trabajé en Higiene y Seguridad como auditor para una ART y responsable de servicios en más de 100 empresas de diferentes actividades (industrias, obras en construcción, comercios y servicios), verificando cumplimiento en planta y detectando riesgos operativos.',
                'Universidad Nacional de Rafaela (UNRAF): Trabajé 1 año como Jefe de Trabajos Prácticos (JTP) en la cátedra "Condiciones y Medio Ambiente de Trabajo".',
              ],
            },
          ],
        },
      ],
    },
    humanBehind: {
      eyebrow: 'Detrás del Teclado · Quién Soy y Qué Busco',
      title: 'Cómo es trabajar conmigo en el día a día (y fuera de la pantalla)',
      subtitle:
        'Más allá de las herramientas, esto es lo que suelen destacar mis compañeros y líderes — y el tipo de desafío al que apunto hoy.',
      cards: [
        {
          icon: '🧠',
          title: 'Memoria del Sistema, Preguntas sin Filtro y Repensar Mejor',
          desc: 'En los equipos suelen sorprenderse de la memoria que tengo para recordar cómo funciona cada flujo y qué cambió en el sistema. No tengo vergüenza de hacer la pregunta que parece "pava" si destapa una duda real, comunico claro en inglés y español dónde estamos parados, y si hoy te doy una solución pero mañana encuentro una más simple, te la vuelvo a traer.',
        },
        {
          icon: '🏡',
          title: 'De Rosario a las Sierras (y 20+ Años de Salsa y Bachata)',
          desc: 'Siento que viví varias vidas en una: nací en Rosario, crecí en Rafaela, viví 10 años en Córdoba Capital y hace 3 años me mudé a Villa Giardino por mi pareja —nunca le tuve miedo al cambio ni a soltar etapas. Fuera del código llevo una vida tranquila de casa y familia, y hace más de 20 años que bailo salsa y bachata.',
        },
        {
          icon: '🚀',
          title: '100% Remoto · Empresas Adoptando IA y Crecimiento sin Techo',
          desc: 'Mi única bandera roja hoy es la presencialidad o el híbrido fijo (sin problema en viajar cuando tenga sentido). Me entusiasman empresas que estén iniciando o mejorando su adopción de IA, startups en crecimiento sin un techo puesto desde el día uno —donde pueda proyectarme a futuro hacia un rol de Tech Lead o CTO—, sin cerrarme a desafíos grandes.',
        },
      ],
      roleFitTitle: 'La idea que quiero que te lleves',
      roleFitBody:
        'Me adapto rápido a lo que haya enfrente. Si un tema lo conozco, voy al hueso buscando la solución más simple; y si algo no lo sé en el momento, sé exactamente cómo investigarlo, apoyarme en IA y volver con una respuesta con fundamentos.',
    },
    talks: {
      eyebrow: 'Divulgación, Cursos & Comunidad',
      title: 'Charlas, Capacitaciones y Espacios Educativos',
      subtitle:
        'Disfruto muchísimo enseñar y bajar la tecnología a tierra sin palabras difíciles — tanto para equipos técnicos como para familias y escuelas.',
      items: [
        {
          icon: '🤖',
          audience: 'Empresas & Profesionales',
          title: 'IA Práctica, Agentes y Calidad para Equipos',
          desc: 'Cursos y workshops sobre cómo entender y aplicar Inteligencia Artificial en el trabajo diario, pasar de la teoría al uso real con buen contexto y mantener la simplicidad técnica.',
        },
        {
          icon: '🎓',
          audience: 'Universidades & Eventos IT',
          title: 'Pensar Sistemas, Adaptabilidad y Futuro de Roles',
          desc: 'Charlas abiertas para estudiantes y comunidades (con paso previo por la primera edición de Testear.la y charlas invitadas en universidades) sobre cómo insertarse y evolucionar en tecnología.',
        },
        {
          icon: '👨‍👩‍👧',
          audience: 'Colegios, Padres y Chicos',
          title: 'Uso de Tecnología e IA en Familia y Escuelas',
          desc: 'Encuentros claros y cercanos para padres, docentes y alumnos sobre cómo funciona hoy la tecnología y la IA, cómo aprovecharla bien y qué cuidados tener en casa.',
        },
      ],
      cta: 'Invitarme a dar una charla o taller →',
    },
    stack: {
      eyebrow: 'Herramientas & Formación',
      title: 'Tecnologías con las que trabajo y formación que me respalda',
      groups: [
        {
          title: 'IA, Agentes & Evaluación',
          accent: 'orange',
          tags: [
            'Spec-Driven Testing (M.A.T.E.)',
            'Context & Harness Engineering',
            'AI Engineering (En curso)',
            'Promptfoo & DeepEval',
            'LLM Evals & RAG Validation',
            'Model Context Protocol (MCP) & A2A',
            'Claude Code & Antigravity',
            'Ollama / Gemini / Claude / OpenAI',
          ],
        },
        {
          title: 'Calidad, Automatización & Performance',
          accent: 'cyan',
          tags: [
            'Playwright (TypeScript & CLI)',
            'Grafana k6 (Podman)',
            'Cypress',
            'Selenium (Java / JS)',
            'Postman & REST Assured',
            'GitHub Actions & Azure DevOps',
            'Kibana / Datadog / Sentry',
            'Jira / Zephyr / Xray',
          ],
        },
        {
          title: 'Desarrollo, Datos & Infraestructura',
          accent: 'sage',
          tags: [
            'TypeScript / JavaScript / Python / SQL',
            'Node.js (Fastify) & Python (FastAPI)',
            'React / Next.js / Expo (React Native)',
            'PostgreSQL / Supabase / PostGIS',
            'ChromaDB / Qdrant / pgvector',
            'Podman & Contenedores',
            'n8n Workflows',
            'AWS & Microsoft Azure',
          ],
        },
      ],
      certsTitle: 'Certificaciones & Títulos',
      certs: [
        {
          badge: 'Anthropic · 2026 + Formación Actual',
          title: 'Claude Partner Badge: Claude Code (Certified) & AI Engineering',
          detail: 'Certificación oficial de Anthropic (8 cursos + capstone sobre arquitectura Claude Code, skills, hooks y MCP), complementada con formación continua actual en AI Engineering.',
        },
        {
          badge: 'AWS · 2024–2027',
          title: 'AWS Certified Cloud Practitioner (CLF-C02)',
          detail: 'Credencial oficial validando bases de arquitectura cloud, seguridad, IAM, S3, Aurora y DynamoDB.',
        },
        {
          badge: 'Anthropic Skilljar & DeepLearning.AI',
          title: 'MCP, Agent Skills, Bases Vectoriales & Evaluación de LLMs',
          detail: 'Entrenamiento práctico en Model Context Protocol, pipelines RAG, embeddings, búsqueda híbrida y flujos multi-agente.',
        },
        {
          badge: 'Títulos Universitarios & Superiores · UTN',
          title: 'Lic. en Higiene y Seguridad en el Trabajo · Téc. Sup. en Gestión Ambiental, Laboral y de la Calidad',
          detail: 'Base académica en auditoría de procesos, gestión de la calidad y análisis de riesgo, sumada a formación técnica secundaria en Informática.',
        },
      ],
    },
    contact: {
      eyebrow: '¿Charlamos?',
      title: 'Si buscás alguien adaptable, directo y enfocado en resolver con simplicidad e IA, hablemos.',
      subtitle:
        'Ya sea para sumarme a un desafío 100% remoto, ordenar calidad e introducción de IA en tu empresa, o invitarme a dar una charla para tu equipo, universidad o colegio.',
      emailCta: 'Escribime por Email',
      linkedinCta: 'Conectemos en LinkedIn',
      githubCta: 'Mirá mi GitHub',
      cvPdfCta: 'Descargar CV (PDF)',
      footerNote: 'Hecho con 🧉 desde Villa Giardino, Córdoba, Argentina · Hosteado en GitHub Pages.',
    },
  },
  en: {
    meta: {
      title: 'Antonio "Tony" Crespo — Quality & AI Systems Architect',
      description:
        'Personal and professional portfolio of Antonio "Tony" Crespo: Quality & AI Systems Architect, AI Engineering, creator of M.A.T.E. (Spec-Driven Testing), and speaker.',
    },
    nav: {
      about: 'About Me',
      mate: 'M.A.T.E.',
      builder: 'What I Build',
      experience: 'Track Record',
      human: 'How I Work',
      talks: 'Talks',
      contact: "Let's Talk",
      langSwitchLabel: 'ES',
      langSwitchTitle: 'Ver en Español',
    },
    hero: {
      locationBadge: 'Villa Giardino, Córdoba, Argentina · 100% Remote (US & EMEA Overlap)',
      antiCvTag: 'My Real Introduction — Beyond a Static Resume',
      targetRolesBadge: 'Quality & AI Systems · Technical Leadership · AI Engineering',
      greeting: "Hey, I'm",
      name: 'Antonio "Tony" Crespo',
      roleLine: 'Quality & AI Systems Architect',
      headline:
        'I adapt fast to whatever challenge is in front of me, grasp business context quickly, and build simple, grounded solutions.',
      lead: 'My core craft is making sure systems behave exactly as intended—if a banking account must lock after 3 failed password attempts, it locks on the 3rd, never the 2nd or 4th—while combining a broad generalist systems view with hands-on AI Engineering. If I don’t know something off the top of my head, I know how to dig into the code, research it rigorously, and come back with a well-founded answer.',
      ctaMate: 'Explore M.A.T.E. (npx mate-sdt)',
      ctaBuilder: 'What I Build',
      ctaCvPdf: 'Download Resume (PDF)',
      stats: [
        {
          value: 'Adaptability',
          label: 'What every leader I worked with highlights first: grasping business context and bottlenecks remarkably fast',
        },
        {
          value: 'Simplicity',
          label: 'My one non-negotiable rule: unnecessarily complex systems fail because nobody wants to use or maintain them',
        },
        {
          value: 'M.A.T.E.',
          label: 'Creator of the open-source Spec-Driven Testing framework helping engineers build scalable AI-era projects',
        },
        {
          value: 'Generalist + AI',
          label: 'Broad systems vision amplified by AI Engineering—moving beyond rigid role silos to solve problems end-to-end',
        },
      ],
    },
    about: {
      eyebrow: 'My Story & How I Think',
      title: 'Many chapters in one journey: from technical high school and auditing 100+ companies to Quality & AI Systems Architecture',
      paragraphs: [
        'My first contact with code happened in a technical high school specializing in Informatics (back in the days of QBasic, Visual Basic, and FoxPro). Even though I forgot that old syntax long ago, it wired how I think about systems. After several years working outside IT—including handling tax calculations and daily bank filings at an accounting office—I pursued higher education, earning an intermediate Higher Technician degree in Environmental, Labor, and Quality Management followed by a Licentiate Degree in Occupational Health & Industrial Hygiene (UTN). I spent 6 years auditing processes and safety compliance on-site across 100+ companies in diverse activities (manufacturing industries, construction sites, commerce, and services) for an ART insurer, plus 1 year as Teaching Assistant (JTP) at UNRAF in the "Working Conditions and Environment" course.',
        'When I decided to pivot careers, my best friend—a systems engineer—brought me back to software. I chose Quality Assurance and started hands-on with him on independent projects, experimenting solo across multiple frameworks and languages (like Selenium in several stacks). That shaped me into a deliberate generalist: I thrive alongside deep specialists by holding the big-picture business map, spotting bottlenecks early, and never hesitating to speak up or ask hard questions.',
        'Today, Artificial Intelligence turned that generalist foundation into a superpower. Beyond using AI daily, I actively train in AI Engineering to understand how models work under the hood. I believe rigid role titles (BA, QA, Dev, DevOps) are converging toward unified problem-solvers who know how to steer models with clean context: nowadays, when I find a bug in lower environments, instead of just filing a ticket I often jump into the codebase, craft the fix with AI, and hand it to a developer simply to cross-check.',
      ],
      pillarsTitle: 'What I Believe About Building Software',
      pillars: [
        {
          icon: '✨',
          title: 'Simplicity Is the One True Non-Negotiable',
          desc: 'I believe in challenging assumptions and even established technical dogmas—except one: keep things simple. If a system is overly complex, nobody will actually use it.',
        },
        {
          icon: '🎯',
          title: 'Exactness Where Business Risk Lives (Not 2nd, Not 4th—3rd)',
          desc: 'Quality is never about bureaucracy or cosmetic tests that paint CI green; it is verifying that real business rules hold accurately under real user behavior.',
        },
        {
          icon: '🧩',
          title: 'Fewer Silos, Direct Problem-Solving with Context + AI',
          desc: 'With well-structured context and code fluency, the gap between spotting a defect and proposing the fix shrinks dramatically. Knowing how to direct and evaluate models is the new core skill.',
        },
        {
          icon: '🔄',
          title: 'Never Settling for a Surface-Level Answer',
          desc: 'When a tough problem lands on the table, I provide a solid answer to unblock the team—then keep turning it over overnight. If I see a cleaner angle the next morning, I bring it right back.',
        },
        {
          icon: '🗣️',
          title: 'Fearless Questions & Clear Bilingual Communication',
          desc: 'Asking the "obvious" question nobody dares to ask saves weeks of rework. I communicate progress, blockers, and open questions clearly in both English and Spanish.',
        },
      ],
    },
    mate: {
      eyebrow: 'Flagship Milestone · Open Source',
      title: '🧉 M.A.T.E. Method (mate-sdt)',
      subtitle:
        'Spec-Driven Testing (SDT) Framework — Distilling everything I have built lately to help QA engineers ship scalable AI-era projects',
      quote:
        '“AI-generated implementation code is ephemeral and disposable. The specification, deterministic oracles, and human critical thinking are the only permanent assets of software engineering.”',
      problemTitle: 'Why I Built M.A.T.E.',
      problemText:
        'AI agents write thousands of lines per minute, yet unstructured AI-generated tests are often greenwashing—cosmetic checks like expect(res).toBeDefined(), scattered raw locators, and zero business-rule validation. I created M.A.T.E. to bring clarity and scalability: the specification governs both humans and coding agents (Antigravity, Claude Code, Cursor, Windsurf, Copilot, and Codex).',
      installLabel: 'Bootstrap M.A.T.E. in any repository in 10 seconds:',
      copyBtn: 'Copy',
      copiedBtn: 'Copied!',
      aiFoundations: [
        {
          badge: 'AI Foundation 01 · Context Engineering',
          title: 'Write · Select · Compress · Isolate',
          desc: 'Prevents hallucinations via a compact project map (< 3,000 tokens in MATE-PROJECT-MAP.md), module-scoped JIT Context Packs (npx mate-sdt context), and @playwright/cli semantic ARIA snapshots (< 800 tokens instead of raw HTML dumps), separating [OBSERVED] facts from [INFERRED] guesses.',
        },
        {
          badge: 'AI Foundation 02 · Harness Engineering',
          title: 'Agent = Model + Harness + Knowledge',
          desc: 'A 5-Gate Closed Verification Loop (npx mate-sdt gate --loop) checking context hygiene, 4-quadrant test design, clean architecture with zero raw locators or sleeps, Anti-Greenwashing test.fail() rules, and containerized Grafana k6 SLAs in Podman.',
        },
      ],
      fourPillars: [
        {
          letter: 'M',
          name: 'Model',
          tag: 'Intent & FSMs',
          desc: 'Finite State Machines (FSM), clear contracts, and Explicitly Forbidden Transitions modeled before implementation.',
        },
        {
          letter: 'A',
          name: 'Assert',
          tag: 'Oracles & ROI',
          desc: 'Deterministic business invariants and pragmatic routing across [AUTOMATE_UI], [AUTOMATE_API], [MANUAL_TEST], and [EXPLORATORY_CHARTER].',
        },
        {
          letter: 'T',
          name: 'Threat & Trash',
          tag: 'Adversity & k6',
          desc: 'Double-click idempotency, concurrency probes, boundary fuzzing, BOLA/IDOR checks, and k6 load testing on Podman.',
        },
        {
          letter: 'E',
          name: 'Explore',
          tag: 'Human Judgment',
          desc: 'Time-boxed exploratory charters, WCAG 2.1 AA accessibility checks, and clear release verdicts: PASS, CONCERNS, or FAIL.',
        },
      ],
      highlights: [
        '20 Synergistic Agent Skills (16 Core QE + 4 On-Demand AI Quality Pack skills using Promptfoo, DeepEval, OWASP LLM Red Teaming & OpenTelemetry traces)',
        '8 End-to-End Workflows (/mate-flow-zero-to-one, /mate-flow-user-story, /mate-flow-brownfield, /mate-flow-ai-agent, and more)',
        'Lightweight CLI published on npm (npx mate-sdt install, validate, context, gate, audit, gc, heal, k6)',
      ],
      specTitle: 'Anatomy of a *.mate-spec.md contract',
      gatesTitle: '5-Gate Closed Verification Loop (npx mate-sdt gate)',
      gates: [
        { id: 'GATE-01', name: 'Context & Epistemic Hygiene', detail: 'Token budgets, PII redaction, and zero unverified [INFERRED] tags' },
        { id: 'GATE-02', name: 'Test-Design-First Alignment', detail: '4-quadrant matrix (UI / API / Manual / Charter) traced to spec invariants' },
        { id: 'GATE-03', name: 'Clean Test Architecture', detail: 'Layered structure, DIP fixtures, zero raw locators, and zero arbitrary sleeps' },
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
      eyebrow: 'Hands-On Practice · AI-Amplified Generalist',
      title: 'Systems, AI Evaluators & Software I Build',
      subtitle:
        'I have never been afraid of jumping into the codebase. Combining a broad generalist architecture view with AI Engineering lets me build everything from evaluation and performance harnesses to complete products.',
      publicHeading: 'Selected Open-Source Repositories',
      privateHeading: 'Architectures & Simulators Built in Private Projects',
      publicProjects: [
        {
          name: 'Clanomy',
          tag: 'Applied AI · FinTech · Privacy-First',
          stack: 'Python 3.12 · FastAPI · AES-256 Zero-Knowledge · Faster-Whisper · Ollama / Groq · Notion API · Podman',
          desc: 'Multi-tenant household financial assistant with application-layer AES-256 encryption. Supports bilingual voice/text logging, < 40ms deterministic SQL commands ($0 AI overhead), two-way Notion sync, and Podman self-hosting.',
          url: SOCIAL_LINKS.clanomyRepo,
          cta: 'View on GitHub ↗',
        },
        {
          name: 'LLM Evaluation Platform (TypeScript)',
          tag: 'AI Quality · Statistical Evals · Cost Control',
          stack: 'TypeScript · Multi-LLM (OpenAI, Claude, Gemini, HF, Ollama) · Redis Cache · SQLite · Statistical T-Tests',
          desc: 'TypeScript evaluation platform combining deterministic checks, LLM-as-a-Judge, and semantic similarity with Redis cost-saving cache, statistical A/B comparisons, and historical regression tracking.',
          url: SOCIAL_LINKS.llmEvalsRepo,
          cta: 'View on GitHub ↗',
        },
        {
          name: 'Containerized Performance Framework (k6 + Podman)',
          tag: 'Performance · SLA Thresholds',
          stack: 'TypeScript · Grafana k6 · Podman · Custom Business Metrics · GitHub Actions',
          desc: 'Clean, zero-local-install Load, Stress, and Spike testing framework running inside Podman containers with custom business metrics and environment-aware SLA thresholds.',
          url: SOCIAL_LINKS.k6Repo,
          cta: 'View on GitHub ↗',
        },
        {
          name: 'Reference Automation Frameworks & Open QA Resources',
          tag: 'Automation · Mentorship',
          stack: 'Playwright · Cypress · Java + Selenium · CI/CD · Internship Capstones & Open Glossary',
          desc: 'From-scratch automation architectures across multiple stacks alongside QA internship capstones and an open software testing glossary built to support growing engineers.',
          url: SOCIAL_LINKS.glossaryRepo,
          cta: 'Explore on GitHub ↗',
        },
      ],
      privateArchitectures: [
        {
          icon: '💬',
          domain: 'Conversational AI & Multi-Turn Simulation',
          title: 'Multi-Merchant Backend + 500+ Multi-Turn Dialogue Simulator',
          stack: 'Fastify · TypeScript · Hexagonal Architecture · Supabase RLS · Gemini / Ollama · Playwright',
          desc: 'Multi-tenant platform with strict PostgreSQL RLS isolation, cent-accurate deterministic quoting, and human handoffs—validated by a custom simulation bridge running 500+ conversations (700+ turns with slang, typos, and schedules) without physical phone hardware.',
        },
        {
          icon: '🗺️',
          domain: 'Distributed Systems & Offline-First Mobile',
          title: 'Geospatial API, Web Admin & Mobile App Linked by Shared Contracts',
          stack: 'Fastify v5 · PostgreSQL + PostGIS · Drizzle · Zod Contracts · React 19 · Expo (React Native) · S3/R2',
          desc: 'Three decoupled applications synchronized via a single shared Zod contract package, presigned S3 audio streaming, background GPS tasks, and offline-fallback caching.',
        },
        {
          icon: '🤖',
          domain: 'Multi-Agent Systems, RAG & Local Automation',
          title: 'Agent-to-Agent (A2A) Microservices, RAG Pipelines & Podman Stacks',
          stack: 'A2A v1.0 · ChromaDB · Embeddings · n8n · FastAPI · Ollama · Elasticsearch',
          desc: 'Applied systems integrating open A2A agent collaboration, TypeScript RAG vector search with local LLMs, and self-contained Podman Compose automation workflows.',
        },
      ],
    },
    experience: {
      eyebrow: 'Professional Track Record',
      title: 'My Journey Across Real Teams & Projects',
      subtitle:
        '7+ years in software quality engineering, leading high-stakes releases and collaborating daily with U.S., European, and Latin American teams.',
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
                'Defined the risk-based MVP test strategy and governance plan—scope readiness gates, Go/No-Go criteria, and environment/data strategy—for an enterprise payments onboarding platform.',
                'Architected a scalable TypeScript + Playwright E2E and API framework in GitHub Actions with full requirement traceability in Zephyr (Jira).',
                'Established enterprise AI-assisted testing guardrails enforcing mandatory human review, zero sensitive data exposure, and trace-backed verification.',
              ],
            },
            {
              title: 'Test Consultant — Global Identity Validation & Verification Platform',
              date: 'Feb 2026 – Jun 2026',
              domain: 'Biometrics, Liveness & SDD',
              bullets: [
                'Led a team of 4 QA engineers under a Spec-Driven Development (SDD) workflow for a global multi-module identity platform (document capture, biometrics, liveness, sanctions).',
                'Translated specifications and Figma designs into structured test ontologies, coverage maps, and blocking open questions ahead of code implementation.',
                'Co-built a shared enterprise AI skills library for Claude Code, designed backward-compatibility drift checks across module rollouts, and built an internal QA Tools web app.',
              ],
            },
            {
              title: 'Test Consultant / QA Team Lead — Enterprise ATS, Workforce & AI Retail Mobile',
              date: 'Apr 2023 – Feb 2026',
              domain: 'U.S. HR Tech & Applied AI Mobile',
              bullets: [
                'Directed QA strategy, estimation, and execution for an enterprise U.S. hiring, legal compliance, and scheduling platform, scaling Playwright and Cypress suites in Azure DevOps.',
                'Led a multidisciplinary internal team from scratch to build an AI-powered retail mobile app delivering real-time operational insights and instant actions.',
                'Mentored manual testers and interns into modern automation, designed JasperSoft reporting architectures, and contributed to technical presales.',
              ],
            },
            {
              title: 'Cloud Migration QA Lead (AWS → Azure) & Foundational Automation',
              date: 'Oct 2021 – Apr 2023',
              domain: 'Career Milestone · Cloud Cutover Go/No-Go',
              bullets: [
                'One of my proudest career achievements: served as QA Lead for a full project migration across cloud providers (AWS to Microsoft Azure), designing the end-to-end verification plan and acting as one of the key decision-makers defining the cutover Go / No-Go.',
                'Built real-time Slack production error alerting and architected the initial standalone Cypress E2E and Postman API automation suites from scratch.',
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
              title: 'High-Scale B2B Integrations & Health Monitoring',
              date: 'Jan 2021 – Oct 2021',
              domain: 'Enterprise B2B Integrations',
              bullets: [
                'Validated complex B2B integrations synchronizing data with external endpoints and transitioned manual regressions into automated Java + Selenium and Postman suites.',
                'Rolled out a standardized internal status-code policy across 1,000+ client integrations and built Kibana health dashboards to speed up root-cause diagnostics.',
              ],
            },
          ],
        },
        {
          company: 'Independent Professional',
          period: 'October 2019 – February 2021',
          progression: 'Quality Assurance & Test Automation',
          roles: [
            {
              title: 'End-to-End QA Strategy & Multi-Stack Test Automation',
              date: 'Oct 2019 – Feb 2021',
              domain: 'Independent QA & Automation',
              bullets: [
                'Worked independently guiding software projects from inception through production launch—defining global test strategies and building automated API/UI regression suites across multiple languages and frameworks (including Selenium across different stacks, Cypress + JavaScript, and CI/CD pipelines).',
              ],
            },
          ],
        },
        {
          company: 'Earlier Career: Occupational Safety Auditing & University Teaching',
          period: '2015 – 2021',
          progression: '6 Years in Field Auditing + University Teaching',
          roles: [
            {
              title: 'Safety & Compliance Auditor (ART) · Teaching Assistant (UNRAF)',
              date: 'Pre-IT Career',
              domain: 'Field Auditing & Teaching',
              bullets: [
                'Spent 6 years working in Occupational Health & Safety as an on-site compliance auditor for an ART insurer and service lead across 100+ companies in diverse sectors (manufacturing industries, construction sites, commerce, and services).',
                'Universidad Nacional de Rafaela (UNRAF): Served for 1 year as Teaching Assistant (Jefe de Trabajos Prácticos — JTP) in the "Working Conditions and Environment" course.',
              ],
            },
          ],
        },
      ],
    },
    humanBehind: {
      eyebrow: 'Behind the Keyboard · Who I Am & What I Seek',
      title: 'What Working Together Looks Like Day-to-Day (and Offline)',
      subtitle:
        'Beyond tools and stacks, here is what teammates and managers consistently notice—and the kind of challenge I am looking for next.',
      cards: [
        {
          icon: '🧠',
          title: 'Sharp System Memory, Candid Questions & Second-Day Insights',
          desc: 'Teammates are often surprised by how clearly I remember system behaviors and historical changes. I never hesitate to ask the "simple" question that exposes an overlooked gap, I communicate status and blockers transparently in English and Spanish, and if a cleaner solution hits me the next morning, I bring it back to the table.',
        },
        {
          icon: '🏡',
          title: 'From Rosario to the Hills of Córdoba (and 20+ Years of Salsa & Bachata)',
          desc: 'It feels like I have lived several lives in one: born in Rosario, raised in Rafaela, 10 years in Córdoba City, and living in Villa Giardino for the past 3 years where I met my partner—I embrace change easily and never fear moving forward. Offline, I enjoy a grounded family and home life, plus over 20 years dancing salsa and bachata.',
        },
        {
          icon: '🚀',
          title: '100% Remote · AI Adoption & Room to Grow Without a Ceiling',
          desc: 'My single red flag today is mandatory on-site or fixed hybrid work (happy to travel whenever it makes practical sense). I am drawn to companies starting or scaling their AI adoption and growing teams without an artificial ceiling on day one—where I can grow along a technical leadership path (Tech Lead and eventually CTO-level scope), while remaining open to great challenges in larger companies.',
        },
      ],
      roleFitTitle: 'The One Takeaway I Want You to Leave With',
      roleFitBody:
        'I adapt fast to whatever is put in front of me. When I know the domain, I push for the simplest effective architecture; and when I face an unfamiliar problem, I know exactly how to research it, leverage AI, and come back with a grounded, evidence-backed answer.',
    },
    talks: {
      eyebrow: 'Speaking, Workshops & Community',
      title: 'Talks, Team Training & Educational Sessions',
      subtitle:
        'I genuinely enjoy teaching and translating technology into plain, practical language—whether for engineering teams, university students, or parents and kids at school.',
      items: [
        {
          icon: '🤖',
          audience: 'Companies & Professionals',
          title: 'Practical AI, Agents & Quality for Teams',
          desc: 'Courses and hands-on workshops helping professionals understand how AI actually works, build better context workflows, and adopt AI tools with simplicity and sound judgment.',
        },
        {
          icon: '🎓',
          audience: 'Universities & Tech Events',
          title: 'Systems Thinking, Adaptability & Evolving Tech Roles',
          desc: 'Open talks for students and tech communities (including speaking at the very first edition of Testear.la and guest lectures at universities) on real-world software quality and AI.',
        },
        {
          icon: '👨‍👩‍👧',
          audience: 'Schools, Parents & Kids',
          title: 'Healthy Technology & AI Literacy for Families',
          desc: 'Accessible, jargon-free talks at schools and community spaces helping parents, teachers, and kids navigate modern technology and Artificial Intelligence thoughtfully.',
        },
      ],
      cta: 'Invite me for a talk or workshop →',
    },
    stack: {
      eyebrow: 'Tools & Education',
      title: 'Technologies I work with and credentials backing my foundation',
      groups: [
        {
          title: 'AI, Agents & Evaluation',
          accent: 'orange',
          tags: [
            'Spec-Driven Testing (M.A.T.E.)',
            'Context & Harness Engineering',
            'AI Engineering (Ongoing)',
            'Promptfoo & DeepEval',
            'LLM Evals & RAG Validation',
            'Model Context Protocol (MCP) & A2A',
            'Claude Code & Antigravity',
            'Ollama / Gemini / Claude / OpenAI',
          ],
        },
        {
          title: 'Quality, Automation & Performance',
          accent: 'cyan',
          tags: [
            'Playwright (TypeScript & CLI)',
            'Grafana k6 (Podman)',
            'Cypress',
            'Selenium (Java / JS)',
            'Postman & REST Assured',
            'GitHub Actions & Azure DevOps',
            'Kibana / Datadog / Sentry',
            'Jira / Zephyr / Xray',
          ],
        },
        {
          title: 'Development, Data & Infrastructure',
          accent: 'sage',
          tags: [
            'TypeScript / JavaScript / Python / SQL',
            'Node.js (Fastify) & Python (FastAPI)',
            'React / Next.js / Expo (React Native)',
            'PostgreSQL / Supabase / PostGIS',
            'ChromaDB / Qdrant / pgvector',
            'Podman & Containers',
            'n8n Workflows',
            'AWS & Microsoft Azure',
          ],
        },
      ],
      certsTitle: 'Certifications & Degrees',
      certs: [
        {
          badge: 'Anthropic · 2026 + Ongoing Training',
          title: 'Claude Partner Badge: Claude Code (Certified) & AI Engineering',
          detail: 'Official Anthropic 8-course enterprise certification and capstone (Claude Code architecture, skills, hooks, and MCP), paired with ongoing specialized AI Engineering coursework.',
        },
        {
          badge: 'AWS · 2024–2027',
          title: 'AWS Certified Cloud Practitioner (CLF-C02)',
          detail: 'Official AWS credential validating cloud architecture, security, IAM, S3, Aurora, and DynamoDB foundations.',
        },
        {
          badge: 'Anthropic Skilljar & DeepLearning.AI',
          title: 'MCP, Agent Skills, Vector Databases & LLM Evaluations',
          detail: 'Specialized hands-on training in Model Context Protocol, RAG evaluation pipelines, embeddings, hybrid search, and multi-agent workflows.',
        },
        {
          badge: 'University & Higher Degrees · UTN',
          title: 'Licentiate in Occupational Health & Safety · Higher Tech. in Environmental, Labor & Quality Mgmt.',
          detail: 'Academic foundation in process auditing, quality systems, and operational risk analysis, preceded by a Technical High School specialization in Informatics.',
        },
      ],
    },
    contact: {
      eyebrow: "Let's Talk",
      title: 'Looking for someone adaptable, direct, and focused on solving problems with simplicity and AI? Let’s connect.',
      subtitle:
        'Whether to join a 100% remote challenge, structure quality and AI adoption in your company, or invite me for a talk or workshop at your company, university, or school.',
      emailCta: 'Send Me an Email',
      linkedinCta: 'Connect on LinkedIn',
      githubCta: 'Check My GitHub',
      cvPdfCta: 'Download Resume (PDF)',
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
