import { categories, getCategoryBySlug } from "@/data/categories";
import { getArticlesByCategory } from "@/data/articles";
import ArticleCard from "@/components/articles/ArticleCard";
import EmailSignup from "@/components/cta/EmailSignup";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const articles = getArticlesByCategory(category);

  return (
    <>
      <section className="border-b border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${cat.color} mb-4`}
          >
            {cat.name}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {cat.name}
          </h1>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl">
            {cat.description}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {articles.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">
                No stories in this category yet. Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-gray-50 border-t border-gray-100 py-12">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Get {cat.name.toLowerCase()} updates
          </h2>
          <p className="text-gray-600 mb-6">
            Be the first to know when we publish new {cat.name.toLowerCase()}{" "}
            coverage.
          </p>
          <EmailSignup variant="inline" />
        </div>
      </section>
    </>
  );
}
