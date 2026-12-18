import type {
  HoldDurationOption,
  MuscleGroupId,
  MuscleGroupSpec,
  RoutinePreset,
} from '../types/print';

export const MUSCLE_GROUPS: MuscleGroupSpec[] = [
  // UPPER BODY
  {
    id: 'neck',
    name: 'Neck',
    barLabel: 'NECK',
    region: 'upper',
    rowKey: 'u1',
    poses: [
      { id: 'neck-flex-ext', label: 'Flexion & Extension', aspectWeight: 1.55 },
      { id: 'neck-rotate', label: 'Head Rotation', aspectWeight: 1.55 },
      { id: 'neck-lateral', label: 'Lateral Tilt', aspectWeight: 1.55 },
    ],
  },
  {
    id: 'forearms',
    name: 'Forearms',
    barLabel: 'FOREARMS',
    region: 'upper',
    rowKey: 'u1',
    poses: [
      { id: 'forearm-wrist-pull', label: 'Wrist Flexor Pull', aspectWeight: 1.15 },
      { id: 'forearm-kneel-wrist', label: 'Kneeling Wrist', aspectWeight: 1.15 },
    ],
  },
  {
    id: 'shoulders',
    name: 'Shoulders',
    barLabel: 'SHOULDERS',
    region: 'upper',
    rowKey: 'u2',
    poses: [
      { id: 'shoulder-stick-back', label: 'Stick Pass-Through', aspectWeight: 1.35 },
      { id: 'shoulder-arm-sweep', label: 'Arm Sweeps', aspectWeight: 1.35 },
      { id: 'shoulder-cross-body', label: 'Cross-Body Pull', aspectWeight: 1.25 },
      { id: 'shoulder-behind-back', label: 'Behind-Back Pull', aspectWeight: 1.05 },
      { id: 'shoulder-bar-lean', label: 'Bent-Over Bar', aspectWeight: 1.15 },
    ],
  },
  {
    id: 'triceps',
    name: 'Triceps',
    barLabel: 'TRICEPS',
    region: 'upper',
    rowKey: 'u2',
    poses: [
      { id: 'tricep-overhead', label: 'Overhead Tricep', aspectWeight: 1.15 },
    ],
  },
  {
    id: 'chest-biceps',
    name: 'Chest & Biceps',
    barLabel: 'CHEST & BICEPS',
    region: 'upper',
    rowKey: 'u3',
    poses: [
      { id: 'chest-pole-single', label: 'Doorway Single-Arm', aspectWeight: 1.05 },
      { id: 'chest-wall-double', label: 'Wall Chest Opener', aspectWeight: 1.15 },
      { id: 'chest-seated-reverse', label: 'Seated Chest Open', aspectWeight: 1.05 },
      { id: 'bicep-arm-back', label: 'Extended Bicep', aspectWeight: 1.05 },
      { id: 'chest-standing-open', label: 'Wide Arm Expansion', aspectWeight: 1.45 },
      { id: 'chest-forward-clasp', label: 'Forward Fold Clasp', aspectWeight: 1.05 },
    ],
  },
  {
    id: 'back',
    name: 'Back',
    barLabel: 'BACK',
    region: 'upper',
    rowKey: 'u4',
    poses: [
      { id: 'back-dead-hang', label: 'Bar Dead Hang', aspectWeight: 0.9 },
      { id: 'back-side-reach', label: 'Standing Side Bend', aspectWeight: 0.9 },
      { id: 'back-bar-pull', label: 'Pole Lat Pull', aspectWeight: 1.05 },
      { id: 'back-cat-arch', label: 'Cat Arch', aspectWeight: 1.15 },
      { id: 'back-child-pose', label: "Child's Pose", aspectWeight: 1.25 },
      { id: 'back-lying-lat', label: 'Side Lat Reach', aspectWeight: 1.3 },
      { id: 'back-supine-twist', label: 'Supine Back Twist', aspectWeight: 1.25 },
    ],
  },
  {
    id: 'abs',
    name: 'Abs',
    barLabel: 'ABS',
    region: 'upper',
    rowKey: 'u5',
    poses: [
      { id: 'abs-overhead-reach', label: 'Overhead Reach', aspectWeight: 0.85 },
      { id: 'abs-wall-arch', label: 'Wall Ab Arch', aspectWeight: 1.05 },
      { id: 'abs-cow-sway', label: 'Kneeling Cow', aspectWeight: 1.15 },
      { id: 'abs-cobra', label: 'Cobra Stretch', aspectWeight: 1.25 },
    ],
  },
  {
    id: 'torso',
    name: 'Torso',
    barLabel: 'TORSO',
    region: 'upper',
    rowKey: 'u5',
    poses: [
      { id: 'torso-bar-twist', label: 'Bar Trunk Twist', aspectWeight: 1.35 },
      { id: 'torso-lunge-bend', label: 'Lunge Side Bend', aspectWeight: 1.15 },
      { id: 'torso-lying-twist', label: 'Lying Crossover', aspectWeight: 1.35 },
    ],
  },

  // LOWER BODY
  {
    id: 'hips',
    name: 'Hips',
    barLabel: 'HIPS',
    region: 'lower',
    rowKey: 'l1',
    poses: [
      { id: 'hip-leg-swing', label: 'Side Leg Swing', aspectWeight: 1.35 },
      { id: 'hip-deep-squat', label: 'Deep Squat', aspectWeight: 1.05 },
      { id: 'hip-lunge-twist', label: 'Lunge Twist', aspectWeight: 1.05 },
      { id: 'hip-low-lunge', label: 'Low Hip Lunge', aspectWeight: 1.2 },
      { id: 'hip-butterfly', label: 'Butterfly', aspectWeight: 1.05 },
      { id: 'hip-straddle', label: 'Straddle Reach', aspectWeight: 1.4 },
    ],
  },
  {
    id: 'glutes',
    name: 'Glutes',
    barLabel: 'GLUTES',
    region: 'lower',
    rowKey: 'l2',
    poses: [
      { id: 'glute-figure-four', label: 'Supine Figure-4', aspectWeight: 1.35 },
    ],
  },
  {
    id: 'quadriceps',
    name: 'Quadriceps',
    barLabel: 'QUADRICEPS',
    region: 'lower',
    rowKey: 'l2',
    poses: [
      { id: 'quad-standing-pull', label: 'Standing Quad', aspectWeight: 0.9 },
      { id: 'quad-couch-lunge', label: 'Bench Quad Lunge', aspectWeight: 1.15 },
      { id: 'quad-reclining-hero', label: 'Reclining Quad', aspectWeight: 1.15 },
      { id: 'quad-prone-pull', label: 'Prone Quad Pull', aspectWeight: 1.35 },
      { id: 'quad-side-pull', label: 'Side-Lying Quad', aspectWeight: 1.35 },
    ],
  },
  {
    id: 'hamstrings',
    name: 'Hamstrings',
    barLabel: 'HAMSTRINGS',
    region: 'lower',
    rowKey: 'l3',
    poses: [
      { id: 'ham-leg-swing', label: 'Front/Back Swing', aspectWeight: 1.2 },
      { id: 'ham-forward-fold', label: 'Forward Fold', aspectWeight: 0.95 },
      { id: 'ham-supine-raise', label: 'Supine Leg Raise', aspectWeight: 1.25 },
      { id: 'ham-seated-single', label: 'Seated Reach', aspectWeight: 1.15 },
    ],
  },
  {
    id: 'ankles-calves',
    name: 'Ankles & Calves',
    barLabel: 'ANKLES & CALVES',
    region: 'lower',
    rowKey: 'l3',
    poses: [
      { id: 'calf-wall-lean', label: 'Wall Calf Lean', aspectWeight: 1.15 },
      { id: 'calf-step-drop', label: 'Step Heel Drop', aspectWeight: 1.1 },
      { id: 'ankle-circles', label: 'Ankle Circles', aspectWeight: 0.95 },
    ],
  },
];

export const ALL_MUSCLE_GROUP_IDS: MuscleGroupId[] = MUSCLE_GROUPS.map((g) => g.id);

export const MUSCLE_GROUP_BY_ID: Record<MuscleGroupId, MuscleGroupSpec> =
  MUSCLE_GROUPS.reduce(
    (acc, group) => {
      acc[group.id] = group;
      return acc;
    },
    {} as Record<MuscleGroupId, MuscleGroupSpec>
  );

export const UPPER_BODY_GROUPS = MUSCLE_GROUPS.filter((g) => g.region === 'upper');
export const LOWER_BODY_GROUPS = MUSCLE_GROUPS.filter((g) => g.region === 'lower');

export const ROUTINE_PRESETS: RoutinePreset[] = [
  {
    id: 'full-body',
    name: 'Full Body',
    description: 'All 13 upper & lower muscle groups',
    groups: ALL_MUSCLE_GROUP_IDS,
  },
  {
    id: 'upper-body',
    name: 'Upper Body',
    description: 'Neck, arms, shoulders, chest, back & core',
    groups: UPPER_BODY_GROUPS.map((g) => g.id),
  },
  {
    id: 'lower-body',
    name: 'Lower Body',
    description: 'Hips, glutes, quads, hamstrings & calves',
    groups: LOWER_BODY_GROUPS.map((g) => g.id),
  },
  {
    id: 'desk-relief',
    name: 'Desk Relief',
    description: 'Neck, forearms, shoulders, chest, back & hips',
    groups: ['neck', 'forearms', 'shoulders', 'chest-biceps', 'back', 'hips'],
  },
  {
    id: 'post-run',
    name: 'Post-Run',
    description: 'Hips, glutes, quads, hamstrings, calves & back',
    groups: ['back', 'hips', 'glutes', 'quadriceps', 'hamstrings', 'ankles-calves'],
  },
];

export const HOLD_DURATION_OPTIONS: HoldDurationOption[] = [
  '15–20s',
  '20–30s',
  '30–45s',
];

export function matchRoutinePreset(
  selectedGroups: MuscleGroupId[]
): RoutinePreset['id'] | null {
  const selectedSet = new Set(selectedGroups);
  for (const preset of ROUTINE_PRESETS) {
    if (
      preset.groups.length === selectedSet.size &&
      preset.groups.every((id) => selectedSet.has(id))
    ) {
      return preset.id;
    }
  }
  return null;
}
