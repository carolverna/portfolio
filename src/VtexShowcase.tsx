import { useState } from 'react';
import type { Lang } from './i18n';

type ModuleCategory = 'all' | 'storefront' | 'checkout' | 'backend' | 'support';

type ModuleId =
  | 'pdp-buybox'
  | 'b2b-masterdata'
  | 'frete-checkout'
  | 'tabloide-campanha'
  | 'menu-catalogo'
  | 'intelligent-search'
  | 'qa-graphql'
  | 'pixel-app'
  | 'admin-app'
  | 'oms-pricing'
  | 'auth-troubleshooting'
  | 'vtex-cli-orcamento';

type ModuleMeta = {
  id: ModuleId;
  category: Exclude<ModuleCategory, 'all'>;
  num: string;
  zone: string;
  client: string;
  title: { pt: string; en: string };
  stack: string;
  summary: { pt: string; en: string };
  impact: { pt: string; en: string };
  code: string;
};

const MODULES: ModuleMeta[] = [
  {
    id: 'pdp-buybox',
    category: 'storefront',
    num: '01',
    zone: 'PDP · BUYBOX & SIMULATION API',
    client: 'Recco · Avanti',
    title: {
      pt: 'Buybox flutuante, alerta de SKU e Simulation API',
      en: 'Floating buybox, SKU stock alert & Simulation API',
    },
    stack: 'VTEX IO · React · TypeScript · Checkout Simulation API',
    summary: {
      pt: 'Buybox flutuante na PDP, seletores de variação com alerta de estoque por SKU e cálculo de frete/parcelamento via POST /api/checkout/pub/orderForms/simulation sem criar carrinho persistente.',
      en: 'Floating PDP buybox, SKU variant selectors with stock alerts, and live shipping/installments via POST /api/checkout/pub/orderForms/simulation without creating a persistent cart.',
    },
    impact: {
      pt: 'Mantém o CTA de compra sempre visível e consulta SLAs (logisticsInfo) e paymentData.installmentOptions em tempo real.',
      en: 'Keeps the buy CTA visible on scroll and evaluates live SLAs (logisticsInfo) and paymentData.installmentOptions.',
    },
    code: `// POST /api/checkout/pub/orderForms/simulation
const sim = await fetch("/api/checkout/pub/orderForms/simulation", {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: JSON.stringify({
    items: [{ id: skuId, quantity: 1, seller: "1" }],
    country: "BRA",
    postalCode
  })
}).then(r => r.json());
// Retorno: shippingData.logisticsInfo[0].slas + paymentData.installmentOptions`,
  },
  {
    id: 'b2b-masterdata',
    category: 'checkout',
    num: '02',
    zone: 'MASTER DATA & MESSAGE CENTER',
    client: 'Avanti · Produção',
    title: {
      pt: 'Cadastro B2B resiliente (Master Data + Message Center)',
      en: 'Fault-tolerant B2B flow (Master Data + Message Center)',
    },
    stack: '@vtex/api MasterData · IOClients · Message Center',
    summary: {
      pt: 'Fluxo de cadastro B2B/atacado salvando primeiro o documento no Master Data e disparando e-mail pelo Message Center em bloco try/catch isolado.',
      en: 'Wholesale B2B registration saving the document to Master Data first and dispatching Message Center notifications inside an isolated try/catch block.',
    },
    impact: {
      pt: 'Preserva 100% dos leads B2B no Master Data mesmo diante de falhas ou timeouts no envio transacional.',
      en: 'Preserves 100% of B2B leads in Master Data even if transactional email delivery fails.',
    },
    code: `// node/clients/md.ts (IOClients + MasterData)
await ctx.clients.md.createDocument({ dataEntity: "B2", fields: payload });
try {
  await ctx.clients.messageCenter.sendMail("b2b-welcome", payload);
} catch (err) {
  ctx.vtex.logger.warn({ message: "Lead salvo; falha no Message Center", err });
}`,
  },
  {
    id: 'frete-checkout',
    category: 'checkout',
    num: '03',
    zone: 'ORDERFORM · MINICART & CHECKOUT',
    client: 'Tatiana Loureiro · Avanti',
    title: {
      pt: 'OrderForm, barra de frete grátis, cupom e Checkout UI',
      en: 'OrderForm, free-shipping bar, coupons & Checkout UI',
    },
    stack: 'OrderForm API · Minicart v2 · Checkout UI · Totalizers',
    summary: {
      pt: 'Integração visual entre minicart e checkout, barra progressiva de frete grátis lendo totalizers/shippingData e aplicação de cupom via POST /api/checkout/pub/orderForm/{orderFormId}/coupons.',
      en: 'Visual alignment between minicart and checkout, progressive free-shipping bar reading totalizers/shippingData, and coupon handling via /orderForm/{orderFormId}/coupons.',
    },
    impact: {
      pt: 'Aumenta o ticket médio exibindo exatamente quanto falta nos totalizers para liberar frete grátis.',
      en: 'Lifts average order value by showing exact remaining totalizers to unlock free shipping.',
    },
    code: `// POST /api/checkout/pub/orderForm/{orderFormId}/items
// POST /api/checkout/pub/orderForm/{orderFormId}/coupons
await fetch(\`/api/checkout/pub/orderForm/\${orderFormId}/coupons\`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: couponCode })
});`,
  },
  {
    id: 'tabloide-campanha',
    category: 'storefront',
    num: '04',
    zone: 'STORE FRAMEWORK & SITE EDITOR',
    client: 'Afubra · Avanti',
    title: {
      pt: 'Store Framework: manifest, flex-layout, tabloide e Site Editor',
      en: 'Store Framework: manifest, flex-layout, leaflet & Site Editor',
    },
    stack: 'manifest.json · interfaces.json · vtex.flex-layout · Site Editor',
    summary: {
      pt: 'Estruturação de blocos com store/react/styles builders, mapeamento em store/interfaces.json, grids responsivos com flex-layout.row/col e schema editável no Site Editor (tabloide digital Afubra).',
      en: 'Built Store Framework apps with store/react/styles builders, store/interfaces.json mapping, flex-layout.row/col grids, and Site Editor CMS schemas (Afubra digital leaflet).',
    },
    impact: {
      pt: 'Time de marketing altera títulos, visibilidade e banners desktop/mobile direto no Admin sem novo deploy.',
      en: 'Marketing teams edit titles, flags, and desktop/mobile banners directly in Site Editor with zero code deploys.',
    },
    code: `// store/interfaces.json + React Component.schema (Site Editor)
// { "tabloide-banner": { "component": "TabloideBanner", "composition": "children" } }
TabloideBanner.schema = {
  title: "Tabloide Digital",
  type: "object",
  properties: {
    title: { title: "Título", type: "string", default: "Ofertas da Semana" },
    isActive: { title: "Exibir campanha", type: "boolean", default: true }
  }
};`,
  },
  {
    id: 'menu-catalogo',
    category: 'storefront',
    num: '05',
    zone: 'HEADER & CATALOG API',
    client: 'Avanti · Produção',
    title: {
      pt: 'Menu mobile via Catalog API & correções sticky/overflow',
      en: 'Mobile menu via Catalog API & sticky/overflow fixes',
    },
    stack: 'Catalog System API · React · SCSS · Mobile First',
    summary: {
      pt: 'Menu mobile dinâmico consumindo a árvore de categorias (/api/catalog_system/pub/category/tree/3) com eliminação de overflow horizontal, z-index quebrado e bugs de header sticky.',
      en: 'Dynamic mobile menu consuming /api/catalog_system/pub/category/tree/3 while resolving horizontal overflow, z-index stacking, and sticky header regressions.',
    },
    impact: {
      pt: 'Menu sempre sincronizado com o catálogo real da loja e navegação mobile fluida sem travar o scroll.',
      en: 'Navigation always mirrors live catalog categories with smooth mobile drawer scrolling.',
    },
    code: `const tree = await fetch("/api/catalog_system/pub/category/tree/3")
  .then(r => r.json());
// Renderiza departamentos + subcategorias mantendo overflow-x controlado no drawer`,
  },
  {
    id: 'intelligent-search',
    category: 'backend',
    num: '06',
    zone: 'FASTSTORE & INTELLIGENT SEARCH',
    client: 'Innovation Class · FastStore',
    title: {
      pt: 'FastStore GraphQL: search query, selectedFacets e Analytics',
      en: 'FastStore GraphQL: search query, selectedFacets & Analytics',
    },
    stack: '@faststore/core · GraphQL search · selectedFacets · sendAnalyticsEvent',
    summary: {
      pt: 'Consumo nativo da query GraphQL search do FastStore com IStoreSelectedFacet e FastStore API Extensions server-side, evitando chamadas REST diretas no front que burlam cache CDN e analytics.',
      en: 'Consumed FastStore native GraphQL search query with IStoreSelectedFacet and server-side API Extensions, avoiding raw frontend REST calls that bypass CDN cache and search analytics.',
    },
    impact: {
      pt: 'Preserva cache de borda (evita 504) e mantém sendAnalyticsEvent alimentando o Intelligent Search.',
      en: 'Preserves CDN caching (preventing 504 timeouts) and keeps sendAnalyticsEvent feeding Intelligent Search.',
    },
    code: `query ($first: Int!, $selectedFacets: [IStoreSelectedFacet], $term: String) {
  search(first: $first, selectedFacets: $selectedFacets, term: $term) {
    product { edges { node { id sku name slug offers { lowPrice } } } }
    facets { key name type values { label value quantity selected } }
  }
}`,
  },
  {
    id: 'qa-graphql',
    category: 'backend',
    num: '07',
    zone: 'NODE SERVICE · IOCLIENTS & GRAPHQL',
    client: 'Innovation Class · VTEX IO',
    title: {
      pt: 'Node Service (@vtex/api), IOClients, Policies & GraphQL',
      en: 'Node Service (@vtex/api), IOClients, Policies & GraphQL',
    },
    stack: 'node: 7.x · graphql: 1.x · @vtex/api · Outbound Policies',
    summary: {
      pt: 'Serviço back-end em VTEX IO estendendo MasterData dentro de IOClients, com policies de outbound-access em manifest.json e resolvers GraphQL (Q&A vinculado ao productId).',
      en: 'VTEX IO backend service extending MasterData inside IOClients, declaring outbound-access policies in manifest.json, and exposing GraphQL resolvers (SKU-linked Q&A).',
    },
    impact: {
      pt: 'Desacopla front-end e persistência no Master Data com controle de estado seguro na troca de rota entre SKUs.',
      en: 'Decouples storefront UI from Master Data persistence with route-safe state across SKU changes.',
    },
    code: `// node/index.ts (@vtex/api)
export default new Service<Clients, State, Context>({
  clients: { implementation: Clients },
  graphql: {
    resolvers: { Query: { productQuestions } }
  }
}); // manifest policies: outbound-access (api.vtex.com/dataentities/*) + ADMIN_DS`,
  },
  {
    id: 'pixel-app',
    category: 'backend',
    num: '08',
    zone: 'PIXEL BUILDER · EVENTOS',
    client: 'Arquitetura Oficial VTEX IO',
    title: {
      pt: 'Pixel App (pixel builder): telemetria e eventos da jornada',
      en: 'Pixel App (pixel builder): telemetry & storefront events',
    },
    stack: 'pixel: 0.x · pixel/head.html · vtex:pageView · vtex:orderPlaced',
    summary: {
      pt: 'Estrutura oficial de Pixel App com builder pixel: 0.x (pixel/head.html e body.html) escutando eventos nativos da loja (pageView, addToCart, orderPlaced) sem bloquear renderização.',
      en: 'Official VTEX IO Pixel App structure (pixel: 0.x with head.html / body.html) listening to native storefront events without blocking rendering.',
    },
    impact: {
      pt: 'Centraliza rastreamento e integrações externas configuráveis via settingsSchema do app.',
      en: 'Centralizes analytics and third-party scripts configurable via app settingsSchema.',
    },
    code: `<!-- pixel/head.html (builder "pixel": "0.x") -->
<script>
  window.addEventListener("message", function (e) {
    if (!e.data || !e.data.eventName) return;
    // Eventos: vtex:pageView, vtex:addToCart, vtex:orderPlaced
  });
</script>`,
  },
  {
    id: 'admin-app',
    category: 'backend',
    num: '09',
    zone: 'ADMIN BUILDER · PAINEL',
    client: 'Arquitetura Oficial VTEX IO',
    title: {
      pt: 'Admin App (admin builder): navigation.json & routes.json',
      en: 'Admin App (admin builder): navigation.json & routes.json',
    },
    stack: 'admin: 0.x · admin/navigation.json · admin/routes.json · React',
    summary: {
      pt: 'Extensão do VTEX Admin registrando entradas no menu lateral via admin/navigation.json e mapeando páginas React dedicadas em admin/routes.json (/admin/app/...).',
      en: 'Extending VTEX Admin by registering sidebar navigation via admin/navigation.json and mapping React pages in admin/routes.json (/admin/app/...).',
    },
    impact: {
      pt: 'Permite criar painéis operacionais internos (ex.: auditoria de leads B2B ou logs) dentro do próprio Admin VTEX.',
      en: 'Enables internal operational consoles (e.g., B2B lead audit or integration logs) inside VTEX Admin.',
    },
    code: `// admin/navigation.json + admin/routes.json
// navigation.json: { "section": "orders", "titleId": "b2b.nav", "path": "/admin/b2b-leads" }
// routes.json:     { "admin.app.b2b": { "component": "B2BAdminPage", "path": "/admin/app/b2b-leads" } }`,
  },
  {
    id: 'oms-pricing',
    category: 'checkout',
    num: '10',
    zone: 'OMS FEED v3 · HOOK & PRICING',
    client: 'Arquitetura Oficial VTEX',
    title: {
      pt: 'OMS Orders Feed v3 vs Order Hook & Pricing API',
      en: 'OMS Orders Feed v3 vs Order Hook & Pricing API',
    },
    stack: 'OMS Feed v3 · Order Hook · Pricing API · Trade Policies',
    summary: {
      pt: 'Padrão recomendado pela VTEX para integrar pedidos com ERP/WMS usando Orders Feed v3 (pull + commit na fila) ou Order Hook (push por webhook), evitando polling em GET /api/oms/pvt/orders.',
      en: 'VTEX-recommended ERP/WMS order integration using Orders Feed v3 (pull + queue commit) or Order Hook (push webhook), avoiding throttling from polling GET /api/oms/pvt/orders.',
    },
    impact: {
      pt: 'Sincronização confiável de status de pedido e preços por política comercial sem risco de throttling.',
      en: 'Reliable order status & trade-policy pricing sync without API throttling risks.',
    },
    code: `// Recomendado vs Legado (Docs VTEX OMS):
// Pull (Feed v3): GET /api/orders/feed -> processa -> POST /api/orders/feed (commit)
// Push (Hook):    POST https://erp.exemplo.com/vtex-hook { OrderId, State }`,
  },
  {
    id: 'auth-troubleshooting',
    category: 'support',
    num: '11',
    zone: 'SUSTENTAÇÃO & LOGS HTTP',
    client: 'Casas da Água · Carajás · Elian',
    title: {
      pt: 'Troubleshooting: loop de autenticação & área de pedidos',
      en: 'Troubleshooting: auth redirect loop & orders area',
    },
    stack: 'VTEX ID · DevTools · HTTP 401 Logs · Sessão & Layout',
    summary: {
      pt: 'Investigação de incidentes em produção na área de pedidos e sessão de usuário, eliminando loops infinitos de reautenticação (VtexIdclientAutCookie) e regressões visuais.',
      en: 'Investigated production session & order history incidents, eliminating infinite reauthentication loops (VtexIdclientAutCookie) and responsive regressions.',
    },
    impact: {
      pt: 'Restabelece acesso contínuo à área de pedidos e reduz chamados de suporte em produção.',
      en: 'Restores seamless order-history access and cuts production support tickets.',
    },
    code: `// Diagnóstico HTTP / Sessão:
// Antes: 401 em /account#/orders -> redirect /login -> cookie stale -> loop infinito
// Depois: valida VtexIdclientAutCookie + guard clause antes de redirecionar`,
  },
  {
    id: 'vtex-cli-orcamento',
    category: 'support',
    num: '12',
    zone: 'VTEX CLI · GIT & ORÇAMENTOS',
    client: 'Avanti · Fluxo de Time',
    title: {
      pt: 'VTEX CLI, workspaces, PR review e orçamentos técnicos',
      en: 'VTEX CLI, workspaces, PR review & technical scoping',
    },
    stack: 'VTEX CLI · Workspaces · Git/GitHub · Documentação Oficial',
    summary: {
      pt: 'Ciclo completo com documentação oficial VTEX para estimativas, desenvolvimento isolado via vtex use/vtex link, commits semânticos, Code Review, homologação e vtex workspace promote.',
      en: 'Full lifecycle using official VTEX docs for scoping, isolated vtex use/vtex link development, semantic PRs, Code Review, staging QA, and vtex workspace promote.',
    },
    impact: {
      pt: 'Publicações previsíveis em produção sem impactar a loja master durante testes.',
      en: 'Predictable production releases without risking the master storefront during QA.',
    },
    code: `vtex login minhaConta
vtex use devana
vtex link
# Validação em homologação -> PR & Code Review -> Merge -> Deploy
vtex workspace promote`,
  },
];

const CLIENT_STORES = [
  { name: 'Afubra', url: 'https://www.lojasafubra.com.br/', tag: 'Tabloide Digital' },
  { name: 'Recco', url: 'https://www.recco.com.br/', tag: 'Buybox Flutuante' },
  { name: 'Tatiana Loureiro', url: 'https://www.tatianaloureiro.com.br/', tag: 'Checkout & Frete' },
  { name: 'Carajás', url: 'https://www.carajas.com.br/', tag: 'E-commerce VTEX' },
  { name: 'Casas da Água', url: 'https://www.casasdaagua.com.br/', tag: 'Sustentação' },
  { name: 'Elian', url: 'https://www.elian.com.br/', tag: 'Store Framework' },
];

export function VtexShowcase({ lang }: { lang: Lang }) {
  const pt = lang === 'pt';
  const [cat, setCat] = useState<ModuleCategory>('all');
  const [activeId, setActiveId] = useState<ModuleId>('pdp-buybox');
  const [xray, setXray] = useState(true);

  // 01. PDP SKU + Simulation API CEP
  const [skuIndex, setSkuIndex] = useState(0);
  const [cep, setCep] = useState('24800-000');
  const skus = [
    { size: 'P', stock: 2, price: 29900, sla: 'Express · 2 dias úteis · R$ 14,90', status: pt ? 'Últimas 2 unidades neste SKU!' : 'Only 2 left in this SKU!' },
    { size: 'M', stock: 14, price: 29900, sla: 'Normal · 4 dias úteis · Grátis', status: pt ? 'Em estoque · envio imediato' : 'In stock · ships today' },
    { size: 'G', stock: 0, price: 29900, sla: 'Indisponível para este SKU', status: pt ? 'SKU esgotado · exibir Avise-me' : 'Out of stock · show Notify me' },
  ];
  const currentSku = skus[skuIndex];

  // 02. B2B Master Data
  const [b2bCnpj, setB2bCnpj] = useState('12.345.678/0001-90');
  const [b2bEmail, setB2bEmail] = useState('compras@lojaparceira.com.br');
  const [failEmail, setFailEmail] = useState(true);
  const [b2bLog, setB2bLog] = useState<string[]>([]);

  // 03. OrderForm & Shipping
  const [cartQty, setCartQty] = useState(1);
  const [couponInput, setCouponInput] = useState('NINHO10');
  const [couponApplied, setCouponApplied] = useState(true);

  // 04. Site Editor live CMS
  const [campaignView, setCampaignView] = useState<'desktop' | 'mobile'>('desktop');
  const [cmsTitle, setCmsTitle] = useState('Tabloide da Semana · Até 40% OFF');
  const [cmsActive, setCmsActive] = useState(true);

  // 05. Catalog Tree
  const [menuFilter, setMenuFilter] = useState('');

  // 06. Intelligent Search & FastStore Facets
  const [facets, setFacets] = useState<string[]>(['VTEX IO']);
  const [analyticsLog, setAnalyticsLog] = useState('sendAnalyticsEvent({ type: "search", facet: "VTEX IO" })');

  // 07. Q&A GraphQL
  const [qaSku, setQaSku] = useState<'101' | '204'>('101');

  // 08. Pixel App events
  const [pixelEvents, setPixelEvents] = useState<string[]>(['[vtex:pageView] /pdp/camisa-linho -> 200 OK']);

  // 09. Admin App routes
  const [adminTab, setAdminTab] = useState<'leads' | 'logs'>('leads');

  // 10. OMS Feed vs Hook
  const [omsMode, setOmsMode] = useState<'feed' | 'hook'>('feed');
  const [omsState, setOmsState] = useState('payment-approved');

  // 11 & 12. Auth & CLI
  const [authFixed, setAuthFixed] = useState(true);
  const [cliStep, setCliStep] = useState(2);

  const visibleModules = MODULES.filter((m) => cat === 'all' || m.category === cat);
  const active = MODULES.find((m) => m.id === activeId) || MODULES[0];

  const money = (cents: number) =>
    new Intl.NumberFormat(pt ? 'pt-BR' : 'en-US', { style: 'currency', currency: 'BRL' }).format(cents / 100);

  function selectCategory(next: ModuleCategory) {
    setCat(next);
    const first = MODULES.find((m) => next === 'all' || m.category === next);
    if (first && next !== 'all' && active.category !== next) setActiveId(first.id);
  }

  function runB2bDemo() {
    setB2bLog([
      `1. MasterData.createDocument("B2", { cnpj: "${b2bCnpj}" }) → 201 Created`,
      failEmail
        ? '2. MessageCenter.sendMail("b2b-welcome") → 503 Timeout (capturado no catch)'
        : `2. MessageCenter.sendMail("b2b-welcome", "${b2bEmail}") → 200 OK`,
      failEmail
        ? pt
          ? '✓ Lead preservado no Master Data sem perda do cadastro.'
          : '✓ Lead safely preserved in Master Data.'
        : pt
          ? '✓ Lead salvo no Master Data e notificação disparada.'
          : '✓ Lead saved in Master Data and email dispatched.',
    ]);
  }

  function toggleFacet(f: string) {
    const next = facets.includes(f) ? facets.filter((x) => x !== f) : [...facets, f];
    setFacets(next);
    setAnalyticsLog(`sendAnalyticsEvent({ event: "facet_filter", selectedFacets: ${JSON.stringify(next)} })`);
  }

  function emitPixel(ev: string) {
    setPixelEvents((prev) => [`[${ev}] dispatched → GA4 & Telemetry Pixel`, ...prev].slice(0, 4));
  }

  const searchItems = [
    { name: 'Store Theme VTEX IO', tags: ['VTEX IO', 'React', 'Em estoque'] },
    { name: 'FastStore Headless PDP', tags: ['FastStore', 'GraphQL', 'Em estoque'] },
    { name: 'App B2B Master Data', tags: ['VTEX IO', 'Node.js'] },
    { name: 'Checkout Simulation Widget', tags: ['VTEX IO', 'React', 'TypeScript'] },
  ].filter((item) => facets.every((f) => item.tags.includes(f)));

  const catalogTree = [
    { cat: 'Casa & Construção', subs: ['Ferramentas', 'Iluminação', 'Tintas'] },
    { cat: 'Moda & Lingerie', subs: ['Lançamentos', 'Kits', 'Ofertas'] },
    { cat: 'Calçados & Bolsas', subs: ['Botas', 'Scarpins', 'Acessórios'] },
  ].filter((c) => `${c.cat} ${c.subs.join(' ')}`.toLowerCase().includes(menuFilter.trim().toLowerCase()));

  const qaMap = {
    '101': [
      { q: pt ? 'Esse bloco funciona com VTEX Store Framework?' : 'Does this work with Store Framework?', a: pt ? 'Sim, integrado via GraphQL e Master Data por productId.' : 'Yes, wired via GraphQL and Master Data by productId.' },
      { q: pt ? 'Como evita misturar perguntas entre SKUs?' : 'How do you prevent stale Q&A across SKUs?', a: pt ? 'Reset de estado e refetch no evento de mudança de rota.' : 'State reset + refetch bound to route change.' },
    ],
    '204': [
      { q: pt ? 'Esse modelo tem cálculo de parcelamento na PDP?' : 'Does this SKU show installments on PDP?', a: pt ? 'Sim, consulta direta na Simulation API do checkout.' : 'Yes, queried live from Checkout Simulation API.' },
    ],
  };

  const subtotal = cartQty * 14900;
  const freeTarget = 24900;
  const remaining = Math.max(0, freeTarget - subtotal);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;

  return (
    <section id="vtex" className="vtex-section">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="kicker">01 / {pt ? 'RAIO-X VTEX IO & FASTSTORE · DOCUMENTAÇÃO OFICIAL' : 'VTEX IO & FASTSTORE X-RAY · OFFICIAL DOCS'}</p>
            <h2>{pt ? 'Domínio completo da arquitetura VTEX, testável ao vivo.' : 'Full VTEX platform architecture, testable live.'}</h2>
          </div>
          <p>
            {pt
              ? 'Da vitrine Store Framework e FastStore até Checkout API, Master Data, Node Services, GraphQL, Pixel Apps, Admin e OMS Feed v3.'
              : 'From Store Framework & FastStore UI to Checkout API, Master Data, Node Services, GraphQL, Pixel Apps, Admin, and OMS Feed v3.'}
          </p>
        </div>

        <div className="client-strip" aria-label={pt ? 'Lojas atendidas em produção' : 'Live client stores'}>
          <span>{pt ? '6 LOJAS REAIS ATENDIDAS NA AVANTI:' : '6 LIVE CLIENT STORES AT AVANTI:'}</span>
          {CLIENT_STORES.map((store) => (
            <a key={store.name} href={store.url} target="_blank" rel="noreferrer">
              <b>{store.name}</b>
              <small>{store.tag} ↗</small>
            </a>
          ))}
        </div>

        <div className="vtex-cat-pills" role="tablist" aria-label={pt ? 'Filtrar módulos VTEX' : 'Filter VTEX modules'}>
          {(
            [
              ['all', pt ? 'Todos (12)' : 'All (12)'],
              ['storefront', 'Storefront & Site Editor'],
              ['checkout', 'Checkout, B2B & OMS'],
              ['backend', 'Node, GraphQL, Search, Pixel & Admin'],
              ['support', pt ? 'Sustentação & VTEX CLI' : 'Support & VTEX CLI'],
            ] as const
          ).map(([key, label]) => (
            <button key={key} type="button" className={cat === key ? 'on' : ''} onClick={() => selectCategory(key)}>
              {label}
            </button>
          ))}
        </div>

        <div className="xray-shell">
          <div className="xray-topbar">
            <div className="xray-dots">
              <i /><i /><i />
              <span>vtex-io-storefront.myvtex.com · workspace: devana · builders: store, react, node, graphql, pixel, admin</span>
            </div>
            <button
              type="button"
              className={`xray-toggle ${xray ? 'on' : ''}`}
              aria-pressed={xray}
              onClick={() => setXray((v) => !v)}
            >
              {xray ? (pt ? '✦ Modo Raio-X: Ativo' : '✦ X-Ray Mode: On') : pt ? 'Modo Raio-X: Off' : 'X-Ray Mode: Off'}
            </button>
          </div>

          <div className="xray-layout">
            <div className="xray-map">
              <div className={`store-blueprint ${xray ? 'xray-on' : ''}`}>
                <button
                  type="button"
                  className={`bp-zone bp-header ${activeId === 'menu-catalogo' ? 'on' : ''}`}
                  onClick={() => setActiveId('menu-catalogo')}
                >
                  <span>05</span>
                  <div>
                    <strong>Header &amp; Menu Mobile (Catalog API)</strong>
                    <small>/api/catalog_system/pub/category/tree/3 · Sticky fix</small>
                  </div>
                </button>

                <button
                  type="button"
                  className={`bp-zone bp-banner ${activeId === 'tabloide-campanha' ? 'on' : ''}`}
                  onClick={() => setActiveId('tabloide-campanha')}
                >
                  <span>04</span>
                  <div>
                    <strong>Store Framework · Flex Layout &amp; Site Editor (Afubra)</strong>
                    <small>manifest.json · interfaces.json · schema CMS editável</small>
                  </div>
                </button>

                <div className="bp-middle">
                  <button
                    type="button"
                    className={`bp-zone bp-pdp ${activeId === 'pdp-buybox' ? 'on' : ''}`}
                    onClick={() => setActiveId('pdp-buybox')}
                  >
                    <span>01</span>
                    <div>
                      <strong>PDP · Buybox &amp; Simulation API (Recco)</strong>
                      <small>SKU · Estoque · /orderForms/simulation</small>
                    </div>
                  </button>

                  <button
                    type="button"
                    className={`bp-zone bp-cart ${activeId === 'frete-checkout' ? 'on' : ''}`}
                    onClick={() => setActiveId('frete-checkout')}
                  >
                    <span>03</span>
                    <div>
                      <strong>OrderForm &amp; Checkout (Tatiana Loureiro)</strong>
                      <small>Frete grátis · Totalizers · Cupons</small>
                    </div>
                  </button>
                </div>

                <div className="bp-bottom">
                  <button type="button" className={`bp-zone ${activeId === 'b2b-masterdata' ? 'on' : ''}`} onClick={() => setActiveId('b2b-masterdata')}>
                    <span>02</span>
                    <div><strong>Master Data B2B</strong><small>Message Center resiliente</small></div>
                  </button>
                  <button type="button" className={`bp-zone ${activeId === 'intelligent-search' ? 'on' : ''}`} onClick={() => setActiveId('intelligent-search')}>
                    <span>06</span>
                    <div><strong>FastStore &amp; Search</strong><small>GraphQL search + facets</small></div>
                  </button>
                  <button type="button" className={`bp-zone ${activeId === 'qa-graphql' ? 'on' : ''}`} onClick={() => setActiveId('qa-graphql')}>
                    <span>07</span>
                    <div><strong>Node @vtex/api</strong><small>IOClients &amp; GraphQL</small></div>
                  </button>
                  <button type="button" className={`bp-zone ${activeId === 'pixel-app' ? 'on' : ''}`} onClick={() => setActiveId('pixel-app')}>
                    <span>08</span>
                    <div><strong>Pixel App Builder</strong><small>Eventos vtex:orderPlaced</small></div>
                  </button>
                  <button type="button" className={`bp-zone ${activeId === 'admin-app' ? 'on' : ''}`} onClick={() => setActiveId('admin-app')}>
                    <span>09</span>
                    <div><strong>Admin App Builder</strong><small>navigation.json &amp; routes</small></div>
                  </button>
                  <button type="button" className={`bp-zone ${activeId === 'oms-pricing' ? 'on' : ''}`} onClick={() => setActiveId('oms-pricing')}>
                    <span>10</span>
                    <div><strong>OMS Feed v3 &amp; Hook</strong><small>Integração ERP &amp; Pricing</small></div>
                  </button>
                  <button type="button" className={`bp-zone ${activeId === 'auth-troubleshooting' ? 'on' : ''}`} onClick={() => setActiveId('auth-troubleshooting')}>
                    <span>11</span>
                    <div><strong>Auth &amp; Logs HTTP</strong><small>Fix loop 401 Pedidos</small></div>
                  </button>
                  <button type="button" className={`bp-zone ${activeId === 'vtex-cli-orcamento' ? 'on' : ''}`} onClick={() => setActiveId('vtex-cli-orcamento')}>
                    <span>12</span>
                    <div><strong>VTEX CLI &amp; PRs</strong><small>vtex link &amp; promote</small></div>
                  </button>
                </div>
              </div>

              <div className="xray-list">
                {visibleModules.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    className={activeId === mod.id ? 'on' : ''}
                    onClick={() => setActiveId(mod.id)}
                  >
                    <small>{mod.num}</small>
                    <span>{mod.title[lang]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="xray-inspector" aria-live="polite">
              <div className="inspector-head">
                <div>
                  <span className="kicker">
                    {active.num} · {active.zone} · {active.client}
                  </span>
                  <h3>{active.title[lang]}</h3>
                </div>
                <span className="inspector-stack">{active.stack}</span>
              </div>

              <p className="inspector-summary">{active.summary[lang]}</p>
              <p className="inspector-impact">
                <b>{pt ? 'Por que segue a doc oficial VTEX:' : 'Official VTEX architecture:'}</b> {active.impact[lang]}
              </p>

              <div className="inspector-lab">
                <div className="lab-badge">{pt ? 'SIMULAÇÃO INTERATIVA' : 'INTERACTIVE SIMULATION'}</div>

                {activeId === 'pdp-buybox' && (
                  <div className="mini-lab">
                    <div className="sku-row">
                      <span>{pt ? 'SKU:' : 'SKU:'}</span>
                      {skus.map((s, i) => (
                        <button key={s.size} type="button" className={skuIndex === i ? 'on' : ''} onClick={() => setSkuIndex(i)}>
                          {s.size} ({s.stock})
                        </button>
                      ))}
                      <input
                        className="cep-input"
                        value={cep}
                        maxLength={9}
                        onChange={(e) => setCep(e.target.value)}
                        aria-label="CEP"
                      />
                    </div>
                    <div className={`sku-status ${currentSku.stock === 0 ? 'out' : currentSku.stock <= 2 ? 'low' : 'ok'}`}>
                      {currentSku.status} · SLA ({cep || 'BRA'}): {currentSku.sla}
                    </div>
                    <div className="buybox-sim">
                      <div>
                        <strong>{money(currentSku.price)}</strong>
                        <small>
                          {pt ? '10x de ' : '10x '}
                          {money(Math.round(currentSku.price / 10))} {pt ? 'sem juros (paymentData.installmentOptions)' : 'interest-free'}
                        </small>
                      </div>
                      <button type="button" className="btn primary" disabled={currentSku.stock === 0}>
                        {currentSku.stock === 0 ? (pt ? 'Avise-me' : 'Notify me') : pt ? 'Comprar agora' : 'Buy now'}
                      </button>
                    </div>
                  </div>
                )}

                {activeId === 'b2b-masterdata' && (
                  <div className="mini-lab">
                    <div className="b2b-inputs">
                      <input value={b2bCnpj} onChange={(e) => setB2bCnpj(e.target.value)} aria-label="CNPJ" />
                      <input value={b2bEmail} onChange={(e) => setB2bEmail(e.target.value)} aria-label="E-mail B2B" />
                    </div>
                    <label className="b2b-check">
                      <input type="checkbox" checked={failEmail} onChange={(e) => setFailEmail(e.target.checked)} />
                      {pt ? 'Simular falha 503 no Message Center' : 'Simulate 503 failure on Message Center'}
                    </label>
                    <button type="button" className="btn primary" onClick={runB2bDemo}>
                      {pt ? 'Executar fluxo B2B' : 'Run B2B flow'}
                    </button>
                    {b2bLog.length > 0 && (
                      <div className="b2b-console">
                        {b2bLog.map((line) => (
                          <div key={line}>{line}</div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeId === 'frete-checkout' && (
                  <div className="mini-lab">
                    <div className="ship-row">
                      <span>
                        {remaining === 0
                          ? pt
                            ? '✦ Frete grátis desbloqueado!'
                            : '✦ Free shipping unlocked!'
                          : pt
                            ? `Faltam ${money(remaining)} para frete grátis`
                            : `${money(remaining)} away from free shipping`}
                      </span>
                      <div className="qty-ctrl">
                        <button type="button" onClick={() => setCartQty((q) => Math.max(1, q - 1))}>−</button>
                        <span>{cartQty}x</span>
                        <button type="button" onClick={() => setCartQty((q) => Math.min(5, q + 1))}>+</button>
                      </div>
                    </div>
                    <div className="jd-bar">
                      <i style={{ width: `${Math.min(100, (subtotal / freeTarget) * 100)}%` }} />
                    </div>
                    <div className="coupon-sim">
                      <input value={couponInput} onChange={(e) => setCouponInput(e.target.value)} aria-label="Cupom" />
                      <button type="button" className="btn ghost" onClick={() => setCouponApplied(couponInput.trim().toUpperCase() === 'NINHO10')}>
                        {pt ? 'Aplicar NINHO10' : 'Apply NINHO10'}
                      </button>
                      <strong>Total: {money(subtotal - discount)}{couponApplied ? ' (-10%)' : ''}</strong>
                    </div>
                  </div>
                )}

                {activeId === 'tabloide-campanha' && (
                  <div className="mini-lab">
                    <div className="sku-row">
                      <button type="button" className={campaignView === 'desktop' ? 'on' : ''} onClick={() => setCampaignView('desktop')}>Desktop (flex-layout)</button>
                      <button type="button" className={campaignView === 'mobile' ? 'on' : ''} onClick={() => setCampaignView('mobile')}>Mobile (390px)</button>
                      <label className="b2b-check">
                        <input type="checkbox" checked={cmsActive} onChange={(e) => setCmsActive(e.target.checked)} />
                        isActive
                      </label>
                    </div>
                    <input className="cat-search" value={cmsTitle} onChange={(e) => setCmsTitle(e.target.value)} aria-label="Site Editor title" />
                    <div className={`tabloide-preview ${campaignView}`} style={{ opacity: cmsActive ? 1 : 0.4 }}>
                      <small>SITE EDITOR SCHEMA · AFUBRA</small>
                      <strong>{cmsTitle || 'Tabloide Digital'}</strong>
                      <span>{cmsActive ? 'Status: Visível na vitrine' : 'Status: Oculto via Site Editor'}</span>
                    </div>
                  </div>
                )}

                {activeId === 'menu-catalogo' && (
                  <div className="mini-lab">
                    <input
                      className="cat-search"
                      value={menuFilter}
                      onChange={(e) => setMenuFilter(e.target.value)}
                      placeholder={pt ? 'Filtrar árvore da API de Catálogo...' : 'Filter Catalog API tree...'}
                    />
                    <div className="cat-tree">
                      {catalogTree.map((item) => (
                        <div key={item.cat}>
                          <b>{item.cat}</b>
                          <small>{item.subs.join(' · ')}</small>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeId === 'intelligent-search' && (
                  <div className="mini-lab">
                    <div className="sku-row">
                      <span>selectedFacets:</span>
                      {['VTEX IO', 'FastStore', 'React', 'Em estoque'].map((f) => (
                        <button key={f} type="button" className={facets.includes(f) ? 'on' : ''} onClick={() => toggleFacet(f)}>
                          {f}
                        </button>
                      ))}
                    </div>
                    <div className="qa-list">
                      {searchItems.map((it) => (
                        <div key={it.name}>
                          <b>{it.name}</b>
                          <span>{it.tags.join(' · ')}</span>
                        </div>
                      ))}
                    </div>
                    <div className="b2b-console"><div>{analyticsLog}</div></div>
                  </div>
                )}

                {activeId === 'qa-graphql' && (
                  <div className="mini-lab">
                    <div className="sku-row">
                      <span>{pt ? 'Rota de produto:' : 'Product route:'}</span>
                      <button type="button" className={qaSku === '101' ? 'on' : ''} onClick={() => setQaSku('101')}>/produto-sku-101</button>
                      <button type="button" className={qaSku === '204' ? 'on' : ''} onClick={() => setQaSku('204')}>/produto-sku-204</button>
                    </div>
                    <div className="qa-list">
                      {qaMap[qaSku].map((entry) => (
                        <div key={entry.q}>
                          <b>P: {entry.q}</b>
                          <span>R: {entry.a}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeId === 'pixel-app' && (
                  <div className="mini-lab">
                    <div className="sku-row">
                      <span>{pt ? 'Disparar evento:' : 'Dispatch event:'}</span>
                      <button type="button" onClick={() => emitPixel('vtex:pageView')}>pageView</button>
                      <button type="button" onClick={() => emitPixel('vtex:addToCart')}>addToCart</button>
                      <button type="button" onClick={() => emitPixel('vtex:orderPlaced')}>orderPlaced</button>
                    </div>
                    <div className="b2b-console">
                      {pixelEvents.map((ev, idx) => (
                        <div key={`${ev}-${idx}`}>{ev}</div>
                      ))}
                    </div>
                  </div>
                )}

                {activeId === 'admin-app' && (
                  <div className="mini-lab">
                    <div className="sku-row">
                      <button type="button" className={adminTab === 'leads' ? 'on' : ''} onClick={() => setAdminTab('leads')}>/admin/app/b2b-leads</button>
                      <button type="button" className={adminTab === 'logs' ? 'on' : ''} onClick={() => setAdminTab('logs')}>/admin/app/oms-logs</button>
                    </div>
                    <div className="auth-flow ok">
                      {adminTab === 'leads'
                        ? 'Admin Sidebar (Orders) → B2B Leads (Master Data B2) · Export CSV & Status'
                        : 'Admin Sidebar (Apps) → OMS Feed v3 Monitor · Queue lag: 0 events'}
                    </div>
                  </div>
                )}

                {activeId === 'oms-pricing' && (
                  <div className="mini-lab">
                    <div className="sku-row">
                      <button type="button" className={omsMode === 'feed' ? 'on' : ''} onClick={() => setOmsMode('feed')}>Feed v3 (Pull + Commit)</button>
                      <button type="button" className={omsMode === 'hook' ? 'on' : ''} onClick={() => setOmsMode('hook')}>Order Hook (Push)</button>
                      <button type="button" onClick={() => setOmsState((s) => (s === 'payment-approved' ? 'invoiced' : 'payment-approved'))}>
                        {pt ? 'Alternar status' : 'Toggle status'}
                      </button>
                    </div>
                    <div className="auth-flow ok">
                      {omsMode === 'feed'
                        ? `GET /api/orders/feed → Pedido #v1029 (${omsState}) → POST commit na fila (sem throttling)`
                        : `POST https://erp.cliente.com/hook → { "OrderId": "v1029", "State": "${omsState}" }`}
                    </div>
                  </div>
                )}

                {activeId === 'auth-troubleshooting' && (
                  <div className="mini-lab">
                    <div className="sku-row">
                      <button type="button" className={!authFixed ? 'on' : ''} onClick={() => setAuthFixed(false)}>{pt ? 'Antes (Bug)' : 'Before (Bug)'}</button>
                      <button type="button" className={authFixed ? 'on' : ''} onClick={() => setAuthFixed(true)}>{pt ? 'Depois (Correção)' : 'After (Fix)'}</button>
                    </div>
                    <div className={`auth-flow ${authFixed ? 'ok' : 'err'}`}>
                      {authFixed
                        ? 'GET /account#/orders → Valida VtexIdclientAutCookie → 200 OK · Pedidos carregados sem loop'
                        : 'GET /account#/orders → 401 → Redirect /login → Cookie stale → Redirect /orders → Loop infinito'}
                    </div>
                  </div>
                )}

                {activeId === 'vtex-cli-orcamento' && (
                  <div className="mini-lab">
                    <div className="cli-steps">
                      {['1. Orçamento (Docs VTEX)', '2. vtex link (Workspace)', '3. PR + Code Review', '4. workspace promote'].map(
                        (label, i) => (
                          <button key={label} type="button" className={cliStep === i ? 'on' : ''} onClick={() => setCliStep(i)}>
                            {label}
                          </button>
                        ),
                      )}
                    </div>
                    <div className="auth-flow ok">
                      {cliStep === 0 && (pt ? 'Levantamento de esforço técnico consultando documentação oficial VTEX IO.' : 'Technical scoping based on official VTEX IO docs.')}
                      {cliStep === 1 && (pt ? 'Desenvolvimento isolado com vtex use + vtex link sem impactar a loja master.' : 'Isolated development with vtex use + vtex link safely.')}
                      {cliStep === 2 && (pt ? 'Branch semântica, Pull Request, resolução de conflitos e revisão com o time.' : 'Semantic branch, Pull Request, conflict resolution, and team review.')}
                      {cliStep === 3 && (pt ? 'Validação em homologação e vtex workspace promote controlado para produção.' : 'QA staging validation and controlled vtex workspace promote.')}
                    </div>
                  </div>
                )}
              </div>

              <pre className="inspector-code">
                <code>{active.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
