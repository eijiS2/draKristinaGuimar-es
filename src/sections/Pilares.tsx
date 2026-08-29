import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal';
import { MOTIFS } from '@/components/PilarMotif';
import { PILARES } from '@/lib/site';

/**
 * Pilares (fase clara). Blocos editoriais em linha — não cards de ícone.
 * Cada pilar traz um motivo de traço próprio, alinhado à malha celular.
 */
export function Pilares() {
  return (
    <section
      id="pilares"
      aria-labelledby="pilares-title"
      className="bg-porcelain py-3xl text-on-porcelain"
    >
      <div className="u-shell">
        <SectionHeading
          id="pilares-title"
          eyebrow="Serviços"
          tone="porcelain"
          title={
            <>
              Três eixos, uma mesma <em>lógica</em>
            </>
          }
          intro="Facial, corporal e capilar não são catálogos separados: são leituras diferentes do mesmo princípio — estimular o tecido a se reconstruir, respeitando o tempo dele."
          className="max-w-content"
        />

        <RevealGroup as="ul" className="mt-2xl flex flex-col" stagger={0.1}>
          {PILARES.map((pilar, index) => {
            const Motif = MOTIFS[pilar.id as keyof typeof MOTIFS];
            return (
              <RevealItem
                as="li"
                key={pilar.id}
                className="group border-t-hairline border-on-porcelain/15 last:border-b-hairline"
              >
                <div className="grid items-start gap-md py-xl md:grid-cols-12 md:gap-lg">
                  {/* Índice + motivo */}
                  <div className="flex items-center gap-md md:col-span-3 md:flex-col md:items-start md:gap-lg">
                    <p className="u-eyebrow text-clay-deep">{pilar.eyebrow}</p>
                    <Motif className="h-[3.5rem] w-[3.5rem] text-clay-deep transition-transform duration-reveal ease-editorial group-hover:-translate-y-3xs motion-reduce:group-hover:translate-y-0 md:h-[5.5rem] md:w-[5.5rem]" />
                  </div>

                  {/* Texto */}
                  <div className="flex flex-col gap-md md:col-span-6">
                    <h3 className="text-h3 font-light text-on-porcelain">{pilar.title}</h3>
                    <p className="max-w-prose text-body text-on-porcelain-muted">
                      {pilar.description}
                    </p>
                    <a
                      href="#contato"
                      className="u-underline-grow inline-flex min-h-tap items-center gap-2xs self-start text-eyebrow font-medium uppercase tracking-eyebrow text-clay-deep"
                    >
                      Conhecer tratamentos
                      <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span className="sr-only"> de estética {pilar.eyebrow.toLowerCase()}</span>
                    </a>
                  </div>

                  {/* Lista de protocolos */}
                  <ul className="flex flex-col gap-2xs border-l-hairline border-bronze/40 pl-md md:col-span-3">
                    {pilar.treatments.map((treatment) => (
                      <li key={treatment} className="text-sm text-on-porcelain-muted">
                        {treatment}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="sr-only">
                  {index + 1} de {PILARES.length}
                </span>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal className="mt-lg">
          <p className="max-w-prose text-sm text-on-porcelain-muted">
            A indicação de qualquer procedimento depende de avaliação presencial. Esta página tem
            caráter informativo e não substitui a consulta.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
