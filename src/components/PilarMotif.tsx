/* =========================================================================
   Motivos de linha dos pilares — desenhos vetoriais próprios, um por eixo.
   Não são ícones de biblioteca nem emoji: são a mesma gramática de traço
   fino da malha celular, aplicada a três ideias diferentes.
   ========================================================================= */

type MotifProps = { className?: string };

const SVG_PROPS = {
  viewBox: '0 0 120 120',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 0.9,
  strokeLinecap: 'round' as const,
  'aria-hidden': true,
  focusable: 'false' as const,
};

/** Facial — camadas da pele em arcos concêntricos que se abrem. */
export function MotifFacial({ className = '' }: MotifProps) {
  return (
    <svg {...SVG_PROPS} className={className}>
      {[18, 27, 36, 45, 54].map((r, i) => (
        <path key={r} d={`M ${60 - r} 60 A ${r} ${r} 0 0 1 ${60 + r} 60`} opacity={1 - i * 0.14} />
      ))}
      <path d="M18 60 H102" opacity="0.45" />
      {[26, 44, 60, 76, 94].map((x) => (
        <circle key={x} cx={x} cy="60" r="1.6" fill="currentColor" stroke="none" opacity="0.8" />
      ))}
      <path d="M60 6 V22" opacity="0.5" />
    </svg>
  );
}

/** Corporal — curvas longas e paralelas: contorno que se redesenha. */
export function MotifCorporal({ className = '' }: MotifProps) {
  return (
    <svg {...SVG_PROPS} className={className}>
      {[0, 9, 18, 27, 36].map((offset, i) => (
        <path
          key={offset}
          d={`M ${16 + offset * 0.35} 16 C ${46 + offset} 42, ${20 + offset} 74, ${52 + offset * 0.6} 104`}
          opacity={1 - i * 0.15}
        />
      ))}
      <circle cx="34" cy="42" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="52" cy="76" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="70" cy="58" r="1.8" fill="currentColor" stroke="none" opacity="0.7" />
      <path d="M96 24 V96" opacity="0.35" />
    </svg>
  );
}

/** Capilar — filamentos que partem de uma base comum: o folículo. */
export function MotifCapilar({ className = '' }: MotifProps) {
  const angles = [-46, -30, -14, 2, 18, 34, 50];
  return (
    <svg {...SVG_PROPS} className={className}>
      <path d="M22 100 Q60 88 98 100" opacity="0.55" />
      {angles.map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 60 + Math.sin(rad) * 46;
        const cx = 60 + Math.sin(rad) * 14;
        return (
          <path
            key={angle}
            d={`M60 96 Q ${cx.toFixed(1)} 58 ${x.toFixed(1)} 18`}
            opacity={0.95 - Math.abs(i - 3) * 0.13}
          />
        );
      })}
      <circle cx="60" cy="96" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const MOTIFS = {
  facial: MotifFacial,
  corporal: MotifCorporal,
  capilar: MotifCapilar,
} as const;
