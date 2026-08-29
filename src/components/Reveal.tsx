import type { ReactNode } from 'react';
import { createElement } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { revealVariants, staggerVariants, revealViewport } from '@/lib/motion';

/**
 * Mapa estático de tags animadas. Resolver motion(tag) dentro do render
 * criaria um componente novo a cada ciclo e remontaria a subárvore.
 */
const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  p: motion.p,
  span: motion.span,
  h2: motion.h2,
  h3: motion.h3,
  figure: motion.figure,
  blockquote: motion.blockquote,
} as const;

export type RevealTag = keyof typeof MOTION_TAGS;

type BaseProps = {
  children: ReactNode;
  as?: RevealTag;
  className?: string;
};

/**
 * Reveal de scroll: opacity + translateY(20px → 0), 560ms ease-out.
 * Com prefers-reduced-motion o conteúdo é renderizado direto no estado
 * final — nunca fica invisível esperando uma animação que não vai rodar.
 */
export function Reveal({
  children,
  as = 'div',
  className,
  delay = 0,
}: BaseProps & { delay?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return createElement(as, { className }, children);

  const Tag = MOTION_TAGS[as];
  return (
    <Tag
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}

/** Orquestra o stagger entre irmãos. Os filhos devem ser <RevealItem>. */
export function RevealGroup({
  children,
  as = 'div',
  className,
  stagger = 0.08,
}: BaseProps & { stagger?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return createElement(as, { className }, children);

  const Tag = MOTION_TAGS[as];
  return (
    <Tag
      className={className}
      variants={staggerVariants(stagger)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({ children, as = 'div', className }: BaseProps) {
  const reduced = useReducedMotion();
  if (reduced) return createElement(as, { className }, children);

  const Tag = MOTION_TAGS[as];
  return (
    <Tag className={className} variants={revealVariants}>
      {children}
    </Tag>
  );
}
