import { SectionHeading } from '@/components/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/Reveal';
import { JORNADA } from '@/lib/site';

/**
 * Jornada (fase clara, superfície sand).
 * Única seção numerada do site — aqui a numeração descreve uma sequência
 * real de etapas, não é ornamento.
 */
export function Jornada() {
  return (
    <section
      id="jornada"
      aria-labelledby="jornada-title"
      className="bg-sand py-3xl text-on-porcelain"
    >
      <div className="u-shell">
        <SectionHeading
          id="jornada-title"
          eyebrow="Jornada"
          tone="porcelain"
          title={
            <>
              Quatro etapas, nesta <em>ordem</em>
            </>
          }
          intro="Nenhuma delas é pulada. É esse encadeamento que separa um protocolo clínico de um procedimento avulso."
        />

        <div className="relative mt-2xl">
          {/* Linha conectora — decorativa. Horizontal no desktop, vertical no mobile. */}
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-0 h-full w-px bg-gradient-to-b from-bronze/10 via-bronze/60 to-bronze/10 md:left-0 md:top-[7px] md:h-px md:w-full md:bg-gradient-to-r"
          />

          <RevealGroup as="ol" stagger={0.09} className="grid gap-xl md:grid-cols-4 md:gap-lg">
            {JORNADA.map((etapa) => (
              <RevealItem
                as="li"
                key={etapa.step}
                className="group relative pl-xl md:pl-0 md:pt-lg"
              >
                {/* Nó da malha sobre a linha conectora */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[3px] flex h-[15px] w-[15px] items-center justify-center rounded-pill border-hairline border-bronze bg-sand md:top-0"
                >
                  <span className="h-[5px] w-[5px] rounded-pill bg-bronze transition-transform duration-micro group-hover:scale-150 motion-reduce:group-hover:scale-100" />
                </span>

                <p className="font-display text-h4 font-light text-clay-deep">{etapa.step}</p>
                <h3 className="mt-2xs text-h5 font-light text-on-porcelain">{etapa.title}</h3>
                <p className="mt-xs text-body text-on-porcelain-muted md:pr-md">{etapa.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
