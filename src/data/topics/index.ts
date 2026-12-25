import type { Topic } from "@/data/types";
import { marketTopics } from "@/data/topics/markets";
import { productTopics } from "@/data/topics/products";
import { pageMeta } from "@/lib/meta";

export { marketTopics, productTopics };

/** Every product and market page. */
export const topics: Topic[] = [...productTopics, ...marketTopics];

/** The page at an address. A missing one stops the build. */
export function topic(path: string): Topic {
  const found = topics.find((t) => t.path === path);
  if (!found) throw new Error(`No page data for ${path} in src/data/topics.`);
  return found;
}

/** Title, description and canonical address of a topic page. */
export const topicMeta = (t: Topic) => pageMeta(t.seo.title, t.seo.description, t.path);

/** The last part of a page's address: "/export/uk" → "uk" */
export const lastPart = (path: string) => path.split("/").pop()!;
