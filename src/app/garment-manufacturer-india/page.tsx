import TopicPage from "@/components/content/TopicPage";
import { topic, topicMeta } from "@/data/topics";

const page = topic("/garment-manufacturer-india");
export const metadata = topicMeta(page);

export default function IndiaPage() {
  return <TopicPage topic={page} />;
}
