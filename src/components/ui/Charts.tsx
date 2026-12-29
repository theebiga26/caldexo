import { useState } from 'react';

export interface SeriesPoint {
  day: string;
  events: number;
  anomalies: number;
}

export function EventVolumeChart({
  data,
  height = 220,
}: {
  data: SeriesPoint[];
  height?: number;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const width = 640;
  const padLeft = 44;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 28;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxEvents = Math.max(...data.map((d) => d.events), 100);
  const yMax = Math.ceil(maxEvents / 500) * 500;
  const barWidth = Math.min(34, (plotW / data.length) * 0.52);

  const linePoints = data
    .map((d, idx) => {
      const x = padLeft + (idx + 0.5) * (plotW / data.length);
      const y = padTop + plotH - (d.events / yMax) * plotH;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Daily event volume and anomaly activity chart"
      >
        {/* Horizontal gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((step) => {
          const y = padTop + plotH * (1 - step);
          const label = Math.round(yMax * step);
          return (
            <g key={step}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E6ECF2"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-[#526075] text-[10px] font-mono tabular-nums"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {data.map((d, idx) => {
          const slotW = plotW / data.length;
          const xCenter = padLeft + (idx + 0.5) * slotW;
          const barH = (d.events / yMax) * plotH;
          const y = padTop + plotH - barH;
          const isHovered = hoveredIdx === idx;

          return (
            <g
              key={d.day}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={xCenter - barWidth / 2}
                y={y}
                width={barWidth}
                height={Math.max(2, barH)}
                rx="3"
                fill={isHovered ? '#087E8B' : '#102A43'}
                opacity={isHovered ? 0.95 : 0.85}
              />
              {d.anomalies > 0 && (
                <rect
                  x={xCenter - barWidth / 2}
                  y={Math.max(padTop, y - 6)}
                  width={barWidth}
                  height={4}
                  rx="2"
                  fill="#F59E0B"
                />
              )}
              <text
                x={xCenter}
                y={height - 8}
                textAnchor="middle"
                className="fill-[#526075] text-[10px] font-mono"
              >
                {d.day}
              </text>
            </g>
          );
        })}

        {/* Trend overlay */}
        <polyline
          fill="none"
          stroke="#35B7C9"
          strokeWidth="2"
          points={linePoints}
          pointerEvents="none"
        />
      </svg>

      {hoveredIdx !== null && data[hoveredIdx] && (
        <div className="mt-2 flex items-center justify-between px-3 py-1.5 bg-[#F4F7FA] border border-[#DDE5EE] rounded text-xs text-[#172B4D] tabular-nums">
          <span className="font-medium">{data[hoveredIdx].day}</span>
          <span>
            {data[hoveredIdx].events.toLocaleString()} recorded events ·{' '}
            <strong className="text-[#D97706]">{data[hoveredIdx].anomalies} anomalies</strong>
          </span>
        </div>
      )}
    </div>
  );
}

export function HorizontalDistributionBar({
  items,
}: {
  items: { label: string; count: number; color: string }[];
}) {
  const total = Math.max(
    1,
    items.reduce((acc, item) => acc + item.count, 0)
  );

  return (
    <div className="space-y-3">
      <div className="h-2.5 w-full rounded-sm bg-[#F4F7FA] overflow-hidden flex">
        {items.map((item) => (
          <div
            key={item.label}
            style={{
              width: `${(item.count / total) * 100}%`,
              backgroundColor: item.color,
            }}
            title={`${item.label}: ${item.count}`}
          />
        ))}
      </div>
      <div className="space-y-2">
        {items.map((item) => {
          const pct = Math.round((item.count / total) * 100);
          return (
            <div
              key={item.label}
              className="flex items-center justify-between text-xs text-[#172B4D] tabular-nums"
            >
              <span className="inline-flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </span>
              <span className="font-mono text-[#526075]">
                {item.count} ({pct}%)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
