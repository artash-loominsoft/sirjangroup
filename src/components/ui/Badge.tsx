'use client';

import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'info' | 'warning';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variantClasses = {
    default: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    success: 'bg-green-500/20 text-green-300 border-green-500/30',
    info: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    warning: 'bg-amber-500/20 text-amber-300 border-amber-500/30'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-accent border ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
}

