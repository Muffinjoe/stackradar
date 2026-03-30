interface Tool {
  name: string;
  description: string;
  url: string;
  category: string;
}

interface RelatedToolsProps {
  tools: Tool[];
}

export default function RelatedTools({ tools }: RelatedToolsProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {tools.map((tool) => (
        <a
          key={tool.name}
          href={tool.url}
          className="group rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-gray-300 hover:bg-gray-50"
        >
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600">
              {tool.name}
            </h4>
            <span className="flex-shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
              {tool.category}
            </span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-gray-500">
            {tool.description}
          </p>
          <span className="mt-2 inline-block text-xs font-medium text-blue-600">
            Learn more &rarr;
          </span>
        </a>
      ))}
    </div>
  );
}
