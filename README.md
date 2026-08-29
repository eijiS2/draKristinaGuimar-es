# Kristina Guimarães · Estética Regenerativa

Site institucional one-page da clínica boutique de estética regenerativa facial, corporal e capilar em Mogi das Cruzes (SP).

**Conceito:** _Regeneração é o novo luxo._ O scroll alterna entre fase escura (`ink` — reparo noturno) e fase clara (`porcelain`/`sand` — luminosidade diurna), espelhando o ciclo de regeneração celular. O motivo assinatura é uma **malha celular** vetorial gerada em código (`CellularMesh`), não uma imagem.

## Rodando o projeto

```bash
npm install
```

```bash
npm run dev
```

Abre em `http://localhost:5173`.

| Script            | O que faz                                        |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Servidor de desenvolvimento                      |
| `npm run build`   | Type-check (`tsc -b`) + build de produção        |
| `npm run preview` | Serve o `dist/` gerado                           |
| `npm run lint`    | ESLint (falha com qualquer warning)              |
| `npm run format`  | Prettier                                         |

## Stack

Vite · React 18 · TypeScript · Tailwind (config 100% customizada) · Framer Motion · react-hook-form + zod · lucide-react · fontes self-hosted via `@fontsource`.

Sem lib de rotas: navegação por âncoras com scroll suave. A Política de Privacidade está inline no rodapé (`#privacidade`); se o texto jurídico crescer, mover para rota própria com `react-router-dom`.

## Onde preencher o conteúdo

Quase tudo que falta está em **um único arquivo**:

### `src/lib/site.ts` — comece por aqui

Marcado com `TODO_CLINICA` e `[CONTEÚDO A DEFINIR: ...]`:

- `CLINIC.address` — rua, número, bairro, CEP, latitude e longitude
- `CLINIC.phoneDisplay` / `phoneE164` / `whatsappE164` — telefone e WhatsApp
- `CLINIC.email`
- `CLINIC.legal` — responsável técnico, CRM/UF, RQE, CNPJ
- `CLINIC.social` — Instagram e Facebook
- `CLINIC.hours` — horários reais de funcionamento
- `PILARES[].treatments` — lista final de protocolos de cada eixo
- `DEPOIMENTOS` — depoimentos reais, com autorização escrita

O código **degrada com elegância** enquanto os dados não existem: o botão de WhatsApp aponta para o formulário, o "Como chegar" e o mapa ficam desabilitados com um aviso, e os ícones sociais somem. Assim que você preencher, tudo passa a funcionar sozinho.

### Outros pontos

| Onde                        | O que falta                                                                 |
| --------------------------- | --------------------------------------------------------------------------- |
| `src/sections/Sobre.tsx`    | Biografia, filosofia de atendimento, credenciais e a citação em destaque      |
| `src/sections/Hero.tsx`     | Retrato profissional da Dra. Kristina (substituir o bloco placeholder)        |
| `src/sections/Resultados.tsx` | Fotos dos casos — **leia o aviso regulatório no topo do arquivo antes**     |
| `src/components/Footer.tsx` | Texto da Política de Privacidade (LGPD) e o encarregado de dados (DPO)        |
| `index.html`                | `TODO_DOMINIO`, `og-image.jpg` (1200×630) e todos os `TODO_` do JSON-LD       |
| `public/robots.txt`, `public/sitemap.xml` | Domínio real                                                  |
| `public/`                   | Exportar `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` a partir de `favicon.svg` |

**Headlines e textos editoriais** já escritos (hero, pilares, jornada, diferenciais) são **exemplos de tom**, sinalizados em comentário no código. Microcopy de UI (labels, mensagens de erro e sucesso, botões) é definitiva.

### Formulário de contato

Copie `.env.example` para `.env` e defina o endpoint:

```bash
cp .env.example .env
```

```
VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx
```

Sem essa variável o formulário roda em **modo demonstração**: valida tudo, mostra o estado de sucesso e não envia nada — com um aviso visível no próprio formulário para que ninguém publique achando que está funcionando.

## Design system

Fonte única de verdade em **`src/styles/tokens.css`**, espelhada em **`tailwind.config.ts`**. A paleta, a escala tipográfica, o espaçamento e os raios padrão do Tailwind foram **substituídos**, não estendidos — não existe `bg-blue-500` nem `p-4` neste projeto.

Espaçamento nomeado: `3xs 2xs xs sm md lg xl 2xl 3xl 4xl 5xl` (+ `tap` = 44px).
Tipografia: `eyebrow sm body body-lg h5 h4 h3 h2 h1` (escala ~1.25, fluida via `clamp`).

### Três tokens além da tabela do briefing

Adicionados por necessidade de contraste, não por gosto — os originais continuam intactos para o uso previsto:

| Token          | Hex       | Por quê                                                                             |
| -------------- | --------- | ----------------------------------------------------------------------------------- |
| `clay-deep`    | `#8F4B31` | `clay` puro rende 4,2:1 como fundo de botão e 4,1:1 sobre `porcelain` — abaixo do AA |
| `clay-light`   | `#D98C6B` | `clay` rende 3,3:1 como **texto** sobre `ink` — usado só em mensagens de erro        |
| `bronze-light` | `#BC9962` | `bronze` rende 4,27:1 como **texto** sobre `ink-soft` — usado só em rótulos          |

`bronze` continua sendo o metálico cirúrgico dos divisores e do anel de foco; `clay` continua sendo o acento quente.

## Acessibilidade — o que foi verificado

Auditado por medição no DOM, não por inspeção visual:

- **Contraste AA:** 0 falhas em todos os pares texto/fundo renderizados (auditoria varre cada nó de texto, compõe o fundo real através dos ancestrais e aplica o limiar 4,5:1 / 3:1 para texto grande)
- **Alvos de toque:** 44×44 mínimo em botões e links no mobile. A única exceção é o link inline "Política de Privacidade" dentro do texto do consentimento — coberto pela exceção de link em linha da WCAG 2.5.8
- **Foco de teclado:** anel em `--color-bronze` com halo escuro externo, porque o bronze sozinho rende 2,6:1 sobre `porcelain` (abaixo dos 3:1 exigidos para indicador não textual)
- **Drawer mobile:** foco preso, Tab circular, `Esc` fecha, foco devolvido ao gatilho, scroll do body travado sem layout shift, fecha sozinho ao cruzar para desktop
- **Carrossel:** setas, dots, swipe, `←`/`→` e `aria-live="polite"` anunciando "Depoimento X de Y"
- **Formulário:** `aria-invalid`, `aria-describedby`, erros com `role="alert"`, status com `role="status"`
- **Estrutura:** um único `<h1>`, hierarquia sem saltos, landmarks nomeados, skip link
- **Sem scroll horizontal** em 375 / 768 / 1024 / 1440

### Reduced motion

Todo componente animado tem fallback estático. `Reveal`/`RevealGroup`/`RevealItem` renderizam o elemento simples (sem Framer Motion) quando `prefers-reduced-motion: reduce` — o conteúdo nunca fica invisível esperando uma animação que não vai rodar. O drift da malha e o pulso do WhatsApp somem via `motion-reduce:`, e o `global.css` neutraliza o resto.

## Performance

- Fontes self-hosted, `font-display: swap`, subsets por `unicode-range`
- Mapa do Google carrega **só sob clique** (fachada) — economiza ~300kB e evita cookies de terceiro no load (perf + LGPD)
- Chunks separados para `framer-motion` e para a stack de formulário
- Animações só em `transform`/`opacity`

**Antes de medir Lighthouse:** rode `npm run build && npm run preview` e meça o `dist/`. Em `npm run dev` o número não vale (React em modo desenvolvimento, sem minificação).

## ⚠️ Antes de publicar — publicidade médica

A seção **Resultados** tem um aviso longo no topo do arquivo. Em resumo: a Resolução CFM 1.974/2011 **veda ao médico** divulgar imagens de "antes e depois". Conselhos de outras profissões da área estética têm regras próprias. **Confirme com o responsável técnico e com o conselho de classe da profissional** se a publicação é permitida no caso dela — se não for, essa seção deve virar uma galeria do espaço e do atendimento, sem comparativo de resultado.

Nenhum texto do site promete resultado, e os termos "cura", "garantido", "definitivo" e superlativos comparativos não aparecem em lugar nenhum. Mantenha assim ao substituir os placeholders.

## Estrutura

```
src/
  assets/        # (vazio — a malha assinatura é gerada em código)
  components/    # Header, Footer, WhatsAppButton, Button, Field, Reveal,
                 # CellularMesh, MeshDivider, PilarMotif, SectionHeading
  sections/      # Hero, Sobre, Pilares, Jornada, Diferenciais, Resultados,
                 # Depoimentos, Localizacao, Contato
  lib/           # site.ts (conteúdo), schemas zod, motion, hooks
  styles/        # tokens.css, global.css
```
