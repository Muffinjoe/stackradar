import Link from 'next/link';

interface CategoryBadgeProps {
  name: string;
  color: string;
  slug?: string;
  linked?: boolean;
}

export default function CategoryBadge({
  name,
  color,
  slug,
  linked = false,
}: CategoryBadgeProps) {
  const badge = (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase ${color}`}
    >
      {name}
    </span>
  );

  if (linked && slug) {
    return (
      <Link href={`/${slug}`} className="hover:opacity-80 transition-opacity">
        {badge}
      </Link>
    );
  }

  return badge;
}
