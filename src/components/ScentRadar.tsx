import React from 'react';
import { ScentProfile } from '../types/aroma';

interface ScentRadarProps {
  profile: ScentProfile;
  size?: number;
}

const AXES: { key: keyof ScentProfile; label: string }[] = [
  { key: 'fresh', label: '상쾌함' },
  { key: 'floral', label: '플로럴' },
  { key: 'herbal', label: '허벌' },
  { key: 'woody', label: '우디' },
  { key: 'earthy', label: '어시/레진' },
  { key: 'sweet', label: '달콤함' },
];

export const ScentRadar: React.FC<ScentRadarProps> = ({
  profile,
  size = 240,
}) => {
  const center = size / 2;
  const maxRadius = size * 0.34;
  const levels = [2, 4, 6, 8, 10];

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / AXES.length - Math.PI / 2;
    const r = (value / 10) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const dataPoints = AXES.map((axis, idx) => getPoint(idx, profile[axis.key]));
  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: 'block', margin: '0 auto' }}
      aria-label="향기 프로파일 레이더 차트"
    >
      {levels.map((lvl) => {
        const pts = AXES.map((_, idx) => {
          const p = getPoint(idx, lvl);
          return `${p.x},${p.y}`;
        }).join(' ');
        return (
          <polygon
            key={lvl}
            points={pts}
            fill="none"
            stroke="#d8d2c4"
            strokeWidth={lvl === 10 ? 1.2 : 0.8}
          />
        );
      })}

      {AXES.map((axis, idx) => {
        const outer = getPoint(idx, 10);
        const labelPos = getPoint(idx, 12.6);
        return (
          <g key={axis.key}>
            <line
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              stroke="#d8d2c4"
              strokeWidth={0.8}
            />
            <text
              x={labelPos.x}
              y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="11"
              fontWeight="600"
              fill="#35483e"
            >
              {axis.label}
            </text>
          </g>
        );
      })}

      <polygon
        points={polygonPoints}
        fill="rgba(30, 66, 49, 0.24)"
        stroke="#1e4231"
        strokeWidth={2}
      />

      {dataPoints.map((pt, idx) => (
        <circle
          key={AXES[idx].key}
          cx={pt.x}
          cy={pt.y}
          r={3.5}
          fill="#c28024"
          stroke="#fff"
          strokeWidth={1.2}
        />
      ))}
    </svg>
  );
};
