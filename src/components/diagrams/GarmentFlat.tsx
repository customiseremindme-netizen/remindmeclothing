import type { CSSProperties } from "react";
import type { GarmentShape } from "@/data/guides";

/**
 * Technical "flat" drawings of each garment (front view), the way a tech
 * pack shows them: outline, seams, rib trims and dashed stitch lines.
 *
 * The line art lives in /public/flats/<shape>.svg (1000 × 1000 viewBox,
 * drawing centred with even padding). It is used as a CSS mask over the
 * current text colour, so each drawing follows light/dark mode and any
 * text-* colour class. Inside a [data-reveal="draw"] block the motion
 * system sketches it in from top to bottom (data-sketch).
 *
 * To replace a drawing, overwrite its SVG file with black line art on a
 * transparent background, keeping the same file name and viewBox.
 */
export default function GarmentFlat({
  shape,
  className = "",
  title,
}: {
  shape: GarmentShape;
  className?: string;
  title: string;
}) {
  const mask = `url(/flats/${shape}.svg)`;
  const style: CSSProperties = { WebkitMaskImage: mask, maskImage: mask };
  return (
    <span
      role="img"
      aria-label={`Technical flat drawing of a ${title}`}
      data-sketch
      className={`garment-flat ${className}`}
      style={style}
    />
  );
}
