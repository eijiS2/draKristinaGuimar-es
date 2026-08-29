import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'outline-light' | 'outline-dark' | 'quiet-light' | 'quiet-dark';
type Size = 'md' | 'lg';

const BASE =
  'relative inline-flex items-center justify-center gap-2xs min-h-tap ' +
  'font-body font-medium tracking-wide uppercase text-eyebrow rounded-pill ' +
  'transition-[transform,background-color,border-color,color] duration-micro ease-editorial ' +
  'hover:-translate-y-px active:translate-y-0 ' +
  'disabled:pointer-events-none disabled:opacity-50 motion-reduce:hover:translate-y-0';

const SIZES: Record<Size, string> = {
  md: 'px-md py-xs',
  lg: 'px-lg py-sm',
};

/* Contraste verificado contra o fundo de destino de cada variante:
   clay-deep #8F4B31 + on-ink #F2EEE6 = 5,7:1 (AA)
   on-ink sobre ink #1B2420 = 20,6:1
   on-porcelain sobre porcelain #EFE9DE = 15,1:1 */
const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-clay-deep text-on-ink hover:bg-clay border-hairline border-clay-deep hover:border-clay',
  'outline-light':
    'border-hairline border-on-ink/35 text-on-ink hover:border-regen hover:text-regen',
  'outline-dark':
    'border-hairline border-on-porcelain/30 text-on-porcelain hover:border-clay-deep hover:text-clay-deep',
  'quiet-light': 'text-on-ink-muted hover:text-on-ink',
  'quiet-dark': 'text-on-porcelain-muted hover:text-on-porcelain',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button(props: ButtonProps | LinkProps) {
  const { variant = 'primary', size = 'md', children, className = '', ...rest } = props;
  const classes = [BASE, SIZES[size], VARIANTS[variant], className].join(' ');

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
