import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { CellularMesh } from '@/components/CellularMesh';
import { Button } from '@/components/Button';
import { whatsappUrl } from '@/lib/site';
import { lineRevealVariants, staggerVariants, EASE_EDITORIAL } from '@/lib/motion';

/* EXEMPLO de copy — headline e subheadline são placeholders estruturais
   no tom editorial da marca. Validar com a clínica antes do go-live. */
const HEADLINE_LINES = [
  <>Regeneração</>,
  <>
    é o novo <em className="font-light italic">luxo</em>.
  </>,
];

export function Hero() {
  const reduced = useReducedMotion();
  const wa = whatsappUrl('Olá! Vim pelo site e gostaria de agendar uma avaliação.');

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink pb-2xl pt-4xl md:pb-3xl"
    >
      {/* Camada ambiente: malha celular com drift lento atrás do retrato */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-[12%] right-[-24%] w-[110%] text-regen/25 md:right-[-14%] md:w-[78%]"
      >
        <CellularMesh variant="ambient" className="h-full w-full" />
      </div>
      {/* Vinheta que ancora o texto sobre a malha */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink from-20% via-ink/80 via-55% to-transparent md:via-ink/45"
      />

      <div className="u-shell relative grid gap-2xl md:grid-cols-12 md:items-center">
        <motion.div
          className="flex flex-col gap-lg md:col-span-7"
          variants={staggerVariants(0.1, 0.15)}
          initial={reduced ? false : 'hidden'}
          animate="visible"
        >
          <motion.p
            variants={lineRevealVariants}
            className="u-eyebrow flex items-center gap-xs text-regen"
          >
            <span aria-hidden="true" className="h-px w-lg bg-current opacity-50" />
            Mogi das Cruzes · Clínica Boutique
          </motion.p>

          <h1 id="hero-title" className="text-h1 font-light text-on-ink [text-wrap:balance]">
            {HEADLINE_LINES.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <motion.span className="block" variants={lineRevealVariants}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={lineRevealVariants}
            className="max-w-prose text-body-lg text-on-ink-muted"
          >
            Estética facial, corporal e capilar conduzida com tempo clínico, critério e discrição.
            Aqui, o cuidado acompanha o ritmo da sua própria biologia.
          </motion.p>

          <motion.div variants={lineRevealVariants} className="flex flex-wrap items-center gap-xs">
            <Button href="#contato" variant="primary" size="lg">
              Agendar Avaliação
            </Button>
            <Button
              href={wa ?? '#contato'}
              variant="outline-light"
              size="lg"
              {...(wa ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              Falar no WhatsApp
            </Button>
          </motion.div>
        </motion.div>

        {/* [FOTO: retrato profissional da Dra. Kristina]
            Substituir este bloco por <img> em WebP/AVIF com fallback,
            width/height explícitos e fetchpriority="high". */}
        <motion.figure
          className="relative md:col-span-5"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE_EDITORIAL }}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border-hairline border-on-ink/12 bg-ink-soft">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2xs px-md text-center">
              <span className="u-eyebrow text-bronze-light">Foto</span>
              <p className="max-w-[24ch] text-sm text-on-ink-muted">
                [CONTEÚDO A DEFINIR: retrato profissional da Dra. Kristina Guimarães — enquadramento
                vertical, fundo escuro]
              </p>
            </div>
            {/* Fios metálicos em cantos opostos: enquadramento assinado */}
            <span aria-hidden="true" className="absolute left-md top-md h-lg w-px bg-bronze/60" />
            <span aria-hidden="true" className="absolute left-md top-md h-px w-lg bg-bronze/60" />
            <span
              aria-hidden="true"
              className="absolute bottom-md right-md h-lg w-px bg-bronze/60"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-md right-md h-px w-lg bg-bronze/60"
            />
          </div>
          <figcaption className="mt-xs text-sm text-on-ink-muted">
            [CONTEÚDO A DEFINIR: legenda com nome, CRM e RQE]
          </figcaption>
        </motion.figure>
      </div>

      <div className="u-shell mt-2xl hidden md:block">
        <motion.a
          href="#sobre"
          className="inline-flex min-h-tap w-fit items-center gap-2xs text-on-ink-muted transition-colors duration-micro hover:text-regen"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
          <span className="u-eyebrow">Continuar</span>
        </motion.a>
      </div>
    </section>
  );
}
