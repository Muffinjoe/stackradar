import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import { getCategoryBySlug } from '@/data/categories';
import CategoryBadge from '@/components/ui/CategoryBadge';
import type { Article } from '@/data/articles';

interface FeaturedArticleProps {
  article: Article;
}

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  const cat = getCategoryBySlug(article.category);
  const href = `/${article.category}/${article.slug}`;

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow duration-200 hover:shadow-xl hover:shadow-gray-200/60">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <Link href={href} className="block">
          {article.heroImage && article.heroImage.startsWith('/images/') ? (
            <div className="relative aspect-video lg:aspect-auto lg:h-full min-h-[280px] w-full overflow-hidden bg-gray-100">
              <Image
                src={article.heroImage}
                alt={article.title}
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          ) : (
            <div className="aspect-video lg:aspect-auto lg:h-full min-h-[280px] w-full bg-gray-100 img-placeholder">
              <span className="text-gray-400">Featured image</span>
            </div>
          )}
        </Link>

        <div className="flex flex-col justify-center p-8 lg:p-12">
          {cat && (
            <div className="mb-4">
              <CategoryBadge
                name={cat.name}
                color={cat.color}
                slug={cat.slug}
                linked
              />
            </div>
          )}

          <Link href={href}>
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl lg:text-4xl group-hover:text-blue-600 transition-colors">
              {article.title}
            </h2>
          </Link>

          <p className="mt-4 text-base leading-relaxed text-gray-600 lg:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-6 flex items-center gap-3 text-sm text-gray-500">
            <span className="font-medium text-gray-800">{article.author}</span>
            <span aria-hidden>&middot;</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden>&middot;</span>
            <span>{article.readTime}</span>
          </div>

          <div className="mt-6">
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              Read more
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
