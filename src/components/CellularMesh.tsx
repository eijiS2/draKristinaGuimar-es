import { useMemo, useId } from 'react';

/* =========================================================================
   MOTIVO ASSINATURA — "malha celular"
   Nós finos ligados por linhas curvas, evocando fibras de colágeno e a rede
   de comunicação celular. Único elemento expressivo do site.
   Geração determinística (grade com jitter semeado) — mesma malha em todo
   render, sem hidratação instável, sem dependência externa.
   ========================================================================= */

/** PRNG determinístico (mulberry32) — malha idêntica a cada build. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Node = { x: number; y: number; r: number; delay: number };
type Edge = { d: string; length: number };

function buildMesh(width: number, height: number, cols: number, rows: number, seed: number) {
  const rand = seeded(seed);
  const cellW = width / cols;
  const cellH = height / rows;

  const nodes: Node[] = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      // Jitter de até 42% da célula: distribui organicamente sem aglomerar.
      nodes.push({
        x: (c + 0.5 + (rand() - 0.5) * 0.84) * cellW,
        y: (r + 0.5 + (rand() - 0.5) * 0.84) * cellH,
        r: 1.1 + rand() * 1.9,
        delay: rand() * 6,
      });
    }
  }

  // Conecta apenas vizinhos próximos — a malha respira em vez de virar teia.
  const threshold = Math.max(cellW, cellH) * 1.42;
  const edges: Edge[] = [];
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const a = nodes[i];
      const b = nodes[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const length = Math.hypot(dx, dy);
      if (length > threshold) continue;

      // Curvatura: ponto de controle deslocado na perpendicular do segmento.
      const bend = (rand() - 0.5) * length * 0.34;
      const cx = (a.x + b.x) / 2 + (-dy / length) * bend;
      const cy = (a.y + b.y) / 2 + (dx / length) * bend;
      edges.push({
        d: `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
        length,
      });
    }
  }

  return { nodes, edges };
}

type CellularMeshProps = {
  /**
   * ambient  — camada de fundo atrás do retrato (drift lento em loop)
   * divider  — faixa horizontal que substitui o <hr> entre seções
   * seal     — marca compacta para loading/transição
   */
  variant?: 'ambient' | 'divider' | 'seal';
  className?: string;
  /** Desliga o drift; o CSS global já neutraliza em prefers-reduced-motion. */
  animate?: boolean;
  seed?: number;
};

const PRESETS = {
  ambient: { w: 760, h: 900, cols: 6, rows: 7, seed: 20260829 },
  divider: { w: 1200, h: 96, cols: 20, rows: 2, seed: 7714 },
  seal: { w: 120, h: 120, cols: 3, rows: 3, seed: 4242 },
} as const;

export function CellularMesh({
  variant = 'ambient',
  className = '',
  animate = true,
  seed,
}: CellularMeshProps) {
  const preset = PRESETS[variant];
  const gradientId = useId();

  const { nodes, edges } = useMemo(
    () => buildMesh(preset.w, preset.h, preset.cols, preset.rows, seed ?? preset.seed),
    [preset, seed],
  );

  const driftClass = animate ? 'animate-mesh-drift motion-reduce:animate-none' : '';

  return (
    <svg
      viewBox={`0 0 ${preset.w} ${preset.h}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio={variant === 'divider' ? 'none' : 'xMidYMid slice'}
      className={className}
    >
      <defs>
        {/* Esmaece as bordas para a malha não "cortar" contra o fundo */}
        <radialGradient id={`${gradientId}-fade`} cx="50%" cy="45%" r="62%">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="68%" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${gradientId}-linefade`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="26%" stopColor="#fff" stopOpacity="1" />
          <stop offset="74%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${gradientId}-mask`}>
          <rect
            width={preset.w}
            height={preset.h}
            fill={`url(#${gradientId}-${variant === 'divider' ? 'linefade' : 'fade'})`}
          />
        </mask>
      </defs>

      <g
        mask={`url(#${gradientId}-mask)`}
        className={driftClass}
        style={{ transformOrigin: 'center' }}
      >
        <g
          stroke="currentColor"
          strokeWidth={variant === 'divider' ? 0.9 : 1.15}
          fill="none"
          strokeLinecap="round"
          opacity={0.68}
        >
          {edges.map((edge, i) => (
            <path key={i} d={edge.d} />
          ))}
        </g>
        <g fill="currentColor">
          {nodes.map((node, i) => (
            <circle
              key={i}
              cx={node.x}
              cy={node.y}
              r={node.r}
              className={animate ? 'animate-node-pulse motion-reduce:animate-none' : ''}
              style={animate ? { animationDelay: `${node.delay.toFixed(2)}s` } : undefined}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
