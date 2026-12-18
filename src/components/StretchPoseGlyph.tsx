import React from 'react';
import { UPPER_BODY_POSES } from './poses/upperBodyPoses';
import { LOWER_BODY_POSES } from './poses/lowerBodyPoses';
import type { PoseDrawing, PosePalette } from './poses/posePrimitives';

export type { PosePalette };

const ALL_POSES: Record<string, PoseDrawing> = {
  ...UPPER_BODY_POSES,
  ...LOWER_BODY_POSES,
};

interface StretchPoseGlyphProps {
  poseId: string;
  /** Target bounding box inside parent SVG */
  x: number;
  y: number;
  width: number;
  height: number;
  palette: PosePalette;
}

/**
 * Scales and centers a normalized pure-SVG pose drawing cleanly inside the allocated cell
 * using pure SVG transform attributes (no nested <svg> elements, 100% svg2pdf.js safe).
 */
export function StretchPoseGlyph({
  poseId,
  x,
  y,
  width,
  height,
  palette,
}: StretchPoseGlyphProps) {
  const drawing = ALL_POSES[poseId];
  if (!drawing || width <= 0 || height <= 0) {
    return null;
  }

  const scale = Math.min(width / drawing.width, height / drawing.height);
  const renderedW = drawing.width * scale;
  const renderedH = drawing.height * scale;
  const tx = x + (width - renderedW) / 2;
  const ty = y + (height - renderedH) / 2;

  return (
    <g transform={`translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(4)})`}>
      {drawing.render(palette)}
    </g>
  );
}
