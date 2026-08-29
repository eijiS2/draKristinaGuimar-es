/* =========================================================================
   CONTEÚDO CENTRALIZADO
   Este é o único arquivo que a clínica precisa editar para publicar o site.
   Tudo marcado com [CONTEÚDO A DEFINIR] / TODO_CLINICA precisa de dado real
   antes do go-live. Headlines e textos editoriais são EXEMPLOS de tom,
   escritos como placeholder estrutural — validar com a clínica.
   ========================================================================= */

export const CLINIC = {
  name: 'Kristina Guimarães',
  role: 'Estética Regenerativa',
  city: 'Mogi das Cruzes',
  state: 'SP',

  /** TODO_CLINICA — [CONTEÚDO A DEFINIR: endereço completo com número e CEP] */
  address: {
    street: '[CONTEÚDO A DEFINIR: rua e número]',
    district: '[CONTEÚDO A DEFINIR: bairro]',
    city: 'Mogi das Cruzes',
    state: 'SP',
    postalCode: '[CONTEÚDO A DEFINIR: CEP]',
    /** TODO_CLINICA — coordenadas reais para o JSON-LD e o mapa */
    lat: '[CONTEÚDO A DEFINIR: latitude]',
    lng: '[CONTEÚDO A DEFINIR: longitude]',
  },

  /** TODO_CLINICA — telefone real. E.164 sem símbolos nos campos de link. */
  phoneDisplay: '[CONTEÚDO A DEFINIR: telefone]',
  phoneE164: '', // ex.: '551149999999' — deixe vazio até ter o número real
  whatsappE164: '', // ex.: '5511999999999'
  email: '[CONTEÚDO A DEFINIR: e-mail de contato]',

  /** TODO_CLINICA — exigidos na publicidade médica (Resolução CFM 1.974/11) */
  legal: {
    responsavelTecnico: '[CONTEÚDO A DEFINIR: nome do responsável técnico]',
    crm: '[CONTEÚDO A DEFINIR: CRM/UF]',
    rqe: '[CONTEÚDO A DEFINIR: RQE]',
    cnpj: '[CONTEÚDO A DEFINIR: CNPJ]',
  },

  social: {
    instagram: '', // TODO_CLINICA — ex.: 'https://instagram.com/...'
    facebook: '',
  },

  /** TODO_CLINICA — horários reais de funcionamento */
  hours: [
    { days: 'Segunda a sexta', time: '[A DEFINIR]' },
    { days: 'Sábado', time: '[A DEFINIR]' },
    { days: 'Domingo e feriados', time: 'Fechado' },
  ],
} as const;

/** Link de WhatsApp; retorna null enquanto o número não for definido. */
export function whatsappUrl(message?: string): string | null {
  if (!CLINIC.whatsappE164) return null;
  const text = message ?? 'Olá! Gostaria de agendar uma avaliação.';
  return 'https://wa.me/' + CLINIC.whatsappE164 + '?text=' + encodeURIComponent(text);
}

export const NAV_LINKS = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'pilares', label: 'Serviços' },
  { id: 'jornada', label: 'Jornada' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'localizacao', label: 'Localização' },
] as const;

/* ---- Pilares ---------------------------------------------------------- */
export type Pilar = {
  id: string;
  eyebrow: string;
  title: string;
  /** EXEMPLO de tom — validar termos técnicos e escopo com a clínica. */
  description: string;
  /** TODO_CLINICA — lista final de tratamentos oferecidos */
  treatments: string[];
};

export const PILARES: Pilar[] = [
  {
    id: 'facial',
    eyebrow: 'Facial',
    title: 'A pele como tecido vivo',
    description:
      'Protocolos que trabalham com o tempo biológico da pele — estimulando colágeno próprio em vez de apenas repor volume. O resultado aparece devagar, e é por isso que permanece.',
    treatments: [
      'Bioestimuladores de colágeno',
      'Skinbooster',
      'Harmonização facial regenerativa',
      '[CONTEÚDO A DEFINIR: demais protocolos faciais]',
    ],
  },
  {
    id: 'corporal',
    eyebrow: 'Corporal',
    title: 'Contorno sem pressa',
    description:
      'Leitura individual da composição corporal antes de qualquer aparelho. Tecnologia e manejo manual combinados em ciclos planejados, respeitando a resposta de cada corpo.',
    treatments: [
      'Criolipólise',
      'Drenagem linfática',
      'Protocolos corporais combinados',
      '[CONTEÚDO A DEFINIR: demais protocolos corporais]',
    ],
  },
  {
    id: 'capilar',
    eyebrow: 'Capilar',
    title: 'Do couro cabeludo para fora',
    description:
      'Tratar o fio começa por tratar o solo. A avaliação tricológica orienta protocolos que atuam na vascularização e no ambiente do folículo.',
    treatments: [
      'Microagulhamento capilar',
      'PRP (plasma rico em plaquetas)',
      'Avaliação tricológica',
      '[CONTEÚDO A DEFINIR: demais protocolos capilares]',
    ],
  },
];

/* ---- Jornada ---------------------------------------------------------- */
export const JORNADA = [
  {
    step: '01',
    title: 'Avaliação',
    text: 'Consulta presencial, anamnese completa e leitura da pele ou do couro cabeludo. Nenhum procedimento é indicado antes desta etapa.',
  },
  {
    step: '02',
    title: 'Protocolo personalizado',
    text: 'Um plano escrito, com sequência, intervalos e expectativa realista de tempo. Você recebe uma cópia e sabe o que vem a seguir.',
  },
  {
    step: '03',
    title: 'Sessões de regeneração',
    text: 'Execução em ambiente reservado, com registro clínico a cada sessão e ajustes conforme a resposta do seu organismo.',
  },
  {
    step: '04',
    title: 'Manutenção',
    text: 'Acompanhamento programado para preservar o que foi conquistado, com reavaliação periódica do protocolo.',
  },
] as const;

/* ---- Diferenciais ------------------------------------------------------ */
export const DIFERENCIAIS = [
  {
    index: 'I',
    statement: 'Nenhum protocolo antes da avaliação.',
    text: 'A indicação nasce da consulta, não do catálogo. Se o procedimento que você procura não for o indicado para o seu caso, dizemos isso.',
  },
  {
    index: 'II',
    statement: 'Tecnologia escolhida, não acumulada.',
    text: 'Cada equipamento entra na clínica por uma razão clínica específica — e é operado por quem entende o mecanismo por trás dele.',
  },
  {
    index: 'III',
    statement: 'Uma paciente por vez.',
    text: 'Agenda em formato boutique: sem sala de espera cheia, sem sobreposição de horários, sem pressa dentro da sala.',
  },
  {
    index: 'IV',
    statement: 'Acompanhamento do início ao fim.',
    text: 'A mesma profissional que avalia é quem executa e quem acompanha a evolução ao longo de todo o protocolo.',
  },
] as const;

/* ---- Depoimentos ------------------------------------------------------- */
/** TODO_CLINICA — depoimentos reais, com autorização escrita de uso. */
export const DEPOIMENTOS = [
  {
    quote:
      '[CONTEÚDO A DEFINIR: depoimento real de paciente, com autorização por escrito. Evitar promessa de resultado ou comparação entre profissionais — Resolução CFM de publicidade médica.]',
    author: '[Nome ou iniciais da paciente]',
    context: '[Ex.: protocolo facial · 2025]',
  },
  {
    quote: '[CONTEÚDO A DEFINIR: depoimento real de paciente, com autorização por escrito.]',
    author: '[Nome ou iniciais da paciente]',
    context: '[Ex.: protocolo corporal · 2025]',
  },
  {
    quote: '[CONTEÚDO A DEFINIR: depoimento real de paciente, com autorização por escrito.]',
    author: '[Nome ou iniciais da paciente]',
    context: '[Ex.: protocolo capilar · 2025]',
  },
] as const;

/** Opções do campo "tratamento de interesse" do formulário. */
export const INTERESSES = [
  'Estética facial',
  'Estética corporal',
  'Estética capilar',
  'Ainda não sei — quero avaliar',
] as const;
