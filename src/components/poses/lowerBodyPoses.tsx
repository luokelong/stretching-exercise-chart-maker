import React from 'react';
import {
  CurvedArrow,
  Foot,
  Head,
  Limb,
  LoopArrow,
  MuscleBand,
  StraightArrow,
  type PoseDrawing,
} from './posePrimitives';

export const LOWER_BODY_POSES: Record<string, PoseDrawing> = {
  // ---------------------------------------------------------------------------
  // HIPS (6 poses)
  // ---------------------------------------------------------------------------
  'hip-leg-swing': {
    width: 112,
    height: 82,
    render: (p) => (
      <g>
        {/* Figure 1: Leg swinging slightly across/out */}
        <Limb x1={23} y1={48} r1={3.6} x2={22} y2={74} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={28} y1={48} r1={3.6} x2={42} y2={72} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={25.5} y1={43} r1={5.2} x2={26.5} y2={50} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={28} y1={49} r1={2.6} x2={34} y2={58} r2={2.2} fill={p.muscle} />
        <Limb x1={25.5} y1={24} r1={5.8} x2={25.5} y2={43} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={20} y1={26} r1={2.3} x2={15} y2={46} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Limb x1={31} y1={26} r1={2.3} x2={36} y2={46} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Head cx={25.5} cy={13} rx={4.2} ry={5.0} p={p} />

        {/* Figure 2: Leg lifted laterally out */}
        <Limb x1={87} y1={48} r1={3.6} x2={88} y2={74} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={82} y1={48} r1={3.6} x2={60} y2={60} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={84.5} y1={43} r1={5.2} x2={84.5} y2={50} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={81} y1={48} r1={2.9} x2={72} y2={54} r2={2.4} fill={p.muscle} />
        <Limb x1={84.5} y1={24} r1={5.8} x2={84.5} y2={43} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={79} y1={26} r1={2.3} x2={73} y2={45} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Limb x1={90} y1={26} r1={2.3} x2={96} y2={45} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Head cx={84.5} cy={13} rx={4.2} ry={5.0} p={p} />
        <CurvedArrow x1={82} y1={74} cx={67} cy={74} x2={59} y2={64} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  'hip-deep-squat': {
    width: 86,
    height: 82,
    render: (p) => (
      <g>
        {/* Wide deep squat legs */}
        <Limb x1={38} y1={56} r1={4.6} x2={22} y2={55} r2={4.0} fill={p.shorts} stroke={p.ink} />
        <Limb x1={48} y1={56} r1={4.6} x2={64} y2={55} r2={4.0} fill={p.shorts} stroke={p.ink} />
        <Limb x1={22} y1={55} r1={3.5} x2={26} y2={73} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={64} y1={55} r1={3.5} x2={60} y2={73} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Foot x={26} y={74} dir={-1} p={p} />
        <Foot x={60} y={74} dir={1} p={p} />
        <MuscleBand x1={34} y1={58} r1={3.0} x2={52} y2={58} r2={3.0} fill={p.muscle} />
        {/* Upright torso */}
        <Limb x1={43} y1={35} r1={5.8} x2={43} y2={55} r2={5.4} fill={p.garment} stroke={p.ink} />
        {/* Arms elbows pressing knees outward */}
        <Limb x1={37} y1={37} r1={2.5} x2={28} y2={54} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Limb x1={28} y1={54} r1={2.0} x2={43} y2={52} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Limb x1={49} y1={37} r1={2.5} x2={58} y2={54} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Limb x1={58} y1={54} r1={2.0} x2={43} y2={52} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Head cx={43} cy={23} rx={4.5} ry={5.2} p={p} ponytail="top" />
        <StraightArrow x1={20} y1={64} x2={12} y2={57} color={p.arrow} size={3.2} />
        <StraightArrow x1={66} y1={64} x2={74} y2={57} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'hip-lunge-twist': {
    width: 86,
    height: 82,
    render: (p) => (
      <g>
        {/* Wide lunge stance */}
        <Limb x1={42} y1={52} r1={4.6} x2={23} y2={58} r2={3.6} fill={p.shorts} stroke={p.ink} />
        <Limb x1={23} y1={58} r1={3.2} x2={16} y2={74} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={46} y1={52} r1={4.6} x2={60} y2={54} r2={3.6} fill={p.shorts} stroke={p.ink} />
        <Limb x1={60} y1={54} r1={3.2} x2={61} y2={74} r2={2.2} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={38} y1={54} r1={3.2} x2={52} y2={54} r2={3.0} fill={p.muscle} />
        {/* Torso twisted with skyward arm */}
        <Limb x1={44} y1={52} r1={5.2} x2={50} y2={38} r2={5.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={50} y1={38} r1={2.4} x2={49} y2={11} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={53} y1={42} r1={2.4} x2={54} y2={73} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={57} cy={40} rx={4.2} ry={4.6} rotate={20} p={p} />
        <CurvedArrow x1={26} y1={42} cx={27} cy={22} x2={42} y2={15} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  'hip-low-lunge': {
    width: 98,
    height: 82,
    render: (p) => (
      <g>
        {/* Extended back leg + bent front leg */}
        <Limb x1={40} y1={52} r1={4.6} x2={82} y2={72} r2={2.4} fill={p.skin} stroke={p.ink} />
        <Limb x1={38} y1={50} r1={5.2} x2={56} y2={59} r2={4.0} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={40} y1={52} r1={3.4} x2={55} y2={58} r2={2.8} fill={p.muscle} />
        <Limb x1={38} y1={51} r1={4.4} x2={22} y2={52} r2={3.6} fill={p.shorts} stroke={p.ink} />
        <Limb x1={22} y1={52} r1={3.2} x2={26} y2={73} r2={2.2} fill={p.skin} stroke={p.ink} />
        {/* Forward-leaning torso & hands planted */}
        <Limb x1={40} y1={50} r1={5.2} x2={28} y2={35} r2={5.4} fill={p.garment} stroke={p.ink} />
        <Limb x1={28} y1={37} r1={2.5} x2={15} y2={71} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={32} y1={39} r1={2.5} x2={34} y2={72} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={22} cy={27} rx={4.2} ry={4.8} rotate={-25} p={p} ponytail="top" />
        <StraightArrow x1={68} y1={24} x2={54} y2={38} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'hip-butterfly': {
    width: 86,
    height: 82,
    render: (p) => (
      <g>
        {/* Butterfly knees bent outward, soles together */}
        <Limb x1={39} y1={60} r1={4.8} x2={22} y2={64} r2={3.8} fill={p.shorts} stroke={p.ink} />
        <Limb x1={47} y1={60} r1={4.8} x2={64} y2={64} r2={3.8} fill={p.shorts} stroke={p.ink} />
        <Limb x1={22} y1={64} r1={3.3} x2={41} y2={73} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={64} y1={64} r1={3.3} x2={45} y2={73} r2={2.3} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={34} y1={62} r1={3.4} x2={52} y2={62} r2={3.4} fill={p.muscle} />
        {/* Upright torso */}
        <Limb x1={43} y1={37} r1={5.8} x2={43} y2={58} r2={5.2} fill={p.garment} stroke={p.ink} />
        {/* Arms holding feet/ankles */}
        <Limb x1={37} y1={39} r1={2.4} x2={31} y2={55} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={31} y1={55} r1={2.0} x2={41} y2={69} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Limb x1={49} y1={39} r1={2.4} x2={55} y2={55} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={55} y1={55} r1={2.0} x2={45} y2={69} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Head cx={43} cy={25} rx={4.5} ry={5.2} p={p} ponytail="top" />
        <StraightArrow x1={72} y1={75} x2={62} y2={68} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'hip-straddle': {
    width: 114,
    height: 82,
    render: (p) => (
      <g>
        {/* Wide straddle legs */}
        <Limb x1={50} y1={56} r1={4.6} x2={12} y2={71} r2={2.4} fill={p.skin} stroke={p.ink} />
        <Limb x1={54} y1={56} r1={4.8} x2={100} y2={69} r2={2.4} fill={p.skin} stroke={p.ink} />
        <Limb x1={46} y1={55} r1={5.2} x2={64} y2={59} r2={4.8} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={52} y1={58} r1={3.4} x2={77} y2={64} r2={2.8} fill={p.muscle} />
        {/* Torso leaning toward right foot */}
        <Limb x1={52} y1={55} r1={5.4} x2={72} y2={38} r2={5.8} fill={p.garment} stroke={p.ink} />
        {/* Arms reaching toward right toes */}
        <Limb x1={72} y1={39} r1={2.6} x2={98} y2={57} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={70} y1={43} r1={2.5} x2={97} y2={63} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Head cx={78} cy={31} rx={4.4} ry={4.9} rotate={25} p={p} />
        <StraightArrow x1={82} y1={42} x2={96} y2={48} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // GLUTES (1 pose: Supine Figure-4 Pull)
  // ---------------------------------------------------------------------------
  'glute-figure-four': {
    width: 108,
    height: 82,
    render: (p) => (
      <g>
        {/* Supine torso & head on left */}
        <Limb x1={28} y1={65} r1={5.8} x2={56} y2={63} r2={6.0} fill={p.garment} stroke={p.ink} />
        <Head cx={18} cy={62} rx={4.8} ry={5.2} rotate={-75} p={p} />
        {/* Glute highlight */}
        <MuscleBand x1={56} y1={62} r1={5.4} x2={64} y2={58} r2={4.6} fill={p.muscle} />
        {/* Pulled knee & crossed leg */}
        <Limb x1={58} y1={61} r1={4.8} x2={54} y2={38} r2={3.8} fill={p.shorts} stroke={p.ink} />
        <Limb x1={54} y1={38} r1={3.4} x2={76} y2={36} r2={2.4} fill={p.skin} stroke={p.ink} />
        <Limb x1={60} y1={59} r1={4.4} x2={71} y2={45} r2={3.6} fill={p.shorts} stroke={p.ink} />
        <Limb x1={71} y1={45} r1={3.2} x2={51} y2={42} r2={2.3} fill={p.skin} stroke={p.ink} />
        {/* Arms hugging thigh in */}
        <Limb x1={32} y1={62} r1={2.6} x2={55} y2={48} r2={2.1} fill={p.skin} stroke={p.ink} />
        <StraightArrow x1={74} y1={24} x2={58} y2={24} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // QUADRICEPS (5 poses)
  // ---------------------------------------------------------------------------
  'quad-standing-pull': {
    width: 72,
    height: 82,
    render: (p) => (
      <g>
        {/* Standing leg */}
        <Limb x1={36} y1={48} r1={3.8} x2={34} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        {/* Bent quad leg pulled behind */}
        <Limb x1={33} y1={48} r1={4.0} x2={31} y2={62} r2={3.4} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={33} y1={49} r1={2.8} x2={31.5} y2={60} r2={2.4} fill={p.muscle} />
        <Limb x1={31} y1={62} r1={3.0} x2={22} y2={47} r2={2.1} fill={p.skin} stroke={p.ink} />
        {/* Torso & reaching hand */}
        <Limb x1={36} y1={25} r1={5.4} x2={35} y2={47} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={32} y1={27} r1={2.3} x2={23} y2={46} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={40} y1={27} r1={2.3} x2={46} y2={44} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Head cx={37} cy={14} rx={4.2} ry={5.0} p={p} ponytail="top" />
        <CurvedArrow x1={18} y1={66} cx={11} cy={56} x2={16} y2={44} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'quad-couch-lunge': {
    width: 96,
    height: 82,
    render: (p) => (
      <g>
        {/* Bench / box prop on right */}
        <rect
          x={65}
          y={53}
          width={22}
          height={21}
          rx={2}
          fill={p.propFill}
          stroke={p.propStroke}
          strokeWidth={1.2}
        />
        <line x1={69} y1={59} x2={83} y2={59} stroke={p.propStroke} strokeWidth={1.0} />
        {/* Front bent leg */}
        <Limb x1={36} y1={54} r1={4.6} x2={22} y2={57} r2={3.8} fill={p.shorts} stroke={p.ink} />
        <Limb x1={22} y1={57} r1={3.3} x2={22} y2={74} r2={2.2} fill={p.skin} stroke={p.ink} />
        {/* Rear quad leg kneeling with foot elevated on bench */}
        <Limb x1={39} y1={54} r1={4.6} x2={52} y2={71} r2={3.6} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={40} y1={55} r1={3.2} x2={51} y2={68} r2={2.6} fill={p.muscle} />
        <Limb x1={52} y1={71} r1={3.1} x2={68} y2={56} r2={2.2} fill={p.skin} stroke={p.ink} />
        {/* Upright torso */}
        <Limb x1={37} y1={31} r1={5.4} x2={37} y2={53} r2={4.8} fill={p.garment} stroke={p.ink} />
        <Limb x1={37} y1={35} r1={2.4} x2={34} y2={55} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={36} cy={20} rx={4.3} ry={5.0} p={p} ponytail="right" />
        <CurvedArrow x1={54} y1={34} cx={62} cy={38} x2={62} y2={48} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'quad-reclining-hero': {
    width: 96,
    height: 82,
    render: (p) => (
      <g>
        {/* Reclined folded shins under hips */}
        <Limb x1={68} y1={72} r1={3.4} x2={42} y2={68} r2={2.6} fill={p.skin} stroke={p.ink} />
        {/* Prominent stretched thighs (quads) */}
        <Limb x1={46} y1={54} r1={5.6} x2={72} y2={67} r2={4.6} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={48} y1={53} r1={4.5} x2={70} y2={64} r2={3.8} fill={p.muscle} />
        {/* Torso leaning back supported by arms */}
        <Limb x1={44} y1={54} r1={5.8} x2={26} y2={40} r2={5.8} fill={p.garment} stroke={p.ink} />
        <Limb x1={27} y1={43} r1={2.6} x2={16} y2={64} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Head cx={19} cy={33} rx={4.5} ry={5.0} rotate={-35} p={p} />
        <StraightArrow x1={62} y1={28} x2={42} y2={33} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'quad-prone-pull': {
    width: 108,
    height: 82,
    render: (p) => (
      <g>
        {/* Flat bottom leg */}
        <Limb x1={60} y1={65} r1={4.6} x2={98} y2={66} r2={2.3} fill={p.skin} stroke={p.ink} />
        {/* Top stretched quad leg bent up */}
        <Limb x1={58} y1={64} r1={5.0} x2={78} y2={62} r2={4.2} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={58} y1={66} r1={3.4} x2={76} y2={64} r2={2.9} fill={p.muscle} />
        <Limb x1={78} y1={62} r1={3.4} x2={68} y2={43} r2={2.3} fill={p.skin} stroke={p.ink} />
        {/* Prone torso propped slightly */}
        <Limb x1={58} y1={64} r1={5.4} x2={34} y2={58} r2={5.6} fill={p.garment} stroke={p.ink} />
        {/* Reaching arm pulling ankle */}
        <Limb x1={38} y1={55} r1={2.6} x2={67} y2={44} r2={2.0} fill={p.skin} stroke={p.ink} />
        {/* Front resting arm */}
        <Limb x1={32} y1={59} r1={2.5} x2={11} y2={65} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={28} cy={52} rx={4.4} ry={4.8} rotate={-30} p={p} />
        <CurvedArrow x1={82} y1={52} cx={82} cy={41} x2={72} y2={37} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  'quad-side-pull': {
    width: 108,
    height: 82,
    render: (p) => (
      <g>
        {/* Straight lower leg */}
        <Limb x1={54} y1={63} r1={4.6} x2={98} y2={65} r2={2.3} fill={p.skin} stroke={p.ink} />
        {/* Bent front/side quad leg pulled back */}
        <Limb x1={50} y1={61} r1={5.2} x2={72} y2={68} r2={4.4} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={52} y1={60} r1={3.8} x2={70} y2={66} r2={3.2} fill={p.muscle} />
        <Limb x1={72} y1={68} r1={3.4} x2={52} y2={73} r2={2.3} fill={p.skin} stroke={p.ink} />
        {/* Side-reclined torso */}
        <Limb x1={50} y1={60} r1={5.6} x2={26} y2={48} r2={5.8} fill={p.garment} stroke={p.ink} />
        <Limb x1={26} y1={51} r1={2.6} x2={16} y2={68} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={32} y1={52} r1={2.5} x2={50} y2={72} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Head cx={20} cy={40} rx={4.5} ry={4.9} rotate={-25} p={p} />
        <StraightArrow x1={54} y1={28} x2={42} y2={39} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // HAMSTRINGS (4 poses)
  // ---------------------------------------------------------------------------
  'ham-leg-swing': {
    width: 98,
    height: 82,
    render: (p) => (
      <g>
        {/* Figure 1: Front swing */}
        <Limb x1={34} y1={48} r1={3.6} x2={34} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={31} y1={48} r1={3.6} x2={10} y2={58} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={33} y1={43} r1={5.0} x2={33} y2={50} r2={5.0} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={29} y1={50} r1={2.5} x2={19} y2={55} r2={2.1} fill={p.muscle} />
        <Limb x1={34} y1={24} r1={5.4} x2={34} y2={43} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Head cx={33} cy={13} rx={4.2} ry={5.0} p={p} ponytail="right" />

        {/* Figure 2: Back swing */}
        <Limb x1={65} y1={48} r1={3.6} x2={65} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={68} y1={48} r1={3.6} x2={87} y2={56} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={66} y1={43} r1={5.0} x2={66} y2={50} r2={5.0} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={70} y1={50} r1={2.6} x2={79} y2={54} r2={2.1} fill={p.muscle} />
        <Limb x1={64} y1={24} r1={5.4} x2={65} y2={43} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Head cx={63} cy={13} rx={4.2} ry={5.0} p={p} ponytail="right" />
        <CurvedArrow x1={72} y1={74} cx={84} cy={72} x2={87} y2={62} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'ham-forward-fold': {
    width: 80,
    height: 82,
    render: (p) => (
      <g>
        {/* Straight legs with hamstring highlight */}
        <Limb x1={52} y1={35} r1={4.8} x2={46} y2={74} r2={2.4} fill={p.skin} stroke={p.ink} />
        <Limb x1={58} y1={35} r1={4.8} x2={54} y2={74} r2={2.4} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={56} y1={38} r1={3.2} x2={54} y2={56} r2={2.4} fill={p.muscle} />
        <Limb x1={54} y1={31} r1={5.6} x2={55} y2={40} r2={5.2} fill={p.shorts} stroke={p.ink} />
        {/* Folded torso */}
        <path
          d="M 52 30 Q 34 24 24 44 Q 29 51 36 46 Q 43 37 52 40 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        {/* Arms reaching toward feet */}
        <Limb x1={27} y1={45} r1={2.5} x2={34} y2={69} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={24} cy={52} rx={4.3} ry={4.7} rotate={-40} p={p} />
        <CurvedArrow x1={18} y1={36} cx={16} cy={52} x2={22} y2={65} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  'ham-supine-raise': {
    width: 100,
    height: 82,
    render: (p) => (
      <g>
        {/* Supine torso on left */}
        <Limb x1={26} y1={65} r1={5.4} x2={52} y2={64} r2={5.6} fill={p.garment} stroke={p.ink} />
        <Head cx={16} cy={63} rx={4.6} ry={4.9} rotate={-80} p={p} />
        {/* Flat bottom leg */}
        <Limb x1={54} y1={66} r1={4.4} x2={90} y2={69} r2={2.3} fill={p.skin} stroke={p.ink} />
        {/* Raised straight leg */}
        <Limb x1={52} y1={62} r1={4.6} x2={44} y2={20} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={52} y1={62} r1={5.0} x2={50} y2={52} r2={4.4} fill={p.shorts} stroke={p.ink} />
        <MuscleBand x1={52} y1={59} r1={3.0} x2={48} y2={42} r2={2.4} fill={p.muscle} />
        {/* Hands holding calf/thigh */}
        <Limb x1={31} y1={62} r1={2.5} x2={46} y2={43} r2={1.9} fill={p.skin} stroke={p.ink} />
        <CurvedArrow x1={62} y1={44} cx={59} cy={31} x2={50} y2={25} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  'ham-seated-single': {
    width: 96,
    height: 82,
    render: (p) => (
      <g>
        {/* Seated extended leg on floor */}
        <Limb x1={32} y1={68} r1={5.0} x2={82} y2={69} r2={2.4} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={36} y1={70} r1={3.2} x2={59} y2={70} r2={2.6} fill={p.muscle} />
        {/* Seated folded torso */}
        <path
          d="M 24 65 Q 24 44 48 48 Q 52 56 42 61 Q 32 63 32 69 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        {/* Arms reaching to toes */}
        <Limb x1={47} y1={52} r1={2.5} x2={80} y2={64} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={54} cy={50} rx={4.5} ry={4.8} rotate={35} p={p} />
        <StraightArrow x1={34} y1={35} x2={56} y2={35} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // ANKLES & CALVES (3 poses)
  // ---------------------------------------------------------------------------
  'calf-wall-lean': {
    width: 92,
    height: 82,
    render: (p) => (
      <g>
        {/* Wall plane on right */}
        <polygon
          points="56,20 82,12 82,70 56,60"
          fill={p.propFill}
          stroke={p.propStroke}
          strokeWidth={1.1}
        />
        {/* Extended back calf leg */}
        <Limb x1={34} y1={48} r1={4.2} x2={15} y2={74} r2={2.3} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={25} y1={60} r1={3.0} x2={18} y2={70} r2={2.2} fill={p.muscle} />
        {/* Front bent leg */}
        <Limb x1={38} y1={50} r1={4.2} x2={44} y2={58} r2={3.4} fill={p.shorts} stroke={p.ink} />
        <Limb x1={44} y1={58} r1={3.0} x2={40} y2={74} r2={2.2} fill={p.skin} stroke={p.ink} />
        {/* Leaning torso & hands pressing wall */}
        <Limb x1={36} y1={48} r1={5.2} x2={50} y2={31} r2={5.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={50} y1={30} r1={2.5} x2={68} y2={20} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={48} y1={34} r1={2.5} x2={64} y2={25} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={54} cy={22} rx={4.2} ry={4.8} rotate={20} p={p} />
      </g>
    ),
  },

  'calf-step-drop': {
    width: 92,
    height: 82,
    render: (p) => (
      <g>
        {/* Left step block & figure (heels down) */}
        <rect x={16} y={66} width={16} height={10} fill={p.propFill} stroke={p.propStroke} strokeWidth={1.1} />
        <Limb x1={26} y1={46} r1={3.6} x2={25} y2={69} r2={2.2} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={27} y1={57} r1={2.4} x2={26} y2={65} r2={1.9} fill={p.muscle} />
        <Limb x1={26} y1={24} r1={5.0} x2={26} y2={46} r2={4.4} fill={p.garment} stroke={p.ink} />
        <Limb x1={23} y1={27} r1={2.1} x2={20} y2={44} r2={1.7} fill={p.skin} stroke={p.ink} />
        <Head cx={26} cy={13} rx={4.0} ry={4.8} p={p} />
        <StraightArrow x1={36} y1={60} x2={36} y2={71} color={p.arrow} size={3.0} />

        {/* Right step block & figure (calf raise/stretch) */}
        <rect x={54} y={66} width={16} height={10} fill={p.propFill} stroke={p.propStroke} strokeWidth={1.1} />
        <Limb x1={64} y1={44} r1={3.6} x2={63} y2={67} r2={2.2} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={65} y1={55} r1={2.5} x2={64} y2={63} r2={1.9} fill={p.muscle} />
        <Limb x1={64} y1={22} r1={5.0} x2={64} y2={44} r2={4.4} fill={p.garment} stroke={p.ink} />
        <Limb x1={61} y1={25} r1={2.1} x2={58} y2={42} r2={1.7} fill={p.skin} stroke={p.ink} />
        <Head cx={64} cy={11} rx={4.0} ry={4.8} p={p} />
        <StraightArrow x1={74} y1={71} x2={74} y2={60} color={p.arrow} size={3.0} />
      </g>
    ),
  },

  'ankle-circles': {
    width: 74,
    height: 82,
    render: (p) => (
      <g>
        {/* Standing support leg */}
        <Limb x1={41} y1={48} r1={3.6} x2={40} y2={74} r2={2.2} fill={p.skin} stroke={p.ink} />
        {/* Lifted ankle-circle leg */}
        <Limb x1={34} y1={48} r1={3.6} x2={30} y2={67} r2={2.2} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={30} y1={65} r1={2.5} x2={29} y2={70} r2={2.1} fill={p.muscle} />
        <Limb x1={37.5} y1={43} r1={5.2} x2={37.5} y2={50} r2={5.2} fill={p.shorts} stroke={p.ink} />
        {/* Torso with hands on hips */}
        <Limb x1={37.5} y1={24} r1={5.8} x2={37.5} y2={43} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={32} y1={26} r1={2.3} x2={26} y2={35} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={26} y1={35} r1={1.9} x2={33} y2={43} r2={1.7} fill={p.skin} stroke={p.ink} />
        <Limb x1={43} y1={26} r1={2.3} x2={49} y2={35} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={49} y1={35} r1={1.9} x2={42} y2={43} r2={1.7} fill={p.skin} stroke={p.ink} />
        <Head cx={37.5} cy={13} rx={4.2} ry={5.0} p={p} />
        <LoopArrow cx={28} cy={72} rx={9} ry={3.2} dir={1} color={p.arrow} />
      </g>
    ),
  },
};
