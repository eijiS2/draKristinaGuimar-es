import { useCallback, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { DEPOIMENTOS } from '@/lib/site';
import { EASE_EDITORIAL } from '@/lib/motion';

const TOTAL = DEPOIMENTOS.length;
const SWIPE_THRESHOLD = 60;

/**
 * Carrossel acessível: setas, dots, swipe e navegação por teclado
 * (← / →). A troca de slide é anunciada por uma região aria-live polite.
 */
export function Depoimentos() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  const go = useCallback((next: number) => {
    setIndex(((next % TOTAL) + TOTAL) % TOTAL);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(index - 1);
    }
  };

  return (
    <section id="depoimentos" aria-labelledby="depoimentos-title" className="bg-ink py-3xl">
      <div className="u-shell">
        <SectionHeading
          id="depoimentos-title"
          eyebrow="Depoimentos"
          tone="ink"
          title={
            <>
              Nas palavras de quem <em>voltou</em>
            </>
          }
        />

        <div
          role="group"
          aria-roledescription="carrossel"
          aria-label="Depoimentos de pacientes"
          onKeyDown={onKeyDown}
          className="mt-2xl"
        >
          <div className="overflow-hidden">
            <motion.ul
              className="flex"
              animate={{ x: `-${index * 100}%` }}
              transition={reduced ? { duration: 0 } : { duration: 0.55, ease: EASE_EDITORIAL }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -SWIPE_THRESHOLD) go(index + 1);
                else if (info.offset.x > SWIPE_THRESHOLD) go(index - 1);
              }}
            >
              {DEPOIMENTOS.map((item, i) => (
                <li
                  key={i}
                  aria-hidden={i !== index}
                  aria-roledescription="slide"
                  aria-label={`Depoimento ${i + 1} de ${TOTAL}`}
                  className="w-full shrink-0 px-3xs"
                >
                  <figure className="flex h-full flex-col gap-lg rounded-lg border-hairline border-on-ink/12 bg-ink-soft p-lg md:p-xl">
                    <span
                      aria-hidden="true"
                      className="font-display text-h2 leading-none text-bronze/60"
                    >
                      “
                    </span>
                    <blockquote className="max-w-prose font-display text-h4 font-light italic text-on-ink">
                      {item.quote}
                    </blockquote>
                    <figcaption className="mt-auto">
                      <p className="text-body font-medium text-on-ink">{item.author}</p>
                      <p className="u-eyebrow mt-3xs text-on-ink-muted">{item.context}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Anúncio da troca de slide para tecnologia assistiva */}
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            Depoimento {index + 1} de {TOTAL}
          </p>

          <div className="mt-lg flex items-center justify-between gap-md">
            <ul className="flex items-center gap-3xs">
              {DEPOIMENTOS.map((_, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Ir para o depoimento ${i + 1}`}
                    aria-current={i === index ? 'true' : undefined}
                    className="group flex h-tap w-tap items-center justify-center"
                  >
                    <span
                      className={[
                        'h-[6px] rounded-pill transition-[width,background-color] duration-micro ease-editorial',
                        i === index
                          ? 'w-lg bg-regen'
                          : 'w-[6px] bg-on-ink/30 group-hover:bg-on-ink/60',
                      ].join(' ')}
                    />
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2xs">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Depoimento anterior"
                className="inline-flex h-tap w-tap items-center justify-center rounded-pill border-hairline border-on-ink/20 text-on-ink transition-colors duration-micro hover:border-regen hover:text-regen"
              >
                <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Próximo depoimento"
                className="inline-flex h-tap w-tap items-center justify-center rounded-pill border-hairline border-on-ink/20 text-on-ink transition-colors duration-micro hover:border-regen hover:text-regen"
              >
                <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
