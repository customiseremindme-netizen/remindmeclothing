import TopicPage from "@/components/content/TopicPage";
import Contact from "@/components/sections/Contact";
import { topic, topicMeta } from "@/data/topics";

const page = topic("/garment-factory-palladam-tiruppur");
export const metadata = topicMeta(page);

export default function PalladamPage() {
  return (
    <TopicPage topic={page}>
      <Contact onFactoryPage />
    </TopicPage>
  );
}
