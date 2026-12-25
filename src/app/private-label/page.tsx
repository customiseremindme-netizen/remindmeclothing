import TopicPage from "@/components/content/TopicPage";
import { topic, topicMeta } from "@/data/topics";

const page = topic("/private-label");
export const metadata = topicMeta(page);

export default function PrivateLabelPage() {
  return <TopicPage topic={page} />;
}
