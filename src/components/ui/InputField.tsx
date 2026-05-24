import type { InputHTMLAttributes, SelectHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  prefix?: string
  suffix?: string
}

export function InputField({ label, hint, prefix, suffix, className, ...props }: InputFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-navy-700">{label}</label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400 text-sm">{prefix}</span>
        )}
        <input
          className={cn(
            'w-full rounded-xl border border-navy-200 bg-white px-3 py-2.5 text-navy-900',
            'focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 transition-colors',
            prefix && 'pl-7',
            suffix && 'pr-12',
            className,
          )}
          {...props}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 text-sm">{suffix}</span>
        )}
      </div>
      {hint && <p className="text-xs text-navy-400">{hint}</p>}
    </div>
  )
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: { value: string | number; label: string }[]
}

export function SelectField({ label, options, className, ...props }: SelectFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-navy-700">{label}</label>
      <select
        className={cn(
          'w-full rounded-xl border border-navy-200 bg-white px-3 py-2.5 text-navy-900',
          'focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 transition-colors',
          className,
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}

interface CardProps {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('rounded-2xl bg-white border border-navy-100 card-shadow p-6', className)}>
      {children}
    </div>
  )
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  const variants = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-sm',
    secondary: 'bg-accent-green text-white hover:bg-emerald-600 shadow-sm',
    outline: 'border border-navy-200 text-navy-700 hover:bg-navy-50',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  }
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function Disclaimer() {
  return (
    <p className="text-xs text-navy-400 leading-relaxed">
      This calculator provides estimates for educational purposes only. Actual mortgage payments may vary
      based on lender terms, taxes, insurance, credit profile, loan type, and other factors.
    </p>
  )
}
