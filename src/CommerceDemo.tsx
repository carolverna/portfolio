import { useState } from 'react';
import type { Lang } from './i18n';

const products = [
  { pt: 'Órbita', en: 'Orbit', price: 8900, shape: 'sphere' },
  { pt: 'Eclipse', en: 'Eclipse', price: 12900, shape: 'arch' },
  { pt: 'Aurora', en: 'Aurora', price: 5900, shape: 'cube' },
];
export function CommerceDemo({ lang }: { lang: Lang }) {
  const pt = lang === 'pt';
  const [quantities, setQuantities] = useState([0, 0, 0]);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(false);
  const [couponMessage, setCouponMessage] = useState('');
  const [step, setStep] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const subtotal = products.reduce((sum, product, i) => sum + product.price * quantities[i], 0);
  const count = quantities.reduce((sum, value) => sum + value, 0);
  const saving = discount ? Math.round(subtotal * .1) : 0;
  const remaining = Math.max(0, 20000 - subtotal);
  const shipping = subtotal === 0 || remaining === 0 ? 0 : 1500;
  const money = (value: number) => new Intl.NumberFormat(pt ? 'pt-BR' : 'en-US', { style: 'currency', currency: 'BRL' }).format(value / 100);
  function change(index: number, amount: number) {
    setQuantities(values => values.map((value, i) => i === index ? Math.min(9, Math.max(0, value + amount)) : value));
    setAnnouncement(`${pt ? 'Carrinho atualizado' : 'Cart updated'}: ${products[index][pt ? 'pt' : 'en']}`);
  }
  function applyCoupon() {
    const valid = coupon.trim().toUpperCase() === 'NINHO10';
    setDiscount(valid);
    setCouponMessage(valid ? (pt ? 'Cupom aplicado: 10% de desconto.' : 'Coupon applied: 10% off.') : (pt ? 'Nesta demonstração, use NINHO10.' : 'Use NINHO10 in this demo.'));
  }
  function reset() { setQuantities([0, 0, 0]); setCoupon(''); setDiscount(false); setCouponMessage(''); setStep(0); setAnnouncement(''); }
  return <details className="commerce-playground"><summary><span><small>LIVE / COMMERCE LAB</small><strong>{pt ? 'Uma loja que você pode experimentar.' : 'A store you can experience.'}</strong></span><span className="playground-open">{pt ? 'Experimentar' : 'Try it'} ↗</span></summary>
    <div className="demo-content"><p className="demo-notice">{pt ? 'Demonstração interativa · produtos fictícios · nenhuma cobrança.' : 'Interactive demo · fictional products · no charges.'}</p>
      <ol className="demo-steps">{(pt ? ['Explore', 'Revise', 'Conclua'] : ['Explore', 'Review', 'Complete']).map((label, i) => <li key={label} aria-current={step === i ? 'step' : undefined}><span>0{i + 1}</span>{label}</li>)}</ol>
      {step === 2 ? <div className="demo-success"><span aria-hidden="true">✦</span><h3>{pt ? 'Uma jornada completa.' : 'A complete journey.'}</h3><p>{pt ? 'Você experimentou vitrine, carrinho, frete, cupom e confirmação. É esse cuidado com as interações que levo para os projetos.' : 'You explored a storefront, cart, shipping, coupon and confirmation. This is the attention to interaction I bring to my projects.'}</p><p className="demo-notice">{pt ? 'Simulação concluída. Nenhum pedido foi criado.' : 'Simulation complete. No order was created.'}</p><button className="btn primary" onClick={reset}>{pt ? 'Experimentar novamente' : 'Try again'} ↺</button></div> : <div className="demo-layout">
        <div>{step === 0 ? <div className="demo-products">{products.map((product, i) => <article className="demo-product" key={product.shape}><div className={`demo-art art-${product.shape}`} aria-hidden="true"><i /></div><div className="demo-product-label"><h4>{product[pt ? 'pt' : 'en']}</h4><span>{money(product.price)}</span></div><p>{pt ? 'Objeto de design · coleção conceito' : 'Design object · concept collection'}</p><button disabled={quantities[i] >= 9} onClick={() => change(i, 1)}>{quantities[i] >= 9 ? (pt ? 'Limite de 9 unidades' : '9-item limit') : (pt ? '+ Adicionar' : '+ Add')}</button></article>)}</div> : <div className="demo-review"><p className="kicker">{pt ? 'REVISÃO DO PEDIDO' : 'ORDER REVIEW'}</p><h3>{pt ? 'Tudo no seu lugar.' : 'Everything in place.'}</h3><p>{pt ? 'Confira os itens e valores ao lado. Esta etapa demonstra um checkout sem coletar dados pessoais ou realizar pagamentos.' : 'Review the items and totals. This step demonstrates checkout without collecting personal data or processing payments.'}</p><div className="demo-review-detail"><span>◈</span><div><strong>{pt ? 'Entrega simulada' : 'Simulated shipping'}</strong><p>{pt ? 'Frete de R$ 15 ou grátis a partir de R$ 200 em produtos, antes do desconto.' : 'R$15 shipping, or free for products totaling R$200 before discounts.'}</p></div></div><button className="btn ghost" onClick={() => setStep(0)}>← {pt ? 'Continuar explorando' : 'Keep exploring'}</button></div>}</div>
        <aside className="demo-cart" aria-label={pt ? 'Carrinho de demonstração' : 'Demo cart'}><div className="demo-cart-heading"><h4>{pt ? 'Sua seleção' : 'Your selection'}</h4><span aria-live="polite">{count} {pt ? (count === 1 ? 'item' : 'itens') : (count === 1 ? 'item' : 'items')}</span></div>
          {count === 0 ? <p className="demo-empty">{pt ? 'Escolha um objeto para começar a jornada.' : 'Choose an object to start the journey.'}</p> : <>
            <div className="demo-shipping"><p>{remaining === 0 ? (pt ? '✦ Frete grátis desbloqueado' : '✦ Free shipping unlocked') : (pt ? `Faltam ${money(remaining)} para frete grátis` : `${money(remaining)} away from free shipping`)}</p><progress value={Math.min(subtotal, 20000)} max={20000} aria-label={pt ? 'Progresso para frete grátis' : 'Free shipping progress'} /></div>
            <ul className="demo-cart-items">{products.map((product, i) => quantities[i] > 0 && <li key={product.shape}><div><strong>{product[pt ? 'pt' : 'en']}</strong><small>{money(product.price * quantities[i])}</small></div><div className="demo-quantity"><button aria-label={`${pt ? 'Diminuir' : 'Decrease'} ${product[pt ? 'pt' : 'en']}`} onClick={() => { change(i, -1); if (count === 1) setStep(0); }}>−</button><span>{quantities[i]}</span><button disabled={quantities[i] >= 9} aria-label={`${pt ? 'Aumentar' : 'Increase'} ${product[pt ? 'pt' : 'en']}`} onClick={() => change(i, 1)}>+</button></div></li>)}</ul>
            <form className="demo-coupon" onSubmit={event => { event.preventDefault(); applyCoupon(); }}><label htmlFor="demo-coupon">{pt ? 'Experimente o cupom NINHO10' : 'Try coupon NINHO10'}</label><div><input id="demo-coupon" value={coupon} maxLength={24} onChange={e => { setCoupon(e.target.value); setDiscount(false); setCouponMessage(''); }} autoComplete="off" /><button type="submit">{pt ? 'Aplicar' : 'Apply'}</button></div><p role="status">{couponMessage}</p></form>
            <dl className="demo-totals"><div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>{discount && <div><dt>{pt ? 'Desconto' : 'Discount'} (10%)</dt><dd>− {money(saving)}</dd></div>}<div><dt>{pt ? 'Frete' : 'Shipping'}</dt><dd>{shipping ? money(shipping) : (pt ? 'Grátis' : 'Free')}</dd></div><div className="demo-total"><dt>Total</dt><dd>{money(subtotal - saving + shipping)}</dd></div></dl>
            <button className="btn primary demo-checkout" onClick={() => setStep(step === 0 ? 1 : 2)}>{step === 0 ? (pt ? 'Revisar seleção' : 'Review selection') : (pt ? 'Concluir simulação' : 'Complete simulation')} →</button>
          </>}
        </aside>
      </div>}
      <span className="sr-only" role="status">{announcement}</span>
    </div>
  </details>;
}
