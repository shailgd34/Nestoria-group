import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export const FIELD_CONTROL_BASE =
  'w-full rounded-none bg-background text-foreground placeholder:text-foreground-subtle border border-border transition-colors duration-[var(--token-duration-fast)] ease-[var(--token-ease-architectural)] hover:border-foreground/50 focus:outline-none focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary disabled:bg-background-alt disabled:text-foreground-subtle disabled:cursor-not-allowed';

export const FIELD_SIZE_CLASSES = {
  sm: 'h-9 px-3 text-[0.875rem]',
  md: 'h-11 px-4 text-[0.9375rem]',
  lg: 'h-13 px-4 text-[1rem]',
} as const;

/**
 * Shared accessible form field wrapper handling label association,
 * required indication, hint messaging, and WCAG error reporting.
 */
export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  disabled = false,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label
        htmlFor={id}
        className={cn(
          'text-[0.8125rem] font-medium tracking-[0.02em]',
          disabled ? 'text-foreground-subtle' : 'text-foreground'
        )}
      >
        {label}
        {required && (
          <span className="ml-1 text-primary" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[0.8125rem] text-danger font-normal">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-[0.8125rem] text-foreground-muted font-normal">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
