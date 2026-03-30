'use client';

import { useState } from 'react';
const ArrowIcon = () => (
  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
  </svg>
);

interface EmailSignupProps {
  variant?: 'inline' | 'card' | 'minimal';
  heading?: string;
  description?: string;
}

export default function EmailSignup({
  variant = 'card',
  heading = 'Get the smartest tools in your inbox',
  description = 'One email per week. The best software finds, no fluff.',
}: EmailSignupProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    console.log('Email signup:', email);
    setSubmitted(true);
    setEmail('');
  }

  if (submitted) {
    return (
      <div
        className={`text-center ${
          variant === 'card'
            ? 'rounded-xl border border-gray-200 bg-gray-50 p-8'
            : variant === 'inline'
              ? 'rounded-lg bg-gray-50 p-5'
              : 'py-2'
        }`}
      >
        <p className="text-sm font-medium text-gray-900">
          You&apos;re in. Watch your inbox.
        </p>
      </div>
    );
  }

  if (variant === 'minimal') {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          required
          className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Subscribe
          <ArrowIcon />
        </button>
      </form>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
        <p className="text-sm font-semibold text-gray-900">{heading}</p>
        {description && (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        )}
        <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            required
            className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Subscribe
            <ArrowIcon />
          </button>
        </form>
      </div>
    );
  }

  // card variant
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
      <h3 className="text-lg font-semibold tracking-tight text-gray-900">
        {heading}
      </h3>
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-gray-500">
          {description}
        </p>
      )}
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-5 flex max-w-sm flex-col gap-3 sm:flex-row"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          required
          className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Subscribe
          <ArrowIcon />
        </button>
      </form>
      <p className="mt-3 text-xs text-gray-400">No spam. Unsubscribe anytime.</p>
    </div>
  );
}
