import React from 'react';

export function Logo() {
  return (
    <span dir="ltr" className="stage-font inline-flex items-center gap-2">
      <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#4338ca"/><path d="M11 21l6.5 6.5L30 13" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="text-2xl font-black tracking-tight leading-none">
        <span className="text-slate-900">Lino</span>
        <span className="text-indigo-700">vote</span>
      </span>
    </span>
  );
}
