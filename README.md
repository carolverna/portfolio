<div align="center">

# Ana Carolina Verna · Portfólio Interativo

**Desenvolvedora Full Stack Júnior · React, TypeScript & VTEX IO · Dados, RPA & Cibersegurança (AppSec)**

<a href="https://pulso.ninho-br.com/portfolio/"><img src="./docs/badges/portfolio.svg" alt="Portfólio ao Vivo" /></a>
<a href="https://pulso.ninho-br.com/portfolio/curriculo-ana-carolina.html"><img src="./docs/badges/curriculo.svg" alt="Currículo HTML e PDF" /></a>
<a href="https://www.linkedin.com/in/ana-carolina-verna-687a57188/"><img src="./docs/badges/linkedin.svg" alt="LinkedIn Ana Carolina Verna" /></a>

<img src="./docs/badges/react.svg" alt="React 19" />
<img src="./docs/badges/typescript.svg" alt="TypeScript 5" />
<img src="./docs/badges/vite.svg" alt="Vite 7" />
<img src="./docs/badges/vtex.svg" alt="VTEX IO e FastStore" />
<img src="./docs/badges/appsec.svg" alt="AppSec Cibersegurança e LGPD" />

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

## Licença e Direitos Autorais

`© 2026 Ana Carolina Verna. Todos os direitos reservados.`

O código-fonte e os ativos deste repositório estão disponíveis publicamente para **leitura, execução local e avaliação técnica por recrutadores e empresas**. Não é permitida a cópia, redistribuição ou republicação como obra própria sem autorização prévia por escrito. Consulte o arquivo [LICENSE](./LICENSE) para os termos completos.

---

<div align="center">
Desenvolvido por <a href="https://www.linkedin.com/in/ana-carolina-verna-687a57188/">Ana Carolina Verna</a> · <a href="https://pulso.ninho-br.com/portfolio/">pulso.ninho-br.com/portfolio</a>
</div>
