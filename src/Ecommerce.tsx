import { useState } from 'react';
import type { Lang } from './i18n';
import { CommerceDemo } from './CommerceDemo';

const stages = {
  "pt": [
    [
      "Vitrine e layout",
      "Headers, rodapés, prateleiras e páginas responsivas para apresentar a identidade da loja."
    ],
    [
      "Catálogo e navegação",
      "Integração com API de catálogo, categorias e menu mobile para facilitar a descoberta dos produtos."
    ],
    [
      "Página de produto",
      "Informações de produto, apresentação da oferta e buybox flutuante para manter a ação de compra acessível."
    ],
    [
      "Carrinho e minicart",
      "Interface do resumo da compra e integração visual entre minicart e checkout."
    ],
    [
      "Frete e entrega",
      "Barra de progresso para frete grátis, valor restante e prévia de entrega na jornada de compra."
    ],
    [
      "Checkout e cupons",
      "Customização da interface de checkout e ajustes na experiência de cupom."
    ],
    [
      "Login e autenticação",
      "Fluxos de identificação e reautenticação, com correção de loops que interrompem a navegação."
    ],
    [
      "Área de pedidos",
      "Acesso aos pedidos e continuidade da experiência depois da compra."
    ],
    [
      "Campanhas e landing pages",
      "Landing de tabloide digital, banners desktop e mobile e entradas de campanha no header."
    ],
    [
      "SEO e evolução da loja",
      "Ajustes de SEO, correções de interface e evolução do front-end em VTEX IO."
    ]
  ],
  "en": [
    [
      "Storefront & layout",
      "Responsive headers, footers, shelves and pages that express the store identity."
    ],
    [
      "Catalog & navigation",
      "Catalog API, categories and mobile menus for product discovery."
    ],
    [
      "Product page",
      "Product information, offer presentation and a floating buybox to keep purchasing accessible."
    ],
    [
      "Cart & minicart",
      "Purchase summary interfaces and visual integration between minicart and checkout."
    ],
    [
      "Shipping & delivery",
      "Free-shipping progress bar, remaining amount and delivery preview."
    ],
    [
      "Checkout & coupons",
      "Checkout interface customization and coupon experience adjustments."
    ],
    [
      "Login & authentication",
      "Identification and reauthentication flows, with fixes for disruptive loops."
    ],
    [
      "Order area",
      "Order access and continuity of the post-purchase experience."
    ],
    [
      "Campaigns & landing pages",
      "Digital leaflet landing pages, desktop and mobile banners and header campaign entries."
    ],
    [
      "SEO & storefront evolution",
      "SEO adjustments, interface fixes and VTEX IO front-end improvements."
    ]
  ]
};
export function Ecommerce({ lang }: { lang: Lang }) {
  const [stage, setStage] = useState<number | null>(null);
  const pt = lang === 'pt';
  const selected = stages[lang].map(([name, description], index) => ({ name, description, index })).filter(item => stage === null || item.index === stage);
  return <section id="ecommerce"><div className="wrap">
    <div className="section-heading"><div><p className="kicker">02 / E-commerce</p><h2>{pt ? 'E-commerce, de ponta a ponta.' : 'E-commerce, end to end.'}</h2></div><p>{pt ? 'Crio e personalizo cada etapa da experiência de compra: da vitrine ao pós-compra.' : 'I build and customize every stage of the shopping experience, from storefront to post-purchase.'}</p></div>
    <div className="commerce-console">
      <div className="console-top"><span>COMMERCE / EXPERIENCE MAP</span><span>VTEX IO · REACT</span></div>
      <div className="commerce-stages" aria-label={pt ? 'Filtrar entregas de e-commerce' : 'Filter e-commerce work'}><button aria-pressed={stage === null} onClick={() => setStage(null)}>{pt ? 'Visão completa' : 'Full overview'}</button>{stages[lang].map(([label], i) => <button key={i} aria-pressed={stage === i} onClick={() => setStage(i)}><small>{String(i + 1).padStart(2, '0')}</small>{label}</button>)}</div>
      <div className="commerce-insight" aria-live="polite"><span>↳</span><p>{stage === null ? (pt ? 'Atuo em toda a jornada: vitrine, produto, carrinho, checkout, pedidos, campanhas e navegação.' : 'I work across the entire journey: storefront, product, cart, checkout, orders, campaigns and navigation.') : stages[lang][stage][1]}</p><span>{selected.length} {pt ? (selected.length === 1 ? 'etapa' : 'etapas') : (selected.length === 1 ? 'stage' : 'stages')}</span></div>
    </div>
    <div className="commerce-cases">{selected.map(item => <article className="commerce-case" key={item.index}><div className="case-identity"><span className="case-monogram">{String(item.index + 1).padStart(2, '0')}</span><span>{pt ? 'O QUE FAÇO' : 'WHAT I CREATE'}<small>E-COMMERCE / {pt ? 'EXPERTISE' : 'EXPERTISE'}</small></span><span className="case-arrow" aria-hidden>↗</span></div><h3>{item.name}</h3><p>{item.description}</p></article>)}</div>
    <CommerceDemo lang={lang} />
  </div></section>;
}
