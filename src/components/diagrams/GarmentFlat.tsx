import type { GarmentShape } from "@/data/guides";

/**
 * Technical "flat" drawings of each garment (front view), drawn the way a
 * garment tech pack shows them: outline, seams, rib trims and dashed
 * stitch lines. Outline and seams carry data-stroke so the motion system
 * draws them in; stitches, buttons and the soft body tint fade in after.
 */
type Shape = {
  /** Closed garment outline */
  body: string;
  /** Solid construction lines: seams, rib edges, pockets, collars */
  seams: string[];
  /** Dashed top-stitching (hems, cuffs, bindings) */
  stitches?: string[];
  /** Buttons, snaps, eyelets */
  dots?: [number, number, number?][];
  /** Draw at a smaller scale (kidswear) */
  scale?: number;
};

const TEE_BODY =
  "M74 24 L52 32 L22 62 L38 80 L56 68 L57 182 Q100 186 143 182 L144 68 L162 80 L178 62 L148 32 L126 24 C120 47 80 47 74 24 Z";
const TEE_SEAMS = [
  "M74 24 Q100 29 126 24", // back neck
  "M79 25.5 C84 41 116 41 121 25.5", // rib collar edge
  "M52 32 Q51 52 56 68", // set-in armhole
  "M148 32 Q149 52 144 68",
];
const TEE_STITCHES = ["M25.7 58.7 L41.7 76.7", "M174.3 58.7 L158.3 76.7", "M57 176 Q100 180 143 176", "M82 30 C87 44 113 44 118 30"];

const SHAPES: Record<GarmentShape, Shape> = {
  tee: { body: TEE_BODY, seams: TEE_SEAMS, stitches: TEE_STITCHES },

  kidsTee: { body: TEE_BODY, seams: TEE_SEAMS, stitches: TEE_STITCHES, scale: 0.8 },

  oversized: {
    body: "M72 22 L40 30 L12 74 L34 90 L48 80 L48 186 L152 186 L152 80 L166 90 L188 74 L160 30 L128 22 C122 44 78 44 72 22 Z",
    seams: [
      "M72 22 Q100 27 128 22",
      "M78 23.5 C84 46 116 46 122 23.5",
      "M83 25 C88 40 112 40 117 25", // wide rib
      "M36 36 Q40 60 48 80", // dropped shoulder
      "M164 36 Q160 60 152 80",
    ],
    stitches: ["M15 70 L37 86", "M185 70 L163 86", "M48 179 L152 179"],
  },

  polo: {
    body: "M76 24 L52 32 L22 62 L38 80 L56 68 L57 182 Q100 186 143 182 L144 68 L162 80 L178 62 L148 32 L124 24 Q100 30 76 24 Z",
    seams: [
      "M78 20 Q100 15 122 20", // collar stand
      "M78 20 L71 31 L88 52 L100 40", // collar wings
      "M122 20 L129 31 L112 52 L100 40",
      "M94 40 L94 88 L106 88 L106 40", // placket
      "M52 32 Q51 52 56 68",
      "M148 32 Q149 52 144 68",
      "M26.4 58 L42.4 76", // rib sleeve bands
      "M173.6 58 L157.6 76",
    ],
    stitches: ["M57 176 Q100 180 143 176", "M97 44 L97 84"],
    dots: [
      [100, 58, 2.6],
      [100, 74, 2.6],
    ],
  },

  hoodie: {
    body: "M70 34 L48 42 Q34 80 26 150 L44 154 L58 92 L58 172 L142 172 L142 92 L156 154 L174 150 Q166 80 152 42 L130 34",
    seams: [
      "M70 34 Q62 4 100 4 Q138 4 130 34", // hood
      "M76 36 Q74 14 100 13 Q126 14 124 36", // hood opening
      "M70 34 Q84 52 100 55 Q116 52 130 34", // hood crossover
      "M48 42 Q52 66 58 92",
      "M152 42 Q148 66 142 92",
      "M58 172 L58 185 L142 185 L142 172", // rib hem
      "M26 150 L24 163 L42 167 L44 154", // rib cuffs
      "M174 150 L176 163 L158 167 L156 154",
      "M72 160 L72 130 L84 108 L116 108 L128 130 L128 160 Z", // kangaroo pocket
      "M92 52 L90 78", // drawcords
      "M108 52 L110 78",
    ],
    stitches: ["M75 128 L86 111", "M125 128 L114 111"],
    dots: [
      [92, 52, 2],
      [108, 52, 2],
    ],
  },

  sweatshirt: {
    body: "M76 30 L48 40 Q34 80 26 150 L44 154 L58 92 L58 172 L142 172 L142 92 L156 154 L174 150 Q166 80 152 40 L124 30 C118 50 82 50 76 30 Z",
    seams: [
      "M76 30 Q100 35 124 30",
      "M81 31.5 C86 45 114 45 119 31.5",
      "M96 46 L100 54 L104 46", // V-insert
      "M48 40 Q52 66 58 92",
      "M152 40 Q148 66 142 92",
      "M58 172 L58 185 L142 185 L142 172",
      "M26 150 L24 163 L42 167 L44 154",
      "M174 150 L176 163 L158 167 L156 154",
    ],
    stitches: ["M84 36 C89 48 111 48 116 36"],
  },

  romper: {
    body: "M78 24 L58 30 L32 70 L44 78 L60 58 L60 128 Q58 160 62 190 L90 190 Q92 168 100 156 Q108 168 110 190 L138 190 Q142 160 140 128 L140 58 L156 78 L168 70 L142 30 L122 24 C118 40 82 40 78 24 Z",
    seams: [
      "M78 24 Q100 29 122 24",
      "M58 30 L68 42", // envelope shoulder overlap
      "M142 30 L132 42",
      "M100 38 L100 156", // snap placket
      "M60 58 Q58 44 58 30",
      "M140 58 Q142 44 142 30",
    ],
    stitches: ["M35 66 L47 74", "M165 66 L153 74", "M62 184 L90 184", "M110 184 L138 184", "M82 29 C86 37 114 37 118 29"],
    dots: [
      [100, 62, 2.4],
      [100, 84, 2.4],
      [100, 106, 2.4],
      [100, 128, 2.4],
    ],
  },

  joggers: {
    body: "M58 18 L142 18 L144 34 Q150 110 152 168 L152 186 L114 186 L114 168 Q110 110 102 64 L98 64 Q90 110 86 168 L86 186 L48 186 L48 168 Q50 110 56 34 Z",
    seams: [
      "M57 32 L143 32", // waistband
      "M96 26 Q92 40 90 52", // drawcord
      "M104 26 Q108 40 110 52",
      "M48 168 L86 168", // rib cuffs
      "M114 168 L152 168",
      "M60 38 Q70 50 66 72", // slant pockets
      "M140 38 Q130 50 134 72",
    ],
    stitches: ["M100 32 L100 62", "M56 25 L144 25"],
    dots: [
      [96, 26, 2],
      [104, 26, 2],
    ],
  },

  jersey: {
    body: "M78 24 L60 30 L26 64 L42 82 L58 70 L58 182 Q100 186 142 182 L142 70 L158 82 L174 64 L140 30 L122 24 L100 50 Z",
    seams: [
      "M84 26 L100 44 L116 26", // V-neck rib
      "M80 26 L58 70", // raglan seams
      "M120 26 L142 70",
      "M68 92 L68 182", // side panels
      "M132 92 L132 182",
    ],
    stitches: ["M29.7 60.6 L45.7 78.6", "M170.3 60.6 L154.3 78.6", "M58 176 Q100 180 142 176"],
  },

  tank: {
    body: "M76 18 L84 18 Q88 48 100 50 Q112 48 116 18 L124 18 Q126 52 146 70 L146 182 Q100 186 54 182 L54 70 Q74 52 76 18 Z",
    seams: ["M87 19 Q91 44 100 45 Q109 44 113 19"],
    stitches: ["M79 20 Q79 54 58 71", "M121 20 Q121 54 142 71", "M54 176 Q100 180 146 176"],
  },
};

export default function GarmentFlat({ shape, className = "", title }: { shape: GarmentShape; className?: string; title: string }) {
  const s = SHAPES[shape];
  const transform = s.scale ? `translate(${100 * (1 - s.scale)} ${100 * (1 - s.scale)}) scale(${s.scale})` : undefined;
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Technical flat drawing of a ${title}`}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform={transform}>
        <path data-fill d={s.body} fill="currentColor" fillOpacity={0.07} stroke="none" />
        <path data-stroke d={s.body} strokeWidth={1.8} />
        {s.seams.map((d) => (
          <path key={d} data-stroke d={d} strokeWidth={1.1} />
        ))}
        {s.stitches?.map((d) => (
          <path key={d} data-fill d={d} strokeWidth={0.8} strokeDasharray="2.2 2" opacity={0.75} />
        ))}
        {s.dots?.map(([cx, cy, r = 2.4]) => (
          <circle key={`${cx}-${cy}`} data-fill cx={cx} cy={cy} r={r} strokeWidth={1} />
        ))}
      </g>
    </svg>
  );
}
