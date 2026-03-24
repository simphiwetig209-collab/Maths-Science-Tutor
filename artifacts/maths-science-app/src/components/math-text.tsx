import React from 'react';

interface MathTextProps {
  children: string;
  className?: string;
  block?: boolean;
}

export function MathText({ children, className = '', block = false }: MathTextProps) {
  const content = (
    <span className={`font-mono text-sm ${className}`}>
      {children}
    </span>
  );

  if (block) {
    return (
      <div className="overflow-x-auto py-3 my-2 flex justify-center text-base bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 font-mono">
        {children}
      </div>
    );
  }

  return content;
}
