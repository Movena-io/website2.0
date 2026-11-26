import { setRequestLocale } from "next-intl/server";
import { BlogArticlePage } from "@/components/web/pages/OtherPages";
import { getPost, posts } from "@/lib/data/blog";
import { pageMeta } from "@/lib/seo";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = pageMeta({
    title: post.seoTitle || `${post.title} · Movena`,
    description: post.seoDescription || post.description,
    path: `/blog/${post.slug}`,
    image: post.cover || undefined,
    type: "article",
  });
  return { ...meta, openGraph: { ...meta.openGraph, publishedTime: post.date } };
}

export default async function Page({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  return <BlogArticlePage slug={slug} />;
}
