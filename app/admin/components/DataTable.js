'use client';

import { useState, useMemo, useRef } from 'react';

export default function DataTable({ columns = [], data = [], onEdit, onDelete, sortable = false, onReorder }) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const dragSrc = useRef(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  const handleSort = (key) => {
    if (!sortable) return;
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const sortedData = useMemo(() => {
    if (!sortable || !sortKey) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortKey] ?? '';
      const bVal = b[sortKey] ?? '';
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }
      const comparison = String(aVal).localeCompare(String(bVal));
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [data, sortKey, sortDirection, sortable]);

  function handleDrop(e, destIndex) {
    e.preventDefault();
    setDragOverIndex(null);
    const srcIndex = dragSrc.current;
    if (srcIndex === null || srcIndex === destIndex) { dragSrc.current = null; return; }
    const newItems = [...data];
    const [moved] = newItems.splice(srcIndex, 1);
    newItems.splice(destIndex, 0, moved);
    onReorder(newItems);
    dragSrc.current = null;
  }

  if (!columns.length) return null;

  const displayData = onReorder ? data : sortedData;

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {onReorder && (
              <th className="w-10 px-2 py-3" />
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => !onReorder && handleSort(col.key)}
                className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 ${
                  sortable && !onReorder ? 'cursor-pointer select-none hover:bg-gray-100' : ''
                }`}
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {sortable && !onReorder && sortKey === col.key && (
                    <span className="text-gray-400">
                      {sortDirection === 'asc' ? '\u25B2' : '\u25BC'}
                    </span>
                  )}
                </span>
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-600">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {displayData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (onEdit || onDelete ? 1 : 0) + (onReorder ? 1 : 0)}
                className="px-4 py-12 text-center text-sm text-gray-400"
              >
                No data available.
              </td>
            </tr>
          ) : (
            displayData.map((row, rowIndex) => (
              <tr
                key={row.id ?? rowIndex}
                className={`transition-colors hover:bg-gray-50 ${
                  onReorder ? 'cursor-grab active:cursor-grabbing' : ''
                } ${dragOverIndex === rowIndex ? 'bg-green-50 border-t-2 border-green-400' : ''}`}
                draggable={!!onReorder}
                onDragStart={() => { dragSrc.current = rowIndex; }}
                onDragOver={(e) => { if (onReorder) { e.preventDefault(); setDragOverIndex(rowIndex); } }}
                onDragLeave={() => setDragOverIndex(null)}
                onDrop={(e) => onReorder && handleDrop(e, rowIndex)}
                onDragEnd={() => { dragSrc.current = null; setDragOverIndex(null); }}
              >
                {onReorder && (
                  <td className="w-10 px-2 py-3 text-center text-gray-400 select-none">⠿</td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {(onEdit || onDelete) && (
                  <td className="whitespace-nowrap px-4 py-3 text-right text-sm">
                    <div className="inline-flex gap-2">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="rounded bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100"
                        >
                          Edit
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(row)}
                          className="rounded bg-red-50 px-3 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-100"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
