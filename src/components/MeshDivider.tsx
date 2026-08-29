import { CellularMesh } from './CellularMesh';

type MeshDividerProps = {
  /** Fundo sobre o qual o divisor será exibido. */
  tone?: 'ink' | 'porcelain';
  className?: string;
  seed?: number;
};

/**
 * Substitui o <hr> genérico: uma faixa da malha celular com um fio metálico
 * ao centro. Decorativo — invisível para leitores de tela.
 */
export function MeshDivider({ tone = 'ink', className = '', seed }: MeshDividerProps) {
  const meshColor = tone === 'ink' ? 'text-regen/25' : 'text-bronze/30';
  const hairline = tone === 'ink' ? 'via-bronze/40' : 'via-bronze/50';

  return (
    <div aria-hidden="true" className={`relative h-xl w-full overflow-hidden ${className}`}>
      <CellularMesh
        variant="divider"
        seed={seed}
        className={`absolute inset-0 h-full w-full ${meshColor}`}
      />
      <div
        className={`absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent ${hairline} to-transparent`}
      />
    </div>
  );
}
