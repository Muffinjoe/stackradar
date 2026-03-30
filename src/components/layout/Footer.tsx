import Link from 'next/link';

const categories = [
  { label: 'AI Tools', href: '/ai-tools' },
  { label: 'Productivity', href: '/productivity' },
  { label: 'Marketing', href: '/marketing-tools' },
  { label: 'Trends', href: '/trend-intelligence' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Comparisons', href: '/comparisons' },
];

const company = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
];

const follow = [
  { label: 'Twitter', href: 'https://twitter.com/stackradar' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/stackradar' },
  { label: 'Newsletter', href: '#subscribe' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-xl font-bold tracking-tight text-white">
                Stack<span className="text-blue-400">Radar</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-400 max-w-xs">
              Software intelligence for builders. We cover the tools, trends, and
              opportunities shaping modern software.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5">
              {categories.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Follow
            </h3>
            <ul className="space-y-2.5">
              {follow.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                    {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-14 pt-8 border-t border-gray-800">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} StackRadar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
