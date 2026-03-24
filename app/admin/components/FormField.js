'use client';

export default function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  options = [],
  placeholder = '',
  required = false,
}) {
  const id = `field-${name}`;

  const baseInputClasses =
    'w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500';

  const renderInput = () => {
    switch (type) {
      case 'textarea':
        return (
          <textarea
            id={id}
            name={name}
            value={value ?? ''}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            rows={4}
            className={`${baseInputClasses} resize-y`}
          />
        );

      case 'select':
        return (
          <select
            id={id}
            name={name}
            value={value ?? ''}
            onChange={onChange}
            required={required}
            className={baseInputClasses}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => {
              const optValue = typeof opt === 'object' ? opt.value : opt;
              const optLabel = typeof opt === 'object' ? opt.label : opt;
              return (
                <option key={optValue} value={optValue}>
                  {optLabel}
                </option>
              );
            })}
          </select>
        );

      case 'checkbox':
        return (
          <div className="flex items-center gap-2">
            <input
              id={id}
              type="checkbox"
              name={name}
              checked={!!value}
              onChange={onChange}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            {label && (
              <label htmlFor={id} className="text-sm text-gray-700">
                {label}
              </label>
            )}
          </div>
        );

      default:
        return (
          <input
            id={id}
            type={type}
            name={name}
            value={value ?? ''}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={baseInputClasses}
          />
        );
    }
  };

  // Checkbox renders its own label inline, so skip the outer label
  if (type === 'checkbox') {
    return <div className="mb-4">{renderInput()}</div>;
  }

  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-0.5 text-red-500">*</span>}
        </label>
      )}
      {renderInput()}
    </div>
  );
}
