import { useEffect, useRef, useState } from 'react';
import type { Lang } from './i18n';

const asset = (src: string) => `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`;

function ConceptPreview({ id, lang }: { id: string; lang: Lang }) {
  const [pulseLang, setPulseLang] = useState<'PT' | 'EN' | 'ES'>('PT');
  const [secTab, setSecTab] = useState<'guard' | 'logs' | 'net'>('guard');
  const pt = lang === 'pt';

  if (id === 'appsec-lab') {
    const secDetails = {
      guard: {
        title: pt ? 'Validação de Entradas (Guard Clauses)' : 'Input Validation (Guard Clauses)',
        body: pt
          ? 'Bloqueio antecipado de payloads inválidos, sanitização e isolamento de falhas sem expor stack trace.'
          : 'Early rejection of invalid payloads, sanitization, and isolated error handling without leaking stack traces.',
      },
      logs: {
        title: pt ? 'Análise de Logs HTTP & Sessão' : 'HTTP Logs & Session Auditing',
        body: pt
          ? 'Rastreamento de status 401/403/5xx, validação de cookies de sessão e eliminação de loops de login.'
          : 'Tracing 401/403/5xx responses, validating session cookies, and eliminating auth redirect loops.',
      },
      net: {
        title: pt ? 'Redes, Portas & Privacidade LGPD' : 'Networking, Ports & LGPD Privacy',
        body: pt
          ? 'Base do Bootcamp Santander/DIO (redes/portas), controle por PIN e fluxos em conformidade LGPD.'
          : 'Santander/DIO Bootcamp foundations (networks/ports), PIN gating, and LGPD privacy compliance.',
      },
    };
    const item = secDetails[secTab];
    return (
      <div className="concept-card concept-sec">
        <div className="concept-bar">
          <span>APPSEC · SANTANDER / DIO</span>
          <div className="concept-pills">
            {(
              [
                ['guard', 'Guard'],
                ['logs', 'HTTP'],
                ['net', 'Redes'],
              ] as const
            ).map(([key, label]) => (
              <button key={key} type="button" aria-pressed={secTab === key} onClick={() => setSecTab(key)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="concept-body">
          <small>Cibersegurança &amp; Segurança de Aplicações</small>
          <h4>{item.title}</h4>
          <p style={{ margin: 0, fontSize: 13, color: '#cbd5e1', lineHeight: 1.5 }}>{item.body}</p>
        </div>
      </div>
    );
  }

  if (id === 'pulso') {
    const headlines = {
      PT: 'Curadoria diária de tecnologia em português, inglês e espanhol.',
      EN: 'Daily tech curation delivered in Portuguese, English, and Spanish.',
      ES: 'Curaduría diaria de tecnología en portugués, inglés y español.',
    };
    return (
      <div className="concept-card concept-pulso">
        <div className="concept-bar">
          <span>PULSO · LIVE SERVERLESS</span>
          <div className="concept-pills">
            {(['PT', 'EN', 'ES'] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={pulseLang === code}
                onClick={() => setPulseLang(code)}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
        <div className="concept-body">
          <small>pulso.ninho-br.com · Double Opt-in</small>
          <h4>{headlines[pulseLang]}</h4>
          <div className="concept-arch">
            <span>Node.js</span>
            <span>Upstash Redis</span>
            <span>Resend</span>
            <span>Gemini API</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="concept-card concept-vtex">
      <div className="concept-bar">
        <span>VTEX IO · MASTER DATA &amp; FASTSTORE</span>
        <span>GRAPHQL</span>
      </div>
      <div className="concept-body">
        <small>Innovation Class · SKU #4821</small>
        <h4>{pt ? 'Perguntas & Respostas por SKU em tempo real' : 'Real-time SKU-linked Product Q&A'}</h4>
        <div className="concept-qa">
          <div>
            <b>Q:</b> {pt ? 'Compatível com Store Framework e FastStore?' : 'Compatible with Store Framework & FastStore?'}
          </div>
          <div>
            <b>A:</b> {pt ? 'Sim — persistência vinculada ao ID no Master Data.' : 'Yes — persisted per product ID in Master Data.'}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectMedia({ id, title, images, lang }: { id: string; title: string; images: string[]; lang: Lang }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [video, setVideo] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const pt = lang === 'pt';

  useEffect(() => {
    if (!expanded) return;
    const el = dialog.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    el?.showModal();
    return () => {
      el?.close();
      document.body.style.overflow = previous;
    };
  }, [expanded]);

  if (images.length === 0) {
    return (
      <div className={`project-media media-${id}`}>
        <ConceptPreview id={id} lang={lang} />
      </div>
    );
  }

  const caption =
    id === 'lume' && !/lume-(screen|focus)\.png$/.test(images[index])
      ? pt
        ? 'Conceito visual · material de divulgação'
        : 'Visual concept · promotional artwork'
      : images[index]?.endsWith('.svg')
        ? pt
          ? 'Capa ilustrada do projeto'
          : 'Illustrated project cover'
        : pt
          ? 'Telas de demonstração'
          : 'Demo screens';

  function close() {
    setExpanded(false);
    setVideo(false);
  }

  function move(direction: number) {
    setIndex((value) => (value + direction + images.length) % images.length);
  }

  return (
    <div className={`project-media media-${id}`}>
      <button
        className="media-preview"
        onClick={() => {
          setVideo(false);
          setExpanded(true);
        }}
        aria-label={`${pt ? 'Ampliar' : 'Enlarge'} ${title}`}
      >
        <img src={asset(images[index])} alt={`${title} — ${caption} ${index + 1}`} loading="lazy" />
        <span className="media-expand">↗ {pt ? 'Explorar' : 'Explore'}</span>
      </button>
      <div className="media-toolbar">
        <span>{caption}</span>
        <span>
          {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
      </div>
      <div className="media-actions">
        {images.length > 1 && (
          <div className="media-thumbs">
            {images.map((src, i) => (
              <button
                key={src}
                aria-label={`${pt ? 'Ver imagem' : 'View image'} ${i + 1}: ${title}`}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                <img src={asset(src)} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
        {id === 'ninho' && (
          <button
            className="video-trigger"
            onClick={() => {
              setVideo(true);
              setExpanded(true);
            }}
          >
            ▷ {pt ? 'Assistir demonstração' : 'Watch demo'}
          </button>
        )}
      </div>
      {expanded && (
        <dialog
          className="media-dialog"
          ref={dialog}
          onCancel={close}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          onKeyDown={(event) => {
            if (!video && event.key === 'ArrowRight') move(1);
            if (!video && event.key === 'ArrowLeft') move(-1);
          }}
        >
          <div className="viewer-header">
            <div>
              <strong>{title}</strong>
              <p>{video ? (pt ? 'Vídeo de demonstração' : 'Demo video') : caption}</p>
            </div>
            <button autoFocus onClick={close} aria-label={pt ? 'Fechar galeria' : 'Close gallery'}>
              ✕
            </button>
          </div>
          {video ? (
            <video
              src={asset('/projects/ninho-tour.mp4')}
              controls
              playsInline
              preload="metadata"
              poster={asset(images[0])}
              aria-label={pt ? 'Demonstração do Ninho' : 'Ninho demo'}
            />
          ) : (
            <img
              className="viewer-image"
              src={asset(images[index])}
              alt={`${title} — ${caption} ${index + 1}`}
            />
          )}
          {!video && images.length > 1 && (
            <div className="viewer-navigation">
              <button onClick={() => move(-1)} aria-label={pt ? 'Imagem anterior' : 'Previous image'}>
                ←
              </button>
              <span aria-live="polite">
                {index + 1} / {images.length}
              </span>
              <button onClick={() => move(1)} aria-label={pt ? 'Próxima imagem' : 'Next image'}>
                →
              </button>
            </div>
          )}
        </dialog>
      )}
    </div>
  );
}
