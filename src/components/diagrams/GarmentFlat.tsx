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

/*
 * Proportions (200 × 200 grid): high-point shoulder y=30, neck width 36,
 * shoulder slope 6, sleeves at ~35°, armhole depth ~38, chest x 51–149.
 */
const TEE_BODY =
  "M82 30 L54 36 L19.6 60 L39 88 L51 74 Q51.5 124 52 172 Q100 175 148 172 Q148.5 124 149 74 L161 88 L180.4 60 L146 36 L118 30 C117 39 109 42 100 42 C91 42 83 39 82 30 Z";
const TEE_SEAMS = [
  "M82 30 Q100 34.5 118 30", // back neck
  "M78 31 C79 43 89 47.5 100 47.5 C111 47.5 121 43 122 31", // rib collar seam
  "M54 36 Q57.5 57 51 74", // set-in armholes
  "M146 36 Q142.5 57 149 74",
];
const TEE_STITCHES = [
  "M23.7 57.2 L43.1 85.2", // sleeve hems
  "M176.3 57.2 L156.9 85.2",
  "M52 166 Q100 169 148 166", // bottom hem
  "M79.5 34.5 C81 45 90 50.5 100 50.5 C110 50.5 119 45 120.5 34.5", // collar cover-stitch
];

const SHAPES: Record<GarmentShape, Shape> = {
  tee: { body: TEE_BODY, seams: TEE_SEAMS, stitches: TEE_STITCHES },

  kidsTee: { body: TEE_BODY, seams: TEE_SEAMS, stitches: TEE_STITCHES, scale: 0.8 },

  /* Dropped shoulder, boxy body, wider rib, short wide sleeves */
  oversized: {
    body: "M80 30 L44 40 L14 56 L33 91 L44 96 L44 180 L156 180 L156 96 L167 91 L186 56 L156 40 L120 30 C119 40 110 43 100 43 C90 43 81 40 80 30 Z",
    seams: [
      "M80 30 Q100 35 120 30",
      "M75 31.4 C76 46 88 50.5 100 50.5 C112 50.5 124 46 125 31.4", // wide rib seam
      "M44 40 Q46.5 68 44 96", // dropped shoulder seam
      "M156 40 Q153.5 68 156 96",
    ],
    stitches: ["M18.4 53.6 L37.3 88.8", "M181.6 53.6 L162.7 88.8", "M44 173 L156 173", "M77 35 C79 48 89 53.5 100 53.5 C111 53.5 121 48 123 35"],
  },

  /* Flat-knit collar with points, 2-button placket, rib sleeve bands */
  polo: {
    body: "M82 30 L54 36 L19.6 60 L39 88 L51 74 Q51.5 124 52 172 Q100 175 148 172 Q148.5 124 149 74 L161 88 L180.4 60 L146 36 L118 30 Q100 33 82 30 Z",
    seams: [
      "M82 30 Q100 25 118 30", // collar stand (back)
      "M82 30 L76 43 Q79 47 92 53 L100 43", // left collar wing
      "M118 30 L124 43 Q121 47 108 53 L100 43", // right collar wing
      "M95 44 L95 86 L105 86 L105 44", // placket
      "M54 36 Q57.5 57 51 74",
      "M146 36 Q142.5 57 149 74",
      "M24.5 56.6 L43.9 84.6", // rib sleeve bands
      "M175.5 56.6 L156.1 84.6",
    ],
    stitches: ["M52 166 Q100 169 148 166", "M97.5 54 L97.5 84"],
    dots: [
      [100, 60, 2.4],
      [100, 74, 2.4],
    ],
  },

  /* Raglan sleeves running from the neck, V-neck rib */
  jersey: {
    body: "M84 30 L20 64 L35 92 L51 76 Q51.5 124 52 172 Q100 175 148 172 Q148.5 124 149 76 L165 92 L180 64 L116 30 L100 52 Z",
    seams: [
      "M84 30 Q100 33 116 30", // back neck
      "M80 33 L100 60.5 L120 33", // V-neck rib seam
      "M80 33 Q66 55 51 76", // raglan seams
      "M120 33 Q134 55 149 76",
    ],
    stitches: ["M24.4 61.6 L39.4 89.9", "M175.6 61.6 L160.6 89.9", "M52 166 Q100 169 148 166"],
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
