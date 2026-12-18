import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  StretchingChartCanvas,
  THEME_OPTIONS,
  computeSheetPages,
} from './components/StretchingChartCanvas';
import {
  ALL_MUSCLE_GROUP_IDS,
  HOLD_DURATION_OPTIONS,
  LOWER_BODY_GROUPS,
  ROUTINE_PRESETS,
  UPPER_BODY_GROUPS,
  matchRoutinePreset,
} from './data/stretchingCatalog';
import type {
  HoldDurationOption,
  HostContext,
  HostTier,
  LayoutMode,
  MuscleGroupId,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface StretchingFormState extends Record<string, unknown> {
  title: string;
  subtitle: string;
  selectedGroups: MuscleGroupId[];
  layoutMode: LayoutMode;
  showHoldDuration: boolean;
  holdDuration: HoldDurationOption;
  showPoseLabels: boolean;
  showTipsBar: boolean;
  tipsNote: string;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'stretching-exercise-chart-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

const DEFAULT_FORM_STATE: StretchingFormState = {
  title: 'STRETCHING',
  subtitle: 'Exercises',
  selectedGroups: [...ALL_MUSCLE_GROUP_IDS],
  layoutMode: 'single',
  showHoldDuration: false,
  holdDuration: '20–30s',
  showPoseLabels: false,
  showTipsBar: false,
  tipsNote:
    'Breathe steadily · Stretch to gentle tension, never sharp pain · Repeat both sides evenly',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_GROUP_IDS = new Set<MuscleGroupId>(ALL_MUSCLE_GROUP_IDS);
const VALID_HOLD_DURATIONS = new Set<HoldDurationOption>(HOLD_DURATION_OPTIONS);

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: StretchingFormState
): StretchingFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 40) : defaults.title;
  const subtitle =
    typeof raw.subtitle === 'string' ? raw.subtitle.slice(0, 60) : defaults.subtitle;

  let selectedGroups = defaults.selectedGroups;
  if (Array.isArray(raw.selectedGroups)) {
    const valid = Array.from(
      new Set(
        raw.selectedGroups.filter(
          (item): item is MuscleGroupId =>
            typeof item === 'string' && VALID_GROUP_IDS.has(item as MuscleGroupId)
        )
      )
    );
    if (valid.length > 0) {
      selectedGroups = valid;
    }
  }

  const layoutMode: LayoutMode =
    raw.layoutMode === 'single' || raw.layoutMode === 'split'
      ? raw.layoutMode
      : defaults.layoutMode;

  const showHoldDuration =
    typeof raw.showHoldDuration === 'boolean'
      ? raw.showHoldDuration
      : defaults.showHoldDuration;

  const holdDuration: HoldDurationOption =
    typeof raw.holdDuration === 'string' &&
    VALID_HOLD_DURATIONS.has(raw.holdDuration as HoldDurationOption)
      ? (raw.holdDuration as HoldDurationOption)
      : defaults.holdDuration;

  const showPoseLabels =
    typeof raw.showPoseLabels === 'boolean'
      ? raw.showPoseLabels
      : defaults.showPoseLabels;

  const showTipsBar =
    typeof raw.showTipsBar === 'boolean' ? raw.showTipsBar : defaults.showTipsBar;

  const tipsNote =
    typeof raw.tipsNote === 'string' ? raw.tipsNote.slice(0, 140) : defaults.tipsNote;

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    title,
    subtitle,
    selectedGroups,
    layoutMode,
    showHoldDuration,
    holdDuration,
    showPoseLabels,
    showTipsBar,
    tipsNote,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );

  const {
    title,
    subtitle,
    selectedGroups,
    layoutMode,
    showHoldDuration,
    holdDuration,
    showPoseLabels,
    showTipsBar,
    tipsNote,
    paperSize,
    themeId,
  } = formState;

  const updateFormField = useCallback(
    <K extends keyof StretchingFormState>(
      field: K,
      value: StretchingFormState[K]
    ) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const plannedPages = useMemo(
    () => computeSheetPages(selectedGroups, layoutMode),
    [selectedGroups, layoutMode]
  );
  const pageCount = plannedPages.length;

  const selectedSet = useMemo(() => new Set(selectedGroups), [selectedGroups]);
  const activePresetId = useMemo(
    () => matchRoutinePreset(selectedGroups),
    [selectedGroups]
  );

  const hasUpperSelected = useMemo(
    () => UPPER_BODY_GROUPS.some((g) => selectedSet.has(g.id)),
    [selectedSet]
  );
  const hasLowerSelected = useMemo(
    () => LOWER_BODY_GROUPS.some((g) => selectedSet.has(g.id)),
    [selectedSet]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleToggleGroup = useCallback(
    (groupId: MuscleGroupId) => {
      setFormState((prev) => {
        const exists = prev.selectedGroups.includes(groupId);
        if (exists && prev.selectedGroups.length <= 1) {
          showToast({
            tone: 'info',
            title: 'At least one group required',
            detail: 'Keep at least one muscle group selected to generate a printable chart.',
          });
          return prev;
        }
        const nextGroups = exists
          ? prev.selectedGroups.filter((id) => id !== groupId)
          : ALL_MUSCLE_GROUP_IDS.filter(
              (id) => id === groupId || prev.selectedGroups.includes(id)
            );
        return { ...prev, selectedGroups: nextGroups };
      });
    },
    [setFormState, showToast]
  );

  const handleApplyPreset = useCallback(
    (groups: MuscleGroupId[]) => {
      updateFormField('selectedGroups', [...groups]);
    },
    [updateFormField]
  );

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored the full 13-group stretching poster, US Letter paper, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(title);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Chart Header & Routine Presets */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Chart Header &amp; Presets
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="chart-title" className="text-xs font-medium text-slate-700">
                Chart Title
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {title.length}/40
              </span>
            </div>
            <input
              id="chart-title"
              type="text"
              value={title}
              maxLength={40}
              onChange={(e) => updateFormField('title', e.target.value)}
              placeholder="STRETCHING"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="chart-subtitle" className="text-xs font-medium text-slate-700">
                Subtitle
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {subtitle.length}/60
              </span>
            </div>
            <input
              id="chart-subtitle"
              type="text"
              value={subtitle}
              maxLength={60}
              onChange={(e) => updateFormField('subtitle', e.target.value)}
              placeholder="Exercises"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">Routine Presets</span>
            <span className="text-[11px] text-slate-500">
              {activePresetId
                ? ROUTINE_PRESETS.find((p) => p.id === activePresetId)?.name
                : 'Custom selection'}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5" role="group" aria-label="Routine presets">
            {ROUTINE_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleApplyPreset(preset.groups)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {preset.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Muscle Groups */}
      <section aria-labelledby="section-groups" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-groups" className="text-xs font-semibold text-slate-900">
            2. Muscle Groups
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular">
            {selectedGroups.length}/{ALL_MUSCLE_GROUP_IDS.length} selected
          </span>
        </div>

        <div className="space-y-3">
          {/* Upper Body */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-slate-500 block">
              Upper Body
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {UPPER_BODY_GROUPS.map((group) => {
                const active = selectedSet.has(group.id);
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleToggleGroup(group.id)}
                    className={`min-h-[34px] px-2.5 py-1.5 rounded-lg border text-left text-xs font-medium flex items-center justify-between gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      active
                        ? 'border-slate-900 bg-slate-50 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700'
                    }`}
                  >
                    <span className="truncate">{group.name}</span>
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-slate-900 text-white'
                          : 'border border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lower Body */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-slate-500 block">
              Lower Body
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {LOWER_BODY_GROUPS.map((group) => {
                const active = selectedSet.has(group.id);
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleToggleGroup(group.id)}
                    className={`min-h-[34px] px-2.5 py-1.5 rounded-lg border text-left text-xs font-medium flex items-center justify-between gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      active
                        ? 'border-slate-900 bg-slate-50 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700'
                    }`}
                  >
                    <span className="truncate">{group.name}</span>
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-slate-900 text-white'
                          : 'border border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Layout & Coaching Options */}
      <section aria-labelledby="section-layout" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            3. Layout &amp; Coaching Options
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular">
            {pageCount} {pageCount === 1 ? 'page' : 'pages'}
          </span>
        </div>

        {/* Page Layout Mode */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Page Layout</span>
          <div
            role="group"
            aria-label="Page layout mode"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { id: 'single', label: '1-Page Poster' },
                { id: 'split', label: '2-Page Split' },
              ] as const
            ).map((option) => {
              const isSelected = layoutMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('layoutMode', option.id)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {layoutMode === 'split' && (!hasUpperSelected || !hasLowerSelected) ? (
            <p className="text-[11px] text-slate-500 leading-snug">
              Select both Upper and Lower Body groups to split across 2 pages.
            </p>
          ) : null}
        </div>

        {/* Display Toggles */}
        <div className="space-y-2">
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showHoldDuration}
              onChange={(e) => updateFormField('showHoldDuration', e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
            <span className="min-w-0 flex-1">
              <span className="text-xs font-medium text-slate-800 block">
                Show Hold Durations
              </span>
              <span className="text-[11px] text-slate-500 block leading-snug">
                Display recommended stretch hold time on category bars
              </span>
            </span>
          </label>

          {showHoldDuration ? (
            <div className="pl-6">
              <div
                role="group"
                aria-label="Recommended hold duration"
                className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-lg"
              >
                {HOLD_DURATION_OPTIONS.map((duration) => {
                  const active = holdDuration === duration;
                  return (
                    <button
                      key={duration}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateFormField('holdDuration', duration)}
                      className={`min-h-[28px] px-2 py-1 rounded-md text-xs font-medium font-tabular whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                        active
                          ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {duration}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showPoseLabels}
              onChange={(e) => updateFormField('showPoseLabels', e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
            <span className="min-w-0 flex-1">
              <span className="text-xs font-medium text-slate-800 block">
                Show Exercise Names
              </span>
              <span className="text-[11px] text-slate-500 block leading-snug">
                Add concise movement names underneath each illustration
              </span>
            </span>
          </label>

          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showTipsBar}
              onChange={(e) => updateFormField('showTipsBar', e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
            <span className="min-w-0 flex-1">
              <span className="text-xs font-medium text-slate-800 block">
                Show Warm-Up &amp; Breathing Tips
              </span>
              <span className="text-[11px] text-slate-500 block leading-snug">
                Include a bottom guidance bar with custom safety cues
              </span>
            </span>
          </label>

          {showTipsBar ? (
            <div className="pl-6 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="tips-note" className="text-[11px] font-medium text-slate-600">
                  Guidance Note
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {tipsNote.length}/140
                </span>
              </div>
              <input
                id="tips-note"
                type="text"
                value={tipsNote}
                maxLength={140}
                onChange={(e) => updateFormField('tipsNote', e.target.value)}
                placeholder="Breathe steadily · Stretch to gentle tension..."
                className="w-full min-h-[38px] px-3 py-1.5 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
            </div>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Poster Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–65 lb (105–176 gsm) matte paper or lamination
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Shrink to Fit&rdquo; in your PDF viewer so anatomical illustrations,
          directional arrows, and 36 pt margins stay evenly balanced.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Wall Display &amp; Durability
          </strong>
          Choose <strong>2-Page Split</strong> for larger exercise diagrams in home gyms or
          offices, and laminate sheets for sweat-resistant wall mounting.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Enlarge Without Blur
          </strong>
          Because every figure and muscle highlight is 100% vector geometry, you can also print
          at poster scale (such as 18 × 24 in) with razor-sharp lines.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Stretching Exercise Chart Maker"
      toolSubtitle="100% vector printable full-body stretch guide"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <StretchingChartCanvas
          title={title}
          subtitle={subtitle}
          selectedGroups={selectedGroups}
          layoutMode={layoutMode}
          showHoldDuration={showHoldDuration}
          holdDuration={holdDuration}
          showPoseLabels={showPoseLabels}
          showTipsBar={showTipsBar}
          tipsNote={tipsNote}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
