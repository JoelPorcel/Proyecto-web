import React from 'react';
import { cn } from '../../utils/cn';

const Button = React.forwardRef(({ 
  className, 
  variant = "default", 
  size = "default", 
  children, 
  ...props 
}, ref) => {
  const variants = {
    default: "bg-slate-900 text-white hover:bg-slate-800 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200",
    destructive: "bg-red-600 text-white hover:bg-red-700 shadow-md hover:shadow-lg transition-all duration-200",
    outline: "border-2 border-slate-300 text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-400 shadow-sm hover:shadow-md transition-all duration-200",
    secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200 shadow-sm transition-all duration-200",
    ghost: "hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors duration-200",
    link: "text-slate-700 underline-offset-4 hover:underline hover:text-slate-900"
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 px-3",
    lg: "h-12 px-8 text-base",
    icon: "h-10 w-10"
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";

export { Button };
