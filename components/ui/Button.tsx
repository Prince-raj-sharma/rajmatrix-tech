import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-semibold transition-all rounded-lg disabled:opacity-50';
  
  const variants = {
    primary: 'bg-[#0A2540] hover:bg-[#1E3A5F] text-white',
    accent: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white',
    outline: 'border border-slate-300 hover:bg-slate-50 text-slate-900',
    ghost: 'hover:bg-slate-100 text-slate-700',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-3 text-base',
  };

  return (
    <button 
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
}
