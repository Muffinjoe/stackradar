interface ComparisonTableProps {
  headers: string[];
  rows: string[][];
  highlightColumn?: number;
}

export default function ComparisonTable({
  headers,
  rows,
  highlightColumn,
}: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full min-w-[480px] text-sm">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            {headers.map((header, i) => (
              <th
                key={i}
                className={`px-4 py-3 text-left font-semibold text-gray-900 ${
                  highlightColumn === i ? 'bg-blue-50 text-blue-900' : ''
                }`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-4 py-3 text-gray-700 ${
                    highlightColumn === cellIndex
                      ? 'bg-blue-50/60 font-medium text-blue-900'
                      : ''
                  } ${cellIndex === 0 ? 'font-medium text-gray-900' : ''}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
