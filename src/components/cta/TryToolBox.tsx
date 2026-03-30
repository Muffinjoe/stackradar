interface TryToolBoxProps {
  toolName: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  icon?: string;
}

export default function TryToolBox({
  toolName,
  description,
  buttonText,
  buttonUrl,
  icon,
}: TryToolBoxProps) {
  return (
    <div className="flex items-start gap-4 rounded-lg border border-gray-200 border-l-blue-500 border-l-[3px] bg-white px-5 py-4">
      {icon && <span className="mt-0.5 text-xl leading-none">{icon}</span>}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-gray-900">{toolName}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-gray-600">
          {description}
        </p>
      </div>
      <a
        href={buttonUrl}
        className="flex-shrink-0 self-center rounded-md bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700"
      >
        {buttonText}
      </a>
    </div>
  );
}
