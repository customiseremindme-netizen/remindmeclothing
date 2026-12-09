import type { GarmentShape } from "@/data/guides";

/**
 * Technical "flat" line drawings of each garment (front view).
 * Every stroke carries data-stroke so the motion system can draw it in;
 * the soft body tint carries data-fill and fades in after.
 */
type Shape = { body: string; details: string[]; dots?: [number, number][] };

const SHAPES: Record<GarmentShape, Shape> = {
  tee: {
    body: "M70 30 L50 38 L20 62 L34 88 L52 78 L52 180 L148 180 L148 78 L166 88 L180 62 L150 38 L130 30 Q100 52 70 30 Z",
    details: ["M76 33 Q100 47 124 33", "M30 81 L47 72", "M153 72 L170 81", "M52 172 L148 172", "M52 78 L52 46", "M148 78 L148 46"],
  },
  kidsTee: {
    body: "M78 48 L62 54 L38 74 L50 94 L64 86 L64 170 L136 170 L136 86 L150 94 L162 74 L138 54 L122 48 Q100 64 78 48 Z",
    details: ["M83 51 Q100 61 117 51", "M46 88 L59 81", "M141 81 L154 88", "M64 163 L136 163"],
  },
  oversized: {
    body: "M68 26 L40 36 L10 74 L28 104 L46 94 L44 186 L156 186 L154 94 L172 104 L190 74 L160 36 L132 26 Q100 50 68 26 Z",
    details: ["M74 29 Q100 45 126 29", "M42 38 Q46 66 46 94", "M158 38 Q154 66 154 94", "M18 96 L36 86", "M164 86 L182 96", "M44 178 L156 178"],
  },
  polo: {
    body: "M70 30 L50 38 L20 62 L34 88 L52 78 L52 180 L148 180 L148 78 L166 88 L180 62 L150 38 L130 30 L100 40 Z",
    details: ["M70 30 L84 52 L100 40 L116 52 L130 30", "M94 42 L94 84 L106 84 L106 42", "M30 81 L47 72", "M153 72 L170 81", "M52 172 L148 172"],
    dots: [
      [100, 56],
      [100, 70],
    ],
  },
  hoodie: {
    body: "M66 40 L40 50 L22 140 L40 144 L56 80 L56 180 L144 180 L144 80 L160 144 L178 140 L160 50 L134 40",
    details: [
      "M66 40 Q58 8 100 6 Q142 8 134 40 Q118 58 100 58 Q82 58 66 40 Z",
      "M74 36 Q72 18 100 16 Q128 18 126 36",
      "M70 132 L82 112 L118 112 L130 132 L130 160 L70 160 Z",
      "M92 58 L90 82",
      "M108 58 L110 82",
      "M24 132 L41 136",
      "M159 136 L176 132",
      "M56 170 L144 170",
    ],
  },
  sweatshirt: {
    body: "M70 36 L44 46 L24 140 L42 144 L58 84 L58 180 L142 180 L142 84 L158 144 L176 140 L156 46 L130 36 Q100 54 70 36 Z",
    details: ["M76 39 Q100 50 124 39", "M94 45 L100 54 L106 45", "M26 132 L43 136", "M157 136 L174 132", "M58 170 L142 170", "M58 84 L60 46", "M142 84 L140 46"],
  },
  romper: {
    body: "M72 30 L50 38 L30 64 L44 84 L58 74 L58 130 L60 186 L92 186 L100 150 L108 186 L140 186 L142 130 L142 74 L156 84 L170 64 L150 38 L128 30 Q100 48 72 30 Z",
    details: ["M78 33 Q100 45 122 33", "M100 44 L100 150", "M38 78 L52 70", "M148 70 L162 78", "M60 178 L92 178", "M108 178 L140 178"],
    dots: [
      [100, 62],
      [100, 82],
      [100, 102],
      [100, 122],
    ],
  },
  joggers: {
    body: "M58 20 L142 20 L146 40 L150 186 L112 186 L104 70 L96 70 L88 186 L50 186 L54 40 Z",
    details: ["M57 34 L143 34", "M96 36 Q92 48 88 56", "M104 36 Q108 48 112 56", "M51 176 L88 176", "M112 176 L149 176", "M58 46 Q72 60 66 82", "M142 46 Q128 60 134 82"],
  },
  jersey: {
    body: "M74 28 L46 40 L22 66 L38 92 L54 82 L54 180 L146 180 L146 82 L162 92 L178 66 L154 40 L126 28 L100 56 Z",
    details: ["M80 30 L100 50 L120 30", "M74 28 L54 82", "M126 28 L146 82", "M30 84 L47 75", "M153 75 L170 84", "M54 172 L146 172", "M54 112 L146 112"],
  },
  tank: {
    body: "M74 20 L74 40 Q70 66 54 76 L54 180 L146 180 L146 76 Q130 66 126 40 L126 20 L118 20 Q118 50 100 52 Q82 50 82 20 Z",
    details: ["M86 20 Q88 44 100 46 Q112 44 114 20", "M54 172 L146 172"],
  },
};

export default function GarmentFlat({ shape, className = "", title }: { shape: GarmentShape; className?: string; title: string }) {
  const s = SHAPES[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Line drawing of a ${title}`}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path data-fill d={s.body} fill="currentColor" fillOpacity={0.06} stroke="none" />
      <path data-stroke d={s.body} />
      {s.details.map((d) => (
        <path key={d} data-stroke d={d} strokeWidth={1.4} />
      ))}
      {s.dots?.map(([cx, cy]) => <circle key={`${cx}-${cy}`} data-fill cx={cx} cy={cy} r={3} fill="currentColor" stroke="none" />)}
    </svg>
  );
}
