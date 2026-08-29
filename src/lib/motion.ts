import type { Variants, Transition } from 'framer-motion';

/** Curva editorial única do projeto (espelha --ease-out-editorial). */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const revealTransition: Transition = {
  duration: 0.56,
  ease: EASE_EDITORIAL,
};

/**
 * Reveal padrão de scroll: opacity + translateY(20px → 0).
 * Apenas transform/opacity — nunca width/height.
 */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};

/** Container que escalona filhos em 80ms. */
export const staggerVariants = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Revelação por linha da headline do hero (clip-path + translateY). */
export const lineRevealVariants: Variants = {
  hidden: { opacity: 0, y: '0.5em', clipPath: 'inset(0 0 105% 0)' },
  visible: {
    opacity: 1,
    y: '0em',
    clipPath: 'inset(-25% -10% -25% 0)',
    transition: { duration: 0.68, ease: EASE_EDITORIAL },
  },
};

/** Viewport padrão dos reveals: dispara uma vez, com margem confortável. */
export const revealViewport = { once: true, amount: 0.25, margin: '0px 0px -10% 0px' } as const;
