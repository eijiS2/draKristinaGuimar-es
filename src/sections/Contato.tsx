import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Loader2, Mail, Phone, TriangleAlert } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { TextField, TextArea, SelectField, Checkbox } from '@/components/Field';
import { CellularMesh } from '@/components/CellularMesh';
import { contactSchema, maskPhone, type ContactFormValues } from '@/lib/contact-schema';
import { sendContact, IS_DEMO_MODE } from '@/lib/send-contact';
import { CLINIC, INTERESSES, whatsappUrl } from '@/lib/site';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function Contato() {
  const [status, setStatus] = useState<Status>('idle');
  const wa = whatsappUrl('Olá! Gostaria de agendar uma avaliação na clínica.');
  const phoneDefined = CLINIC.phoneE164 !== '';
  const emailDefined = !CLINIC.email.startsWith('[');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus('loading');
    try {
      await sendContact(values);
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  });

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative isolate overflow-hidden bg-ink py-3xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[20%] bottom-[-10%] w-[70%] text-regen/15 md:w-[42%]"
      >
        <CellularMesh variant="ambient" seed={5150} className="h-full w-full" />
      </div>

      <div className="u-shell relative grid gap-2xl lg:grid-cols-12">
        <div className="flex flex-col gap-xl lg:col-span-5">
          <SectionHeading
            id="contato-title"
            eyebrow="Agendamento"
            tone="ink"
            title={
              <>
                Comece pela <em>avaliação</em>
              </>
            }
            intro="Escreva com o que gostaria de tratar. Retornamos com os horários disponíveis para a consulta inicial — é nela que qualquer indicação começa."
          />

          <div className="flex flex-col gap-md">
            <a
              href={phoneDefined ? `tel:+${CLINIC.phoneE164}` : '#contato-form'}
              className="group flex min-h-tap items-center gap-xs text-body text-on-ink transition-colors duration-micro hover:text-regen"
            >
              <Phone size={18} strokeWidth={1.5} aria-hidden="true" className="text-bronze" />
              {CLINIC.phoneDisplay}
            </a>
            <a
              href={emailDefined ? `mailto:${CLINIC.email}` : '#contato-form'}
              className="group flex min-h-tap items-center gap-xs text-body text-on-ink transition-colors duration-micro hover:text-regen"
            >
              <Mail size={18} strokeWidth={1.5} aria-hidden="true" className="text-bronze" />
              {CLINIC.email}
            </a>

            <div className="mt-2xs rounded-lg border-hairline border-on-ink/12 bg-ink-soft p-md">
              <p className="text-body text-on-ink">Prefere conversar agora?</p>
              <p className="mt-2xs text-sm text-on-ink-muted">
                O WhatsApp é o canal mais rápido para tirar dúvidas antes de agendar.
              </p>
              <Button
                href={wa ?? '#contato-form'}
                variant="outline-light"
                className="mt-md"
                {...(wa ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                Falar no WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <Reveal className="lg:col-span-7">
          <form
            id="contato-form"
            onSubmit={onSubmit}
            noValidate
            aria-describedby="form-status"
            className="flex flex-col gap-lg rounded-lg border-hairline border-on-ink/12 bg-ink-soft p-lg md:p-xl"
          >
            <div className="grid gap-lg md:grid-cols-2">
              <TextField
                label="Nome completo"
                required
                autoComplete="name"
                placeholder="Como podemos chamar você"
                error={errors.nome?.message}
                {...register('nome')}
              />
              <TextField
                label="Telefone"
                required
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(11) 90000-0000"
                error={errors.telefone?.message}
                {...register('telefone', {
                  onChange: (event) => setValue('telefone', maskPhone(event.target.value)),
                })}
              />
            </div>

            <div className="grid gap-lg md:grid-cols-2">
              <TextField
                label="E-mail"
                required
                type="email"
                autoComplete="email"
                placeholder="voce@email.com"
                error={errors.email?.message}
                {...register('email')}
              />
              <SelectField
                label="Interesse"
                required
                options={INTERESSES}
                placeholder="Escolha uma área"
                error={errors.interesse?.message}
                {...register('interesse')}
              />
            </div>

            <TextArea
              label="Mensagem"
              placeholder="Conte brevemente o que gostaria de tratar."
              hint="Não inclua dados de saúde sensíveis aqui — falamos disso na consulta."
              error={errors.mensagem?.message}
              {...register('mensagem')}
            />

            <Checkbox
              label={
                <>
                  Autorizo o contato da clínica por telefone, e-mail ou WhatsApp e o uso dos meus
                  dados para essa finalidade, conforme a{' '}
                  <a href="#privacidade" className="u-underline-grow text-regen">
                    Política de Privacidade
                  </a>
                  .
                </>
              }
              error={errors.consentimento?.message}
              {...register('consentimento')}
            />

            <div className="flex flex-wrap items-center gap-md">
              <Button type="submit" variant="primary" size="lg" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <>
                    <Loader2
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="animate-spin motion-reduce:animate-none"
                    />
                    Enviando…
                  </>
                ) : (
                  'Enviar solicitação'
                )}
              </Button>

              {/* Estados escritos na voz da marca — diretos, sem exclamação. */}
              <p
                id="form-status"
                role="status"
                aria-live="polite"
                className="flex items-center gap-2xs text-sm"
              >
                {status === 'success' ? (
                  <>
                    <Check size={16} strokeWidth={2} aria-hidden="true" className="text-regen" />
                    <span className="text-on-ink">
                      Recebemos sua solicitação. Retornamos em até um dia útil.
                    </span>
                  </>
                ) : null}
                {status === 'error' ? (
                  <>
                    <TriangleAlert
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="text-clay-light"
                    />
                    <span className="text-clay-light">
                      Não conseguimos enviar agora. Tente novamente ou fale conosco pelo WhatsApp.
                    </span>
                  </>
                ) : null}
              </p>
            </div>

            {IS_DEMO_MODE ? (
              <p className="border-t-hairline border-on-ink/12 pt-md text-sm text-on-ink-muted">
                <strong className="font-medium text-bronze-light">Modo demonstração:</strong> nenhum
                dado é enviado. Defina <code>VITE_CONTACT_ENDPOINT</code> no arquivo{' '}
                <code>.env</code> para ativar o envio real.
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
