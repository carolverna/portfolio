import { useState, type CSSProperties } from 'react';
import type { Lang } from './i18n';

const accents = ['#c084fc', '#e9d5ff', '#818cf8'];
export function Studio({ lang }: { lang: Lang }) {
  const pt = lang === 'pt';
  const [kind, setKind] = useState(0);
  const [tone, setTone] = useState(0);
  const [name, setName] = useState('');
  const [extras, setExtras] = useState<number[]>([0]);
  const [status, setStatus] = useState('');
  const kinds = pt ? ['Site', 'Aplicativo', 'Loja virtual'] : ['Website', 'App', 'Online store'];
  const options = pt ? ['Área de membros', 'Agenda', 'Favoritos'] : ['Member area', 'Calendar', 'Favorites'];
  const tones = pt ? ['Violeta', 'Lilás', 'Índigo'] : ['Violet', 'Lilac', 'Indigo'];
  const brand = name.trim() || (pt ? 'Sua próxima ideia' : 'Your next idea');
  const summary = `Ninho Studeo\n${pt ? 'Ideia de projeto' : 'Project idea'}: ${brand}\n${pt ? 'Formato' : 'Format'}: ${kinds[kind]}\n${pt ? 'Paleta' : 'Palette'}: ${tones[tone]}\n${pt ? 'Recursos para conversar' : 'Features to discuss'}: ${extras.length ? extras.map(i => options[i]).join(', ') : (pt ? 'A definir' : 'To be defined')}\n\n${pt ? 'Referência visual para iniciar uma conversa. Escopo, integrações, prazo e orçamento serão definidos juntos.' : 'Visual reference to start a conversation. Scope, integrations, timeline and budget to be defined together.'}`;
  function download() {
    const url = URL.createObjectURL(new Blob([summary], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'ninho-studeo-ideia.txt'; a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus(pt ? 'Resumo preparado para download.' : 'Summary prepared for download.');
  }
  return <section id="studio" className="studio-section"><div className="wrap">
    <div className="studio-intro">
      <div><p className="kicker">NINHO STUDEO / DIGITAL DESIGN & DEVELOPMENT</p><h2>{pt ? 'O futuro tem' : 'The future has'}<br /><em>{pt ? 'um lugar para nascer.' : 'a place to begin.'}</em></h2><p className="studio-description">{pt ? 'Meu estúdio de criação de sites e aplicativos. Uma ideia ganha identidade, interface e código — com atenção a cada interação.' : 'My website and app creation studio. An idea takes shape through identity, interfaces and code, with attention to every interaction.'}</p><p className="studio-signature">{pt ? 'Criação e desenvolvimento por Ana Carolina Verna' : 'Created and developed by Ana Carolina Verna'}</p></div>
      <div className="studio-emblem" aria-hidden="true"><span /><span /><span /><b>n<span>✦</span></b><small>NINHO STUDEO</small></div>
    </div>
    <div className="studio-lab" style={{ '--lab-accent': accents[tone] } as CSSProperties}>
      <div className="lab-top"><span><i /> {pt ? 'ATELIÊ INTERATIVO' : 'INTERACTIVE ATELIER'}</span><span>{pt ? 'SUA IDEIA, EM TEMPO REAL' : 'YOUR IDEA, IN REAL TIME'}</span></div>
      <div className="lab-layout">
        <div className="lab-controls"><p className="kicker">01 / {pt ? 'Imagine' : 'Imagine'}</p><h3>{pt ? 'E se fosse seu?' : 'What if it were yours?'}</h3><p>{pt ? 'Escolha um formato, mude a atmosfera e veja sua ideia tomar forma.' : 'Choose a format, change the atmosphere and watch your idea take shape.'}</p>
          <label className="lab-label" htmlFor="idea-name">{pt ? 'Nome da sua ideia' : 'Your idea’s name'}</label><input id="idea-name" maxLength={36} value={name} placeholder={pt ? 'Escreva um nome…' : 'Enter a name…'} onChange={e => { setName(e.target.value); setStatus(''); }} />
          <fieldset><legend>{pt ? 'O que vamos criar?' : 'What will we create?'}</legend><div className="lab-options">{kinds.map((label, i) => <button key={label} aria-pressed={kind === i} onClick={() => { setKind(i); setStatus(''); }}>{label}</button>)}</div></fieldset>
          <fieldset><legend>{pt ? 'Atmosfera visual' : 'Visual atmosphere'}</legend><div className="lab-tones">{tones.map((label, i) => <button key={label} aria-pressed={tone === i} onClick={() => { setTone(i); setStatus(''); }}><i style={{ background: accents[i] }} />{label}</button>)}</div></fieldset>
          <fieldset><legend>{pt ? 'Adicione possibilidades' : 'Add possibilities'}</legend><div className="lab-options">{options.map((label, i) => <button key={label} aria-pressed={extras.includes(i)} onClick={() => { setExtras(items => items.includes(i) ? items.filter(v => v !== i) : [...items, i]); setStatus(''); }}>{extras.includes(i) ? '✓' : '+'} {label}</button>)}</div></fieldset>
        </div>
        <div className="lab-preview-area"><div className="preview-caption"><span>02 / {pt ? 'Visualize' : 'Visualize'}</span><span>{pt ? 'PRÉVIA CONCEITUAL' : 'CONCEPT PREVIEW'}</span></div>
          <div className={`idea-device device-${kind}`} aria-label={pt ? 'Prévia da sua ideia' : 'Your idea preview'}><div className="device-chrome"><i /><i /><i /><span>{kind === 1 ? '09:41' : 'ninho / preview'}</span></div><div className="idea-screen">
            <div className="idea-nav"><b>✦ {brand}</b><span>☰</span></div>
            {kind === 0 && <div className="idea-website"><span className="idea-eyebrow">{pt ? 'UM NOVO UNIVERSO' : 'A NEW UNIVERSE'}</span><h4>{pt ? 'Feito para' : 'Made to'}<br /><em>{pt ? 'ser diferente.' : 'be different.'}</em></h4><div className="idea-orbit" aria-hidden="true"><i /><span>✦</span></div><span className="idea-cta">{pt ? 'Conheça a ideia' : 'Discover the idea'} ↗</span><div className="idea-lines"><i /><i /></div></div>}
            {kind === 1 && <div className="idea-app"><p>{pt ? 'Um novo dia. Novas possibilidades.' : 'A new day. New possibilities.'}</p><div className="app-progress"><span>✦</span><b>{pt ? 'Seu espaço' : 'Your space'}</b><small>{pt ? 'Tudo começa com uma ideia.' : 'It all starts with an idea.'}</small></div><div className="app-tiles"><span>◈<small>{pt ? 'Explorar' : 'Explore'}</small></span><span>◎<small>{pt ? 'Meu mundo' : 'My world'}</small></span></div></div>}
            {kind === 2 && <div className="idea-store"><div className="store-banner"><small>{pt ? 'NOVA COLEÇÃO' : 'NEW COLLECTION'}</small><h4>{pt ? 'Desejo em' : 'Desire in'}<br />{pt ? 'cada detalhe.' : 'every detail.'}</h4></div><div className="store-products">{['01','02','03'].map((n, i) => <div key={n}><div className={`product-object object-${i}`} /><small>{pt ? 'Peça' : 'Item'} {n}</small><span>↗</span></div>)}</div></div>}
            <div className="idea-modules">{extras.includes(0) && <div><span>◉</span><div><b>{pt ? 'Seu espaço exclusivo' : 'Your exclusive space'}</b><small>{pt ? 'Área de membros' : 'Member area'}</small></div></div>}{extras.includes(1) && <div><span>▦</span><div><b>{pt ? 'Seu próximo encontro' : 'Your next appointment'}</b><small>{pt ? 'Agenda e horários' : 'Calendar and times'}</small></div></div>}{extras.includes(2) && <div><span>♡</span><div><b>{pt ? 'Guarde o que inspira' : 'Save what inspires you'}</b><small>{pt ? 'Seus favoritos' : 'Your favorites'}</small></div></div>}</div>
          </div></div><p className="preview-note">{pt ? 'Experimente combinações. Esta é uma composição visual, feita para inspirar o seu projeto.' : 'Try different combinations. This visual composition is designed to inspire your project.'}</p>
        </div>
      </div>
      <div className="lab-bottom"><div><span className="kicker">03 / {pt ? 'Leve a ideia adiante' : 'Take your idea further'}</span><p>{pt ? 'Gostou do caminho? Vamos transformar a ideia em um projeto.' : 'Like the direction? Let’s turn the idea into a project.'}</p></div><div className="lab-cta"><button className="btn ghost" onClick={download}>{pt ? 'Baixar minha ideia ↓' : 'Download my idea ↓'}</button><a className="btn primary" href={`https://wa.me/5521965517422?text=${encodeURIComponent(summary)}`} target="_blank" rel="noreferrer">{pt ? 'Conversar sobre a ideia ↗' : 'Discuss the idea ↗'}</a></div><p className="lab-status" role="status">{status}</p></div>
    </div>
  </div></section>;
}
