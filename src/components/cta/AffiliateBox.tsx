interface AffiliateBoxProps {
  productName: string;
  description: string;
  rating: number;
  buttonText: string;
  buttonUrl: string;
  features: string[];
  badge?: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${
            i < Math.floor(rating)
              ? 'fill-amber-400 text-amber-400'
              : i < rating
                ? 'fill-amber-400/50 text-amber-400'
                : 'fill-gray-200 text-gray-200'
          }`}
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      <span className="ml-1.5 text-sm font-medium text-gray-600">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export default function AffiliateBox({
  productName,
  description,
  rating,
  buttonText,
  buttonUrl,
  features,
  badge,
}: AffiliateBoxProps) {
  return (
    <div className="relative rounded-xl border border-gray-200 bg-white p-6">
      {badge && (
        <span className="absolute -top-3 left-4 rounded-full bg-blue-600 px-3 py-0.5 text-xs font-medium text-white">
          {badge}
        </span>
      )}

      <div className="flex flex-col gap-4">
        <div>
          <h4 className="text-lg font-semibold text-gray-900">{productName}</h4>
          <StarRating rating={rating} />
        </div>

        <p className="text-sm leading-relaxed text-gray-600">{description}</p>

        {features.length > 0 && (
          <ul className="space-y-1.5">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-gray-700"
              >
                <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <a
          href={buttonUrl}
          className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          {buttonText}
        </a>
      </div>
    </div>
  );
}
