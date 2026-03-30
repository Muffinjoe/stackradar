import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import { getCategoryBySlug } from '@/data/categories';
import CategoryBadge from '@/components/ui/CategoryBadge';
import type { Article } from '@/data/articles';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const cat = getCategoryBySlug(article.category);
  const href = `/${article.category}/${article.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow duration-200 hover:shadow-lg hover:shadow-gray-200/60">
      <Link href={href} className="block">
        {article.heroImage && article.heroImage.startsWith('/images/') ? (
          <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
            <Image
              src={article.heroImage}
              alt={article.title}
              fill
              className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="aspect-video w-full bg-gray-100 img-placeholder">
            <span className="text-gray-400 text-xs">Image</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {cat && (
          <div className="mb-3">
            <CategoryBadge
              name={cat.name}
              color={cat.color}
              slug={cat.slug}
              linked
            />
          </div>
        )}

        <Link href={href} className="group/title">
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-gray-900 group-hover/title:text-blue-600 transition-colors">
            {article.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm leading-relaxed text-gray-600 line-clamp-2">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-gray-500">
          <span className="font-medium text-gray-700">{article.author}</span>
          <span aria-hidden>&middot;</span>
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden>&middot;</span>
          <span>{article.readTime}</span>
        </div>
      </div>
    </article>
  );
}
