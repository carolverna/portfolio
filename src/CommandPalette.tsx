import { useEffect, useMemo, useState } from 'react';

import { PROFILE_LINKS, type Lang } from './i18n';

interface CommandPaletteProps {
  lang: Lang;
  open: boolean;
  title: string;
  empty: string;
  onClose: () => void;
  onLang: () => void;
}

export function CommandPalette({ lang, open, title, empty, onClose, onLang }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const pt = lang === 'pt';

  const actions = useMemo(
    () => [
      { id: 'servicos', label: pt ? 'Fit para Vaga (Modo Recrutador)' : 'Role Fit (Recruiter Mode)', run: () => location.assign('#servicos') },
      { id: 'experiencia', label: pt ? 'Trajetória & Experiência (Avanti, TIM, Globo, Ogui)' : 'Experience & Track Record', run: () => location.assign('#experiencia') },
      { id: 'ecommerce', label: pt ? 'E-commerce VTEX IO (Demo interativa)' : 'VTEX IO E-commerce (Interactive Demo)', run: () => location.assign('#ecommerce') },
      { id: 'projetos', label: pt ? 'Projetos (Pulso, Ninho, Encaixa, Lume)' : 'Projects (Pulso, Ninho, Encaixa, Lume)', run: () => location.assign('#projetos') },
      { id: 'studio', label: 'Ninho Studeo / Ateliê', run: () => location.assign('#studio') },
      { id: 'stack', label: pt ? 'Stack & Formação' : 'Stack & Education', run: () => location.assign('#stack') },
      { id: 'curriculo', label: pt ? 'Abrir Currículo (HTML / PDF)' : 'Open Resume (Print / PDF)', run: () => window.open('./curriculo-ana-carolina.html', '_blank') },
      { id: 'linkedin', label: 'LinkedIn (anacarolinaverna)', run: () => window.open(PROFILE_LINKS.linkedin, '_blank') },
      { id: 'github', label: 'GitHub (carolverna)', run: () => window.open(PROFILE_LINKS.github, '_blank') },
      { id: 'mail', label: pt ? `Copiar e-mail (${PROFILE_LINKS.email})` : `Copy email (${PROFILE_LINKS.email})`, run: () => navigator.clipboard.writeText(PROFILE_LINKS.email) },
      { id: 'whats', label: 'WhatsApp · (21) 96551-7422', run: () => window.open(PROFILE_LINKS.whatsapp, '_blank') },
      { id: 'lang', label: pt ? 'Switch to English' : 'Mudar para Português', run: onLang },
    ],
    [pt, onLang],
  );

  const visible = actions.filter((action) => action.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  return (
    <div className="cmd-back" onClick={onClose} role="presentation">
      <div
        className="cmd"
        role="dialog"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <p className="cmd-kicker">{title}</p>
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={pt ? 'Buscar comando…' : 'Search command…'}
        />
        <ul>
          {visible.length === 0 ? <li className="empty">{empty}</li> : null}
          {visible.map((action) => (
            <li key={action.id}>
              <button
                type="button"
                onClick={() => {
                  action.run();
                  onClose();
                }}
              >
                {action.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
