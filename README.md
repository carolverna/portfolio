<div align="center">

# Ana Carolina Verna · Portfólio Interativo

**Desenvolvedora Full Stack Júnior · React, TypeScript & VTEX IO · Dados, RPA & Cibersegurança (AppSec)**

[![Acessar Portfólio](https://img.shields.io/badge/Portf%C3%B3lio_ao_Vivo-pulso.ninho--br.com%2Fportfolio-a855f7?style=for-the-badge&logo=vercel&logoColor=white)](https://pulso.ninho-br.com/portfolio/)
[![Currículo HTML/PDF](https://img.shields.io/badge/Curr%C3%ADculo-Abrir_HTML_%2F_PDF-181826?style=for-the-badge&logo=readthedocs&logoColor=c084fc)](https://pulso.ninho-br.com/portfolio/curriculo-ana-carolina.html)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ana_Carolina_Verna-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ana-carolina-verna-687a57188/)

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![VTEX IO](https://img.shields.io/badge/VTEX_IO_%26_FastStore-Arquitetura-F71963?style=flat-square)
![AppSec](https://img.shields.io/badge/Ciberseguran%C3%A7a-AppSec_%26_LGPD-c084fc?style=flat-square)

<br />

<img src="./docs/01-hero.png" alt="Tela inicial do portfólio de Ana Carolina Verna" width="100%" />

</div>

---

## Sobre o projeto

Este portfólio foi projetado como um **produto interativo bilíngue (PT / EN)** para facilitar a avaliação técnica de recrutadores e lideranças de engenharia — substituindo listas estáticas por **provas executáveis e inspecionáveis**:

- **Raio-X VTEX IO & FastStore (12 módulos interativos)**: inspeção prática de Store Framework, Site Editor, Checkout Simulation API, Master Data v1/v2, Message Center, Node Services (`@vtex/api`), GraphQL, Intelligent Search, Pixel Apps, Admin Apps, OMS Orders Feed v3 e VTEX CLI (`workspace` / `manifest.json`), além do histórico de contribuições via GitHub da Avanti em **6 lojas em produção**.
- **Modo Recrutador (Fit da Vaga & Live JD Matcher)**: seletor por perfil de vaga (*Front-end React/TS*, *VTEX IO*, *Full Stack/APIs*, *Dados/BI/RPA*, *Cibersegurança & AppSec* e *Sustentação*) + analisador instantâneo no navegador para cruzar os requisitos de qualquer vaga com entregas reais.
- **Projetos em Produção**:
  - **Pulso** (`https://pulso.ninho-br.com`) — plataforma multilíngue & newsletter serverless (Node.js, Upstash Redis, Resend, Gemini API, Vercel).
  - **Ninho** — aplicativo de rotina familiar publicado na **Google Play** (React Native, TypeScript, Firebase/Supabase).
  - **Encaixa** — radar automatizado de vagas com matching por perfil.
  - **AppSec Lab** — práticas de segurança de aplicações (Guard Clauses, análise de logs HTTP `401/403/5xx`, redes/portas e conformidade LGPD).
  - **Lume** — web app PWA para foco e produtividade.
- **Paleta & UX**: Dark Electric Violet & Crystal Lilac, tipografia `Syne` + `Plus Jakarta Sans` + `JetBrains Mono`, fundo com partículas sutis em Canvas e **Command Palette (`Ctrl + K`)**.

---

## Capturas de tela

### 1. Raio-X VTEX IO & FastStore (12 módulos técnicos)
<img src="./docs/02-vtex-io.png" alt="Raio-X VTEX IO e FastStore no portfólio" width="100%" />

### 2. Fit da Vaga & Live JD Matcher (incluindo Cibersegurança / AppSec)
<img src="./docs/03-fit-vaga.png" alt="Seção Fit da Vaga com Live JD Matcher" width="100%" />

### 3. Projetos em Produção (Pulso, Ninho, Encaixa, AppSec & Lume)
<img src="./docs/04-projetos.png" alt="Galeria de projetos em produção" width="100%" />

---

## Arquitetura do código

```text
portfolio/
├── docs/                        # Capturas reais em alta resolução para documentação
├── public/
│   ├── projects/                # Imagens, SVGs e vídeo de demonstração dos projetos
│   ├── curriculo-ana-carolina.html  # Currículo HTML pronto para impressão/PDF
│   └── favicon.png
├── src/
│   ├── App.tsx                  # Estrutura principal, navegação, scroll-spy e seções
│   ├── VtexShowcase.tsx         # 12 módulos interativos da arquitetura VTEX IO & FastStore
│   ├── RecruiterFit.tsx         # Match por área (6 perfis) + Live JD Matcher local
│   ├── ProjectMedia.tsx         # Galeria interativa e previews conceituais (Pulso, VTEX, AppSec)
│   ├── CommandPalette.tsx       # Navegação rápida via Ctrl+K
│   ├── FX.tsx                   # Fundo interativo em Canvas e micro-animações
│   ├── Studio.tsx               # Controles visuais / ateliê
│   ├── i18n.ts                  # Conteúdo bilíngue PT / EN e catálogo de projetos
│   └── styles.css               # Design system Dark Electric Violet & Crystal Lilac
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts               # Base relativa ('./') compatível com subcaminhos e subdomínios
```

---

## Como executar localmente

```bash
# 1. Clonar o repositório
git clone https://github.com/carolverna/portfolio.git
cd portfolio

# 2. Instalar dependências
npm install

# 3. Rodar servidor de desenvolvimento
npm run dev

# 4. Gerar build de produção (tsc --noEmit && vite build)
npm run build
```

---

## Nota sobre trabalhos em clientes (Avanti)

Os links para lojas VTEX IO atendidas via contribuições no GitHub da Avanti (`Afubra`, `Recco`, `Tatiana Loureiro`, `Carajás`, `Casas da Água`, `Elian`) direcionam para os sites públicos em produção. Os módulos no Raio-X ilustram padrões arquiteturais documentados da plataforma VTEX, sem expor código proprietário ou dados privados de clientes.

---

<div align="center">
Desenvolvido por <a href="https://www.linkedin.com/in/ana-carolina-verna-687a57188/">Ana Carolina Verna</a> · <a href="https://pulso.ninho-br.com/portfolio/">pulso.ninho-br.com/portfolio</a>
</div>
