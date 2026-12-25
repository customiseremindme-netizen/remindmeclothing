import type { FigureName } from "@/data/types";
import { garments } from "@/data/guides";
import DecisionFlow from "@/components/guides/DecisionFlow";
import RangeChart from "@/components/figures/RangeChart";
import { BioWash, TerryFleece } from "@/components/figures/FabricDrawings";
import MeasurePoints from "@/components/figures/MeasurePoints";
import { Route, SchoolPlan, ShippingTerms, SizeSplit } from "@/components/figures/PlanDrawings";

const GarmentWeights = () => (
  <RangeChart
    title="Typical fabric weight by garment"
    caption="The ranges we usually recommend. Your exact weight is confirmed at sampling."
    axis={{ min: 100, max: 450, ticks: [100, 160, 220, 280, 340, 400] }}
    rows={garments.items.map((g) => ({
      name: g.name,
      range: g.gsm.split("–").map(Number) as [number, number],
      note: g.fabrics.join(", "),
    }))}
    columns={{ name: "Garment", range: "GSM range", note: "Usual fabrics" }}
  />
);

const FIGURES: Record<FigureName, React.ComponentType> = {
  "garment-weights": GarmentWeights,
  "size-split": SizeSplit,
  "school-plan": SchoolPlan,
  "terry-fleece": TerryFleece,
  "bio-wash": BioWash,
  "shipping-terms": ShippingTerms,
  route: Route,
  "measure-points": MeasurePoints,
  "print-choice": DecisionFlow,
};

/** The diagrams that product, market and blog pages can place in their text. */
export default function Figure({ name }: { name: FigureName }) {
  const Drawing = FIGURES[name];
  return (
    <div className="mt-9">
      <Drawing />
    </div>
  );
}
