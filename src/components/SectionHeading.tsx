import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type Tone = 'ink' | 'porcelain';

export function Eyebrow({
  children,
  tone = 'ink',
  className = '',
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const color = tone === 'ink' ? 'text-regen' : 'text-clay-deep';
  return (
    <p className={`u-eyebrow flex items-center gap-2xs ${color} ${className}`}>
      <span aria-hidden="true" className="h-px w-lg bg-current opacity-50" />
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  /** id do <h2> — usado pelo aria-labelledby da <section>. */
  id?: string;
  eyebrow: string;
  /** Use <em> para a única palavra em itálico da headline. */
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  tone = 'ink',
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const titleColor = tone === 'ink' ? 'text-on-ink' : 'text-on-porcelain';
  const introColor = tone === 'ink' ? 'text-on-ink-muted' : 'text-on-porcelain-muted';
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start';

  return (
    <Reveal className={`flex flex-col gap-md ${alignment} ${className}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 id={id} className={`max-w-[19ch] text-h2 ${titleColor} [&_em]:font-light [&_em]:italic`}>
        {title}
      </h2>
      {intro ? <p className={`max-w-prose text-body-lg ${introColor}`}>{intro}</p> : null}
    </Reveal>
  );
}
