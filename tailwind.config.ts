import type { Config } from 'tailwindcss';

/**
 * Config 100% customizada: paleta, escala tipográfica, espaçamento e raios
 * padrão do Tailwind foram SUBSTITUÍDOS (não estendidos) pelos tokens da marca.
 * Espelha src/styles/tokens.css.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // -------- Cor (substitui a paleta padrão por completo) --------------
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      ink: {
        DEFAULT: '#1B2420',
        soft: '#26332C',
      },
      porcelain: '#EFE9DE',
      sand: '#E4D9C7',
      regen: '#8FA381',
      bronze: {
        DEFAULT: '#B08D57',
        light: '#BC9962',
      },
      clay: {
        DEFAULT: '#A85C3F',
        deep: '#8F4B31',
        light: '#D98C6B',
      },
      'on-ink': {
        DEFAULT: '#F2EEE6',
        muted: '#B3BCAF',
      },
      'on-porcelain': {
        DEFAULT: '#241F1B',
        muted: '#5A544C',
      },
    },

    // -------- Espaçamento (escala nomeada da marca) ---------------------
    spacing: {
      0: '0px',
      px: '1px',
      '3xs': 'var(--space-3xs)',
      '2xs': 'var(--space-2xs)',
      xs: 'var(--space-xs)',
      sm: 'var(--space-sm)',
      md: 'var(--space-md)',
      lg: 'var(--space-lg)',
      xl: 'var(--space-xl)',
      '2xl': 'var(--space-2xl)',
      '3xl': 'var(--space-3xl)',
      '4xl': 'var(--space-4xl)',
      '5xl': 'var(--space-5xl)',
      tap: 'var(--tap-target)',
    },

    // -------- Tipografia -------------------------------------------------
    fontFamily: {
      display: ['Fraunces Variable', 'Fraunces', 'ui-serif', 'Georgia', 'serif'],
      body: ['Work Sans', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
    },
    fontSize: {
      eyebrow: ['var(--text-eyebrow)', { lineHeight: '1.2', letterSpacing: '0.12em' }],
      sm: ['var(--text-sm)', { lineHeight: '1.45' }],
      body: ['var(--text-body)', { lineHeight: 'var(--leading-body)' }],
      'body-lg': ['var(--text-body-lg)', { lineHeight: 'var(--leading-body)' }],
      h5: ['var(--text-h5)', { lineHeight: 'var(--leading-heading)' }],
      h4: ['var(--text-h4)', { lineHeight: 'var(--leading-heading)' }],
      h3: ['var(--text-h3)', { lineHeight: 'var(--leading-heading)' }],
      h2: ['var(--text-h2)', { lineHeight: '1.1' }],
      h1: ['var(--text-h1)', { lineHeight: 'var(--leading-display)' }],
    },
    fontWeight: {
      light: '340',
      normal: '400',
      medium: '500',
      semibold: '600',
    },
    letterSpacing: {
      tight: '-0.02em',
      snug: '-0.01em',
      normal: '0em',
      eyebrow: 'var(--tracking-eyebrow)',
      wide: '0.06em',
    },
    lineHeight: {
      display: 'var(--leading-display)',
      heading: 'var(--leading-heading)',
      body: 'var(--leading-body)',
      none: '1',
    },

    // -------- Raio -------------------------------------------------------
    borderRadius: {
      none: '0',
      xs: 'var(--radius-xs)',
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      xl: 'var(--radius-xl)',
      pill: 'var(--radius-pill)',
      full: '9999px',
    },

    // -------- Breakpoints ------------------------------------------------
    screens: {
      sm: '375px',
      md: '768px',
      lg: '1024px',
      xl: '1440px',
    },

    // -------- Extensões pontuais ----------------------------------------
    extend: {
      maxWidth: {
        prose: '62ch',
        narrow: '36rem',
        content: '78rem',
        wide: '90rem',
      },
      borderWidth: { hairline: '1px', 2: '2px' },
      transitionTimingFunction: {
        editorial: 'var(--ease-out-editorial)',
      },
      transitionDuration: {
        micro: 'var(--duration-micro)',
        reveal: 'var(--duration-reveal)',
      },
      keyframes: {
        'mesh-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)', opacity: '0.55' },
          '50%': { transform: 'translate3d(-1.5%, 2%, 0) scale(1.04)', opacity: '0.9' },
        },
        'node-pulse': {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '0.85' },
        },
        'whatsapp-halo': {
          '0%': { transform: 'scale(1)', opacity: '0.5' },
          '70%, 100%': { transform: 'scale(1.7)', opacity: '0' },
        },
      },
      animation: {
        'mesh-drift': 'mesh-drift 24s var(--ease-out-editorial) infinite',
        'node-pulse': 'node-pulse 6s ease-in-out infinite',
        'whatsapp-halo': 'whatsapp-halo 2.8s ease-out infinite',
      },
      backdropBlur: { soft: '10px' },
    },
  },
  plugins: [],
} satisfies Config;
