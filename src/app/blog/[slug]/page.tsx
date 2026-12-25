import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/content/ArticlePage";
import { post, posts } from "@/data/blog";
import { pageMeta } from "@/lib/meta";

/** One page per article. Text: src/data/blog */
export const dynamicParams = false;

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };
const load = async ({ params }: Props) => post((await params).slug) ?? notFound();

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await load(props);
  return pageMeta(p.seoTitle, p.description, `/blog/${p.slug}`, p);
}

export default async function BlogPostPage(props: Props) {
  return <ArticlePage post={await load(props)} />;
}
