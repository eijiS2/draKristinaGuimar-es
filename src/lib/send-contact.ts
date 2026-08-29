import type { ContactFormValues } from './contact-schema';

/**
 * Endpoint de recebimento do formulário.
 * TODO_CLINICA — defina VITE_CONTACT_ENDPOINT no .env com a URL do serviço
 * escolhido (Formspree, Basin, uma function própria, o CRM da clínica…).
 * Sem essa variável o formulário roda em MODO DEMONSTRAÇÃO: valida tudo,
 * mostra o estado de sucesso e NÃO envia nada a lugar nenhum.
 */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export const IS_DEMO_MODE = !ENDPOINT;

export async function sendContact(values: ContactFormValues): Promise<void> {
  if (!ENDPOINT) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...values,
      origem: 'site institucional',
      enviadoEm: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Falha no envio (HTTP ${response.status})`);
  }
}
