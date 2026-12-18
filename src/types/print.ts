export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'athletic-blue'
  | 'studio-sage'
  | 'gym-charcoal';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type BodyRegion = 'upper' | 'lower';

export type MuscleGroupId =
  | 'neck'
  | 'forearms'
  | 'shoulders'
  | 'triceps'
  | 'chest-biceps'
  | 'back'
  | 'abs'
  | 'torso'
  | 'hips'
  | 'glutes'
  | 'quadriceps'
  | 'hamstrings'
  | 'ankles-calves';

export type LayoutMode = 'single' | 'split';

export type HoldDurationOption = '15–20s' | '20–30s' | '30–45s';

export type RoutinePresetId =
  | 'full-body'
  | 'upper-body'
  | 'lower-body'
  | 'desk-relief'
  | 'post-run';

export interface StretchPoseSpec {
  id: string;
  label: string;
  /** Relative horizontal width weight inside its muscle-group strip */
  aspectWeight: number;
}

export interface MuscleGroupSpec {
  id: MuscleGroupId;
  name: string;
  barLabel: string;
  region: BodyRegion;
  /** Paired row index in the canonical full-body poster layout */
  rowKey: string;
  poses: StretchPoseSpec[];
}

export interface RoutinePreset {
  id: RoutinePresetId;
  name: string;
  description: string;
  groups: MuscleGroupId[];
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
