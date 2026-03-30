export interface Category {
  name: string;
  slug: string;
  description: string;
  color: string; // tailwind color class for badges
}

export const categories: Category[] = [
  { name: 'AI Tools', slug: 'ai-tools', description: 'The latest AI-powered tools for business, marketing, and productivity', color: 'bg-violet-100 text-violet-800' },
  { name: 'Productivity', slug: 'productivity', description: 'Tools and systems that help you work smarter and save time', color: 'bg-blue-100 text-blue-800' },
  { name: 'Marketing Tools', slug: 'marketing-tools', description: 'Software and platforms for modern marketers', color: 'bg-emerald-100 text-emerald-800' },
  { name: 'Trend Intelligence', slug: 'trend-intelligence', description: 'Tools that help you spot opportunities and trends early', color: 'bg-amber-100 text-amber-800' },
  { name: 'Business Software', slug: 'business-software', description: 'Essential software for running and growing a business', color: 'bg-rose-100 text-rose-800' },
  { name: 'Comparisons', slug: 'comparisons', description: 'Head-to-head comparisons of popular tools and platforms', color: 'bg-cyan-100 text-cyan-800' },
  { name: 'Side Hustle Tools', slug: 'side-hustle-tools', description: 'Software and resources for building income streams', color: 'bg-orange-100 text-orange-800' },
  { name: 'Reviews', slug: 'reviews', description: 'In-depth reviews of software and business tools', color: 'bg-indigo-100 text-indigo-800' },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}
