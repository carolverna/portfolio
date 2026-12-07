import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { App } from './App';

document.title = 'Ana Carolina Verna · Front-end, VTEX IO e Produtos Digitais';
document.documentElement.lang = 'pt-BR';

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
);
