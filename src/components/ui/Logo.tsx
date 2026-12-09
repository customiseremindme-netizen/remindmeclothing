import Image from "next/image";
import { logos } from "@/data/content";
import { site } from "@/config/site";

type Props = {
  className?: string;
  /** "auto" follows the surrounding theme; "light" forces the white logo (e.g. over photos). */
  tone?: "auto" | "light" | "dark";
};

/** The brand logo (vector, traced from the master artwork) — never redrawn, only recoloured for contrast. */
export default function Logo({ className = "h-9 w-auto", tone = "auto" }: Props) {
  const { src, width, height } = logos.wordmark;
  const toneClass = tone === "auto" ? "logo-adaptive" : tone === "dark" ? "brightness-0" : "";
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={site.name}
      unoptimized // SVG is served as-is: crisp at any size and never sent through the image optimizer
      loading="eager"
      className={`${toneClass} ${className}`}
    />
  );
}
