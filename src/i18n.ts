export type Lang = 'pt' | 'en';
export type ProjectCategory = 'all' | 'fullstack' | 'commerce' | 'app' | 'security';

export const PROFILE_LINKS = {
  email: 'anacarolinaverna@hotmail.com',
  whatsapp: 'https://wa.me/5521965517422?text=Oi%20Ana%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20uma%20oportunidade.',
  linkedin: 'https://www.linkedin.com/in/anacarolinaverna/',
  github: 'https://github.com/carolverna',
  pulso: 'https://pulso.ninho-br.com',
  playStore: 'https://play.google.com/store/apps/details?id=com.ninho.familia',
  ninhoPrivacy: 'https://carolverna.github.io/ninho-privacidade/',
};

export const copy = {
  pt: {
    heroTitle: 'Ana Carolina Verna',
    ecomTitle: 'E-commerce',
    filterStore: 'E-commerce',
    cmdHint: 'Ctrl K',
    skip: 'Ir para o conteúdo',
    nav: ['VTEX IO', 'Fit Vaga', 'Trajetória', 'Projetos', 'Stack', 'Contato'],
    open: 'Disponível para contratação imediata · Remoto ou Híbrido (RJ)',
    heroKicker: 'Full Stack Júnior · React & VTEX IO · Dados & Cibersegurança',
    heroLead:
      'Desenvolvedora com entregas em produção via contribuições no GitHub da Avanti (VTEX IO, React, TypeScript), plataforma serverless no ar (Pulso), app publicado na Google Play (Ninho), vivência em Python, SQL, Power BI, RPA e formação em Cibersegurança (AppSec).',
    ctaTalk: 'Chamar no WhatsApp',
    svcTitle: 'Onde gero impacto imediato',
    svcSub: 'Pronta para entrar no fluxo do time desde a primeira semana.',
    services: [
      {
        t: 'Front-end & E-commerce VTEX IO',
        d: 'Interfaces responsivas fiéis ao Figma, PDPs, buybox flutuante, cálculo de parcelamento, minicart, checkout e sustentação em produção.',
      },
      {
        t: 'Back-end, Serverless & Integrações',
        d: 'Node.js, APIs REST e GraphQL, VTEX Master Data, funções serverless, webhooks, Redis, disparo transacional e integração com LLMs.',
      },
      {
        t: 'Dados, Automação & RPA',
        d: 'Automação de rotinas com Python e SQL, dashboards em Power BI, Excel avançado e coleta automatizada de indicadores operacionais.',
      },
      {
        t: 'Cibersegurança (AppSec) & Sustentação',
        d: 'Validação de entradas com Guard Clauses, noções de redes e portas, análise de logs HTTP, troubleshooting de sessão/autenticação em produção e Git/Code Review.',
      },
    ],
    ecomSub: 'Da descoberta do produto à finalização da compra.',
    projectsTitle: 'Projetos & Produtos',
    projectsSub: 'Código em produção, não só protótipo.',
    filterAll: 'Todos',
    filterFullstack: 'Web & Full Stack',
    filterCommerce: 'VTEX & E-commerce',
    filterSecurity: 'Cibersegurança',
    filterApp: 'Apps',
    stackTitle: 'Competências & Formação',
    stackSub: 'Stack completa para desenvolvimento, dados, sustentação e cibersegurança.',
    nowTitle: 'Mapa técnico',
    contactTitle: 'Vamos conversar sobre sua vaga',
    contactSub: 'Disponível para vagas Júnior, Estágio ou Analista (CLT ou PJ) · 100% remoto ou híbrido no RJ.',
    copyMail: 'Copiar e-mail',
    copied: 'E-mail copiado!',
    footer: 'Ana Carolina Verna · Itaboraí/RJ · React · TypeScript · VTEX IO · Node.js · Python · SQL · Cibersegurança',
    cmdTitle: 'Navegação rápida (Recrutadores)',
    cmdEmpty: 'Nada encontrado',
    hud: 'PRODUÇÃO · FULL STACK · DADOS · CIBERSEGURANÇA',
    stackGroups: [
      {
        title: 'Front-end & UI',
        items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Sass / SCSS', 'Figma', 'Design Responsivo'],
      },
      {
        title: 'Back-end & Integrações',
        items: ['Node.js', 'APIs REST', 'GraphQL', 'Serverless', 'Webhooks', 'OpenAI / Gemini API', 'Upstash Redis', 'Resend'],
      },
      {
        title: 'E-commerce (VTEX)',
        items: ['VTEX IO', 'Store Framework', 'VTEX FastStore', 'Site Editor', 'Master Data', 'Message Center', 'VTEX CLI', 'Checkout'],
      },
      {
        title: 'Dados & Automação',
        items: ['Python', 'SQL', 'Power BI', 'Excel Avançado', 'RPA', 'Análise de Indicadores', 'KPIs'],
      },
      {
        title: 'Cibersegurança (AppSec) & Qualidade',
        items: ['AppSec', 'Validação de Entradas (Guard Clauses)', 'Análise de Logs HTTP', 'Redes & Portas', 'Sessão & Autenticação', 'Git / Code Review', 'DevTools / Postman'],
      },
      {
        title: 'Em formação & Certificações',
        items: ['Eng. de Software (Unicesumar · 12/2027)', 'Full Stack Java / Spring Boot / MySQL / JUnit (EBAC)', 'Bootcamp Cibersegurança (Santander/DIO)', 'Marketing Digital (ComSchool)'],
      },
    ],
  },
  en: {
    heroTitle: 'Ana Carolina Verna',
    ecomTitle: 'E-commerce',
    filterStore: 'E-commerce',
    cmdHint: 'Ctrl K',
    skip: 'Skip to content',
    nav: ['VTEX IO', 'Role Fit', 'Experience', 'Projects', 'Stack', 'Contact'],
    open: 'Available for immediate hire · Remote or Hybrid (Rio de Janeiro)',
    heroKicker: 'Junior Full Stack · React & VTEX IO · Data & Cybersecurity',
    heroLead:
      "Developer with production deliveries via contributions on Avanti's GitHub (VTEX IO, React, TypeScript), live serverless platform (Pulso), Google Play published app (Ninho), background in Python, SQL, Power BI, RPA, and Cybersecurity training (AppSec).",
    ctaTalk: 'Message on WhatsApp',
    svcTitle: 'Where I deliver immediate value',
    svcSub: 'Ready to join team workflows from week one.',
    services: [
      {
        t: 'Front-end & VTEX IO E-commerce',
        d: 'Pixel-faithful responsive UIs from Figma, PDPs, floating buybox, installment simulation, minicart, checkout, and production support.',
      },
      {
        t: 'Back-end, Serverless & Integrations',
        d: 'Node.js, REST & GraphQL APIs, VTEX Master Data, serverless functions, webhooks, Redis caching, transactional email, and LLM integration.',
      },
      {
        t: 'Data, Automation & RPA',
        d: 'Process automation with Python & SQL, Power BI dashboards, advanced Excel, and automated operational reporting.',
      },
      {
        t: 'Cybersecurity (AppSec) & Support',
        d: 'Input validation with Guard Clauses, network/port fundamentals, HTTP log analysis, production session/auth troubleshooting, and Git code review.',
      },
    ],
    ecomSub: 'From product discovery to checkout.',
    projectsTitle: 'Projects & Products',
    projectsSub: 'Code in production, not just mockups.',
    filterAll: 'All',
    filterFullstack: 'Web & Full Stack',
    filterCommerce: 'VTEX & E-commerce',
    filterSecurity: 'Cybersecurity',
    filterApp: 'Apps',
    stackTitle: 'Skills & Education',
    stackSub: 'Full toolkit across engineering, data, production support, and cybersecurity.',
    nowTitle: 'Technical map',
    contactTitle: "Let's talk about your open role",
    contactSub: 'Open to Junior, Internship, or Analyst roles (Remote or Hybrid RJ).',
    copyMail: 'Copy email',
    copied: 'Email copied!',
    footer: 'Ana Carolina Verna · Brazil · React · TypeScript · VTEX IO · Node.js · Python · SQL · Cybersecurity',
    cmdTitle: 'Quick Jump (Recruiters)',
    cmdEmpty: 'Nothing found',
    hud: 'PRODUCTION · FULL STACK · DATA · CYBERSECURITY',
    stackGroups: [
      {
        title: 'Front-end & UI',
        items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Sass / SCSS', 'Figma', 'Responsive Design'],
      },
      {
        title: 'Back-end & Integrations',
        items: ['Node.js', 'REST APIs', 'GraphQL', 'Serverless', 'Webhooks', 'OpenAI / Gemini API', 'Upstash Redis', 'Resend'],
      },
      {
        title: 'E-commerce (VTEX)',
        items: ['VTEX IO', 'Store Framework', 'VTEX FastStore', 'Site Editor', 'Master Data', 'Message Center', 'VTEX CLI', 'Checkout'],
      },
      {
        title: 'Data & Automation',
        items: ['Python', 'SQL', 'Power BI', 'Advanced Excel', 'RPA', 'KPI Reporting'],
      },
      {
        title: 'Cybersecurity (AppSec) & Quality',
        items: ['AppSec', 'Input Validation (Guard Clauses)', 'HTTP Log Analysis', 'Networking & Ports', 'Auth & Session', 'Git / Code Review', 'DevTools / Postman'],
      },
      {
        title: 'Education & Certifications',
        items: ['B.S. Software Engineering (2027)', 'Full Stack Java / Spring Boot / MySQL / JUnit (EBAC)', 'Cybersecurity Bootcamp (Santander/DIO)', 'Digital Marketing (ComSchool)'],
      },
    ],
  },
};

export type ProjectItem = {
  id: string;
  tag: Exclude<ProjectCategory, 'all'>;
  categoryLabel: { pt: string; en: string };
  title: string;
  year: string;
  stack: string;
  lead: string;
  points: string[];
  images: string[];
  liveUrl?: string;
  liveLabel?: string;
};

export const projects: Record<Lang, ProjectItem[]> = {
  pt: [
    {
      id: 'pulso',
      tag: 'fullstack',
      categoryLabel: { pt: 'FULL STACK · PRODUÇÃO', en: 'FULL STACK · LIVE' },
      title: 'Pulso — Plataforma Multilíngue & Newsletter',
      year: '2026 · Em produção',
      stack: 'Node.js Serverless · Upstash Redis · Resend · Gemini API · Vercel',
      lead: 'Plataforma web responsiva com curadoria automatizada por IA e newsletter em português, inglês e espanhol, fluxo double opt-in e descadastro.',
      points: [
        'Arquitetura serverless em Node.js com cache/persistência no Upstash Redis',
        'Disparos transacionais com Resend e processamento via Google Gemini API',
        'Deploy contínuo na Vercel integrado ao GitHub',
      ],
      images: [],
      liveUrl: 'https://pulso.ninho-br.com',
      liveLabel: 'Acessar Pulso ao vivo ↗',
    },
    {
      id: 'ninho',
      tag: 'app',
      categoryLabel: { pt: 'MOBILE · GOOGLE PLAY', en: 'MOBILE · GOOGLE PLAY' },
      title: 'Ninho — Controle Parental & Rotina Familiar',
      year: '2026 · Publicado',
      stack: 'React Native · Expo · TypeScript · Zustand · Firebase',
      lead: 'Aplicativo publicado em produção na Google Play com fluxos para responsáveis e filhos, código de família, tarefas, mesada e loja de recompensas.',
      points: [
        'Publicado na Google Play com política de privacidade (LGPD)',
        'Experiências dedicadas para responsáveis, kids e teen (8 temas)',
        'Estado persistido, carteira R$/US$ e sincronização com Firebase',
      ],
      images: ['/projects/ninho-pai.png', '/projects/ninho-teen.png', '/projects/ninho-welcome.png'],
    },
    {
      id: 'encaixa',
      tag: 'fullstack',
      categoryLabel: { pt: 'WEB APP · MOTOR ATS', en: 'WEB APP · ATS ENGINE' },
      title: 'Encaixa — Radar de Vagas & Aderência ATS',
      year: '2026',
      stack: 'React · TypeScript · Vite · Gupy · Sólides · GitHub API',
      lead: 'Aplicação que agrega vagas remotas reais de múltiplas fontes, calcula aderência ao currículo por palavras-chave ATS e gera carta de apresentação sob medida.',
      points: [
        'Integração com feeds e proxies (Gupy, Sólides, GitHub Issues, Remotive, Jobicy)',
        'Motor local de score ATS, filtros por área, data e nível de inglês',
        'Controle de candidaturas e exportação para WhatsApp e CSV',
      ],
      images: ['/projects/encaixa-screen.png'],
    },
    {
      id: 'vtex-qa',
      tag: 'commerce',
      categoryLabel: { pt: 'VTEX IO · GRAPHQL', en: 'VTEX IO · GRAPHQL' },
      title: 'Q&A por Produto & Storefront FastStore',
      year: '2026 · Innovation Class',
      stack: 'React · TypeScript · Node.js · GraphQL · VTEX Master Data · SCSS',
      lead: 'Sistema completo de perguntas e respostas por produto vinculado ao ID do SKU no VTEX Master Data, além de customização de blocos modulares no FastStore.',
      points: [
        'Queries e mutations GraphQL com resolvers em Node.js',
        'Controle de estado na troca de rotas e navegação entre SKUs',
        'Customização de seções, CMS e estilização em SCSS no FastStore',
      ],
      images: [],
    },
    {
      id: 'appsec-lab',
      tag: 'security',
      categoryLabel: { pt: 'CIBERSEGURANÇA · APPSEC', en: 'CYBERSECURITY · APPSEC' },
      title: 'AppSec, Guard Clauses & Análise de Logs HTTP',
      year: '2026 · Santander / DIO + Produção',
      stack: 'AppSec · Guard Clauses · HTTP Logs · Redes/Portas · Auth · LGPD',
      lead: 'Aplicação prática de segurança em aplicações web e e-commerce: validação rigorosa de entradas, proteção de fluxo de autenticação/sessão, leitura de logs HTTP e privacidade LGPD.',
      points: [
        'Bootcamp de Cibersegurança concluído (Santander / DIO · Setembro/2026)',
        'Validação de entradas com Guard Clauses e tratamento seguro de exceções (Pulso & Avanti)',
        'Investigação de logs HTTP, loops de autenticação e noções de redes/portas',
      ],
      images: [],
    },
    {
      id: 'lume',
      tag: 'app',
      categoryLabel: { pt: 'WEB APP · PWA', en: 'WEB APP · PWA' },
      title: 'Lume — Foco, Modo Prova & Produtividade',
      year: '2026',
      stack: 'React · TypeScript · Vite · PWA',
      lead: 'Aplicação web para estudo e foco com cronômetro protetor de tela, modo prova, post-its, lembretes de hidratação, pastas, agenda e suporte a 3 idiomas.',
      points: [
        'Ciclos de foco e descanso com modo tela cheia e modo prova',
        'Interface multilíngue (PT, EN e ES) com 5 temas visuais',
        'Persistência local e funcionamento offline como PWA',
      ],
      images: [
        '/projects/lume-focus.png',
        '/projects/lume-screen.png',
        '/projects/lume-timer.png',
        '/projects/lume-tasks.png',
        '/projects/lume-themes.png',
      ],
    },
  ],
  en: [
    {
      id: 'pulso',
      tag: 'fullstack',
      categoryLabel: { pt: 'FULL STACK · LIVE', en: 'FULL STACK · LIVE' },
      title: 'Pulso — Multilingual Platform & Newsletter',
      year: '2026 · Live',
      stack: 'Node.js Serverless · Upstash Redis · Resend · Gemini API · Vercel',
      lead: 'Responsive web platform with AI-assisted curation and automated newsletter in Portuguese, English, and Spanish, including double opt-in and unsubscribe flows.',
      points: [
        'Serverless Node.js architecture with Upstash Redis persistence & cache',
        'Transactional delivery via Resend and content processing with Google Gemini API',
        'Continuous deployment on Vercel linked with GitHub',
      ],
      images: [],
      liveUrl: 'https://pulso.ninho-br.com',
      liveLabel: 'Open live Pulso ↗',
    },
    {
      id: 'ninho',
      tag: 'app',
      categoryLabel: { pt: 'MOBILE · GOOGLE PLAY', en: 'MOBILE · GOOGLE PLAY' },
      title: 'Ninho — Parental Control & Family Routine',
      year: '2026 · Published',
      stack: 'React Native · Expo · TypeScript · Zustand · Firebase',
      lead: 'Production mobile app published on Google Play with parent & child modes, family pairing code, tasks, allowance wallet, and rewards shop.',
      points: [
        'Published on Google Play with LGPD-compliant privacy policy',
        'Dedicated parent, kids, and teen interfaces (8 themes)',
        'Persisted state, multi-currency wallet, and Firebase sync',
      ],
      images: ['/projects/ninho-pai.png', '/projects/ninho-teen.png', '/projects/ninho-welcome.png'],
    },
    {
      id: 'encaixa',
      tag: 'fullstack',
      categoryLabel: { pt: 'WEB APP · ATS ENGINE', en: 'WEB APP · ATS ENGINE' },
      title: 'Encaixa — Job Radar & ATS Fit Engine',
      year: '2026',
      stack: 'React · TypeScript · Vite · Gupy · Sólides · GitHub API',
      lead: 'Web app aggregating remote job openings from multiple APIs, computing resume-to-job ATS fit scores, and generating tailored cover letters.',
      points: [
        'Live feeds & proxies (Gupy, Sólides, GitHub Issues, Remotive, Jobicy)',
        'Client-side ATS scoring engine, area/date/English filters',
        'Application tracker with WhatsApp digest and CSV export',
      ],
      images: ['/projects/encaixa-screen.png'],
    },
    {
      id: 'vtex-qa',
      tag: 'commerce',
      categoryLabel: { pt: 'VTEX IO · GRAPHQL', en: 'VTEX IO · GRAPHQL' },
      title: 'Product Q&A System & FastStore Customization',
      year: '2026 · Innovation Class',
      stack: 'React · TypeScript · Node.js · GraphQL · VTEX Master Data · SCSS',
      lead: 'End-to-end product Q&A linked to each SKU ID in VTEX Master Data, alongside modular storefront customization in VTEX FastStore.',
      points: [
        'GraphQL queries & mutations with Node.js resolvers',
        'Route-change state handling across SKU navigation',
        'Modular CMS sections and SCSS styling in FastStore',
      ],
      images: [],
    },
    {
      id: 'appsec-lab',
      tag: 'security',
      categoryLabel: { pt: 'CYBERSECURITY · APPSEC', en: 'CYBERSECURITY · APPSEC' },
      title: 'AppSec, Guard Clauses & HTTP Log Analysis',
      year: '2026 · Santander / DIO + Production',
      stack: 'AppSec · Guard Clauses · HTTP Logs · Networking/Ports · Auth · LGPD',
      lead: 'Hands-on application security practices across web & e-commerce: strict input validation, session/auth protection, HTTP log inspection, and LGPD privacy controls.',
      points: [
        'Cybersecurity Bootcamp completed (Santander / DIO · September/2026)',
        'Input validation with Guard Clauses and fault-tolerant exception handling (Pulso & Avanti)',
        'HTTP log investigation, auth loop fixes, and network/port fundamentals',
      ],
      images: [],
    },
    {
      id: 'lume',
      tag: 'app',
      categoryLabel: { pt: 'WEB APP · PWA', en: 'WEB APP · PWA' },
      title: 'Lume — Focus, Exam Mode & Productivity',
      year: '2026',
      stack: 'React · TypeScript · Vite · PWA',
      lead: 'Study & focus web app featuring screensaver timer, exam mode, sticky notes, hydration reminders, folders, calendar, and 3-language support.',
      points: [
        'Focus & break cycles with full-screen and exam modes',
        'Multilingual UI (PT, EN, ES) with 5 visual themes',
        'Local persistence and offline-ready PWA architecture',
      ],
      images: [
        '/projects/lume-focus.png',
        '/projects/lume-screen.png',
        '/projects/lume-timer.png',
        '/projects/lume-tasks.png',
        '/projects/lume-themes.png',
      ],
    },
  ],
};
