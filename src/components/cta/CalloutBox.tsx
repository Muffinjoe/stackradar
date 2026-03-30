import { ReactNode } from 'react';

interface CalloutBoxProps {
  type: 'info' | 'tip' | 'warning' | 'quote';
  children: ReactNode;
  title?: string;
}

const styles = {
  info: {
    border: 'border-l-blue-500',
    bg: 'bg-blue-50/50',
    title: 'text-blue-900',
    text: 'text-blue-900/80',
  },
  tip: {
    border: 'border-l-green-500',
    bg: 'bg-green-50/50',
    title: 'text-green-900',
    text: 'text-green-900/80',
  },
  warning: {
    border: 'border-l-amber-500',
    bg: 'bg-amber-50/50',
    title: 'text-amber-900',
    text: 'text-amber-900/80',
  },
  quote: {
    border: 'border-l-gray-400',
    bg: 'bg-gray-50',
    title: 'text-gray-700',
    text: 'text-gray-600 italic',
  },
};

export default function CalloutBox({ type, children, title }: CalloutBoxProps) {
  const s = styles[type];

  return (
    <div
      className={`rounded-r-lg border-l-[3px] ${s.border} ${s.bg} px-5 py-4`}
    >
      {title && (
        <p className={`mb-1.5 text-sm font-semibold ${s.title}`}>{title}</p>
      )}
      <div className={`text-sm leading-relaxed ${s.text}`}>{children}</div>
    </div>
  );
}
