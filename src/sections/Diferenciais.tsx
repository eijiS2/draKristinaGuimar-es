import { SectionHeading } from '@/components/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/Reveal';
import { MeshDivider } from '@/components/MeshDivider';
import { DIFERENCIAIS } from '@/lib/site';

/**
 * Diferenciais (volta à fase escura).
 * Afirmações editoriais em tipografia grande — sem ícone + título genérico.
 */
export function Diferenciais() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-title"
      className="relative bg-ink py-3xl"
    >
      <div className="u-shell">
        <SectionHeading
          id="diferenciais-title"
          eyebrow="Diferenciais"
          tone="ink"
          title={
            <>
              O que aqui é <em>inegociável</em>
            </>
          }
        />

        <RevealGroup as="ul" stagger={0.08} className="mt-2xl flex flex-col">
          {DIFERENCIAIS.map((item) => (
            <RevealItem
              as="li"
              key={item.index}
              className="group grid gap-md border-t-hairline border-on-ink/12 py-xl last:border-b-hairline md:grid-cols-12 md:gap-lg"
            >
              <p
                aria-hidden="true"
                className="font-display text-h5 font-light text-bronze transition-colors duration-micro group-hover:text-regen md:col-span-1"
              >
                {item.index}
              </p>
              <h3 className="text-h3 font-light text-on-ink md:col-span-6 md:pr-lg">
                {item.statement}
              </h3>
              <p className="max-w-prose text-body text-on-ink-muted md:col-span-5">{item.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <MeshDivider tone="ink" className="mt-3xl" seed={9021} />
    </section>
  );
}
