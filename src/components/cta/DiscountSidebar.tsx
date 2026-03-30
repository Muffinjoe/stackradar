import type { AffiliateInfo } from "@/data/articles";

interface DiscountSidebarProps {
  affiliate: AffiliateInfo;
}

export default function DiscountSidebar({ affiliate }: DiscountSidebarProps) {
  return (
    <div className="rounded-xl border-2 border-blue-200 bg-gradient-to-b from-blue-50 to-white p-6 text-center">
      <div className="mb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 6h.008v.008H6V6z"
            />
          </svg>
          Exclusive Deal
        </span>
      </div>

      <p className="text-sm font-medium text-gray-700 mb-1">
        {affiliate.productName}
      </p>
      <p className="text-lg font-bold text-blue-800 mb-3">
        {affiliate.discount} Off
      </p>

      {/* Discount code box */}
      <div className="rounded-lg border-2 border-dashed border-blue-300 bg-white px-4 py-3 mb-4">
        <p className="text-xs text-gray-500 mb-1">Use code at checkout</p>
        <p className="text-xl font-bold font-mono tracking-widest text-blue-700">
          {affiliate.code}
        </p>
      </div>

      <a
        href={affiliate.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
      >
        Claim This Deal →
      </a>

      {affiliate.expiry && affiliate.expiry !== "Not specified" && (
        <p className="mt-3 text-xs text-gray-500">
          Expires: {affiliate.expiry}
        </p>
      )}

      <p className="mt-3 text-xs text-gray-400">
        Clicking this link supports StackRadar at no extra cost to you.
      </p>
    </div>
  );
}
