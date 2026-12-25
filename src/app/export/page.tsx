import LinkCards from "@/components/content/LinkCards";
import TopicPage from "@/components/content/TopicPage";
import { card } from "@/data/pages";
import { marketTopics, topic, topicMeta } from "@/data/topics";

const page = topic("/export");
export const metadata = topicMeta(page);

const markets = marketTopics.filter((t) => t.path.startsWith("/export/"));

export default function ExportPage() {
  return (
    <TopicPage topic={page}>
      <section data-nav-theme="light" aria-labelledby="markets" className="bg-canvas pb-20 text-fg sm:pb-28">
        <div className="container-x">
          <h2 id="markets" data-reveal="lines" className="heading-lg">
            Rules and Duties by Country.
          </h2>
          <div className="mt-10">
            <LinkCards cards={markets.map((t) => card(t.path))} />
          </div>
        </div>
      </section>
    </TopicPage>
  );
}
