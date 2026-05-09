import { deriveVisualEncoding, STATUS_COLORS } from '../../types/goddess';
import type { Goddess } from '../../types/goddess';

interface Props {
  goddess: Goddess;
  x: number;
  y: number;
  isSelected: boolean;
  isInCompare: boolean;
  onClick: (shiftKey: boolean) => void;
}

export default function GoddessNode({ goddess, x, y, isSelected, isInCompare, onClick }: Props) {
  const visual = deriveVisualEncoding(goddess);
  const color = STATUS_COLORS[visual.haloColor];
  const isDraft = goddess.contentStatus === 'draft';

  if (isDraft) {
    return (
      <g
        transform={`translate(${x},${y})`}
        opacity={0.3}
        style={{ pointerEvents: 'none' }}
      >
        <circle r={14} fill="none" stroke={color} strokeWidth={1} strokeDasharray="4 2" />
        <text y={26} textAnchor="middle" fontSize={10} fill="var(--text-secondary)">
          {goddess.name}
        </text>
      </g>
    );
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick(e.shiftKey);
  };

  return (
    <g
      transform={`translate(${x},${y})`}
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      className="goddess-node"
    >
      {/* Halo */}
      <circle
        r={visual.haloSize}
        fill={color}
        opacity={isSelected ? 0.7 : 0.4}
        className="goddess-halo"
        style={{ animationDelay: `${Math.random() * 2}s` }}
      />

      {/* Inner dot */}
      <circle
        r={visual.nodeSize}
        fill={color}
        opacity={isSelected ? 1 : 0.85}
      />

      {/* Selection ring */}
      {isSelected && (
        <circle
          r={visual.haloSize + 6}
          fill="none"
          stroke={color}
          strokeWidth={2}
          opacity={0.8}
        />
      )}

      {/* Compare indicator */}
      {isInCompare && (
        <circle
          r={visual.haloSize + 10}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={1.5}
          strokeDasharray="4 3"
          opacity={0.6}
        />
      )}

      {/* Label */}
      <text
        y={visual.haloSize + 16}
        textAnchor="middle"
        fontSize={isSelected ? 13 : 11}
        fontWeight={isSelected ? 600 : 400}
        fill="var(--text-primary)"
        style={{ pointerEvents: 'none' }}
      >
        {goddess.name}
      </text>

      {/* Title tooltip on hover */}
      <title>
        {goddess.name} — {goddess.originalDomain.title}
      </title>
    </g>
  );
}
