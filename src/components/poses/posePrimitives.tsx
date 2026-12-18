import React from 'react';

export interface PosePalette {
  ink: string;
  skin: string;
  garment: string;
  shorts: string;
  muscle: string;
  arrow: string;
  propStroke: string;
  propFill: string;
}

export interface PoseDrawing {
  width: number;
  height: number;
  render: (p: PosePalette) => React.ReactNode;
}

const fmt = (n: number) => Number(n.toFixed(2));

/**
 * Generates a smooth, C1-continuous tapered organic capsule path (using M/L/Q/Z only,
 * 100% compatible with svg2pdf.js) between (x1,y1) with radius r1 and (x2,y2) with radius r2.
 */
export function capsulePath(
  x1: number,
  y1: number,
  r1: number,
  x2: number,
  y2: number,
  r2: number
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 0.01) {
    const r = Math.max(r1, r2);
    return `M ${fmt(x1 - r)} ${fmt(y1)} Q ${fmt(x1 - r)} ${fmt(y1 - r)} ${fmt(x1)} ${fmt(y1 - r)} Q ${fmt(x1 + r)} ${fmt(y1 - r)} ${fmt(x1 + r)} ${fmt(y1)} Q ${fmt(x1 + r)} ${fmt(y1 + r)} ${fmt(x1)} ${fmt(y1 + r)} Q ${fmt(x1 - r)} ${fmt(y1 + r)} ${fmt(x1 - r)} ${fmt(y1)} Z`;
  }
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  const p1Ax = x1 + nx * r1;
  const p1Ay = y1 + ny * r1;
  const p1Bx = x1 - nx * r1;
  const p1By = y1 - ny * r1;

  const p2Ax = x2 + nx * r2;
  const p2Ay = y2 + ny * r2;
  const p2Bx = x2 - nx * r2;
  const p2By = y2 - ny * r2;

  const tip2x = x2 + ux * r2;
  const tip2y = y2 + uy * r2;
  const tip1x = x1 - ux * r1;
  const tip1y = y1 - uy * r1;

  return [
    `M ${fmt(p1Ax)} ${fmt(p1Ay)}`,
    `L ${fmt(p2Ax)} ${fmt(p2Ay)}`,
    `Q ${fmt(p2Ax + ux * r2)} ${fmt(p2Ay + uy * r2)} ${fmt(tip2x)} ${fmt(tip2y)}`,
    `Q ${fmt(p2Bx + ux * r2)} ${fmt(p2By + uy * r2)} ${fmt(p2Bx)} ${fmt(p2By)}`,
    `L ${fmt(p1Bx)} ${fmt(p1By)}`,
    `Q ${fmt(p1Bx - ux * r1)} ${fmt(p1By - uy * r1)} ${fmt(tip1x)} ${fmt(tip1y)}`,
    `Q ${fmt(p1Ax - ux * r1)} ${fmt(p1Ay - uy * r1)} ${fmt(p1Ax)} ${fmt(p1Ay)}`,
    'Z',
  ].join(' ');
}

export function Limb({
  x1,
  y1,
  r1,
  x2,
  y2,
  r2,
  fill,
  stroke,
  strokeWidth = 1.25,
}: {
  x1: number;
  y1: number;
  r1: number;
  x2: number;
  y2: number;
  r2: number;
  fill: string;
  stroke: string;
  strokeWidth?: number;
}) {
  return (
    <path
      d={capsulePath(x1, y1, r1, x2, y2, r2)}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  );
}

/**
 * Muscle highlight patch aligned cleanly along a limb or torso segment.
 */
export function MuscleBand({
  x1,
  y1,
  r1,
  x2,
  y2,
  r2,
  fill,
}: {
  x1: number;
  y1: number;
  r1: number;
  x2: number;
  y2: number;
  r2: number;
  fill: string;
}) {
  return <path d={capsulePath(x1, y1, r1, x2, y2, r2)} fill={fill} stroke="none" />;
}

export function Head({
  cx,
  cy,
  rx = 4.6,
  ry = 5.4,
  rotate = 0,
  p,
  ponytail,
}: {
  cx: number;
  cy: number;
  rx?: number;
  ry?: number;
  rotate?: number;
  p: PosePalette;
  ponytail?: 'left' | 'right' | 'top';
}) {
  return (
    <g transform={rotate ? `rotate(${rotate} ${cx} ${cy})` : undefined}>
      {ponytail === 'left' ? (
        <ellipse
          cx={cx - rx - 1.6}
          cy={cy - 1.2}
          rx={2.3}
          ry={1.7}
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.1}
        />
      ) : ponytail === 'right' ? (
        <ellipse
          cx={cx + rx + 1.6}
          cy={cy - 1.2}
          rx={2.3}
          ry={1.7}
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.1}
        />
      ) : ponytail === 'top' ? (
        <ellipse
          cx={cx}
          cy={cy - ry - 1.3}
          rx={2.1}
          ry={1.8}
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.1}
        />
      ) : null}
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill={p.skin}
        stroke={p.ink}
        strokeWidth={1.25}
      />
    </g>
  );
}

export function Foot({
  x,
  y,
  dir = 1,
  p,
  angle = 0,
}: {
  x: number;
  y: number;
  dir?: 1 | -1;
  p: PosePalette;
  angle?: number;
}) {
  return (
    <g transform={angle ? `rotate(${angle} ${x} ${y})` : undefined}>
      <path
        d={capsulePath(x, y, 2.2, x + dir * 5.2, y + 0.6, 1.5)}
        fill={p.skin}
        stroke={p.ink}
        strokeWidth={1.15}
      />
    </g>
  );
}

function arrowHeadPoints(
  x: number,
  y: number,
  tx: number,
  ty: number,
  size: number
): string {
  const len = Math.hypot(tx, ty) || 1;
  const ux = tx / len;
  const uy = ty / len;
  const nx = -uy;
  const ny = ux;
  const bx = x - ux * size;
  const by = y - uy * size;
  const w = size * 0.52;
  return `${fmt(x)},${fmt(y)} ${fmt(bx + nx * w)},${fmt(by + ny * w)} ${fmt(bx - nx * w)},${fmt(by - ny * w)}`;
}

/**
 * Pure-SVG directional curved arrow (quadratic Bezier + polygon arrowhead, no <marker>).
 */
export function CurvedArrow({
  x1,
  y1,
  cx,
  cy,
  x2,
  y2,
  color,
  size = 3.8,
  bothEnds = false,
  strokeWidth = 1.15,
}: {
  x1: number;
  y1: number;
  cx: number;
  cy: number;
  x2: number;
  y2: number;
  color: string;
  size?: number;
  bothEnds?: boolean;
  strokeWidth?: number;
}) {
  return (
    <g>
      <path
        d={`M ${fmt(x1)} ${fmt(y1)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(x2)} ${fmt(y2)}`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <polygon
        points={arrowHeadPoints(x2, y2, x2 - cx, y2 - cy, size)}
        fill={color}
      />
      {bothEnds ? (
        <polygon
          points={arrowHeadPoints(x1, y1, x1 - cx, y1 - cy, size)}
          fill={color}
        />
      ) : null}
    </g>
  );
}

/**
 * Pure-SVG straight directional arrow (line + polygon arrowhead, no <marker>).
 */
export function StraightArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  size = 3.8,
  bothEnds = false,
  strokeWidth = 1.15,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  size?: number;
  bothEnds?: boolean;
  strokeWidth?: number;
}) {
  return (
    <g>
      <line
        x1={fmt(x1)}
        y1={fmt(y1)}
        x2={fmt(x2)}
        y2={fmt(y2)}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <polygon
        points={arrowHeadPoints(x2, y2, x2 - x1, y2 - y1, size)}
        fill={color}
      />
      {bothEnds ? (
        <polygon
          points={arrowHeadPoints(x1, y1, x1 - x2, y1 - y2, size)}
          fill={color}
        />
      ) : null}
    </g>
  );
}

/**
 * Small oval rotation indicator arrow (e.g., head rotation, ankle circles).
 */
export function LoopArrow({
  cx,
  cy,
  rx = 7,
  ry = 2.8,
  dir = 1,
  color,
}: {
  cx: number;
  cy: number;
  rx?: number;
  ry?: number;
  dir?: 1 | -1;
  color: string;
}) {
  const xStart = cx - dir * rx * 0.7;
  const yStart = cy - ry * 0.6;
  const xMid = cx + dir * rx;
  const yMid = cy;
  const xEnd = cx - dir * rx * 0.35;
  const yEnd = cy + ry * 0.95;

  return (
    <g>
      <path
        d={`M ${fmt(xStart)} ${fmt(yStart)} Q ${fmt(cx + dir * rx * 0.6)} ${fmt(cy - ry * 1.3)} ${fmt(xMid)} ${fmt(yMid)} Q ${fmt(cx + dir * rx * 0.65)} ${fmt(cy + ry * 1.25)} ${fmt(xEnd)} ${fmt(yEnd)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.05}
        strokeLinecap="round"
      />
      <polygon
        points={arrowHeadPoints(xEnd, yEnd, -dir * 4, 0.4, 3.2)}
        fill={color}
      />
    </g>
  );
}
