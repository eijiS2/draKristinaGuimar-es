import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, CLINIC } from '@/lib/site';
import { useActiveSection, useScrolled } from '@/lib/use-active-section';
import { useFocusTrap } from '@/lib/use-focus-trap';
import { Button } from './Button';
import { EASE_EDITORIAL } from '@/lib/motion';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

function Wordmark({ className = '' }: { className?: string }) {
  return (
    <a
      href="#top"
      className={`group flex min-h-tap flex-col justify-center leading-none text-on-ink ${className}`}
      aria-label={`${CLINIC.name} — ${CLINIC.role}, ir para o topo`}
    >
      <span className="font-display text-h5 font-light tracking-tight">{CLINIC.name}</span>
      <span className="u-eyebrow mt-3xs text-regen transition-colors duration-micro group-hover:text-bronze">
        {CLINIC.role}
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const scrolled = useScrolled(24);
  const active = useActiveSection(SECTION_IDS);
  const reduced = useReducedMotion();

  const close = useCallback(() => setOpen(false), []);
  useFocusTrap(drawerRef, open, close);

  // O drawer é lg:hidden. Se a viewport cruzar para desktop com ele aberto,
  // ele some da tela mas o estado (e a trava de scroll do body) continuaria
  // ativo — fecha explicitamente nesse limiar.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (desktop.matches) close();
    };
    onChange();
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, [open, close]);

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-reveal ease-editorial',
        scrolled || open
          ? 'border-b-hairline border-on-ink/10 bg-ink/85 backdrop-blur-soft'
          : 'border-b-hairline border-transparent bg-transparent',
      ].join(' ')}
    >
      <div className="u-shell flex items-center justify-between gap-md py-sm">
        <Wordmark />

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-lg">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={[
                      'u-underline-grow relative inline-flex min-h-tap items-center font-body text-sm transition-colors duration-micro',
                      isActive ? 'text-regen' : 'text-on-ink-muted hover:text-on-ink',
                    ].join(' ')}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2xs">
          <Button href="#contato" variant="primary" className="hidden lg:inline-flex">
            Agendar Avaliação
          </Button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="inline-flex h-tap w-tap items-center justify-center rounded-pill border-hairline border-on-ink/20 text-on-ink transition-colors duration-micro hover:border-regen hover:text-regen lg:hidden"
          >
            <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Os dois filhos ficam DIRETOS e com key: um Fragment aqui impediria o
          AnimatePresence de desmontar o drawer ao fechar. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="drawer-overlay"
            className="fixed inset-0 z-40 bg-ink/70 lg:hidden"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            onClick={close}
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="drawer-panel"
            id="menu-mobile"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-narrow flex-col border-l-hairline border-on-ink/10 bg-ink-soft px-md py-sm lg:hidden"
            initial={reduced ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reduced ? undefined : { x: '100%' }}
            transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
          >
            <div className="flex items-center justify-between">
              <Wordmark />
              <button
                type="button"
                onClick={close}
                aria-label="Fechar menu de navegação"
                className="inline-flex h-tap w-tap items-center justify-center rounded-pill border-hairline border-on-ink/20 text-on-ink transition-colors duration-micro hover:border-regen hover:text-regen"
              >
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navegação principal (mobile)" className="mt-xl flex-1">
              <ul className="flex flex-col gap-2xs">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={close}
                      aria-current={active === link.id ? 'true' : undefined}
                      className={[
                        'flex min-h-tap items-center border-b-hairline border-on-ink/10 py-xs font-display text-h4 font-light transition-colors duration-micro',
                        active === link.id ? 'text-regen' : 'text-on-ink hover:text-regen',
                      ].join(' ')}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <Button href="#contato" variant="primary" size="lg" onClick={close} className="w-full">
              Agendar Avaliação
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
