export type TravelProp =
  | 'leaf'
  | 'map'
  | 'compass'
  | 'building'
  | 'bowl'
  | 'camera'
  | 'cloud'
  | 'lantern'
  | 'resort'
  | 'route'
  | 'signpost'
  | 'sofa';

export interface TravelVisual {
  dimension: string;
  primary: string;
  secondary: string;
  accent: string;
  deep: string;
  soft: string;
  skin: string;
  hair: string;
  prop: TravelProp;
  stance: 'calm' | 'point' | 'stride' | 'wave';
}

interface TravelIllustrationProps {
  title: string;
  visual: TravelVisual;
}

function TravelPropIcon({ visual }: { visual: TravelVisual }) {
  const { prop, primary, secondary, accent, deep, soft } = visual;

  switch (prop) {
    case 'leaf':
      return (
        <g transform="translate(142 96) rotate(8)">
          <path d="M4 42 C15 10, 46 2, 62 16 C43 18, 28 28, 18 48 Z" fill={secondary} stroke={deep} />
          <path d="M17 40 C30 28, 41 20, 57 16" stroke={deep} strokeWidth="3" fill="none" />
          <circle cx="62" cy="58" r="14" fill={accent} stroke={deep} />
        </g>
      );
    case 'map':
      return (
        <g transform="translate(136 92) rotate(-8)">
          <path d="M4 8 L28 2 L54 10 L80 3 L80 62 L54 70 L28 61 L4 68 Z" fill="#fffaf0" stroke={deep} />
          <path d="M28 2 L28 61 M54 10 L54 70" stroke={deep} strokeWidth="2" />
          <path d="M13 38 C28 22, 45 52, 70 25" stroke={primary} strokeWidth="4" fill="none" />
          <circle cx="67" cy="25" r="5" fill={accent} />
        </g>
      );
    case 'compass':
      return (
        <g transform="translate(142 94)">
          <circle cx="38" cy="38" r="30" fill="#fffaf0" stroke={deep} strokeWidth="3" />
          <path d="M42 10 L50 44 L16 57 L31 31 Z" fill={accent} stroke={deep} />
          <path d="M31 31 L50 44" stroke={deep} strokeWidth="2" />
          <circle cx="38" cy="38" r="5" fill={primary} />
        </g>
      );
    case 'building':
      return (
        <g transform="translate(138 88)">
          <path d="M8 72 L8 20 L56 8 L78 23 L78 72 Z" fill="#fffaf0" stroke={deep} strokeWidth="3" />
          <path d="M22 72 L22 32 L42 32 L42 72" fill={soft} stroke={deep} />
          <path d="M52 72 L52 28 L66 28 L66 72" fill={secondary} stroke={deep} />
          <path d="M18 22 L55 13 L72 25" stroke={accent} strokeWidth="5" fill="none" />
        </g>
      );
    case 'bowl':
      return (
        <g transform="translate(136 104)">
          <path d="M8 34 C16 65, 66 65, 74 34 Z" fill={accent} stroke={deep} strokeWidth="3" />
          <ellipse cx="41" cy="34" rx="36" ry="13" fill="#fffaf0" stroke={deep} strokeWidth="3" />
          <path d="M21 28 C30 17, 43 35, 54 20" stroke={secondary} strokeWidth="4" fill="none" />
          <path d="M12 15 L72 7" stroke={deep} strokeWidth="3" />
          <circle cx="49" cy="31" r="5" fill={primary} />
        </g>
      );
    case 'camera':
      return (
        <g transform="translate(136 96) rotate(5)">
          <path d="M8 22 L26 22 L33 12 L54 12 L62 22 L78 22 L78 64 L8 64 Z" fill={primary} stroke={deep} strokeWidth="3" />
          <circle cx="44" cy="43" r="16" fill="#fffaf0" stroke={deep} strokeWidth="3" />
          <circle cx="44" cy="43" r="8" fill={accent} />
          <path d="M15 18 L25 8" stroke={secondary} strokeWidth="4" />
        </g>
      );
    case 'cloud':
      return (
        <g transform="translate(132 94)">
          <path d="M21 56 C2 54, 0 28, 20 25 C25 7, 51 7, 58 25 C78 24, 85 52, 64 58 Z" fill="#fffaf0" stroke={deep} strokeWidth="3" />
          <path d="M20 72 L74 72" stroke={accent} strokeWidth="7" strokeLinecap="round" />
          <path d="M28 38 C36 48, 48 48, 56 36" stroke={primary} strokeWidth="4" fill="none" />
        </g>
      );
    case 'lantern':
      return (
        <g transform="translate(150 88)">
          <path d="M10 6 C42 18, 52 48, 27 77" stroke={deep} strokeWidth="3" fill="none" />
          <path d="M25 28 C52 22, 66 42, 51 65 C28 72, 15 54, 25 28 Z" fill={accent} stroke={deep} strokeWidth="3" />
          <path d="M31 30 C22 48, 30 61, 49 66 M48 28 C60 45, 55 60, 44 67" stroke={deep} strokeWidth="2" fill="none" />
          <path d="M39 20 L39 75" stroke={secondary} strokeWidth="4" />
        </g>
      );
    case 'resort':
      return (
        <g transform="translate(136 94)">
          <path d="M10 54 C24 26, 58 20, 82 54" fill={secondary} stroke={deep} strokeWidth="3" />
          <path d="M46 24 L46 78" stroke={deep} strokeWidth="4" />
          <path d="M20 78 C35 68, 56 68, 76 78" stroke={accent} strokeWidth="7" strokeLinecap="round" />
          <path d="M18 36 L74 36" stroke="#fffaf0" strokeWidth="3" />
        </g>
      );
    case 'route':
      return (
        <g transform="translate(136 92)">
          <rect x="12" y="10" width="60" height="76" rx="6" fill="#fffaf0" stroke={deep} strokeWidth="3" />
          <path d="M25 28 L58 28 M25 44 L46 44 M25 60 L61 60" stroke={primary} strokeWidth="4" />
          <path d="M58 17 L72 4 L75 22 Z" fill={accent} stroke={deep} strokeWidth="2" />
          <circle cx="20" cy="28" r="4" fill={secondary} />
          <circle cx="20" cy="44" r="4" fill={secondary} />
          <circle cx="20" cy="60" r="4" fill={secondary} />
        </g>
      );
    case 'signpost':
      return (
        <g transform="translate(145 86)">
          <path d="M33 16 L33 86" stroke={deep} strokeWidth="5" />
          <path d="M5 18 L58 18 L72 31 L58 44 L5 44 Z" fill={accent} stroke={deep} strokeWidth="3" />
          <path d="M70 48 L18 48 L5 61 L18 74 L70 74 Z" fill={secondary} stroke={deep} strokeWidth="3" />
          <circle cx="33" cy="45" r="5" fill={primary} />
        </g>
      );
    case 'sofa':
      return (
        <g transform="translate(132 104)">
          <path d="M15 34 C15 17, 70 17, 70 34 L70 64 L15 64 Z" fill={secondary} stroke={deep} strokeWidth="3" />
          <path d="M5 44 C5 34, 20 34, 20 44 L20 70 L5 70 Z M65 44 C65 34, 80 34, 80 44 L80 70 L65 70 Z" fill={accent} stroke={deep} strokeWidth="3" />
          <path d="M16 53 L70 53" stroke={deep} strokeWidth="3" />
          <path d="M22 25 L38 25 L38 43 L22 43 Z" fill="#fffaf0" stroke={deep} />
        </g>
      );
    default:
      return null;
  }
}

export function TravelIllustration({ title, visual }: TravelIllustrationProps) {
  const isStride = visual.stance === 'stride';
  const isWave = visual.stance === 'wave';
  const isPoint = visual.stance === 'point';
  const leftArm = isWave ? 'M86 106 C64 90, 54 73, 48 54' : 'M86 110 C66 112, 55 123, 46 140';
  const rightArm = isPoint ? 'M118 108 C138 96, 153 86, 166 76' : 'M118 112 C133 122, 142 136, 150 152';

  return (
    <svg viewBox="0 0 240 260" role="img" aria-label={`${title}手绘旅行配图`}>
      <path
        d="M34 180 C18 122, 42 46, 112 31 C181 16, 222 67, 215 137 C209 199, 151 239, 82 224 C59 219, 43 205, 34 180 Z"
        fill={visual.soft}
      />
      <path d="M34 222 C78 238, 159 237, 206 218" stroke={visual.deep} strokeWidth="3" strokeLinecap="round" opacity="0.16" />

      <TravelPropIcon visual={visual} />

      <g transform="translate(0 4)" stroke={visual.deep} strokeLinecap="round" strokeLinejoin="round">
        <path d={leftArm} fill="none" strokeWidth="11" />
        <path d={rightArm} fill="none" strokeWidth="11" />
        <path d={leftArm} fill="none" stroke={visual.skin} strokeWidth="6" />
        <path d={rightArm} fill="none" stroke={visual.skin} strokeWidth="6" />

        <path
          d="M80 106 C82 86, 101 78, 121 88 C137 97, 141 126, 130 162 L75 162 C68 137, 70 116, 80 106 Z"
          fill={visual.primary}
          strokeWidth="3"
        />
        <path d="M96 91 L85 162 L116 162 L126 94" fill={visual.secondary} strokeWidth="3" opacity="0.95" />
        <path d="M102 100 C109 121, 110 140, 105 162" stroke={visual.deep} strokeWidth="2" fill="none" opacity="0.35" />
        <path d="M77 164 L63 214" stroke={visual.deep} strokeWidth="13" />
        <path d="M126 164 L143 214" stroke={visual.deep} strokeWidth="13" />
        <path d={isStride ? 'M77 164 L54 209' : 'M77 164 L70 214'} stroke={visual.primary} strokeWidth="8" />
        <path d={isStride ? 'M126 164 L154 207' : 'M126 164 L135 214'} stroke={visual.primary} strokeWidth="8" />
        <path d="M50 215 L76 215 M132 215 L159 215" stroke={visual.deep} strokeWidth="5" />

        <path d="M85 71 C86 44, 121 34, 139 54 C152 69, 143 98, 119 103 C98 107, 84 91, 85 71 Z" fill={visual.skin} strokeWidth="3" />
        <path d="M83 70 C88 43, 113 31, 139 48 C126 55, 109 57, 88 55 C83 61, 81 66, 83 70 Z" fill={visual.hair} strokeWidth="3" />
        <path d="M133 54 C147 64, 149 85, 137 98" fill="none" stroke={visual.hair} strokeWidth="8" />
        <path d="M102 76 L103 76 M126 76 L127 76" stroke={visual.deep} strokeWidth="5" />
        <path d="M107 91 C114 96, 122 96, 129 90" stroke={visual.deep} strokeWidth="3" fill="none" />
        <path d="M92 42 L126 31 L150 46 L116 57 Z" fill={visual.accent} strokeWidth="3" />
        <path d="M126 31 L131 21" stroke={visual.deep} strokeWidth="3" />
      </g>
    </svg>
  );
}
