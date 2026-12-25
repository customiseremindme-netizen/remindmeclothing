import GarmentFlat from "@/components/diagrams/GarmentFlat";
import MediaFrame from "@/components/ui/MediaFrame";
import type { Visual } from "@/data/types";

/** The picture beside a page's title: a garment drawing on navy, or a photo. */
export default function VisualBlock({ visual, title }: { visual: Visual; title: string }) {
  if ("shape" in visual) {
    return (
      <div data-reveal="draw" className="mx-auto w-full max-w-[250px] sm:max-w-[320px] lg:max-w-[460px]">
        <GarmentFlat shape={visual.shape} title={title} className="w-full text-fg" />
      </div>
    );
  }
  return (
    <MediaFrame image={visual.image} reveal={false} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] rounded-sm lg:aspect-[5/5]" />
  );
}
