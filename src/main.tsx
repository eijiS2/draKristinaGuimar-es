import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/* Fontes self-hosted via @fontsource — nada de <link> para CDN do Google:
   evita bloqueio de render e uma conexão a terceiro no caminho crítico.

   Fraunces: variante com o eixo `opsz` (optical size), não a padrão só-peso.
   O eixo óptico é o que dá à display o contraste alto que o briefing pede, e
   a itálica REAL evita o falso oblíquo sintetizado pelo navegador — o itálico
   é recurso tipográfico deliberado aqui, não pode ser simulado.
   Custo: ~67kB (roman) + ~81kB (itálico) no subset latin, com font-display:
   swap. Se o orçamento de performance apertar, trocar por `wght.css` /
   `wght-italic.css` (~37kB + ~46kB) sacrificando o optical sizing.

   Work Sans: apenas os dois pesos realmente usados (400 e 500). */
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource/work-sans/400.css';
import '@fontsource/work-sans/500.css';

import './styles/global.css';
import App from './App';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
