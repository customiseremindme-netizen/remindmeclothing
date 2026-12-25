import RangeChart from "@/components/figures/RangeChart";
import { fabrics } from "@/data/guides";

/** Typical GSM range of each fabric (/fabrics). */
export default function GsmChart() {
  return (
    <RangeChart
      {...fabrics.gsmChart}
      rows={fabrics.items.map((f) => ({ name: f.name, range: f.gsm, note: f.bestFor }))}
      columns={{ name: "Fabric", range: "GSM range", note: "Best for" }}
    />
  );
}
