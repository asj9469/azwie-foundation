'use client'

export default function StringListEditor({ label, items = [], onChange }) {
  function handleItemChange(index, value) {
    const next = [...items]
    next[index] = value
    onChange(next)
  }

  function addItem() {
    onChange([...items, ''])
  }

  function removeItem(index) {
    onChange(items.filter((_, i) => i !== index))
  }

  function moveItem(index, direction) {
    const next = [...items]
    const target = index + direction
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }

  return (
    <div className="mb-4">
      {label && (
        <label className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      )}
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex gap-2 items-start">
            <div className="flex flex-col gap-0.5 pt-2">
              <button
                type="button"
                onClick={() => moveItem(index, -1)}
                disabled={index === 0}
                className="text-gray-400 hover:text-gray-600 disabled:opacity-30 text-xs leading-none"
                title="Move up"
              >
                &#9650;
              </button>
              <button
                type="button"
                onClick={() => moveItem(index, 1)}
                disabled={index === items.length - 1}
                className="text-gray-400 hover:text-gray-600 disabled:opacity-30 text-xs leading-none"
                title="Move down"
              >
                &#9660;
              </button>
            </div>
            <textarea
              value={item}
              onChange={(e) => handleItemChange(index, e.target.value)}
              rows={3}
              className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y"
            />
            <button
              type="button"
              onClick={() => removeItem(index)}
              className="mt-2 text-red-400 hover:text-red-600 text-lg leading-none"
              title="Remove"
            >
              &times;
            </button>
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
    </div>
  )
}
