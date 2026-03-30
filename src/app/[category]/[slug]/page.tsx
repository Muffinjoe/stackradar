import { articles, getArticleBySlug } from "@/data/articles";
import { getCategoryBySlug } from "@/data/categories";
import ArticleBody from "@/components/articles/ArticleBody";
import Sidebar from "@/components/layout/Sidebar";
import EmailSignup from "@/components/cta/EmailSignup";
import CategoryBadge from "@/components/ui/CategoryBadge";
import ArticleCard from "@/components/articles/ArticleCard";
import { formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export function generateStaticParams() {
  return articles.map((a) => ({
    category: a.category,
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const cat = getCategoryBySlug(article.category);
  const related = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <>
      {/* Article Header */}
      <header className="border-b border-gray-100">
        <div className="mx-auto max-w-4xl px-4 pt-8 pb-8 sm:px-6">
          <div className="mb-4">
            <Link
              href={`/${article.category}`}
              className="inline-block"
            >
              {cat && (
                <CategoryBadge name={cat.name} color={cat.color} />
              )}
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl leading-tight">
            {article.title}
          </h1>
          {article.subtitle && (
            <p className="mt-4 text-xl text-gray-600 leading-relaxed">
              {article.subtitle}
            </p>
          )}
          <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
            <span className="font-medium text-gray-900">
              {article.author}
            </span>
            <span>·</span>
            <time>{formatDate(article.date)}</time>
            <span>·</span>
            <span>{article.readTime} min read</span>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="aspect-video w-full rounded-lg img-placeholder mt-8">
          <span className="text-gray-400">Article hero image</span>
        </div>
      </div>

      {/* Article Body + Sidebar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Main Content */}
          <article className="lg:col-span-2 prose-article">
            <ArticleBody body={article.body} />
          </article>

          {/* Sidebar - Desktop only */}
          <aside className="hidden lg:block">
            <Sidebar />
          </aside>
        </div>
      </div>

      {/* Below Article Email Signup */}
      <section className="bg-gray-50 border-t border-gray-100 py-12">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <EmailSignup
            variant="card"
            heading="Enjoyed this? Get more like it."
            description="Weekly picks of the best tools, trends, and opportunities — straight to your inbox."
          />
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Related Stories
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
