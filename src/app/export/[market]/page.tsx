import type { Metadata } from "next";
import TopicPage from "@/components/content/TopicPage";
import { lastPart, marketTopics, topic, topicMeta } from "@/data/topics";

/** One page per export market (/export/uk, …). Text: src/data/topics/markets.ts */
export const dynamicParams = false;

export const generateStaticParams = () =>
  marketTopics.filter((t) => t.path.startsWith("/export/")).map((t) => ({ market: lastPart(t.path) }));

type Props = { params: Promise<{ market: string }> };
const load = async ({ params }: Props) => topic(`/export/${(await params).market}`);

export async function generateMetadata(props: Props): Promise<Metadata> {
  return topicMeta(await load(props));
}

export default async function MarketPage(props: Props) {
  return <TopicPage topic={await load(props)} />;
}
