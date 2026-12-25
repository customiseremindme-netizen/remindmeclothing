import type { Metadata } from "next";
import TopicPage from "@/components/content/TopicPage";
import { lastPart, productTopics, topic, topicMeta } from "@/data/topics";

/** One page per garment (/garments/t-shirts, …). Text: src/data/topics/products.ts */
export const dynamicParams = false;

export const generateStaticParams = () =>
  productTopics.filter((t) => t.path.startsWith("/garments/")).map((t) => ({ slug: lastPart(t.path) }));

type Props = { params: Promise<{ slug: string }> };
const load = async ({ params }: Props) => topic(`/garments/${(await params).slug}`);

export async function generateMetadata(props: Props): Promise<Metadata> {
  return topicMeta(await load(props));
}

export default async function GarmentPage(props: Props) {
  return <TopicPage topic={await load(props)} />;
}
