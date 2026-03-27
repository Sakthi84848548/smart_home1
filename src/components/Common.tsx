import React from 'react';
import { cn } from '../lib/utils';

interface PulseRingProps {
  className?: string;
  color?: string;
  size?: number;
}

export const PulseRing: React.FC<PulseRingProps> = ({ 
  className, 
  color = 'var(--color-accent-cyan)', 
  size = 24 
}) => {
  return (
    <div 
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size, color }}
    >
      <div className="pulse-ring" style={{ animationDelay: '0s' }} />
      <div className="pulse-ring" style={{ animationDelay: '0.5s' }} />
      <div className="pulse-ring" style={{ animationDelay: '1s' }} />
      <div className="w-2 h-2 rounded-full bg-current glow-cyan" />
    </div>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  glowColor?: 'cyan' | 'red' | 'green' | 'purple' | 'amber';
}

export const Card: React.FC<CardProps> = ({ children, className, glow, glowColor = 'cyan' }) => {
  const glowClasses = {
    cyan: 'glow-cyan border-accent-cyan/30',
    red: 'glow-red border-accent-red/30',
    green: 'glow-green border-accent-green/30',
    purple: 'shadow-[0_0_20px_0px_rgba(157,111,255,0.3)] border-accent-purple/30',
    amber: 'shadow-[0_0_20px_0px_rgba(255,179,0,0.3)] border-accent-amber/30',
  };

  return (
    <div className={cn(
      "glass rounded-xl p-4 transition-all duration-300",
      glow ? glowClasses[glowColor] : "hover:border-accent-cyan/20",
      className
    )}>
      {children}
    </div>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  glow,
  className,
  ...props 
}) => {
  const variants = {
    primary: 'bg-accent-cyan text-bg hover:bg-accent-cyan/90',
    secondary: 'bg-surface-2 text-text-primary hover:bg-surface-2/80 border border-border',
    danger: 'bg-accent-red text-text-primary hover:bg-accent-red/90',
    ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface/40',
    outline: 'bg-transparent border border-accent-cyan text-accent-cyan hover:bg-accent-cyan/10',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button 
      className={cn(
        "rounded-lg font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2",
        variants[variant],
        sizes[size],
        glow && variant === 'primary' && "glow-cyan",
        glow && variant === 'danger' && "glow-red",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export const Toggle: React.FC<ToggleProps> = ({ checked, onChange, label, disabled }) => {
  return (
    <label className={cn("flex items-center gap-3 cursor-pointer group", disabled && "opacity-50 cursor-not-allowed")}>
      {label && <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{label}</span>}
      <div className="relative">
        <input 
          type="checkbox" 
          className="sr-only" 
          checked={checked} 
          onChange={(e) => !disabled && onChange(e.target.checked)}
        />
        <div className={cn(
          "w-10 h-5 rounded-full transition-colors duration-300",
          checked ? "bg-accent-cyan glow-cyan" : "bg-surface-2 border border-border"
        )} />
        <div className={cn(
          "absolute top-1 left-1 w-3 h-3 rounded-full bg-text-primary transition-transform duration-300",
          checked ? "translate-x-5" : "translate-x-0"
        )} />
      </div>
    </label>
  );
};
