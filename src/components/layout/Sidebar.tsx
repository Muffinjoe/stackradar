import Link from 'next/link';

const trendingTools = [
  {
    name: 'Cursor',
    description: 'AI-powered code editor gaining massive traction with developers.',
    href: '/reviews/cursor',
  },
  {
    name: 'Linear',
    description: 'Streamlined project management built for modern dev teams.',
    href: '/reviews/linear',
  },
  {
    name: 'Resend',
    description: 'Developer-first email API with a clean DX and fast delivery.',
    href: '/reviews/resend',
  },
  {
    name: 'Dify',
    description: 'Open-source LLM app development platform for AI workflows.',
    href: '/reviews/dify',
  },
];

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className = '' }: SidebarProps) {
  return (
    <aside className={`space-y-8 ${className}`}>
      {/* Trending Tools */}
      <div className="sticky top-24">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-5">
            Trending Tools
          </h3>
          <ul className="space-y-5">
            {trendingTools.map((tool) => (
              <li key={tool.name}>
                <Link href={tool.href} className="group block">
                  <span className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {tool.name}
                  </span>
                  <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                    {tool.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-6">
          <h3 className="text-base font-semibold text-gray-900">
            Get the weekly briefing
          </h3>
          <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
            The best tools, trends, and insights — delivered every Tuesday.
          </p>
          <form className="mt-4 space-y-3" action="#subscribe">
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-3 text-xs text-gray-500">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </aside>
  );
}
