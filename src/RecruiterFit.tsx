import { useMemo, useState } from 'react';
import { PROFILE_LINKS, type Lang } from './i18n';

type RoleId = 'frontend' | 'vtex' | 'fullstack' | 'dados' | 'security' | 'suporte';

type RoleSpec = {
  id: RoleId;
  label: { pt: string; en: string };
  fit: number;
  headline: { pt: string; en: string };
  summary: { pt: string; en: string };
  proofs: { pt: string[]; en: string[] };
  keywords: string[];
  sampleJd: { pt: string; en: string };
};

const ROLES: RoleSpec[] = [
  {
    id: 'frontend',
    label: { pt: 'Front-end React / TS', en: 'Front-end React / TS' },
    fit: 96,
    headline: {
      pt: 'React, TypeScript, Figma e entrega contínua em produção',
      en: 'React, TypeScript, Figma & continuous production delivery',
    },
    summary: {
      pt: 'Atuação real com interfaces responsivas, componentes reutilizáveis, consumo de APIs REST/GraphQL, Git/PR/Code Review e app publicado na Google Play.',
      en: 'Production experience building responsive interfaces, reusable components, REST/GraphQL integrations, Git PRs/Code Review, and a published Google Play app.',
    },
    proofs: {
      pt: [
        'Avanti: PDPs, galerias, menus, buybox flutuante e responsividade fiel ao Figma.',
        'Pulso & Lume: aplicações web responsivas em produção (React, TypeScript, Vite/Vercel).',
        'Ninho: app React Native + TypeScript publicado em produção na Google Play.',
      ],
      en: [
        'Avanti: PDPs, galleries, menus, floating buybox, and pixel-faithful Figma UI.',
        'Pulso & Lume: responsive production web apps (React, TypeScript, Vite/Vercel).',
        'Ninho: React Native + TypeScript app published on Google Play.',
      ],
    },
    keywords: ['React', 'TypeScript', 'JavaScript ES6+', 'HTML5 / SCSS', 'Figma', 'REST / GraphQL', 'Git / PR'],
    sampleJd: {
      pt: 'Buscamos Desenvolvedora Front-end Júnior com React, TypeScript, HTML5, CSS/SCSS, integração com APIs REST, leitura de Figma e fluxo Git/GitHub com Code Review.',
      en: 'Looking for a Junior Front-end Developer with React, TypeScript, HTML5, CSS/SCSS, REST APIs, Figma handoff, and Git/GitHub code review.',
    },
  },
  {
    id: 'vtex',
    label: { pt: 'VTEX IO & E-commerce', en: 'VTEX IO & E-commerce' },
    fit: 98,
    headline: {
      pt: '10 meses em lojas reais VTEX IO + FastStore + Master Data',
      en: 'Real VTEX IO production experience + FastStore + Master Data',
    },
    summary: {
      pt: 'Experiência direta em 6 lojas de varejo (Recco, Carajás, Tatiana Loureiro, Afubra, Casas da Água e Elian), do PDP ao checkout e B2B.',
      en: 'Hands-on delivery across 6 live retail storefronts (Recco, Carajás, Tatiana Loureiro, Afubra, Casas da Água, Elian), from PDP to checkout.',
    },
    proofs: {
      pt: [
        'VTEX IO & Store Framework: PDP, minicarrinho, buybox flutuante e cálculo de parcelamento.',
        'Master Data & Message Center: fluxo B2B/atacado resiliente a falhas de disparo.',
        'VTEX FastStore & GraphQL: customização de storefront e Q&A vinculado a SKUs.',
      ],
      en: [
        'VTEX IO & Store Framework: PDP, minicart, floating buybox, and checkout installment simulation.',
        'Master Data & Message Center: fault-tolerant B2B lead capture flow.',
        'VTEX FastStore & GraphQL: storefront customization and SKU-linked Q&A.',
      ],
    },
    keywords: ['VTEX IO', 'Store Framework', 'VTEX FastStore', 'Master Data', 'Message Center', 'VTEX CLI', 'Checkout'],
    sampleJd: {
      pt: 'Vaga para Desenvolvedor(a) VTEX IO Júnior: atuação em Store Framework, React, TypeScript, Master Data, GraphQL, ajustes de PDP, minicart, checkout e VTEX CLI.',
      en: 'Junior VTEX IO Developer: Store Framework, React, TypeScript, Master Data, GraphQL, PDP, minicart, checkout, and VTEX CLI.',
    },
  },
  {
    id: 'fullstack',
    label: { pt: 'Full Stack / APIs', en: 'Full Stack / APIs' },
    fit: 91,
    headline: {
      pt: 'Front-end React + Back-end Node.js Serverless, GraphQL e Java em formação',
      en: 'React front-end + Node.js Serverless, GraphQL & Java in progress',
    },
    summary: {
      pt: 'Arquitetura serverless no ar (Pulso), resolvers GraphQL em Node.js, webhooks, Redis, SQL e formação Full Stack Java (Spring Boot, MySQL, JUnit) em conclusão.',
      en: 'Live serverless architecture (Pulso), Node.js GraphQL resolvers, webhooks, Redis, SQL, and Full Stack Java (Spring Boot, MySQL, JUnit) finishing.',
    },
    proofs: {
      pt: [
        'Pulso (pulso.ninho-br.com): funções serverless Node.js, Upstash Redis, Resend e Gemini API.',
        'Q&A VTEX: queries e mutations GraphQL com resolvers Node.js e persistência por SKU.',
        'Back-end Java (EBAC): Spring Boot, MySQL, JUnit e Mockito em fase de conclusão.',
      ],
      en: [
        'Pulso (pulso.ninho-br.com): Node.js serverless functions, Upstash Redis, Resend, and Gemini API.',
        'VTEX Q&A: GraphQL queries/mutations with Node.js resolvers.',
        'Java Back-end (EBAC): Spring Boot, MySQL, JUnit, and Mockito.',
      ],
    },
    keywords: ['Node.js', 'Serverless', 'REST & GraphQL', 'Upstash Redis', 'SQL / MySQL', 'Java / Spring Boot', 'Webhooks'],
    sampleJd: {
      pt: 'Desenvolvedora Full Stack Júnior para atuar com React, TypeScript, Node.js, APIs REST e GraphQL, bancos SQL, integrações serverless e Git.',
      en: 'Junior Full Stack Developer working with React, TypeScript, Node.js, REST & GraphQL APIs, SQL databases, serverless integrations, and Git.',
    },
  },
  {
    id: 'dados',
    label: { pt: 'Dados, BI & RPA', en: 'Data, BI & RPA' },
    fit: 89,
    headline: {
      pt: 'Python, SQL, Power BI, Excel Avançado e RPA em empresas grandes',
      en: 'Python, SQL, Power BI, Advanced Excel & RPA in enterprise teams',
    },
    summary: {
      pt: 'Histórico sólido em TIM, TV Globo e Ogui automatizando rotinas financeiras, coleta de métricas, conciliação e dashboards executivos.',
      en: 'Track record across TIM, TV Globo, and Ogui automating financial routines, data collection, reconciliations, and BI dashboards.',
    },
    proofs: {
      pt: [
        'TIM (Revenue Accounting): automação de rotinas e conciliação com Python e SQL.',
        'TV Globo (RPA & Dados): coleta automatizada de relatórios de audiência e redes sociais.',
        'Ogui: dashboards em Power BI e automação de planilhas em Excel (metodologia GRI).',
      ],
      en: [
        'TIM (Revenue Accounting): routine automation and financial reconciliation with Python & SQL.',
        'TV Globo (RPA & Data): automated social & audience reporting pipelines.',
        'Ogui: Power BI dashboards and Excel automation under GRI methodology.',
      ],
    },
    keywords: ['Python', 'SQL', 'Power BI', 'Excel Avançado', 'RPA', 'KPIs', 'Conciliação'],
    sampleJd: {
      pt: 'Analista de Dados / Automação Júnior: conhecimento em Python, SQL, Power BI, Excel avançado, RPA e construção de relatórios de indicadores operacionais.',
      en: 'Junior Data / Automation Analyst: Python, SQL, Power BI, advanced Excel, RPA, and operational KPI reporting.',
    },
  },
  {
    id: 'security',
    label: { pt: 'Cibersegurança & AppSec', en: 'Cybersecurity & AppSec' },
    fit: 90,
    headline: {
      pt: 'Segurança em Aplicações (AppSec), Validação de Dados, Redes e Logs HTTP',
      en: 'Application Security (AppSec), Input Validation, Networking & HTTP Logs',
    },
    summary: {
      pt: 'Formação prática no Bootcamp de Cibersegurança (Santander / DIO) somada à experiência real corrigindo fluxos de autenticação, validação com Guard Clauses e privacidade LGPD em produção.',
      en: 'Hands-on training via Santander/DIO Cybersecurity Bootcamp paired with real production fixes in authentication flows, Guard Clause input validation, and LGPD privacy.',
    },
    proofs: {
      pt: [
        'Santander / DIO: Bootcamp de Cibersegurança concluído (Setembro/2026).',
        'Avanti & Pulso: Guard Clauses, validação de entradas, tratamento seguro de exceções e investigação de logs HTTP (401/5xx).',
        'Ninho: controle por PIN, fluxo familiar autenticado e política de privacidade em conformidade com a LGPD.',
      ],
      en: [
        'Santander / DIO: Cybersecurity Bootcamp completed (September/2026).',
        'Avanti & Pulso: Guard Clauses, input validation, fault-tolerant exception handling, and HTTP log investigation (401/5xx).',
        'Ninho: PIN access control, authenticated family pairing, and LGPD privacy compliance.',
      ],
    },
    keywords: ['AppSec', 'Guard Clauses', 'Logs HTTP', 'Redes & Portas', 'Autenticação', 'IAM / Acessos', 'LGPD'],
    sampleJd: {
      pt: 'Estágio ou Júnior em Cibersegurança / AppSec / IAM: noções de segurança em aplicações web, validação de dados, análise de logs HTTP, redes/portas e controle de acessos.',
      en: 'Junior / Intern Cybersecurity / AppSec / IAM: web application security, input validation, HTTP log analysis, networking/ports, and access control.',
    },
  },
  {
    id: 'suporte',
    label: { pt: 'Sustentação, Suporte & Sec', en: 'Support, Ops & AppSec' },
    fit: 93,
    headline: {
      pt: 'Troubleshooting em produção, atendimento técnico e AppSec',
      en: 'Production troubleshooting, technical support & AppSec',
    },
    summary: {
      pt: 'Experiência combinada de sustentação técnica em e-commerce (Avanti), atendimento a clientes e KPIs (YetziCom) e Bootcamp de Cibersegurança.',
      en: 'Combined experience in e-commerce production support (Avanti), client operations & KPIs (YetziCom), and Cybersecurity Bootcamp.',
    },
    proofs: {
      pt: [
        'Avanti: investigação e resolução de incidentes de sessão, pedidos, estilos e layout.',
        'YetziCom: gestão de atendimento ao cliente, briefings técnicos e acompanhamento de KPIs.',
        'Santander / DIO: Bootcamp de Cibersegurança, Guard Clauses, AppSec e logs HTTP.',
      ],
      en: [
        'Avanti: production incident investigation (sessions, orders, UI bugs).',
        'YetziCom: client support management, technical briefs, and KPI tracking.',
        'Santander / DIO: Cybersecurity Bootcamp, Guard Clauses, AppSec, and HTTP logs.',
      ],
    },
    keywords: ['Sustentação', 'Troubleshooting', 'DevTools / Postman', 'Atendimento & SLA', 'AppSec', 'Logs HTTP', 'Guard Clauses'],
    sampleJd: {
      pt: 'Analista de Sustentação / Suporte Técnico Júnior: investigação de incidentes em produção, Postman, DevTools, análise de logs HTTP, atendimento e comunicação clara.',
      en: 'Junior Production Support Analyst: incident investigation, Postman, DevTools, HTTP log analysis, customer communication.',
    },
  },
];

type EvidenceRule = {
  label: string;
  patterns: RegExp;
  evidence: { pt: string; en: string };
};

const EVIDENCE_RULES: EvidenceRule[] = [
  { label: 'React / TypeScript', patterns: /\breact\b|typescript|\bts\b|front.?end|frontend/i, evidence: { pt: 'Avanti (VTEX IO), Ninho, Lume e Pulso', en: 'Avanti (VTEX IO), Ninho, Lume & Pulso' } },
  { label: 'VTEX IO / E-commerce', patterns: /vtex|e-commerce|ecommerce|store framework|faststore|pdp|checkout|minicart/i, evidence: { pt: '10 meses na Avanti em 6 lojas em produção', en: '10 months at Avanti across 6 live stores' } },
  { label: 'Node.js / APIs / GraphQL', patterns: /node|serverless|graphql|rest|\bapi\b|webhook|redis/i, evidence: { pt: 'Pulso em produção (Node + Redis) & Q&A GraphQL', en: 'Pulso live (Node + Redis) & GraphQL Q&A' } },
  { label: 'Python / SQL', patterns: /python|\bsql\b|mysql|postgresql|banco de dados/i, evidence: { pt: 'TIM (Revenue Accounting) + EBAC MySQL', en: 'TIM (Revenue Accounting) + EBAC MySQL' } },
  { label: 'Power BI / Excel / Dados', patterns: /power bi|excel|dados|analytics|\bbi\b|kpi|indicadores/i, evidence: { pt: 'Ogui (Power BI/Excel), TV Globo & YetziCom', en: 'Ogui (Power BI/Excel), TV Globo & YetziCom' } },
  { label: 'RPA / Automação', patterns: /\brpa\b|automa[cç][aã]o|scraping|relat[oó]rios/i, evidence: { pt: 'TV Globo (coleta RPA) e TIM (rotinas Python)', en: 'TV Globo (RPA pipelines) & TIM (Python)' } },
  { label: 'Java / Spring Boot', patterns: /\bjava\b|spring boot|junit|mockito/i, evidence: { pt: 'Formação Full Stack Java EBAC (em conclusão)', en: 'EBAC Full Stack Java Program (finishing)' } },
  { label: 'Sustentação / Suporte / Logs', patterns: /sustenta[cç][aã]o|suporte|troubleshooting|help.?desk|postman|devtools|logs/i, evidence: { pt: 'Avanti (incidentes em produção) & YetziCom', en: 'Avanti (production incidents) & YetziCom' } },
  { label: 'Cibersegurança / AppSec', patterns: /ciberseg|seguran[cç]a|appsec|owasp|iam|redes/i, evidence: { pt: 'Bootcamp Cibersegurança Santander/DIO', en: 'Santander/DIO Cybersecurity Bootcamp' } },
  { label: 'Git / Code Review', patterns: /\bgit\b|github|pull request|code review|pr\b/i, evidence: { pt: 'Fluxo completo de PR, review e homologação na Avanti', en: 'Full PR, review & QA release flow at Avanti' } },
  { label: 'Figma / Responsivo / CSS', patterns: /figma|sass|scss|css|html|responsiv/i, evidence: { pt: 'Interfaces fiéis ao Figma desktop e mobile na Avanti', en: 'Pixel-faithful desktop & mobile UI at Avanti' } },
  { label: 'React Native / Mobile', patterns: /react native|expo|mobile|play store/i, evidence: { pt: 'App Ninho publicado na Google Play', en: 'Ninho app published on Google Play' } },
];

export function RecruiterFit({ lang }: { lang: Lang }) {
  const pt = lang === 'pt';
  const [roleId, setRoleId] = useState<RoleId>('frontend');
  const [jdText, setJdText] = useState('');
  const [copiedPitch, setCopiedPitch] = useState(false);

  const role = ROLES.find((item) => item.id === roleId) || ROLES[0];

  const analysis = useMemo(() => {
    const source = jdText.trim();
    if (!source) return null;
    const hits = EVIDENCE_RULES.filter((rule) => rule.patterns.test(source));
    const score = Math.min(98, Math.max(42, 46 + hits.length * 11));
    return { score, hits };
  }, [jdText]);

  const activePitch = useMemo(() => {
    const proofs = role.proofs[lang].map((line) => `• ${line}`).join('\n');
    if (pt) {
      return `Olá! Sobre a vaga de ${role.label.pt}: tenho experiência prática em produção e posso contribuir desde a primeira semana:\n${proofs}\n\nPortfólio: ${window.location.href}\nLinkedIn: ${PROFILE_LINKS.linkedin}`;
    }
    return `Hi! Regarding your ${role.label.en} opening, here is my relevant production background:\n${proofs}\n\nPortfolio: ${window.location.href}\nLinkedIn: ${PROFILE_LINKS.linkedin}`;
  }, [role, lang, pt]);

  async function copyPitch() {
    await navigator.clipboard.writeText(activePitch);
    setCopiedPitch(true);
    window.setTimeout(() => setCopiedPitch(false), 1800);
  }

  return (
    <section id="servicos" className="fit-section">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="kicker">01 / {pt ? 'MODO RECRUTADOR · FIT INTERATIVO' : 'RECRUITER MODE · INTERACTIVE FIT'}</p>
            <h2>{pt ? 'Escolha a vaga e veja as provas.' : 'Pick a role and inspect the proof.'}</h2>
          </div>
          <p>
            {pt
              ? 'Filtre meu currículo pela área da sua equipe ou cole a descrição da vaga para checar aderência instantânea.'
              : 'Filter my background by your team’s role or paste a job description to verify fit in real time.'}
          </p>
        </div>

        <div className="role-lens" role="tablist" aria-label={pt ? 'Áreas de atuação' : 'Role lenses'}>
          {ROLES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={roleId === item.id}
              className={roleId === item.id ? 'on' : ''}
              onClick={() => setRoleId(item.id)}
            >
              <span>{item.label[lang]}</span>
              <b>{item.fit}%</b>
            </button>
          ))}
        </div>

        <div className="fit-grid">
          <article className="fit-card">
            <div className="fit-card-top">
              <div>
                <span className="kicker">{role.label[lang]}</span>
                <h3>{role.headline[lang]}</h3>
              </div>
              <div className="fit-meter" aria-label={`${role.fit}%`}>
                <strong>{role.fit}%</strong>
                <small>{pt ? 'ADERÊNCIA' : 'ROLE FIT'}</small>
              </div>
            </div>
            <p className="fit-summary">{role.summary[lang]}</p>
            <ul className="fit-proof-list">
              {role.proofs[lang].map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="chips fit-chips">
              {role.keywords.map((kw) => (
                <span key={kw}>{kw}</span>
              ))}
            </div>
            <div className="fit-actions">
              <button type="button" className="btn primary" onClick={copyPitch}>
                {copiedPitch
                  ? pt
                    ? 'Pitch copiado ✓'
                    : 'Pitch copied ✓'
                  : pt
                    ? 'Copiar pitch desta área'
                    : 'Copy role pitch'}
              </button>
              <a
                className="btn ghost"
                href={`https://wa.me/5521965517422?text=${encodeURIComponent(activePitch)}`}
                target="_blank"
                rel="noreferrer"
              >
                {pt ? 'Chamar no WhatsApp ↗' : 'WhatsApp ↗'}
              </a>
              <button
                type="button"
                className="btn ghost"
                onClick={() => setJdText(role.sampleJd[lang])}
              >
                {pt ? 'Testar vaga exemplo ↓' : 'Load sample JD ↓'}
              </button>
            </div>
          </article>

          <div className="jd-matcher">
            <div className="console-top">
              <span>ATS / LIVE JD MATCHER</span>
              <span>{pt ? 'SEM IA EXTERNA · TEMPO REAL' : 'INSTANT CLIENT ENGINE'}</span>
            </div>
            <div className="jd-body">
              <label htmlFor="jd-input">
                {pt
                  ? 'Recrutador(a), cole os requisitos da vaga aqui:'
                  : 'Recruiter, paste the job requirements here:'}
              </label>
              <textarea
                id="jd-input"
                rows={4}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder={
                  pt
                    ? 'Ex: React, TypeScript, VTEX IO, Node.js, Python, SQL, Power BI, Git...'
                    : 'e.g. React, TypeScript, VTEX IO, Node.js, Python, SQL, Power BI, Git...'
                }
              />
              {analysis ? (
                <div className="jd-result" aria-live="polite">
                  <div className="jd-score-row">
                    <span>{pt ? 'Aderência estimada ao currículo:' : 'Estimated resume match:'}</span>
                    <strong>{analysis.score}%</strong>
                  </div>
                  <div className="jd-bar">
                    <i style={{ width: `${analysis.score}%` }} />
                  </div>
                  {analysis.hits.length > 0 ? (
                    <ul className="jd-hits">
                      {analysis.hits.map((hit) => (
                        <li key={hit.label}>
                          <b>{hit.label}</b>
                          <span>{hit.evidence[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="jd-empty">
                      {pt
                        ? 'Cole palavras-chave técnicas (React, VTEX, Python, SQL, Power BI, Node, Suporte) para mapear as provas exatas.'
                        : 'Paste technical keywords (React, VTEX, Python, SQL, Power BI, Node, Support) to map exact proof.'}
                    </p>
                  )}
                </div>
              ) : (
                <p className="jd-placeholder">
                  {pt
                    ? 'Clique em "Testar vaga exemplo" ou cole a descrição da sua vaga para cruzar requisitos com entregas reais (Avanti, Pulso, Ninho, TIM, TV Globo e Ogui).'
                    : 'Click "Load sample JD" or paste your job description to cross-check requirements against real deliveries.'}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
