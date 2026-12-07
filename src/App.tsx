import { useEffect, useMemo, useState, type PointerEvent } from 'react';

import { CommandPalette } from './CommandPalette';
import { FX, ScrambleTitle } from './FX';
import { copy, PROFILE_LINKS, projects, type Lang, type ProjectCategory } from './i18n';
import { Studio } from './Studio';
import { ProjectMedia } from './ProjectMedia';
import { RecruiterFit } from './RecruiterFit';
import { VtexShowcase } from './VtexShowcase';

const SKILLS = [
  'VTEX IO',
  'React',
  'TypeScript',
  'Node.js',
  'GraphQL',
  'Python',
  'SQL',
  'Cibersegurança',
  'AppSec',
  'Power BI',
  'RPA',
];

function tilt(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
  el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
}

function untilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--rx', '0deg');
  event.currentTarget.style.setProperty('--ry', '0deg');
}

export function App() {
  const [lang, setLang] = useState<Lang>('pt');
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [search, setSearch] = useState('');
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState('');
  const [cmd, setCmd] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const pt = lang === 'pt';
  const t = copy[lang];

  const list = useMemo(
    () =>
      projects[lang].filter(
        (item) =>
          (filter === 'all' || item.tag === filter) &&
          `${item.title} ${item.stack} ${item.lead}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()),
      ),
    [lang, filter, search],
  );

  useEffect(() => {
    document.documentElement.lang = pt ? 'pt-BR' : 'en';
  }, [pt]);

  useEffect(() => {
    const ids = ['ecommerce', 'servicos', 'experiencia', 'projetos', 'stack', 'contato'] as const;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);

      if (window.scrollY < 260) {
        setActive('');
        return;
      }
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 240) {
          current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCmd((value) => !value);
      }
      if (event.key === 'Escape') setCmd(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  async function copyMail() {
    await navigator.clipboard.writeText(PROFILE_LINKS.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const navIds = ['ecommerce', 'servicos', 'experiencia', 'projetos', 'stack', 'contato'] as const;

  const careerTimeline = pt
    ? [
        {
          org: 'Avanti',
          role: 'Estagiária de Desenvolvimento e Sustentação de E-commerce',
          period: 'Dez/2025 – Set/2026',
          detail: 'PDPs, buybox flutuante, parcelamento via API do checkout, fluxo B2B no Master Data & Message Center, Site Editor e sustentação em produção.',
          tags: ['VTEX IO', 'React', 'TypeScript', 'Master Data'],
        },
        {
          org: 'Cibersegurança (Santander / DIO)',
          role: 'Bootcamp Cibersegurança & Práticas AppSec',
          period: 'Concluído · Set/2026',
          detail: 'Segurança de aplicações (AppSec), validação de entradas com Guard Clauses, noções de redes/portas e análise de logs HTTP.',
          tags: ['Cibersegurança', 'AppSec', 'Logs HTTP', 'Redes'],
        },
        {
          org: 'Pulso (Em Produção)',
          role: 'Desenvolvedora Full Stack & Arquitetura Serverless',
          period: 'Out/2026 – Atual',
          detail: 'Plataforma multilíngue (PT/EN/ES) com newsletter automatizada, double opt-in, Node.js serverless, Upstash Redis, Resend e Gemini API.',
          tags: ['Node.js', 'Serverless', 'Redis', 'Gemini API'],
        },
        {
          org: 'Ogui',
          role: 'Estagiária de Divulgações e Soluções',
          period: 'Jul/2024 – Out/2025',
          detail: 'Automação de planilhas em Excel e desenvolvimento de dashboards no Power BI para dados operacionais e relatórios GRI.',
          tags: ['Power BI', 'Excel Avançado', 'Indicadores'],
        },
        {
          org: 'TV Globo',
          role: 'Relatórios de Audiência (RPA) & Análise de Redes Sociais',
          period: 'Set/2022 – Dez/2024',
          detail: 'Coleta automatizada (RPA) de desempenho de conteúdo (Estrela da Casa) e métricas para Multishow, Canal Off e Bis.',
          tags: ['RPA', 'Análise de Dados', 'Automação'],
        },
        {
          org: 'TIM',
          role: 'Estagiária em Revenue Accounting',
          period: 'Dez/2023 – Jun/2024',
          detail: 'Automação de rotinas e conciliação financeira de receitas pré-pagas utilizando Python e SQL.',
          tags: ['Python', 'SQL', 'Regras de Negócio'],
        },
        {
          org: 'YetziCom',
          role: 'Atendimento e Insights Analyst',
          period: 'Nov/2020 – Abr/2023',
          detail: 'Gestão de atendimento ao cliente, estruturação de briefings técnicos e acompanhamento de KPIs de campanhas.',
          tags: ['Atendimento', 'KPIs', 'Insights'],
        },
      ]
    : [
        {
          org: 'Avanti',
          role: 'E-commerce Development & Support Intern',
          period: 'Dec/2025 – Sep/2026',
          detail: 'PDPs, floating buybox, checkout installment API, fault-tolerant B2B Master Data & Message Center flow, and production support.',
          tags: ['VTEX IO', 'React', 'TypeScript', 'Master Data'],
        },
        {
          org: 'Cybersecurity (Santander / DIO)',
          role: 'Cybersecurity Bootcamp & AppSec Practices',
          period: 'Completed · Sep/2026',
          detail: 'Application security (AppSec), input validation with Guard Clauses, networking/port fundamentals, and HTTP log analysis.',
          tags: ['Cybersecurity', 'AppSec', 'HTTP Logs', 'Networking'],
        },
        {
          org: 'Pulso (Live Product)',
          role: 'Full Stack Developer & Serverless Architecture',
          period: 'Oct/2026 – Present',
          detail: 'Multilingual platform (PT/EN/ES) with automated newsletter, double opt-in, Node.js serverless, Upstash Redis, Resend, and Gemini API.',
          tags: ['Node.js', 'Serverless', 'Redis', 'Gemini API'],
        },
        {
          org: 'Ogui',
          role: 'Solutions & Reporting Intern',
          period: 'Jul/2024 – Oct/2025',
          detail: 'Excel workflow automation and Power BI dashboards for operational metrics and GRI sustainability reporting.',
          tags: ['Power BI', 'Advanced Excel', 'KPIs'],
        },
        {
          org: 'TV Globo',
          role: 'Audience Reporting (RPA) & Social Analytics',
          period: 'Sep/2022 – Dec/2024',
          detail: 'Automated RPA data collection and performance reporting across Multishow, Canal Off, Bis, and Estrela da Casa.',
          tags: ['RPA', 'Data Analytics', 'Automation'],
        },
        {
          org: 'TIM',
          role: 'Revenue Accounting Intern',
          period: 'Dec/2023 – Jun/2024',
          detail: 'Financial routine automation and prepaid revenue reconciliation using Python and SQL.',
          tags: ['Python', 'SQL', 'Reconciliation'],
        },
        {
          org: 'YetziCom',
          role: 'Client Support & Insights Analyst',
          period: 'Nov/2020 – Apr/2023',
          detail: 'Client communication, technical briefs, and campaign KPI monitoring.',
          tags: ['Client Support', 'KPIs', 'Insights'],
        },
      ];

  return (
    <>
      <FX />
      <div className="scroll-rail" aria-hidden="true">
        <i style={{ width: `${scrollPct}%` }} />
      </div>
      <a className="skip" href="#conteudo">
        {t.skip}
      </a>
      <header className="nav">
        <a className="brand" href="#topo">
          AV<span>_</span>
        </a>
        <nav className={`nav-links ${menu ? 'open' : ''}`} aria-label="principal">
          {t.nav.map((label, index) => (
            <a
              key={navIds[index]}
              className={active === navIds[index] ? 'on' : ''}
              href={`#${navIds[index]}`}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <button className="lang" type="button" onClick={() => setCmd(true)}>
            {t.cmdHint}
          </button>
          <button className="lang" type="button" onClick={() => setLang(pt ? 'en' : 'pt')} aria-label="Idioma">
            {pt ? 'PT' : 'EN'}
          </button>
          <button className="menu-btn" type="button" onClick={() => setMenu((value) => !value)} aria-label="Menu">
            {menu ? '✕' : '☰'}
          </button>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero wrap" id="topo">
          <div className="hero-copy">
            <p className="badge">
              <i /> {t.open}
            </p>
            <p className="kicker">{t.heroKicker}</p>
            <ScrambleTitle text={t.heroTitle} />
            <p className="lead">{t.heroLead}</p>
            <div className="actions">
              <a className="btn primary" href="#ecommerce">
                {pt ? 'Explorar Raio-X VTEX ↗' : 'Explore VTEX X-Ray ↗'}
              </a>
              <a className="btn ghost" href="#servicos">
                {pt ? 'Testar Fit da Vaga' : 'Test Role Fit'}
              </a>
            </div>
            <div className="hero-quick-links" aria-label={pt ? 'Links diretos' : 'Direct links'}>
              <a href="./curriculo-ana-carolina.html" target="_blank" rel="noreferrer">
                {pt ? 'Currículo' : 'Resume'} ↗
              </a>
              <a href={PROFILE_LINKS.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={PROFILE_LINKS.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={PROFILE_LINKS.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp ↗
              </a>
            </div>
            <div className="portfolio-proof">
              <span>
                01 · {pt ? 'E-COMMERCE' : 'E-COMMERCE'}
                <strong>Avanti · 6 lojas VTEX IO</strong>
              </span>
              <span>
                02 · {pt ? 'NO AR' : 'LIVE PRODUCTS'}
                <strong>Pulso &amp; Ninho (Play Store)</strong>
              </span>
              <span>
                03 · {pt ? 'DADOS & CIBERSEGURANÇA' : 'DATA & CYBERSECURITY'}
                <strong>Python, BI · AppSec (DIO)</strong>
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbital" aria-label={pt ? 'Explore os universos do portfólio' : 'Explore portfolio worlds'}>
              <div className="orbit-ring ring-one" />
              <div className="orbit-ring ring-two" />
              <div className="orbit-ring ring-three" />
              <div className="orb-core">
                <span>AV</span>
                <small>VTEX · FULL STACK</small>
              </div>
              {(['vtex', 'fit', 'projects'] as const).map((id, i) => (
                <a
                  key={id}
                  className={`orbit-node node-${i}`}
                  href={id === 'vtex' ? '#ecommerce' : id === 'fit' ? '#servicos' : '#projetos'}
                >
                  <span>0{i + 1} ↗</span>
                  {id === 'vtex' ? 'RAIO-X VTEX' : id === 'fit' ? (pt ? 'FIT VAGA' : 'ROLE FIT') : pt ? 'PROJETOS' : 'PROJECTS'}
                </a>
              ))}
              <p className="orbit-caption">{pt ? 'ESCOLHA UMA ÁREA PARA EXPLORAR' : 'CHOOSE AN AREA TO EXPLORE'}</p>
            </div>
            <div className="orbs" aria-hidden>
              {SKILLS.slice(0, 8).map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden>
          <div>
            {Array.from({ length: 2 }).map((_, loop) => (
              <p key={loop}>
                {[
                  'VTEX IO',
                  'Store Framework',
                  'FastStore',
                  'Master Data',
                  'Message Center',
                  'Checkout API',
                  'React',
                  'TypeScript',
                  'Node.js',
                  'GraphQL',
                  'Python',
                  'SQL',
                  'Power BI',
                  'RPA',
                  'Cibersegurança',
                  'AppSec',
                ].map((item) => (
                  <span key={`${loop}-${item}`}>{item}</span>
                ))}
              </p>
            ))}
          </div>
        </div>

        <div id="ecommerce">
          <VtexShowcase lang={lang} />
        </div>

        <RecruiterFit lang={lang} />

        <section id="experiencia" className="experience-section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="kicker">03 / {pt ? 'TRAJETÓRIA & IMPACTO' : 'TRACK RECORD & IMPACT'}</p>
                <h2>{pt ? 'Do e-commerce em produção à automação com dados.' : 'From live e-commerce to data automation.'}</h2>
              </div>
              <p>
                {pt
                  ? 'Pronta para entrar no fluxo do time desde a primeira semana em front-end, VTEX, full stack, dados ou sustentação.'
                  : 'Ready to contribute from week one across front-end, VTEX, full stack, data, or production support.'}
              </p>
            </div>

            <div className="hire-grid">
              {t.services.map((item, idx) => (
                <article key={item.t} className="hire-card tilt" onPointerMove={tilt} onPointerLeave={untilt}>
                  <span className="kicker">0{idx + 1}</span>
                  <h3>{item.t}</h3>
                  <p>{item.d}</p>
                </article>
              ))}
            </div>

            <div className="career-grid">
              {careerTimeline.map((item) => (
                <article className="career-card" key={item.org}>
                  <div className="career-top">
                    <strong>{item.org}</strong>
                    <span>{item.period}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p>{item.detail}</p>
                  <div className="career-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projetos">
          <div className="wrap">
            <p className="kicker">04 / {t.projectsTitle}</p>
            <h2>{t.projectsSub}</h2>
            <div className="filters">
              {(
                [
                  ['all', t.filterAll],
                  ['fullstack', t.filterFullstack],
                  ['commerce', t.filterCommerce],
                  ['security', t.filterSecurity],
                  ['app', t.filterApp],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  className={filter === id ? 'on' : ''}
                  type="button"
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="project-search">
              <label htmlFor="project-search">
                {pt ? 'Explore por nome ou tecnologia' : 'Explore by name or technology'}
              </label>
              <input
                id="project-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="React, Node.js, Pulso, VTEX, Ninho…"
              />
              <span role="status">
                {list.length} {pt ? (list.length === 1 ? 'projeto' : 'projetos') : list.length === 1 ? 'project' : 'projects'}
              </span>
            </div>
            {list.length === 0 && (
              <p>
                {pt
                  ? 'Nenhum projeto encontrado. Tente outro termo ou categoria.'
                  : 'No projects found. Try another search or category.'}
              </p>
            )}
            <div className="grid">
              {list.map((project) => (
                <article
                  key={project.id}
                  className={`card tilt ${project.id === 'pulso' || project.id === 'ninho' ? 'featured' : ''}`}
                  onPointerMove={tilt}
                  onPointerLeave={untilt}
                >
                  <ProjectMedia id={project.id} title={project.title} images={project.images} lang={lang} />
                  <div className="card-body">
                    <span className="category-label">{project.categoryLabel[lang]}</span>
                    <div className="meta">
                      {project.year} · {project.stack}
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.lead}</p>
                    <ul>
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="project-actions">
                      {project.images.length > 0 && (
                        <button
                          type="button"
                          className="project-demo"
                          onClick={() => {
                            const media = document.querySelector(`.media-${project.id} .media-preview`) as HTMLButtonElement | null;
                            media?.click();
                          }}
                        >
                          {pt ? 'Explorar telas ↗' : 'Explore screens ↗'}
                        </button>
                      )}
                      {project.liveUrl && (
                        <a className="store-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                          {project.liveLabel || (pt ? 'Abrir projeto ↗' : 'Open live ↗')}
                        </a>
                      )}
                      {project.id === 'vtex-qa' && (
                        <a href="#ecommerce">{pt ? 'Testar no Raio-X VTEX ↗' : 'Test in VTEX X-Ray ↗'}</a>
                      )}
                      {project.id === 'ninho' && (
                        <>
                          <a href="#studio">{pt ? 'Ver estúdio interativo ↗' : 'Interactive studio ↗'}</a>
                          <a className="store-link" href={PROFILE_LINKS.playStore} target="_blank" rel="noreferrer">
                            Google Play ↗
                          </a>
                          <a href={PROFILE_LINKS.ninhoPrivacy} target="_blank" rel="noreferrer">
                            {pt ? 'Site do Ninho ↗' : 'Ninho site ↗'}
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stack">
          <div className="wrap">
            <p className="kicker">05 / {t.stackTitle}</p>
            <h2>{t.stackSub}</h2>
            <div className="stack-matrix">
              {t.stackGroups.map((group) => (
                <div className="stack-col" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="chips">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Studio lang={lang} />

        <section id="contato">
          <div className="wrap">
            <p className="kicker">06 / {t.contactTitle}</p>
            <h2>{t.contactSub}</h2>
            <div className="contact-box">
              <a className="btn primary" href={PROFILE_LINKS.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp · (21) 96551-7422 ↗
              </a>
              <a className="btn ghost" href={PROFILE_LINKS.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a className="btn ghost" href={PROFILE_LINKS.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a className="btn ghost" href="./curriculo-ana-carolina.html" target="_blank" rel="noreferrer">
                {pt ? 'Abrir Currículo ↗' : 'Open Resume ↗'}
              </a>
              <a className="btn ghost" href={`mailto:${PROFILE_LINKS.email}?subject=Oportunidade%20-%20Ana%20Carolina%20Verna`}>
                {PROFILE_LINKS.email}
              </a>
              <button className="btn ghost" type="button" onClick={copyMail}>
                {t.copyMail}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">{t.footer}</div>
      </footer>
      {copied ? <div className="toast">{t.copied}</div> : null}
      <CommandPalette
        lang={lang}
        open={cmd}
        title={t.cmdTitle}
        empty={t.cmdEmpty}
        onClose={() => setCmd(false)}
        onLang={() => setLang(pt ? 'en' : 'pt')}
      />
    </>
  );
}
