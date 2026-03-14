export default function LeafDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 py-8 ${className}`}>
      <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-sage-400/40" />
      <svg viewBox="0 0 24 24" className="w-6 h-6 text-sage-400" fill="currentColor">
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.71c.84.36 1.74.56 2.67.56C13.45 19.85 17 16.3 17 12V8zm-5 9.85c-.74 0-1.45-.14-2.11-.41L12 12.18l2.11 5.26c-.66.27-1.37.41-2.11.41z"/>
      </svg>
      <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-sage-400/40" />
    </div>
  );
}
