interface PrimaryCTAProps {
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  variant?: 'default' | 'highlight';
}

export default function PrimaryCTA({
  title,
  description,
  buttonText,
  buttonUrl,
  variant = 'default',
}: PrimaryCTAProps) {
  const isHighlight = variant === 'highlight';

  return (
    <div
      className={`rounded-xl border p-8 ${
        isHighlight
          ? 'border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50'
          : 'border-gray-200 bg-blue-50/50'
      }`}
    >
      <h3 className="text-xl font-semibold tracking-tight text-gray-900">
        {title}
      </h3>
      <p className="mt-2 text-base leading-relaxed text-gray-600">
        {description}
      </p>
      <a
        href={buttonUrl}
        className={`mt-5 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
          isHighlight
            ? 'bg-blue-700 text-white hover:bg-blue-800'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {buttonText}
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" /></svg>
      </a>
    </div>
  );
}
