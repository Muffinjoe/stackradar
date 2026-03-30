import { getFeaturedArticles, getRecentArticles } from "@/data/articles";
import { categories } from "@/data/categories";
import FeaturedArticle from "@/components/articles/FeaturedArticle";
import ArticleCard from "@/components/articles/ArticleCard";
import EmailSignup from "@/components/cta/EmailSignup";
import CategoryBadge from "@/components/ui/CategoryBadge";
import Link from "next/link";

export default function HomePage() {
  const featured = getFeaturedArticles();
  const recent = getRecentArticles(6);
  const mainFeatured = featured[0];
  const nonFeatured = recent.filter((a) => a.id !== mainFeatured?.id).slice(0, 5);

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Featured
            </p>
          </div>
          {mainFeatured && <FeaturedArticle article={mainFeatured} />}
        </div>
      </section>

      {/* Latest Stories */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Latest Stories</h2>
            <Link
              href="/ai-tools"
              className="text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {nonFeatured.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-gray-50 border-y border-gray-100 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Stay ahead of the curve
          </h2>
          <p className="text-gray-600 mb-6">
            One email per week with the sharpest software finds, AI tool
            breakdowns, and opportunities worth knowing about.
          </p>
          <EmailSignup variant="inline" />
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Explore by Category
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="group rounded-lg border border-gray-200 p-5 hover:border-blue-200 hover:bg-blue-50/50 transition-all"
              >
                <div className="mb-2">
                  <CategoryBadge name={cat.name} color={cat.color} />
                </div>
                <p className="text-sm text-gray-600 group-hover:text-gray-700">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gray-900 text-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Find your next unfair advantage
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            StackRadar surfaces the tools, trends, and opportunities that give
            builders an edge. No noise. No fluff. Just signal.
          </p>
          <EmailSignup variant="inline" />
        </div>
      </section>
    </>
  );
}
