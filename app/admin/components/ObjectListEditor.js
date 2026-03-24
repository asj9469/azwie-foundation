'use client'

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export default function ObjectListEditor({ label, items = [], onChange, fields }) {
  // Auto-detect field keys from first item, excluding 'id'
  const fieldKeys = fields || (items.length > 0
    ? Object.keys(items[0]).filter((k) => k !== 'id')
    : [])

  function handleFieldChange(index, key, value) {
    const next = items.map((item, i) =>
      i === index ? { ...item, [key]: value } : item
    )
    onChange(next)
  }

  function addItem() {
    const newItem = { id: generateId() }
    fieldKeys.forEach((k) => (newItem[k] = ''))
    onChange([...items, newItem])
  }

  function removeItem(index) {
    onChange(items.filter((_, i) => i !== index))
  }

  function formatLabel(key) {
    return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  }

  return (
    <div className="mb-4">
      {label && (
        <label className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      )}
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={item.id || index} className="relative border border-gray-200 rounded-lg p-3 bg-gray-50">
            <button
              type="button"
              onClick={() => removeItem(index)}
              className="absolute top-2 right-2 text-red-400 hover:text-red-600 text-lg leading-none"
              title="Remove"
            >
              &times;
            </button>
            <div className="space-y-2 pr-6">
              {fieldKeys.map((key) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-gray-500 mb-0.5">
                    {formatLabel(key)}
                  </label>
                  <input
                    type="text"
                    value={item[key] ?? ''}
                    onChange={(e) => handleFieldChange(index, key, e.target.value)}
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={addItem}
        className="mt-2 text-sm text-blue-600 hover:text-blue-800"
      >
        + Add item
      </button>
      {fieldKeys.length === 0 && items.length === 0 && (
        <p className="text-xs text-gray-400 mt-1">No items yet. Add one to get started.</p>
      )}
    </div>
  )
}
