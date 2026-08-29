import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { MeshDivider } from '@/components/MeshDivider';
import { CLINIC } from '@/lib/site';

/** TODO_CLINICA — credenciais reais. Nada aqui deve ser inventado. */
const CREDENCIAIS = [
  { label: 'Formação', value: '[CONTEÚDO A DEFINIR: graduação e instituição]' },
  { label: 'Registro', value: `${CLINIC.legal.crm} · ${CLINIC.legal.rqe}` },
  { label: 'Especialização', value: '[CONTEÚDO A DEFINIR: títulos e certificações]' },
  { label: 'Atualização', value: '[CONTEÚDO A DEFINIR: cursos, congressos, afiliações]' },
];

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative bg-ink py-3xl">
      <div className="u-shell grid gap-2xl lg:grid-cols-12">
        {/* A headline acompanha a leitura da coluna longa à direita. */}
        <div className="lg:col-span-5 lg:sticky lg:top-[7rem] lg:self-start">
          <SectionHeading
            id="sobre-title"
            eyebrow="Sobre"
            title={
              <>
                Quem <em>conduz</em> o tratamento
              </>
            }
            tone="ink"
          />
        </div>

        <div className="flex flex-col gap-xl lg:col-span-7">
          <RevealGroup className="flex flex-col gap-md">
            {/* TODO_CLINICA — bio real, escrita ou revisada pela profissional. */}
            <RevealItem as="p" className="max-w-prose text-body-lg text-on-ink">
              [CONTEÚDO A DEFINIR: biografia curta da Dra. Kristina Guimarães — trajetória, o que a
              levou à estética regenerativa, quantos anos de atuação e em que contextos. 3 a 5
              linhas.]
            </RevealItem>
            <RevealItem as="p" className="max-w-prose text-body text-on-ink-muted">
              [CONTEÚDO A DEFINIR: filosofia de atendimento — como a consulta é conduzida, o que a
              paciente pode esperar da primeira visita, qual o critério para indicar ou
              desaconselhar um procedimento.]
            </RevealItem>
          </RevealGroup>

          <Reveal>
            <blockquote className="border-l-2 border-bronze/60 pl-md">
              <p className="font-display text-h3 font-light italic text-on-ink">
                {/* EXEMPLO de tom — substituir por citação real da profissional. */}
                “Regenerar não é acelerar. É devolver ao corpo a condição de fazer o que ele já sabe
                fazer.”
              </p>
              <footer className="mt-xs u-eyebrow text-on-ink-muted">
                — {CLINIC.name}{' '}
                <span className="normal-case tracking-normal opacity-70">[citação a validar]</span>
              </footer>
            </blockquote>
          </Reveal>

          <RevealGroup
            as="ul"
            className="grid gap-px overflow-hidden rounded-lg bg-on-ink/10 sm:grid-cols-2"
          >
            {CREDENCIAIS.map((item) => (
              <RevealItem
                as="li"
                key={item.label}
                className="bg-ink-soft p-md transition-colors duration-micro hover:bg-ink-soft/70"
              >
                <p className="u-eyebrow text-bronze-light">{item.label}</p>
                <p className="mt-2xs text-body text-on-ink">{item.value}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>

      <MeshDivider tone="ink" className="mt-3xl" seed={331} />
    </section>
  );
}
