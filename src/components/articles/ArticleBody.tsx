import { ContentSection } from '@/data/articles';
import CalloutBox from '@/components/cta/CalloutBox';
import ComparisonTable from '@/components/cta/ComparisonTable';
import PrimaryCTA from '@/components/cta/PrimaryCTA';

interface ArticleBodyProps {
  body: ContentSection[];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function ArticleBody({ body }: ArticleBodyProps) {
  return (
    <div className="mx-auto max-w-none space-y-8">
      {body.map((section, index) => {
        switch (section.type) {
          case 'text':
            return (
              <div
                key={index}
                className="text-base leading-[1.8] text-gray-700 [&>p]:mb-4 [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-4 [&>li]:mb-1 [&>a]:text-blue-600 [&>a]:underline [&>a]:underline-offset-2 hover:[&>a]:text-blue-800 [&>strong]:font-semibold [&>strong]:text-gray-900"
                dangerouslySetInnerHTML={{ __html: section.content || '' }}
              />
            );

          case 'heading': {
            const text = section.content || '';
            const id = slugify(text);
            return (
              <h2
                key={index}
                id={id}
                className="scroll-mt-24 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
              >
                <a href={`#${id}`} className="hover:text-blue-600 transition-colors">
                  {text}
                </a>
              </h2>
            );
          }

          case 'image':
            return (
              <figure key={index} className="my-2">
                <div className="aspect-video w-full rounded-xl bg-gray-100 img-placeholder">
                  <span className="text-gray-400 text-sm">{section.alt || 'Image'}</span>
                </div>
                {section.caption && (
                  <figcaption className="mt-3 text-center text-sm text-gray-500">
                    {section.caption}
                  </figcaption>
                )}
              </figure>
            );

          case 'callout':
            return (
              <CalloutBox
                key={index}
                type={section.style || 'info'}
                title={undefined}
              >
                <div dangerouslySetInnerHTML={{ __html: section.content || '' }} />
              </CalloutBox>
            );

          case 'comparison':
            return (
              <ComparisonTable
                key={index}
                headers={section.columns || []}
                rows={section.rows || []}
              />
            );

          case 'cta':
            return (
              <PrimaryCTA
                key={index}
                title={section.buttonText || 'Learn More'}
                description={section.content || ''}
                buttonText={section.buttonText || 'Learn More'}
                buttonUrl={section.buttonUrl || '#'}
              />
            );

          case 'youtube':
            return (
              <div key={index} className="my-2">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-900">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3 text-gray-400">
                      <svg
                        className="h-16 w-16"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      <span className="text-sm">YouTube Video</span>
                    </div>
                  </div>
                </div>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
