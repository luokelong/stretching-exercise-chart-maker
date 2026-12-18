import React from 'react';
import type {
  BodyRegion,
  HoldDurationOption,
  HostTier,
  LayoutMode,
  MuscleGroupId,
  MuscleGroupSpec,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';
import { MUSCLE_GROUPS } from '../data/stretchingCatalog';
import { StretchPoseGlyph, type PosePalette } from './StretchPoseGlyph';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line art for economical printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111827]', 'bg-[#94A3B8]'],
  },
  {
    id: 'athletic-blue',
    name: 'Athletic Blue',
    description: 'Classic gym-poster cobalt header & blue muscle highlights',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#0E5AA7]', 'bg-[#1B5E9E]'],
  },
  {
    id: 'studio-sage',
    name: 'Studio Sage',
    description: 'Warm alabaster sheet with botanical sage accents',
    isPro: true,
    swatchClasses: ['bg-[#FAF8F4]', 'bg-[#2C5E4F]', 'bg-[#45806E]'],
  },
  {
    id: 'gym-charcoal',
    name: 'Gym Charcoal',
    description: 'High-contrast charcoal headers & crimson target muscles',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1E293B]', 'bg-[#C83E31]'],
  },
];

interface ChartThemePalette {
  pageFill: string;
  isOutlineStyle: boolean;
  bannerBg: string;
  bannerBgDark: string;
  bannerStroke: string | null;
  bannerTitleFill: string;
  bannerSubFill: string;
  bannerIconStroke: string;
  regionBarFill: string;
  regionBarStroke: string | null;
  regionTextFill: string;
  categoryBarFill: string;
  categoryBarStroke: string | null;
  categoryTextFill: string;
  categoryMetaFill: string;
  poseLabelFill: string;
  tipsBg: string;
  tipsStroke: string;
  tipsLabelFill: string;
  tipsTextFill: string;
  footerTextFill: string;
  footerStrongFill: string;
  pose: PosePalette;
}

const CHART_PALETTES: Record<ThemeId, ChartThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    isOutlineStyle: true,
    bannerBg: '#FFFFFF',
    bannerBgDark: '#F8FAFC',
    bannerStroke: '#111827',
    bannerTitleFill: '#111827',
    bannerSubFill: '#374151',
    bannerIconStroke: '#111827',
    regionBarFill: '#FFFFFF',
    regionBarStroke: '#CBD5E1',
    regionTextFill: '#111827',
    categoryBarFill: '#FFFFFF',
    categoryBarStroke: '#111827',
    categoryTextFill: '#111827',
    categoryMetaFill: '#4B5563',
    poseLabelFill: '#374151',
    tipsBg: '#FFFFFF',
    tipsStroke: '#94A3B8',
    tipsLabelFill: '#111827',
    tipsTextFill: '#374151',
    footerTextFill: '#64748B',
    footerStrongFill: '#111827',
    pose: {
      ink: '#111827',
      skin: '#FFFFFF',
      garment: '#F3F4F6',
      shorts: '#E5E7EB',
      muscle: '#94A3B8',
      arrow: '#111827',
      propStroke: '#374151',
      propFill: '#F3F4F6',
    },
  },
  'athletic-blue': {
    pageFill: '#FFFFFF',
    isOutlineStyle: false,
    bannerBg: '#0E5AA7',
    bannerBgDark: '#09437E',
    bannerStroke: null,
    bannerTitleFill: '#FFFFFF',
    bannerSubFill: '#E0EEFA',
    bannerIconStroke: '#FFFFFF',
    regionBarFill: '#D4DBE4',
    regionBarStroke: null,
    regionTextFill: '#111827',
    categoryBarFill: '#0F4D8C',
    categoryBarStroke: null,
    categoryTextFill: '#FFFFFF',
    categoryMetaFill: '#BFDBFE',
    poseLabelFill: '#334155',
    tipsBg: '#F1F5F9',
    tipsStroke: '#CBD5E1',
    tipsLabelFill: '#0F4D8C',
    tipsTextFill: '#334155',
    footerTextFill: '#64748B',
    footerStrongFill: '#0F4D8C',
    pose: {
      ink: '#1E293B',
      skin: '#F8FAFC',
      garment: '#E4ECF4',
      shorts: '#D8E3EE',
      muscle: '#1B5E9E',
      arrow: '#1E293B',
      propStroke: '#475569',
      propFill: '#E2E8F0',
    },
  },
  'studio-sage': {
    pageFill: '#FAF8F4',
    isOutlineStyle: false,
    bannerBg: '#2C5E4F',
    bannerBgDark: '#20493D',
    bannerStroke: null,
    bannerTitleFill: '#FAF8F4',
    bannerSubFill: '#D5E6DF',
    bannerIconStroke: '#FAF8F4',
    regionBarFill: '#E2E7E1',
    regionBarStroke: null,
    regionTextFill: '#1C362E',
    categoryBarFill: '#2C5E4F',
    categoryBarStroke: null,
    categoryTextFill: '#FAF8F4',
    categoryMetaFill: '#C7DFD6',
    poseLabelFill: '#3B4D46',
    tipsBg: '#F1F3EE',
    tipsStroke: '#CFD8D2',
    tipsLabelFill: '#2C5E4F',
    tipsTextFill: '#3B4D46',
    footerTextFill: '#5F716A',
    footerStrongFill: '#2C5E4F',
    pose: {
      ink: '#22332D',
      skin: '#FFFDF9',
      garment: '#E9ECE6',
      shorts: '#DCE3DC',
      muscle: '#45806E',
      arrow: '#22332D',
      propStroke: '#556962',
      propFill: '#E4E8E3',
    },
  },
  'gym-charcoal': {
    pageFill: '#FFFFFF',
    isOutlineStyle: false,
    bannerBg: '#1E293B',
    bannerBgDark: '#0F172A',
    bannerStroke: null,
    bannerTitleFill: '#FFFFFF',
    bannerSubFill: '#CBD5E1',
    bannerIconStroke: '#F8FAFC',
    regionBarFill: '#E2E8F0',
    regionBarStroke: null,
    regionTextFill: '#0F172A',
    categoryBarFill: '#1E293B',
    categoryBarStroke: null,
    categoryTextFill: '#FFFFFF',
    categoryMetaFill: '#CBD5E1',
    poseLabelFill: '#334155',
    tipsBg: '#F8FAFC',
    tipsStroke: '#CBD5E1',
    tipsLabelFill: '#B91C1C',
    tipsTextFill: '#334155',
    footerTextFill: '#64748B',
    footerStrongFill: '#0F172A',
    pose: {
      ink: '#111827',
      skin: '#FFFFFF',
      garment: '#ECEFF3',
      shorts: '#DCE2EA',
      muscle: '#C83E31',
      arrow: '#111827',
      propStroke: '#475569',
      propFill: '#E5E7EB',
    },
  },
};

export interface PagePlan {
  pageNumber: number;
  regionLabel: string;
  sections: {
    region: BodyRegion;
    heading: string;
    rows: MuscleGroupSpec[][];
  }[];
  groupCount: number;
}

function packRegionRows(groups: MuscleGroupSpec[]): MuscleGroupSpec[][] {
  const rowMap = new Map<string, MuscleGroupSpec[]>();
  const rowOrder: string[] = [];
  for (const group of groups) {
    if (!rowMap.has(group.rowKey)) {
      rowMap.set(group.rowKey, []);
      rowOrder.push(group.rowKey);
    }
    rowMap.get(group.rowKey)!.push(group);
  }
  return rowOrder.map((key) => rowMap.get(key)!);
}

export function computeSheetPages(
  selectedGroups: MuscleGroupId[],
  layoutMode: LayoutMode
): PagePlan[] {
  const selectedSet = new Set<MuscleGroupId>(selectedGroups);
  const activeGroups = MUSCLE_GROUPS.filter((g) => selectedSet.has(g.id));
  const upperGroups = activeGroups.filter((g) => g.region === 'upper');
  const lowerGroups = activeGroups.filter((g) => g.region === 'lower');

  if (layoutMode === 'split' && upperGroups.length > 0 && lowerGroups.length > 0) {
    return [
      {
        pageNumber: 1,
        regionLabel: 'Upper Body Routine',
        sections: [
          {
            region: 'upper',
            heading: 'UPPER BODY',
            rows: packRegionRows(upperGroups),
          },
        ],
        groupCount: upperGroups.length,
      },
      {
        pageNumber: 2,
        regionLabel: 'Lower Body Routine',
        sections: [
          {
            region: 'lower',
            heading: 'LOWER BODY',
            rows: packRegionRows(lowerGroups),
          },
        ],
        groupCount: lowerGroups.length,
      },
    ];
  }

  const sections: PagePlan['sections'] = [];
  if (upperGroups.length > 0) {
    sections.push({
      region: 'upper',
      heading: 'UPPER BODY',
      rows: packRegionRows(upperGroups),
    });
  }
  if (lowerGroups.length > 0) {
    sections.push({
      region: 'lower',
      heading: 'LOWER BODY',
      rows: packRegionRows(lowerGroups),
    });
  }

  const regionLabel =
    upperGroups.length > 0 && lowerGroups.length > 0
      ? 'Full-Body Guide'
      : upperGroups.length > 0
        ? 'Upper Body Guide'
        : 'Lower Body Guide';

  return [
    {
      pageNumber: 1,
      regionLabel,
      sections,
      groupCount: activeGroups.length,
    },
  ];
}

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

/**
 * Stylized stretching silhouette emblem matching the upper-right icon on the reference poster.
 */
function HeaderStretchEmblem({
  x,
  y,
  size,
  stroke,
}: {
  x: number;
  y: number;
  size: number;
  stroke: string;
}) {
  const scale = size / 44;
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(4)})`}>
      {/* Forward-bending legs */}
      <path
        d="M 10 41 L 13 21 Q 14 14 21 11 L 31 8 Q 37 7 37 12 Q 37 17 29 17 L 20 17"
        fill="none"
        stroke={stroke}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 16 41 L 18 24 L 22 41"
        fill="none"
        stroke={stroke}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Head tucked inside reaching arm arch */}
      <circle
        cx={27}
        cy={12.5}
        r={3.2}
        fill="none"
        stroke={stroke}
        strokeWidth={2.0}
      />
    </g>
  );
}

export interface StretchingChartCanvasProps {
  title: string;
  subtitle: string;
  selectedGroups: MuscleGroupId[];
  layoutMode: LayoutMode;
  showHoldDuration: boolean;
  holdDuration: HoldDurationOption;
  showPoseLabels: boolean;
  showTipsBar: boolean;
  tipsNote: string;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function StretchingChartCanvas({
  title,
  subtitle,
  selectedGroups,
  layoutMode,
  showHoldDuration,
  holdDuration,
  showPoseLabels,
  showTipsBar,
  tipsNote,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: StretchingChartCanvasProps) {
  const palette = CHART_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const pages = computeSheetPages(selectedGroups, layoutMode);
  const pageCount = pages.length;

  const displayTitle = clampText(title || 'STRETCHING', 34).toUpperCase();
  const displaySubtitle = clampText(subtitle || 'Exercises', 54);
  const displayTips = clampText(
    tipsNote ||
      'Breathe steadily · Stretch to gentle tension, never sharp pain · Repeat both sides evenly',
    120
  );

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';
  const sansFont = '"Helvetica", Arial, sans-serif';
  const monoFont = '"Courier", monospace';

  return (
    <>
      {pages.map((page, pageIndex) => {
        const isSplit = pageCount > 1;
        const bannerH = isSplit && page.pageNumber > 1 ? 54 : 62;
        const footerH = 14;
        const tipsH = showTipsBar ? 24 : 0;
        const tipsGap = showTipsBar ? 7 : 0;

        const totalRows = page.sections.reduce(
          (sum, section) => sum + section.rows.length,
          0
        );
        const regionHeaderH = 15;
        const sectionInterGap = page.sections.length > 1 ? 6 : 0;

        const bodyStartY = innerY + bannerH;
        const bodyEndY = innerY + innerH - footerH - tipsH - tipsGap;
        const availableBodyH = Math.max(120, bodyEndY - bodyStartY);

        const totalFixedH =
          page.sections.length * regionHeaderH + sectionInterGap;
        const rawRowH =
          totalRows > 0 ? (availableBodyH - totalFixedH) / totalRows : 80;
        const rowH = Math.min(156, Math.max(54, rawRowH));

        const categoryBarH = rowH >= 100 ? 15 : 12.5;
        const poseLabelH = showPoseLabels ? (rowH >= 96 ? 11 : 8.5) : 0;
        const rowTopPad = rowH >= 100 ? 5 : 2.5;
        const rowBottomPad = rowH >= 100 ? 5 : 2.5;
        const figureAreaH = Math.max(
          28,
          rowH - categoryBarH - poseLabelH - rowTopPad - rowBottomPad - 2
        );

        const bannerSplitX1 = innerX + innerW * 0.64;
        const bannerSplitX2 = innerX + innerW * 0.72;
        const footerY = innerY + innerH - 3;

        let cursorY = bodyStartY;

        return (
          <div
            key={`${paper.id}-${page.pageNumber}-${pageCount}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${displayTitle} ${displaySubtitle} - Page ${page.pageNumber} of ${pageCount}`}
            >
              {/* Full-bleed paper background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Top Poster Header Banner */}
              <g>
                <rect
                  x={innerX}
                  y={innerY}
                  width={innerW}
                  height={bannerH}
                  fill={palette.bannerBg}
                  stroke={palette.bannerStroke ?? 'none'}
                  strokeWidth={palette.bannerStroke ? 1.15 : 0}
                />

                {/* Geometric diagonal right-side panel on colored themes */}
                {!palette.isOutlineStyle ? (
                  <polygon
                    points={`${bannerSplitX1.toFixed(1)},${innerY} ${(innerX + innerW).toFixed(1)},${innerY} ${(innerX + innerW).toFixed(1)},${innerY + bannerH} ${bannerSplitX2.toFixed(1)},${innerY + bannerH}`}
                    fill={palette.bannerBgDark}
                  />
                ) : (
                  <line
                    x1={innerX + innerW - 76}
                    y1={innerY + 9}
                    x2={innerX + innerW - 76}
                    y2={innerY + bannerH - 9}
                    stroke="#CBD5E1"
                    strokeWidth={0.8}
                  />
                )}

                {/* Display Title */}
                <text
                  x={innerX + 16}
                  y={innerY + (bannerH >= 60 ? 31 : 26)}
                  fill={palette.bannerTitleFill}
                  fontFamily={sansFont}
                  fontSize={bannerH >= 60 ? 24 : 20}
                  fontWeight={700}
                  letterSpacing={1.4}
                  dominantBaseline="alphabetic"
                >
                  {displayTitle}
                </text>

                {/* Subtitle */}
                <text
                  x={innerX + 17}
                  y={innerY + (bannerH >= 60 ? 49 : 43)}
                  fill={palette.bannerSubFill}
                  fontFamily={sansFont}
                  fontSize={bannerH >= 60 ? 12.5 : 11}
                  fontWeight={600}
                  letterSpacing={0.4}
                  dominantBaseline="alphabetic"
                >
                  {isSplit
                    ? `${displaySubtitle}  ·  ${page.regionLabel}`
                    : displaySubtitle}
                </text>

                {/* Right Stretching Emblem */}
                <HeaderStretchEmblem
                  x={innerX + innerW - 60}
                  y={innerY + (bannerH - 42) / 2}
                  size={42}
                  stroke={palette.bannerIconStroke}
                />
              </g>

              {/* Anatomical Region Sections & Adaptive Rows */}
              {page.sections.map((section, sectionIdx) => {
                const sectionTopY = cursorY + (sectionIdx > 0 ? sectionInterGap : 0);
                const rowsStartY = sectionTopY + regionHeaderH;
                cursorY = rowsStartY + section.rows.length * rowH;

                return (
                  <g key={section.region}>
                    {/* Region Header Bar (UPPER BODY / LOWER BODY) */}
                    <rect
                      x={innerX}
                      y={sectionTopY}
                      width={innerW}
                      height={regionHeaderH}
                      fill={palette.regionBarFill}
                      stroke={palette.regionBarStroke ?? 'none'}
                      strokeWidth={palette.regionBarStroke ? 0.75 : 0}
                    />
                    <text
                      x={centerX}
                      y={sectionTopY + regionHeaderH / 2 + 0.5}
                      fill={palette.regionTextFill}
                      fontFamily={sansFont}
                      fontSize={8.5}
                      fontWeight={700}
                      letterSpacing={1.3}
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {section.heading}
                    </text>

                    {/* Muscle Group Rows */}
                    {section.rows.map((rowGroups, rowIdx) => {
                      const rowY = rowsStartY + rowIdx * rowH;
                      const groupGap = rowGroups.length > 1 ? 10 : 0;
                      const totalGroupWeights = rowGroups.reduce(
                        (acc, grp) =>
                          acc +
                          grp.poses.reduce((pSum, pose) => pSum + pose.aspectWeight, 0),
                        0
                      );
                      const usableRowW = innerW - groupGap * (rowGroups.length - 1);

                      let groupX = innerX;

                      return (
                        <g key={`${section.region}-${rowIdx}`}>
                          {rowGroups.map((group) => {
                            const groupWeight = group.poses.reduce(
                              (pSum, pose) => pSum + pose.aspectWeight,
                              0
                            );
                            const groupW =
                              (groupWeight / Math.max(totalGroupWeights, 0.1)) * usableRowW;
                            const currentGroupX = groupX;
                            groupX += groupW + groupGap;

                            const barY = rowY + rowH - categoryBarH - rowBottomPad;
                            const poseTopY = rowY + rowTopPad;
                            const poseGap = group.poses.length > 1 ? 3 : 0;
                            const usablePosesW =
                              groupW - poseGap * (group.poses.length - 1);

                            let poseX = currentGroupX;

                            return (
                              <g key={group.id}>
                                {/* Poses inside Muscle Group */}
                                {group.poses.map((pose) => {
                                  const cellW =
                                    (pose.aspectWeight / Math.max(groupWeight, 0.1)) *
                                    usablePosesW;
                                  const currentPoseX = poseX;
                                  poseX += cellW + poseGap;

                                  const labelFontSize =
                                    rowH >= 110 ? 7.2 : rowH >= 85 ? 6.4 : 5.4;
                                  const maxLabelChars = Math.max(
                                    10,
                                    Math.floor(cellW / (labelFontSize * 0.56))
                                  );

                                  return (
                                    <g key={pose.id}>
                                      <StretchPoseGlyph
                                        poseId={pose.id}
                                        x={currentPoseX + 1}
                                        y={poseTopY}
                                        width={Math.max(10, cellW - 2)}
                                        height={figureAreaH}
                                        palette={palette.pose}
                                      />
                                      {showPoseLabels ? (
                                        <text
                                          x={currentPoseX + cellW / 2}
                                          y={poseTopY + figureAreaH + poseLabelH - 1.5}
                                          fill={palette.poseLabelFill}
                                          fontFamily={sansFont}
                                          fontSize={labelFontSize}
                                          fontWeight={400}
                                          textAnchor="middle"
                                          dominantBaseline="alphabetic"
                                        >
                                          {clampText(pose.label, maxLabelChars)}
                                        </text>
                                      ) : null}
                                    </g>
                                  );
                                })}

                                {/* Category Title Bar beneath figures */}
                                <rect
                                  x={currentGroupX}
                                  y={barY}
                                  width={groupW}
                                  height={categoryBarH}
                                  fill={palette.categoryBarFill}
                                  stroke={palette.categoryBarStroke ?? 'none'}
                                  strokeWidth={palette.categoryBarStroke ? 0.85 : 0}
                                />

                                {/* Category Label */}
                                <text
                                  x={
                                    showHoldDuration && groupW >= 120
                                      ? currentGroupX + 8
                                      : currentGroupX + groupW / 2
                                  }
                                  y={barY + categoryBarH / 2 + 0.5}
                                  fill={palette.categoryTextFill}
                                  fontFamily={sansFont}
                                  fontSize={categoryBarH >= 14 ? 8 : 7}
                                  fontWeight={700}
                                  letterSpacing={0.8}
                                  textAnchor={
                                    showHoldDuration && groupW >= 120 ? 'start' : 'middle'
                                  }
                                  dominantBaseline="central"
                                >
                                  {group.barLabel}
                                </text>

                                {/* Optional Hold Duration Cue inside Category Bar */}
                                {showHoldDuration && groupW >= 120 ? (
                                  <text
                                    x={currentGroupX + groupW - 7}
                                    y={barY + categoryBarH / 2 + 0.5}
                                    fill={palette.categoryMetaFill}
                                    fontFamily={monoFont}
                                    fontSize={categoryBarH >= 14 ? 7.2 : 6.4}
                                    fontWeight={700}
                                    textAnchor="end"
                                    dominantBaseline="central"
                                  >
                                    {`HOLD ${holdDuration}`}
                                  </text>
                                ) : null}
                              </g>
                            );
                          })}
                        </g>
                      );
                    })}
                  </g>
                );
              })}

              {/* Optional Warm-Up & Breathing Tips Strip */}
              {showTipsBar ? (
                <g>
                  <rect
                    x={innerX}
                    y={bodyEndY + 4}
                    width={innerW}
                    height={tipsH}
                    fill={palette.tipsBg}
                    stroke={palette.tipsStroke}
                    strokeWidth={0.75}
                  />
                  <text
                    x={innerX + 8}
                    y={bodyEndY + 4 + tipsH / 2 + 0.5}
                    fill={palette.tipsLabelFill}
                    fontFamily={sansFont}
                    fontSize={7.2}
                    fontWeight={700}
                    letterSpacing={0.6}
                    dominantBaseline="central"
                  >
                    GUIDANCE:
                  </text>
                  <text
                    x={innerX + 58}
                    y={bodyEndY + 4 + tipsH / 2 + 0.5}
                    fill={palette.tipsTextFill}
                    fontFamily={sansFont}
                    fontSize={7.2}
                    fontWeight={400}
                    dominantBaseline="central"
                  >
                    {displayTips}
                  </text>
                </g>
              ) : null}

              {/* Footer Metadata & Conditional Centered Free-Tier Watermark */}
              <text
                x={innerX}
                y={footerY}
                fill={palette.footerTextFill}
                fontFamily={monoFont}
                fontSize={7.2}
                dominantBaseline="alphabetic"
              >
                {`${paper.shortLabel} · ${page.groupCount} ${page.groupCount === 1 ? 'Muscle Group' : 'Muscle Groups'}${showHoldDuration ? ` · Hold ${holdDuration}` : ''}`}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#94A3B8"
                  fontFamily={sansFont}
                  fontSize={7.5}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={innerX + innerW}
                y={footerY}
                fill={palette.footerStrongFill}
                fontFamily={monoFont}
                fontSize={7.2}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Page ${page.pageNumber} of ${pageCount}`}
              </text>
            </svg>
          </div>
        );
      })}
    </>
  );
}
