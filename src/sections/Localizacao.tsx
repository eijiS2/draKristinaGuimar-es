import { useState } from 'react';
import { Clock, MapPin, Navigation, Play } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { CLINIC } from '@/lib/site';

/** TODO_CLINICA — troque por um endereço real e a seção passa a funcionar sozinha. */
const ADDRESS_DEFINED = !CLINIC.address.street.startsWith('[');

const FULL_ADDRESS = [
  CLINIC.address.street,
  CLINIC.address.district,
  `${CLINIC.address.city} - ${CLINIC.address.state}`,
  CLINIC.address.postalCode,
].join(', ');

const mapQuery = encodeURIComponent(FULL_ADDRESS);
const embedSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

export function Localizacao() {
  // Fachada clicável: o iframe do Google só é injetado sob ação da pessoa.
  // Evita ~300kB e cookies de terceiros no carregamento inicial (perf + LGPD).
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-title"
      className="bg-porcelain py-3xl text-on-porcelain"
    >
      <div className="u-shell grid gap-2xl lg:grid-cols-12">
        <div className="flex flex-col gap-xl lg:col-span-5">
          <SectionHeading
            id="localizacao-title"
            eyebrow={`${CLINIC.city} · ${CLINIC.state}`}
            tone="porcelain"
            title={
              <>
                Onde a clínica <em>fica</em>
              </>
            }
          />

          <Reveal className="flex flex-col gap-lg">
            <div className="flex items-start gap-xs">
              <MapPin
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
                className="mt-3xs shrink-0 text-clay-deep"
              />
              <address className="not-italic text-body text-on-porcelain">
                {CLINIC.address.street}
                <br />
                {CLINIC.address.district}
                <br />
                {CLINIC.address.city} — {CLINIC.address.state}, {CLINIC.address.postalCode}
              </address>
            </div>

            <div className="flex items-start gap-xs">
              <Clock
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
                className="mt-3xs shrink-0 text-clay-deep"
              />
              <div>
                <p className="u-eyebrow text-on-porcelain-muted">Horário de atendimento</p>
                <ul className="mt-2xs flex flex-col gap-3xs">
                  {CLINIC.hours.map((slot) => (
                    <li key={slot.days} className="text-body text-on-porcelain">
                      <span className="text-on-porcelain-muted">{slot.days}:</span> {slot.time}
                    </li>
                  ))}
                </ul>
                <p className="mt-2xs text-sm text-on-porcelain-muted">
                  Atendimento exclusivamente com hora marcada.
                </p>
              </div>
            </div>

            <Button
              href={ADDRESS_DEFINED ? directionsHref : '#contato'}
              variant="outline-dark"
              size="lg"
              className="self-start"
              {...(ADDRESS_DEFINED ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Navigation size={16} strokeWidth={1.75} aria-hidden="true" />
              Como chegar
              {ADDRESS_DEFINED ? (
                <span className="sr-only"> (abre o Google Maps em nova aba)</span>
              ) : null}
            </Button>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border-hairline border-on-porcelain/15 bg-sand lg:aspect-[3/2] lg:h-full">
            {mapLoaded && ADDRESS_DEFINED ? (
              <iframe
                title={`Mapa da localização da clínica em ${CLINIC.city}`}
                src={embedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-md px-md text-center">
                <MapPin
                  size={28}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="text-clay-deep"
                />
                {ADDRESS_DEFINED ? (
                  <>
                    <p className="max-w-[34ch] text-sm text-on-porcelain-muted">
                      O mapa é carregado apenas quando você pede — assim a página abre mais rápido e
                      nenhum dado seu vai para o Google antes disso.
                    </p>
                    <Button variant="outline-dark" onClick={() => setMapLoaded(true)}>
                      <Play size={15} strokeWidth={1.75} aria-hidden="true" />
                      Carregar mapa
                    </Button>
                  </>
                ) : (
                  <p className="max-w-[34ch] text-sm text-on-porcelain-muted">
                    [CONTEÚDO A DEFINIR: endereço completo em src/lib/site.ts — o mapa e o botão
                    “Como chegar” passam a funcionar automaticamente.]
                  </p>
                )}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
