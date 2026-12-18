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

export const UPPER_BODY_POSES: Record<string, PoseDrawing> = {
  // ---------------------------------------------------------------------------
  // NECK (3 paired busts matching reference poster)
  // ---------------------------------------------------------------------------
  'neck-flex-ext': {
    width: 122,
    height: 82,
    render: (p) => (
      <g>
        {/* Left bust: Head tilted back (extension) */}
        <path
          d="M 18 78 L 19 52 Q 20 46 28 45 L 40 46 Q 46 49 46 58 L 45 78 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <Limb x1={32} y1={48} r1={5.5} x2={28} y2={35} r2={4.6} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={35} y1={49} r1={2.6} x2={31} y2={37} r2={2.0} fill={p.muscle} />
        <ellipse
          cx={23}
          cy={27}
          rx={10.5}
          ry={8.2}
          transform="rotate(-32 23 27)"
          fill={p.skin}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <path d="M 19 55 L 22 78" fill="none" stroke={p.ink} strokeWidth={1.0} />
        <CurvedArrow x1={36} y1={13} cx={46} cy={18} x2={46} y2={31} color={p.arrow} size={3.6} bothEnds />

        {/* Right bust: Chin tucked down (flexion) */}
        <path
          d="M 74 78 L 75 52 Q 76 46 84 45 L 96 46 Q 102 49 102 58 L 101 78 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <Limb x1={87} y1={48} r1={5.5} x2={91} y2={36} r2={4.6} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={84} y1={48} r1={2.5} x2={87} y2={37} r2={2.0} fill={p.muscle} />
        <ellipse
          cx={97}
          cy={28}
          rx={10.2}
          ry={8.2}
          transform="rotate(34 97 28)"
          fill={p.skin}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <path d="M 80 56 L 80 78" fill="none" stroke={p.ink} strokeWidth={1.0} />
        <CurvedArrow x1={69} y1={31} cx={70} cy={17} x2={83} y2={13} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'neck-rotate': {
    width: 122,
    height: 82,
    render: (p) => (
      <g>
        {/* Left bust looking left */}
        <path
          d="M 8 78 L 9 62 Q 11 52 24 50 L 38 50 Q 51 52 53 62 L 54 78 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <Limb x1={31} y1={52} r1={5.8} x2={31} y2={40} r2={4.8} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={35} y1={52} r1={2.8} x2={32} y2={41} r2={2.1} fill={p.muscle} />
        <ellipse cx={29} cy={30} rx={8.2} ry={10.2} fill={p.skin} stroke={p.ink} strokeWidth={1.25} />
        <path d="M 21 29 L 18.5 31.5 L 21.5 33" fill="none" stroke={p.ink} strokeWidth={1.1} />
        <LoopArrow cx={30} cy={12} rx={8} ry={3} dir={-1} color={p.arrow} />

        {/* Right bust looking right */}
        <path
          d="M 68 78 L 69 62 Q 71 52 84 50 L 98 50 Q 111 52 113 62 L 114 78 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <Limb x1={91} y1={52} r1={5.8} x2={91} y2={40} r2={4.8} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={87} y1={52} r1={2.8} x2={90} y2={41} r2={2.1} fill={p.muscle} />
        <ellipse cx={93} cy={30} rx={8.2} ry={10.2} fill={p.skin} stroke={p.ink} strokeWidth={1.25} />
        <path d="M 101 29 L 103.5 31.5 L 100.5 33" fill="none" stroke={p.ink} strokeWidth={1.1} />
        <LoopArrow cx={92} cy={12} rx={8} ry={3} dir={1} color={p.arrow} />
      </g>
    ),
  },

  'neck-lateral': {
    width: 122,
    height: 82,
    render: (p) => (
      <g>
        {/* Left bust: ear tilted left */}
        <path
          d="M 8 78 L 9 62 Q 11 52 24 50 L 38 50 Q 51 52 53 62 L 54 78 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <Limb x1={31} y1={52} r1={5.8} x2={26} y2={40} r2={4.6} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={36} y1={53} r1={3.0} x2={30} y2={41} r2={2.1} fill={p.muscle} />
        <ellipse
          cx={23}
          cy={31}
          rx={8.2}
          ry={10.2}
          transform="rotate(-26 23 31)"
          fill={p.skin}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <CurvedArrow x1={48} y1={28} cx={44} cy={14} x2={29} y2={13} color={p.arrow} size={3.6} />

        {/* Right bust: ear tilted right */}
        <path
          d="M 68 78 L 69 62 Q 71 52 84 50 L 98 50 Q 111 52 113 62 L 114 78 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <Limb x1={91} y1={52} r1={5.8} x2={96} y2={40} r2={4.6} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={86} y1={53} r1={3.0} x2={92} y2={41} r2={2.1} fill={p.muscle} />
        <ellipse
          cx={99}
          cy={31}
          rx={8.2}
          ry={10.2}
          transform="rotate(26 99 31)"
          fill={p.skin}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <CurvedArrow x1={74} y1={28} cx={78} cy={14} x2={93} y2={13} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // FOREARMS (2 poses)
  // ---------------------------------------------------------------------------
  'forearm-wrist-pull': {
    width: 92,
    height: 82,
    render: (p) => (
      <g>
        <path
          d="M 16 78 L 16 42 Q 16 33 27 33 L 36 34 Q 44 36 44 46 L 44 78 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <Head cx={30} cy={22} rx={7.2} ry={8.5} p={p} />
        {/* Extended arm forward */}
        <Limb x1={32} y1={45} r1={5.2} x2={52} y2={51} r2={4.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={52} y1={51} r1={4.0} x2={75} y2={48} r2={3.0} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={53} y1={52} r1={2.5} x2={72} y2={49.5} r2={1.8} fill={p.muscle} />
        {/* Hand pulled back */}
        <Limb x1={75} y1={48} r1={2.8} x2={78} y2={38} r2={2.1} fill={p.skin} stroke={p.ink} />
        {/* Opposite assisting arm */}
        <Limb x1={43} y1={46} r1={3.8} x2={64} y2={43} r2={3.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={64} y1={43} r1={3.1} x2={77} y2={40} r2={2.5} fill={p.skin} stroke={p.ink} />
        <CurvedArrow x1={74} y1={28} cx={64} cy={26} x2={56} y2={31} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'forearm-kneel-wrist': {
    width: 92,
    height: 82,
    render: (p) => (
      <g>
        {/* Kneeling legs */}
        <Limb x1={22} y1={56} r1={5.2} x2={34} y2={67} r2={4.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={34} y1={67} r1={3.8} x2={14} y2={71} r2={2.6} fill={p.skin} stroke={p.ink} />
        {/* Torso */}
        <Limb x1={24} y1={53} r1={7.2} x2={52} y2={37} r2={7.8} fill={p.garment} stroke={p.ink} />
        <Head cx={58} cy={23} rx={6.4} ry={7.4} rotate={20} p={p} />
        {/* Two planted arms leaning gently over wrists */}
        <Limb x1={49} y1={42} r1={4.2} x2={58} y2={58} r2={3.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={58} y1={58} r1={3.2} x2={61} y2={72} r2={2.5} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={57.5} y1={58} r1={2.1} x2={60.5} y2={70} r2={1.7} fill={p.muscle} />

        <Limb x1={55} y1={40} r1={4.0} x2={67} y2={54} r2={3.1} fill={p.skin} stroke={p.ink} />
        <Limb x1={67} y1={54} r1={3.1} x2={72} y2={68} r2={2.4} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={67} y1={55} r1={2.0} x2={71.5} y2={66} r2={1.6} fill={p.muscle} />

        {/* Hands reversed on mat */}
        <Limb x1={61} y1={72} r1={2.2} x2={55} y2={74} r2={1.6} fill={p.skin} stroke={p.ink} />
        <Limb x1={72} y1={68} r1={2.2} x2={66} y2={70} r2={1.6} fill={p.skin} stroke={p.ink} />
        <CurvedArrow x1={79} y1={58} cx={84} cy={68} x2={74} y2={76} color={p.arrow} size={3.4} />
        <CurvedArrow x1={48} y1={74} cx={44} cy={66} x2={49} y2={58} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // SHOULDERS (5 poses)
  // ---------------------------------------------------------------------------
  'shoulder-stick-back': {
    width: 112,
    height: 82,
    render: (p) => (
      <g>
        {/* Figure 1: Front view holding stick across chest/shoulders */}
        <line x1={8} y1={28} x2={50} y2={22} stroke={p.propStroke} strokeWidth={2.0} strokeLinecap="round" />
        <Limb x1={27} y1={50} r1={3.4} x2={25} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={32} y1={50} r1={3.4} x2={34} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={29.5} y1={45} r1={5.2} x2={29.5} y2={52} r2={5.4} fill={p.shorts} stroke={p.ink} />
        <Limb x1={29.5} y1={25} r1={6.0} x2={29.5} y2={44} r2={4.8} fill={p.garment} stroke={p.ink} />
        <Limb x1={24} y1={26} r1={2.6} x2={13} y2={27} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={35} y1={26} r1={2.6} x2={46} y2={23} r2={2.0} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={24} y1={26} r1={3.2} x2={26} y2={30} r2={2.2} fill={p.muscle} />
        <MuscleBand x1={35} y1={26} r1={3.2} x2={33} y2={30} r2={2.2} fill={p.muscle} />
        <Head cx={29.5} cy={14} rx={4.2} ry={5.0} p={p} ponytail="top" />

        {/* Figure 2: Side/rear view stick pulled back */}
        <line x1={62} y1={23} x2={98} y2={24} stroke={p.propStroke} strokeWidth={2.0} strokeLinecap="round" />
        <Limb x1={83} y1={50} r1={3.4} x2={81} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={88} y1={50} r1={3.4} x2={90} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={85.5} y1={45} r1={5.0} x2={85.5} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={85.5} y1={25} r1={5.8} x2={85.5} y2={44} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={81} y1={25} r1={2.5} x2={68} y2={23.5} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={90} y1={26} r1={2.5} x2={96} y2={24} r2={1.9} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={81} y1={26} r1={3.1} x2={84} y2={30} r2={2.2} fill={p.muscle} />
        <MuscleBand x1={90} y1={26} r1={3.1} x2={87} y2={30} r2={2.2} fill={p.muscle} />
        <Head cx={85.5} cy={14} rx={4.2} ry={5.0} p={p} ponytail="top" />
        <StraightArrow x1={74} y1={18} x2={64} y2={18} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'shoulder-arm-sweep': {
    width: 108,
    height: 82,
    render: (p) => (
      <g>
        {/* Figure 1: Arms at sides sweeping out */}
        <Limb x1={22} y1={50} r1={3.3} x2={20} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={27} y1={50} r1={3.3} x2={29} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={24.5} y1={45} r1={5.0} x2={24.5} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={24.5} y1={25} r1={5.8} x2={24.5} y2={44} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={18.5} y1={27} r1={2.4} x2={15} y2={48} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={30.5} y1={27} r1={2.4} x2={34} y2={48} r2={1.9} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={19} y1={27} r1={2.9} x2={20} y2={32} r2={2.0} fill={p.muscle} />
        <MuscleBand x1={30} y1={27} r1={2.9} x2={29} y2={32} r2={2.0} fill={p.muscle} />
        <Head cx={24.5} cy={14} rx={4.2} ry={5.0} p={p} ponytail="top" />
        <CurvedArrow x1={11} y1={47} cx={8} cy={34} x2={14} y2={22} color={p.arrow} size={3.2} />
        <CurvedArrow x1={38} y1={47} cx={41} cy={34} x2={35} y2={22} color={p.arrow} size={3.2} />

        {/* Figure 2: Arms raised in Y overhead */}
        <Limb x1={76} y1={50} r1={3.3} x2={74} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={81} y1={50} r1={3.3} x2={83} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={78.5} y1={45} r1={5.0} x2={78.5} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={78.5} y1={25} r1={5.8} x2={78.5} y2={44} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={73} y1={26} r1={2.4} x2={61} y2={11} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={84} y1={26} r1={2.4} x2={96} y2={11} r2={1.9} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={73} y1={26} r1={2.9} x2={71} y2={23} r2={2.1} fill={p.muscle} />
        <MuscleBand x1={84} y1={26} r1={2.9} x2={86} y2={23} r2={2.1} fill={p.muscle} />
        <Head cx={78.5} cy={14} rx={4.2} ry={5.0} p={p} ponytail="top" />
        <CurvedArrow x1={59} y1={25} cx={55} cy={36} x2={61} y2={46} color={p.arrow} size={3.2} />
        <CurvedArrow x1={98} y1={25} cx={102} cy={36} x2={96} y2={46} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'shoulder-cross-body': {
    width: 102,
    height: 82,
    render: (p) => (
      <g>
        {/* Left figure: Arm across chest */}
        <Limb x1={23} y1={50} r1={3.3} x2={22} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={28} y1={50} r1={3.3} x2={29} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={25.5} y1={45} r1={5.0} x2={25.5} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={25.5} y1={25} r1={5.8} x2={25.5} y2={44} r2={4.6} fill={p.garment} stroke={p.ink} />
        {/* Straight stretched arm across chest */}
        <Limb x1={31} y1={28} r1={2.6} x2={14} y2={32} r2={2.0} fill={p.skin} stroke={p.ink} />
        {/* Supporting bent arm */}
        <Limb x1={20} y1={29} r1={2.4} x2={23} y2={41} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={23} y1={41} r1={2.0} x2={25} y2={30} r2={1.9} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={31} y1={27} r1={3.4} x2={27} y2={30} r2={2.4} fill={p.muscle} />
        <Head cx={25.5} cy={14} rx={4.2} ry={5.0} p={p} ponytail="top" />
        <StraightArrow x1={18} y1={42} x2={8} y2={42} color={p.arrow} size={3.2} />

        {/* Right figure: Opposite side cross-body */}
        <Limb x1={71} y1={50} r1={3.3} x2={70} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={76} y1={50} r1={3.3} x2={77} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={73.5} y1={45} r1={5.0} x2={73.5} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={73.5} y1={25} r1={5.8} x2={73.5} y2={44} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={68} y1={28} r1={2.6} x2={88} y2={29} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={79} y1={29} r1={2.4} x2={76} y2={40} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={76} y1={40} r1={2.0} x2={74} y2={29} r2={1.9} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={68} y1={27} r1={3.4} x2={72} y2={29} r2={2.3} fill={p.muscle} />
        <Head cx={73.5} cy={14} rx={4.2} ry={5.0} p={p} ponytail="top" />
        <StraightArrow x1={82} y1={22} x2={93} y2={22} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'shoulder-behind-back': {
    width: 82,
    height: 82,
    render: (p) => (
      <g>
        <Limb x1={37} y1={50} r1={3.5} x2={36} y2={75} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={44} y1={50} r1={3.5} x2={45} y2={75} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={40.5} y1={45} r1={5.4} x2={40.5} y2={52} r2={5.5} fill={p.shorts} stroke={p.ink} />
        {/* Back view torso */}
        <Limb x1={40.5} y1={25} r1={6.6} x2={40.5} y2={44} r2={5.0} fill={p.garment} stroke={p.ink} />
        {/* Arms folded behind lower back */}
        <Limb x1={33.5} y1={27} r1={2.7} x2={26} y2={40} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={26} y1={40} r1={2.3} x2={42} y2={43} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={47.5} y1={27} r1={2.7} x2={54} y2={40} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={54} y1={40} r1={2.3} x2={40} y2={45} r2={2.0} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={34} y1={26} r1={3.6} x2={39} y2={31} r2={2.8} fill={p.muscle} />
        <MuscleBand x1={47} y1={26} r1={3.6} x2={42} y2={31} r2={2.8} fill={p.muscle} />
        <Head cx={40.5} cy={14} rx={4.5} ry={5.2} p={p} ponytail="top" />
        <CurvedArrow x1={22} y1={34} cx={22} cy={22} x2={30} y2={19} color={p.arrow} size={3.2} />
        <CurvedArrow x1={59} y1={34} cx={59} cy={22} x2={51} y2={19} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'shoulder-bar-lean': {
    width: 94,
    height: 82,
    render: (p) => (
      <g>
        {/* Vertical support bar on right */}
        <line x1={82} y1={12} x2={75} y2={76} stroke={p.propStroke} strokeWidth={2.2} strokeLinecap="round" />
        {/* Standing legs */}
        <Limb x1={24} y1={43} r1={4.4} x2={25} y2={74} r2={2.5} fill={p.skin} stroke={p.ink} />
        <Foot x={25} y={75} dir={1} p={p} />
        <Limb x1={24} y1={38} r1={5.4} x2={26} y2={46} r2={5.0} fill={p.shorts} stroke={p.ink} />
        {/* Torso hinged horizontal */}
        <Limb x1={28} y1={39} r1={5.8} x2={52} y2={36} r2={6.4} fill={p.garment} stroke={p.ink} />
        <Head cx={59} cy={39} rx={4.6} ry={5.0} rotate={75} p={p} />
        {/* Extended arms gripping bar */}
        <Limb x1={52} y1={33} r1={3.0} x2={78} y2={27} r2={2.2} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={43} y1={33} r1={4.2} x2={54} y2={32} r2={3.2} fill={p.muscle} />
        <CurvedArrow x1={35} y1={24} cx={48} cy={22} x2={60} y2={26} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // TRICEPS (1 pose - close rear upper-body view matching reference poster)
  // ---------------------------------------------------------------------------
  'tricep-overhead': {
    width: 82,
    height: 82,
    render: (p) => (
      <g>
        {/* Rear torso bust */}
        <path
          d="M 22 76 L 20 42 Q 21 31 35 30 L 47 30 Q 61 31 62 42 L 60 76 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        {/* Left arm bent overhead behind head */}
        <Limb x1={25} y1={33} r1={4.2} x2={24} y2={16} r2={3.4} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={25} y1={32} r1={3.0} x2={24} y2={18} r2={2.4} fill={p.muscle} />
        <Limb x1={24} y1={16} r1={3.2} x2={41} y2={36} r2={2.6} fill={p.skin} stroke={p.ink} />
        {/* Right arm reaching over head to press left elbow */}
        <Limb x1={57} y1={33} r1={4.0} x2={56} y2={18} r2={3.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={56} y1={18} r1={3.1} x2={27} y2={15} r2={2.5} fill={p.skin} stroke={p.ink} />
        {/* Head from behind */}
        <Head cx={41} cy={22} rx={6.4} ry={7.6} p={p} />
        <StraightArrow x1={56} y1={9} x2={34} y2={9} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // CHEST & BICEPS (6 poses)
  // ---------------------------------------------------------------------------
  'chest-pole-single': {
    width: 82,
    height: 82,
    render: (p) => (
      <g>
        {/* Doorframe pole */}
        <line x1={24} y1={14} x2={28} y2={76} stroke={p.propStroke} strokeWidth={2.2} strokeLinecap="round" />
        {/* Standing legs */}
        <Limb x1={43} y1={50} r1={3.6} x2={42} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={48} y1={50} r1={3.6} x2={49} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={45.5} y1={45} r1={5.2} x2={45.5} y2={52} r2={5.3} fill={p.shorts} stroke={p.ink} />
        {/* Torso rotated open */}
        <Limb x1={45.5} y1={25} r1={6.0} x2={45.5} y2={44} r2={4.8} fill={p.garment} stroke={p.ink} />
        {/* Arm extended back onto pole */}
        <Limb x1={40} y1={27} r1={2.7} x2={26} y2={30} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Limb x1={51} y1={28} r1={2.4} x2={52} y2={45} r2={2.0} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={39} y1={27} r1={3.5} x2={44} y2={31} r2={2.8} fill={p.muscle} />
        <Head cx={45.5} cy={14} rx={4.3} ry={5.0} p={p} ponytail="right" />
      </g>
    ),
  },

  'chest-wall-double': {
    width: 92,
    height: 82,
    render: (p) => (
      <g>
        {/* Perspective wall plane */}
        <polygon
          points="14,14 40,22 40,66 14,76"
          fill={p.propFill}
          stroke={p.propStroke}
          strokeWidth={1.1}
        />
        {/* Standing legs angled away */}
        <Limb x1={68} y1={50} r1={3.8} x2={64} y2={75} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={73} y1={52} r1={3.8} x2={71} y2={75} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={69} y1={45} r1={5.2} x2={70} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        {/* Leaning torso */}
        <Limb x1={66} y1={44} r1={5.2} x2={52} y2={31} r2={6.0} fill={p.garment} stroke={p.ink} />
        {/* Both arms placed high on wall */}
        <Limb x1={51} y1={30} r1={2.7} x2={34} y2={20} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={48} y1={34} r1={2.7} x2={26} y2={24} r2={2.0} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={50} y1={31} r1={3.8} x2={57} y2={35} r2={2.8} fill={p.muscle} />
        <Head cx={46} cy={24} rx={4.2} ry={4.8} rotate={-30} p={p} />
        <StraightArrow x1={68} y1={21} x2={56} y2={28} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'chest-seated-reverse': {
    width: 84,
    height: 82,
    render: (p) => (
      <g>
        {/* Kneeling/crouched legs */}
        <Limb x1={38} y1={56} r1={5.0} x2={22} y2={62} r2={4.0} fill={p.shorts} stroke={p.ink} />
        <Limb x1={22} y1={62} r1={3.5} x2={39} y2={73} r2={2.4} fill={p.skin} stroke={p.ink} />
        {/* Upright chest */}
        <Limb x1={40} y1={54} r1={5.5} x2={42} y2={32} r2={6.4} fill={p.garment} stroke={p.ink} />
        {/* Arms clasped back */}
        <Limb x1={44} y1={35} r1={3.0} x2={60} y2={48} r2={2.3} fill={p.skin} stroke={p.ink} />
        <Limb x1={60} y1={48} r1={2.3} x2={65} y2={45} r2={2.0} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={38} y1={33} r1={3.8} x2={45} y2={38} r2={2.8} fill={p.muscle} />
        <Head cx={39} cy={20} rx={4.6} ry={5.4} p={p} ponytail="top" />
        <StraightArrow x1={58} y1={21} x2={48} y2={30} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'bicep-arm-back': {
    width: 84,
    height: 82,
    render: (p) => (
      <g>
        {/* Close upper-body side/3-quarter view */}
        <path
          d="M 40 76 L 40 38 Q 41 29 52 29 L 60 30 Q 67 32 67 42 L 66 76 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <Head cx={57} cy={18} rx={6.4} ry={7.6} p={p} />
        {/* Arm extended downward & behind */}
        <Limb x1={48} y1={38} r1={4.6} x2={35} y2={56} r2={3.5} fill={p.skin} stroke={p.ink} />
        <Limb x1={35} y1={56} r1={3.4} x2={22} y2={68} r2={2.5} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={48} y1={38} r1={3.8} x2={38} y2={52} r2={2.6} fill={p.muscle} />
        <MuscleBand x1={52} y1={39} r1={3.6} x2={57} y2={44} r2={3.0} fill={p.muscle} />
        <StraightArrow x1={23} y1={52} x2={23} y2={34} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'chest-standing-open': {
    width: 118,
    height: 82,
    render: (p) => (
      <g>
        {/* Left figure: arms forward */}
        <Limb x1={26} y1={50} r1={3.4} x2={25} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={31} y1={50} r1={3.4} x2={32} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={28.5} y1={45} r1={5.0} x2={28.5} y2={52} r2={5.0} fill={p.shorts} stroke={p.ink} />
        <Limb x1={28.5} y1={25} r1={5.4} x2={28.5} y2={44} r2={4.5} fill={p.garment} stroke={p.ink} />
        <Limb x1={32} y1={27} r1={2.5} x2={50} y2={24} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={28.5} cy={14} rx={4.2} ry={5.0} p={p} />

        {/* Right figure: arms swept wide open */}
        <Limb x1={84} y1={50} r1={3.4} x2={83} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={89} y1={50} r1={3.4} x2={90} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={86.5} y1={45} r1={5.0} x2={86.5} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={86.5} y1={25} r1={5.8} x2={86.5} y2={44} r2={4.6} fill={p.garment} stroke={p.ink} />
        <Limb x1={81} y1={27} r1={2.5} x2={61} y2={24} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={92} y1={27} r1={2.5} x2={111} y2={28} r2={1.9} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={82} y1={27} r1={3.6} x2={91} y2={27} r2={3.6} fill={p.muscle} />
        <Head cx={86.5} cy={14} rx={4.2} ry={5.0} p={p} />
        <CurvedArrow x1={65} y1={35} cx={62} cy={31} x2={64} y2={27} color={p.arrow} size={3.0} />
        <CurvedArrow x1={108} y1={37} cx={112} cy={33} x2={109} y2={29} color={p.arrow} size={3.0} />
      </g>
    ),
  },

  'chest-forward-clasp': {
    width: 84,
    height: 82,
    render: (p) => (
      <g>
        {/* Standing legs */}
        <Limb x1={31} y1={44} r1={4.4} x2={29} y2={75} r2={2.4} fill={p.skin} stroke={p.ink} />
        <Limb x1={36} y1={44} r1={4.2} x2={35} y2={75} r2={2.4} fill={p.skin} stroke={p.ink} />
        <Limb x1={33} y1={38} r1={5.4} x2={35} y2={46} r2={5.0} fill={p.shorts} stroke={p.ink} />
        {/* Folded torso */}
        <Limb x1={36} y1={39} r1={5.6} x2={52} y2={47} r2={6.0} fill={p.garment} stroke={p.ink} />
        <Head cx={58} cy={53} rx={4.5} ry={4.9} rotate={55} p={p} />
        {/* Arms clasped overhead straight up */}
        <Limb x1={50} y1={44} r1={2.8} x2={62} y2={16} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Limb x1={53} y1={45} r1={2.7} x2={66} y2={17} r2={2.0} fill={p.skin} stroke={p.ink} />
        <MuscleBand x1={48} y1={43} r1={3.6} x2={53} y2={46} r2={2.6} fill={p.muscle} />
        <CurvedArrow x1={22} y1={24} cx={34} cy={14} x2={48} y2={21} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // BACK (7 poses)
  // ---------------------------------------------------------------------------
  'back-dead-hang': {
    width: 70,
    height: 82,
    render: (p) => (
      <g>
        {/* Pull-up bar */}
        <line x1={12} y1={13} x2={58} y2={13} stroke={p.propStroke} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={22} y1={13} x2={22} y2={20} stroke={p.propStroke} strokeWidth={1.6} />
        <line x1={48} y1={13} x2={48} y2={20} stroke={p.propStroke} strokeWidth={1.6} />
        {/* Hanging arms */}
        <Limb x1={27} y1={15} r1={2.1} x2={31} y2={33} r2={2.6} fill={p.skin} stroke={p.ink} />
        <Limb x1={43} y1={15} r1={2.1} x2={39} y2={33} r2={2.6} fill={p.skin} stroke={p.ink} />
        {/* Legs hanging straight */}
        <Limb x1={32.5} y1={52} r1={3.2} x2={32} y2={75} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Limb x1={37.5} y1={52} r1={3.2} x2={38} y2={75} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Limb x1={35} y1={47} r1={4.6} x2={35} y2={54} r2={4.7} fill={p.shorts} stroke={p.ink} />
        {/* Rear torso with highlighted lats */}
        <Limb x1={35} y1={31} r1={5.8} x2={35} y2={47} r2={4.4} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={32} y1={34} r1={2.6} x2={34} y2={42} r2={2.2} fill={p.muscle} />
        <MuscleBand x1={38} y1={34} r1={2.6} x2={36} y2={42} r2={2.2} fill={p.muscle} />
        <Head cx={35} cy={23} rx={4.0} ry={4.6} p={p} />
        <StraightArrow x1={48} y1={36} x2={48} y2={48} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'back-side-reach': {
    width: 72,
    height: 82,
    render: (p) => (
      <g>
        {/* Legs */}
        <Limb x1={33} y1={50} r1={3.4} x2={30} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={38} y1={50} r1={3.4} x2={41} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={35.5} y1={45} r1={5.0} x2={35.5} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        {/* Side-curved torso */}
        <Limb x1={35} y1={45} r1={5.0} x2={44} y2={27} r2={5.6} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={32} y1={43} r1={2.8} x2={39} y2={29} r2={2.6} fill={p.muscle} />
        {/* Arm arching overhead */}
        <Limb x1={40} y1={27} r1={2.4} x2={52} y2={14} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={48} y1={29} r1={2.3} x2={54} y2={41} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={47} cy={20} rx={4.2} ry={4.8} rotate={24} p={p} />
        <CurvedArrow x1={34} y1={14} cx={44} cy={10} x2={56} y2={19} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  'back-bar-pull': {
    width: 86,
    height: 82,
    render: (p) => (
      <g>
        {/* Vertical pole on right */}
        <line x1={74} y1={12} x2={68} y2={76} stroke={p.propStroke} strokeWidth={2.2} strokeLinecap="round" />
        {/* Legs bent slightly leaning back */}
        <Limb x1={22} y1={45} r1={4.4} x2={27} y2={74} r2={2.4} fill={p.skin} stroke={p.ink} />
        <Foot x={27} y={75} dir={1} p={p} />
        <Limb x1={22} y1={39} r1={5.4} x2={24} y2={47} r2={5.0} fill={p.shorts} stroke={p.ink} />
        {/* Long arched back */}
        <Limb x1={26} y1={40} r1={5.8} x2={48} y2={34} r2={6.0} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={29} y1={37} r1={3.4} x2={47} y2={32} r2={3.2} fill={p.muscle} />
        {/* Arms holding pole */}
        <Limb x1={48} y1={32} r1={2.8} x2={72} y2={24} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Head cx={55} cy={38} rx={4.4} ry={4.8} rotate={65} p={p} />
        <StraightArrow x1={38} y1={24} x2={22} y2={24} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  'back-cat-arch': {
    width: 92,
    height: 82,
    render: (p) => (
      <g>
        {/* Lower legs flat on floor */}
        <Limb x1={12} y1={72} r1={2.3} x2={30} y2={71} r2={3.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={30} y1={71} r1={4.0} x2={34} y2={49} r2={4.8} fill={p.shorts} stroke={p.ink} />
        {/* Supporting front arm */}
        <Limb x1={68} y1={46} r1={3.0} x2={69} y2={71} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={69} y1={71} r1={2.0} x2={74} y2={72} r2={1.6} fill={p.skin} stroke={p.ink} />
        {/* High arched cat spine */}
        <path
          d="M 32 50 Q 51 30 70 46 Q 71 54 65 55 Q 50 45 36 56 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <path
          d="M 38 44 Q 51 34 65 44 Q 63 48 51 42 Q 41 47 38 44 Z"
          fill={p.muscle}
        />
        <Head cx={74} cy={55} rx={4.4} ry={5.0} rotate={30} p={p} />
        <StraightArrow x1={51} y1={32} x2={51} y2={19} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'back-child-pose': {
    width: 100,
    height: 82,
    render: (p) => (
      <g>
        {/* Folded legs seated on heels */}
        <Limb x1={16} y1={72} r1={2.4} x2={36} y2={71} r2={3.6} fill={p.skin} stroke={p.ink} />
        <Limb x1={36} y1={71} r1={4.4} x2={26} y2={56} r2={5.4} fill={p.shorts} stroke={p.ink} />
        {/* Torso folded forward */}
        <path
          d="M 24 54 Q 36 44 58 60 Q 60 67 52 69 Q 38 64 26 62 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <path
          d="M 28 52 Q 40 46 56 59 L 52 63 Q 38 54 28 57 Z"
          fill={p.muscle}
        />
        {/* Arms stretched long forward */}
        <Limb x1={54} y1={63} r1={2.8} x2={87} y2={70} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Head cx={62} cy={66} rx={4.4} ry={4.6} rotate={75} p={p} />
        <StraightArrow x1={42} y1={42} x2={58} y2={52} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'back-lying-lat': {
    width: 104,
    height: 82,
    render: (p) => (
      <g>
        {/* Legs bent gently to side */}
        <Limb x1={62} y1={60} r1={4.6} x2={82} y2={62} r2={3.6} fill={p.shorts} stroke={p.ink} />
        <Limb x1={82} y1={62} r1={3.3} x2={94} y2={70} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={64} y1={65} r1={4.4} x2={79} y2={72} r2={3.4} fill={p.shorts} stroke={p.ink} />
        <Limb x1={79} y1={72} r1={3.1} x2={91} y2={74} r2={2.1} fill={p.skin} stroke={p.ink} />
        {/* Stretched side torso */}
        <Limb x1={62} y1={60} r1={5.8} x2={34} y2={58} r2={6.0} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={57} y1={56} r1={3.2} x2={37} y2={54} r2={3.0} fill={p.muscle} />
        {/* Long arm reaching overhead */}
        <Limb x1={35} y1={56} r1={2.7} x2={12} y2={66} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Head cx={26} cy={61} rx={4.5} ry={4.8} rotate={-75} p={p} />
        <CurvedArrow x1={54} y1={44} cx={38} cy={38} x2={22} y2={48} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'back-supine-twist': {
    width: 100,
    height: 82,
    render: (p) => (
      <g>
        {/* Supine torso & outstretched arm */}
        <Limb x1={26} y1={60} r1={5.6} x2={54} y2={64} r2={5.4} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={38} y1={60} r1={3.4} x2={54} y2={62} r2={3.2} fill={p.muscle} />
        <Head cx={20} cy={55} rx={4.5} ry={4.8} rotate={-50} p={p} />
        <Limb x1={29} y1={58} r1={2.5} x2={16} y2={67} r2={1.9} fill={p.skin} stroke={p.ink} />
        {/* Legs extended & twisted */}
        <Limb x1={54} y1={64} r1={4.6} x2={76} y2={62} r2={3.5} fill={p.shorts} stroke={p.ink} />
        <Limb x1={76} y1={62} r1={3.2} x2={90} y2={70} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Limb x1={55} y1={67} r1={4.2} x2={74} y2={70} r2={3.3} fill={p.shorts} stroke={p.ink} />
        <Limb x1={74} y1={70} r1={3.0} x2={88} y2={74} r2={2.0} fill={p.skin} stroke={p.ink} />
        <CurvedArrow x1={24} y1={72} cx={12} cy={68} x2={14} y2={58} color={p.arrow} size={3.4} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // ABS (4 poses)
  // ---------------------------------------------------------------------------
  'abs-overhead-reach': {
    width: 68,
    height: 82,
    render: (p) => (
      <g>
        <Limb x1={31} y1={50} r1={3.4} x2={30} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={37} y1={50} r1={3.4} x2={38} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={34} y1={45} r1={5.0} x2={34} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={34} y1={27} r1={5.6} x2={34} y2={44} r2={4.8} fill={p.garment} stroke={p.ink} />
        {/* Highlighted abs */}
        <MuscleBand x1={34} y1={33} r1={3.6} x2={34} y2={43} r2={3.3} fill={p.muscle} />
        {/* Arms stretched straight up overhead */}
        <Limb x1={29} y1={28} r1={2.3} x2={32} y2={10} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Limb x1={39} y1={28} r1={2.3} x2={36} y2={10} r2={1.8} fill={p.skin} stroke={p.ink} />
        <Head cx={34} cy={18} rx={4.1} ry={4.8} p={p} />
        <StraightArrow x1={46} y1={39} x2={46} y2={25} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'abs-wall-arch': {
    width: 84,
    height: 82,
    render: (p) => (
      <g>
        {/* Wall corner */}
        <polygon
          points="14,12 34,20 34,66 14,76"
          fill={p.propFill}
          stroke={p.propStroke}
          strokeWidth={1.1}
        />
        {/* Legs standing near wall */}
        <Limb x1={54} y1={52} r1={4.0} x2={52} y2={75} r2={2.4} fill={p.skin} stroke={p.ink} />
        <Foot x={52} y={76} dir={-1} p={p} />
        <Limb x1={53} y1={46} r1={5.0} x2={54} y2={53} r2={4.8} fill={p.shorts} stroke={p.ink} />
        {/* Arched torso leaning hips toward wall */}
        <Limb x1={53} y1={46} r1={5.6} x2={46} y2={28} r2={5.8} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={51} y1={44} r1={3.4} x2={47} y2={33} r2={3.2} fill={p.muscle} />
        {/* Arms braced up on wall */}
        <Limb x1={44} y1={27} r1={2.5} x2={27} y2={20} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={41} cy={22} rx={4.2} ry={4.8} rotate={-25} p={p} />
        <StraightArrow x1={65} y1={40} x2={57} y2={40} color={p.arrow} size={3.2} />
      </g>
    ),
  },

  'abs-cow-sway': {
    width: 92,
    height: 82,
    render: (p) => (
      <g>
        {/* Lower legs */}
        <Limb x1={12} y1={72} r1={2.3} x2={30} y2={71} r2={3.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={30} y1={71} r1={4.0} x2={34} y2={52} r2={4.8} fill={p.shorts} stroke={p.ink} />
        {/* Front arm */}
        <Limb x1={66} y1={48} r1={3.0} x2={68} y2={71} r2={2.2} fill={p.skin} stroke={p.ink} />
        {/* Swayed belly cow torso */}
        <path
          d="M 33 50 Q 50 56 67 45 Q 70 54 64 58 Q 50 66 36 58 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <path
          d="M 39 58 Q 51 64 62 56 L 60 52 Q 50 58 40 54 Z"
          fill={p.muscle}
        />
        <Head cx={74} cy={40} rx={4.4} ry={5.0} rotate={-22} p={p} />
        <StraightArrow x1={50} y1={31} x2={50} y2={46} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'abs-cobra': {
    width: 102,
    height: 82,
    render: (p) => (
      <g>
        {/* Legs flat along floor */}
        <Limb x1={12} y1={72} r1={2.4} x2={44} y2={69} r2={4.6} fill={p.skin} stroke={p.ink} />
        <Limb x1={38} y1={69} r1={4.6} x2={52} y2={67} r2={5.0} fill={p.shorts} stroke={p.ink} />
        {/* Curved lifted chest (Cobra) */}
        <path
          d="M 48 64 Q 62 60 72 42 Q 78 44 76 54 Q 68 70 50 71 Z"
          fill={p.garment}
          stroke={p.ink}
          strokeWidth={1.25}
        />
        <path
          d="M 55 68 Q 68 65 75 51 L 71 49 Q 65 61 54 64 Z"
          fill={p.muscle}
        />
        {/* Straight arms pushing chest up */}
        <Limb x1={74} y1={46} r1={2.8} x2={75} y2={71} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={75} y1={71} r1={2.0} x2={81} y2={72} r2={1.6} fill={p.skin} stroke={p.ink} />
        <Head cx={77} cy={34} rx={4.5} ry={5.2} rotate={-15} p={p} />
        <CurvedArrow x1={87} y1={68} cx={93} cy={52} x2={88} y2={38} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  // ---------------------------------------------------------------------------
  // TORSO (3 poses)
  // ---------------------------------------------------------------------------
  'torso-bar-twist': {
    width: 106,
    height: 82,
    render: (p) => (
      <g>
        {/* Figure 1 twisted left */}
        <line x1={8} y1={28} x2={50} y2={24} stroke={p.propStroke} strokeWidth={2.0} strokeLinecap="round" />
        <Limb x1={26} y1={50} r1={3.3} x2={24} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={32} y1={50} r1={3.3} x2={34} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={29} y1={45} r1={5.0} x2={29} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={29} y1={25} r1={5.6} x2={29} y2={44} r2={4.6} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={25} y1={35} r1={2.8} x2={32} y2={42} r2={2.6} fill={p.muscle} />
        <Limb x1={23} y1={27} r1={2.4} x2={15} y2={27} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={35} y1={26} r1={2.4} x2={44} y2={24.5} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={29} cy={14} rx={4.2} ry={5.0} p={p} ponytail="top" />

        {/* Figure 2 twisted right */}
        <line x1={58} y1={24} x2={99} y2={28} stroke={p.propStroke} strokeWidth={2.0} strokeLinecap="round" />
        <Limb x1={75} y1={50} r1={3.3} x2={73} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={81} y1={50} r1={3.3} x2={83} y2={75} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={78} y1={45} r1={5.0} x2={78} y2={52} r2={5.2} fill={p.shorts} stroke={p.ink} />
        <Limb x1={78} y1={25} r1={5.6} x2={78} y2={44} r2={4.6} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={82} y1={35} r1={2.8} x2={75} y2={42} r2={2.6} fill={p.muscle} />
        <Limb x1={72} y1={26} r1={2.4} x2={64} y2={24.5} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Limb x1={84} y1={27} r1={2.4} x2={92} y2={27} r2={1.9} fill={p.skin} stroke={p.ink} />
        <Head cx={78} cy={14} rx={4.2} ry={5.0} p={p} ponytail="top" />
        <LoopArrow cx={54} cy={40} rx={8} ry={3} dir={1} color={p.arrow} />
      </g>
    ),
  },

  'torso-lunge-bend': {
    width: 92,
    height: 82,
    render: (p) => (
      <g>
        {/* Half-kneeling legs */}
        <Limb x1={42} y1={53} r1={4.6} x2={26} y2={62} r2={3.8} fill={p.shorts} stroke={p.ink} />
        <Limb x1={26} y1={62} r1={3.3} x2={34} y2={74} r2={2.2} fill={p.skin} stroke={p.ink} />
        <Limb x1={46} y1={54} r1={4.4} x2={56} y2={73} r2={2.6} fill={p.skin} stroke={p.ink} />
        <Foot x={56} y={74} dir={1} p={p} />
        {/* Side-bending torso */}
        <Limb x1={44} y1={52} r1={5.4} x2={54} y2={33} r2={5.8} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={41} y1={50} r1={3.0} x2={49} y2={35} r2={2.8} fill={p.muscle} />
        {/* Arm arching over head */}
        <Limb x1={52} y1={32} r1={2.5} x2={69} y2={20} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Limb x1={57} y1={35} r1={2.5} x2={64} y2={56} r2={2.0} fill={p.skin} stroke={p.ink} />
        <Head cx={58} cy={27} rx={4.4} ry={5.0} rotate={30} p={p} />
        <CurvedArrow x1={36} y1={24} cx={48} cy={14} x2={64} y2={16} color={p.arrow} size={3.6} />
      </g>
    ),
  },

  'torso-lying-twist': {
    width: 106,
    height: 82,
    render: (p) => (
      <g>
        {/* Outstretched arm behind */}
        <Limb x1={32} y1={56} r1={2.6} x2={12} y2={69} r2={1.9} fill={p.skin} stroke={p.ink} />
        {/* Torso twisted on floor */}
        <Limb x1={32} y1={56} r1={5.8} x2={58} y2={50} r2={5.6} fill={p.garment} stroke={p.ink} />
        <MuscleBand x1={42} y1={52} r1={3.8} x2={58} y2={49} r2={3.4} fill={p.muscle} />
        <Head cx={26} cy={51} rx={4.5} ry={4.8} rotate={-45} p={p} />
        {/* Bottom leg straight + top leg crossed over */}
        <Limb x1={58} y1={52} r1={4.6} x2={79} y2={61} r2={3.4} fill={p.shorts} stroke={p.ink} />
        <Limb x1={79} y1={61} r1={3.1} x2={96} y2={68} r2={2.1} fill={p.skin} stroke={p.ink} />
        <Limb x1={57} y1={48} r1={4.4} x2={74} y2={44} r2={3.4} fill={p.shorts} stroke={p.ink} />
        <Limb x1={74} y1={44} r1={3.1} x2={90} y2={55} r2={2.1} fill={p.skin} stroke={p.ink} />
        <CurvedArrow x1={62} y1={35} cx={75} cy={32} x2={83} y2={42} color={p.arrow} size={3.6} />
      </g>
    ),
  },
};
