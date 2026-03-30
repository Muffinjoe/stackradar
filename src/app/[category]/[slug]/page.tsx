import { articles, getArticleBySlug } from "@/data/articles";
import { getCategoryBySlug } from "@/data/categories";
import ArticleBody from "@/components/articles/ArticleBody";
import Sidebar from "@/components/layout/Sidebar";
import EmailSignup from "@/components/cta/EmailSignup";
import CategoryBadge from "@/components/ui/CategoryBadge";
import ArticleCard from "@/components/articles/ArticleCard";
import DiscountSidebar from "@/components/cta/DiscountSidebar";
import { formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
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
            <Link href={`/${article.category}`} className="inline-block">
              {cat && <CategoryBadge name={cat.name} color={cat.color} />}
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
            <span className="font-medium text-gray-900">{article.author}</span>
            <span>·</span>
            <time>{formatDate(article.date)}</time>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {article.heroImage && article.heroImage.startsWith("/images/") ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg mt-8">
            <Image
              src={article.heroImage}
              alt={article.title}
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        ) : (
          <div className="aspect-video w-full rounded-lg img-placeholder mt-8">
            <span className="text-gray-400">Article hero image</span>
          </div>
        )}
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
            <div className="sticky top-24 space-y-6">
              {article.affiliate && (
                <DiscountSidebar affiliate={article.affiliate} />
              )}
              <Sidebar />
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile Discount Banner */}
      {article.affiliate && (
        <section className="lg:hidden bg-blue-50 border-y border-blue-100 py-6">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <p className="text-sm font-semibold text-blue-900 mb-1">
              Exclusive Discount
            </p>
            <p className="text-2xl font-bold text-blue-700 font-mono tracking-wider mb-2">
              {article.affiliate.code}
            </p>
            <p className="text-sm text-blue-800 mb-3">
              {article.affiliate.discount} off {article.affiliate.productName}
            </p>
            <a
              href={article.affiliate.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Claim Discount
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </div>
        </section>
      )}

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
