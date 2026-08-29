import { z } from 'zod';
import { INTERESSES } from './site';

/** Aceita (11) 91234-5678, 11912345678, +55 11 91234-5678 — 10 ou 11 dígitos. */
const phoneDigits = (value: string) => value.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '');

export const contactSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, 'Informe seu nome completo.')
    .max(80, 'Nome muito longo.')
    .regex(/^[\p{L}\s'.-]+$/u, 'Use apenas letras.'),

  telefone: z
    .string()
    .trim()
    .min(1, 'Precisamos de um telefone para retornar o contato.')
    .refine((v) => /^\d{10,11}$/.test(phoneDigits(v)), 'Telefone incompleto. Inclua o DDD.'),

  email: z
    .string()
    .trim()
    .min(1, 'Informe um e-mail.')
    .email('Este e-mail parece incompleto.')
    .max(120, 'E-mail muito longo.'),

  interesse: z.enum(INTERESSES, {
    errorMap: () => ({ message: 'Escolha uma área de interesse.' }),
  }),

  mensagem: z
    .string()
    .trim()
    .max(800, 'Mensagem muito longa — resuma em até 800 caracteres.')
    .optional()
    .or(z.literal('')),

  /** LGPD: consentimento explícito, obrigatório. */
  consentimento: z.literal(true, {
    errorMap: () => ({ message: 'É necessário autorizar o contato para enviarmos uma resposta.' }),
  }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

/** Máscara progressiva de telefone brasileiro, aplicada durante a digitação. */
export function maskPhone(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
  if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
  return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
}
