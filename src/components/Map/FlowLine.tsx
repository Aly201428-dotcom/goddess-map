interface Props {
  from: [number, number];
  to: [number, number];
  color: string;
}

export default function FlowLine({ from, to, color }: Props) {
  // Compute a curved path between the two points
  const midX = (from[0] + to[0]) / 2;
  const midY = (from[1] + to[1]) / 2;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const dist = Math.sqrt(dx * dx + dy * dy);

  // Control point offset perpendicular to the line
  const cpOffset = Math.min(dist * 0.4, 200);
  const cpX = midX - (dy / dist) * cpOffset;
  const cpY = midY + (dx / dist) * cpOffset;

  const d = `M ${from[0]} ${from[1]} Q ${cpX} ${cpY} ${to[0]} ${to[1]}`;

  return (
    <g>
      {/* Main flow path */}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeOpacity={0.25}
        strokeDasharray="6 4"
        className="flow-line"
      />

      {/* Arrow at end */}
      <g>
        <circle cx={to[0]} cy={to[1]} r={3} fill={color} opacity={0.5} />
      </g>
    </g>
  );
}
