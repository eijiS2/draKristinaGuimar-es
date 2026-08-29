import { ShieldAlert } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal';

/* =========================================================================
   ⚠️ ATENÇÃO REGULATÓRIA — LER ANTES DE PUBLICAR IMAGENS AQUI
   A Resolução CFM 1.974/2011 (art. 3º, alíneas "f" e "g") veda ao médico
   divulgar imagens de "antes e depois" e usar expressões que induzam a
   resultado garantido. Conselhos de outras profissões da área estética têm
   regras próprias e, em alguns casos, menos restritivas.
   → Antes de trocar os placeholders por fotos reais, confirme com o
     responsável técnico e com o conselho de classe da profissional se a
     publicação é permitida no caso dela. Se não for, esta seção deve virar
     uma galeria do espaço/atendimento, sem comparativo de resultado.
   → Nenhum texto desta seção pode prometer, garantir ou usar "cura",
     "definitivo", "sem riscos" ou superlativos comparativos.
   ========================================================================= */

/** TODO_CLINICA — substituir por casos reais, com autorização escrita e uso liberado. */
const CASOS = [
  {
    id: 'caso-1',
    eixo: 'Facial',
    nota: '[CONTEÚDO A DEFINIR: protocolo, número de sessões e intervalo]',
  },
  {
    id: 'caso-2',
    eixo: 'Corporal',
    nota: '[CONTEÚDO A DEFINIR: protocolo, número de sessões e intervalo]',
  },
  {
    id: 'caso-3',
    eixo: 'Capilar',
    nota: '[CONTEÚDO A DEFINIR: protocolo, número de sessões e intervalo]',
  },
];

function Slot({ label, caso }: { label: string; caso: string }) {
  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-md border-hairline border-on-porcelain/15 bg-porcelain">
      <span className="u-eyebrow absolute left-2xs top-2xs text-on-porcelain-muted">{label}</span>
      <div className="flex h-full items-center justify-center px-2xs text-center">
        <p className="text-sm text-on-porcelain-muted">
          [FOTO {label.toUpperCase()} — {caso}]
        </p>
      </div>
    </div>
  );
}

export function Resultados() {
  return (
    <section
      id="resultados"
      aria-labelledby="resultados-title"
      className="bg-porcelain py-3xl text-on-porcelain"
    >
      <div className="u-shell">
        <SectionHeading
          id="resultados-title"
          eyebrow="Registros"
          tone="porcelain"
          title={
            <>
              Evolução documentada, sem <em>promessa</em>
            </>
          }
          intro="Cada protocolo é fotografado sob a mesma luz, no mesmo ângulo e à mesma distância, para que a comparação seja honesta. O que se vê aqui é o registro de casos específicos — não uma expectativa transferível."
        />

        <RevealGroup as="ul" stagger={0.09} className="mt-2xl grid gap-lg md:grid-cols-3">
          {CASOS.map((caso) => (
            <RevealItem as="li" key={caso.id} className="flex flex-col gap-xs">
              <p className="u-eyebrow text-clay-deep">{caso.eixo}</p>
              <div className="grid grid-cols-2 gap-2xs">
                <Slot label="Antes" caso={caso.eixo} />
                <Slot label="Depois" caso={caso.eixo} />
              </div>
              <p className="text-sm text-on-porcelain-muted">{caso.nota}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Aviso legal — precisa permanecer visível, não em rodapé nem em modal. */}
        <Reveal className="mt-xl">
          <aside
            aria-label="Aviso sobre as imagens"
            className="flex max-w-content items-start gap-xs rounded-md border-hairline border-bronze/50 bg-sand p-md"
          >
            <ShieldAlert
              size={20}
              strokeWidth={1.5}
              aria-hidden="true"
              className="mt-3xs shrink-0 text-clay-deep"
            />
            <p className="text-sm text-on-porcelain">
              <strong className="font-medium">Resultados variam de paciente para paciente.</strong>{' '}
              Imagens ilustrativas, publicadas mediante autorização expressa. Nenhum procedimento
              estético tem resultado garantido: a resposta depende de fatores individuais,
              biológicos e de adesão ao protocolo. As imagens não constituem promessa de resultado
              nem substituem a avaliação presencial.
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
