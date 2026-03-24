'use client';

import { useState, useCallback, useEffect, useRef } from 'react';

export default function Toast({ message, type = 'success', visible = false }) {
  if (!visible || !message) return null;

  const bgClass = type === 'error'
    ? 'bg-red-600'
    : 'bg-green-600';

  const iconPath = type === 'error'
    ? 'M6 18L18 6M6 6l12 12'               // X icon
    : 'M5 13l4 4L19 7';                     // Checkmark icon

  return (
    <div
      role="alert"
      className={`fixed bottom-6 right-6 z-[100] flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 ${bgClass} ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`}
    >
      <svg
        className="h-4 w-4 flex-shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2.5}
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d={iconPath} />
      </svg>
      {message}
    </div>
  );
}

export function useToast() {
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false });
  const timerRef = useRef(null);

  const showToast = useCallback((message, type = 'success') => {
    // Clear any existing timer so rapid calls reset the countdown
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setToast({ message, type, visible: true });

    timerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
      timerRef.current = null;
    }, 3000);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { toast, showToast };
}
