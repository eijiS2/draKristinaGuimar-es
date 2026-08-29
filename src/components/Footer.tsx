import { Instagram, Facebook } from 'lucide-react';
import { CLINIC, NAV_LINKS } from '@/lib/site';
import { CellularMesh } from './CellularMesh';
import { MeshDivider } from './MeshDivider';

const YEAR = new Date().getFullYear();

export function Footer() {
  const socials = [
    { key: 'instagram', href: CLINIC.social.instagram, Icon: Instagram, label: 'Instagram' },
    { key: 'facebook', href: CLINIC.social.facebook, Icon: Facebook, label: 'Facebook' },
  ].filter((item) => item.href !== '');

  return (
    <footer className="relative bg-ink text-on-ink">
      <MeshDivider tone="ink" seed={1207} />

      <div className="u-shell grid gap-2xl pb-xl pt-lg lg:grid-cols-12">
        <div className="flex flex-col gap-md lg:col-span-4">
          <div>
            <p className="font-display text-h4 font-light tracking-tight">{CLINIC.name}</p>
            <p className="u-eyebrow mt-3xs text-regen">{CLINIC.role}</p>
          </div>
          <p className="max-w-[34ch] text-sm text-on-ink-muted">
            Clínica boutique de estética regenerativa facial, corporal e capilar em {CLINIC.city} —{' '}
            {CLINIC.state}.
          </p>

          {socials.length > 0 ? (
            <ul className="flex items-center gap-2xs">
              {socials.map(({ key, href, Icon, label }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} da clínica (abre em nova aba)`}
                    className="inline-flex h-tap w-tap items-center justify-center rounded-pill border-hairline border-on-ink/20 text-on-ink transition-colors duration-micro hover:border-regen hover:text-regen"
                  >
                    <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-on-ink-muted">
              [CONTEÚDO A DEFINIR: perfis de redes sociais em src/lib/site.ts]
            </p>
          )}
        </div>

        <nav aria-label="Navegação do rodapé" className="lg:col-span-3">
          <p className="u-eyebrow text-on-ink-muted">Seções</p>
          <ul className="mt-md flex flex-col gap-3xs">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="u-underline-grow inline-flex min-h-tap min-w-tap items-center text-sm text-on-ink transition-colors duration-micro hover:text-regen"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contato"
                className="u-underline-grow inline-flex min-h-tap min-w-tap items-center text-sm text-on-ink transition-colors duration-micro hover:text-regen"
              >
                Agendar avaliação
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-5">
          <p className="u-eyebrow text-on-ink-muted">Responsabilidade técnica</p>
          <dl className="mt-md grid gap-2xs text-sm sm:grid-cols-2">
            <div>
              <dt className="text-on-ink-muted">Responsável técnico</dt>
              <dd className="text-on-ink">{CLINIC.legal.responsavelTecnico}</dd>
            </div>
            <div>
              <dt className="text-on-ink-muted">Registro profissional</dt>
              <dd className="text-on-ink">
                {CLINIC.legal.crm} · {CLINIC.legal.rqe}
              </dd>
            </div>
            <div>
              <dt className="text-on-ink-muted">CNPJ</dt>
              <dd className="text-on-ink">{CLINIC.legal.cnpj}</dd>
            </div>
          </dl>

          <p className="mt-md max-w-prose text-sm text-on-ink-muted">
            Conteúdo de caráter informativo, sem finalidade promocional de resultado. Procedimentos
            estéticos têm indicações, contraindicações e riscos, e dependem de avaliação individual.
            Resultados variam de paciente para paciente.
          </p>
        </div>
      </div>

      {/* Política de Privacidade (LGPD) — inline para manter o site one-page.
          TODO_CLINICA: se o texto jurídico crescer, mover para rota própria
          (/privacidade) com react-router-dom, conforme previsto no briefing. */}
      <section id="privacidade" aria-labelledby="privacidade-title" className="u-shell pb-xl">
        <details className="group rounded-lg border-hairline border-on-ink/12 bg-ink-soft">
          <summary className="flex min-h-tap cursor-pointer list-none items-center justify-between gap-md p-md text-sm text-on-ink marker:hidden">
            <span id="privacidade-title" className="u-eyebrow text-bronze-light">
              Política de Privacidade · LGPD
            </span>
            <span
              aria-hidden="true"
              className="text-on-ink-muted transition-transform duration-micro group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="flex flex-col gap-xs border-t-hairline border-on-ink/12 p-md text-sm text-on-ink-muted">
            <p>
              [CONTEÚDO A DEFINIR: política de privacidade completa, revisada por assessoria
              jurídica. Deve descrever, no mínimo — quais dados são coletados no formulário; a
              finalidade e a base legal do tratamento (consentimento, art. 7º, I da LGPD); por
              quanto tempo os dados são guardados; com quem são compartilhados; e como exercer os
              direitos do titular.]
            </p>
            <p>
              <strong className="font-medium text-on-ink">Encarregado de dados (DPO):</strong>{' '}
              [CONTEÚDO A DEFINIR: nome e e-mail de contato para solicitações de titular]
            </p>
          </div>
        </details>
      </section>

      <div className="border-t-hairline border-on-ink/10">
        <div className="u-shell flex flex-col items-start justify-between gap-2xs py-md text-sm text-on-ink-muted md:flex-row md:items-center">
          <p>
            © {YEAR} {CLINIC.name}. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-2xs">
            <span aria-hidden="true" className="inline-block h-md w-md text-regen/60">
              <CellularMesh variant="seal" animate={false} className="h-full w-full" />
            </span>
            [CONTEÚDO A DEFINIR: crédito de design e desenvolvimento]
          </p>
        </div>
      </div>
    </footer>
  );
}
