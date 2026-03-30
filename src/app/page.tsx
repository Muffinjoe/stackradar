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
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-blue-950 text-white py-20 sm:py-28">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-blue-600/5 blur-2xl" />
        </div>

        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-8">
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-xs font-medium text-blue-300 tracking-wide">
              Updated every week
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Find your next
            <span className="block bg-gradient-to-r from-blue-400 via-blue-300 to-indigo-400 bg-clip-text text-transparent">
              unfair advantage
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-400 leading-relaxed max-w-xl mx-auto">
            StackRadar surfaces the tools, trends, and opportunities that give
            builders an edge. No noise. No fluff. Just signal.
          </p>

          <div className="mt-10 max-w-md mx-auto">
            <EmailSignup variant="minimal" />
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Free forever
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              No spam
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Unsubscribe anytime
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
