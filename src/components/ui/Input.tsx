'use client';

import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { FIELD_CONTROL_BASE, FIELD_SIZE_CLASSES, FormField } from './FormField';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  size?: 'sm' | 'md' | 'lg';
  hint?: string;
  error?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  containerClassName?: string;
}

/**
 * Accessible text input bound to Nestoria border and focus tokens.
 */
export function Input({
  id,
  label,
  size = 'md',
  hint,
  error,
  required = false,
  disabled = false,
  leadingIcon,
  trailingIcon,
  containerClassName,
  className,
  ...props
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : hint
      ? `${fieldId}-hint`
      : undefined;

  return (
    <FormField
      id={fieldId}
      label={label}
      required={required}
      hint={hint}
      error={error}
      disabled={disabled}
      className={containerClassName}
    >
      <div className="relative flex items-center">
        {leadingIcon && (
          <span
            className="pointer-events-none absolute left-3.5 inline-flex text-foreground-subtle"
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}
        <input
          id={fieldId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            FIELD_CONTROL_BASE,
            FIELD_SIZE_CLASSES[size],
            leadingIcon && 'pl-10',
            trailingIcon && 'pr-10',
            error && 'border-danger focus:border-danger',
            className
          )}
          {...props}
        />
        {trailingIcon && (
          <span
            className="pointer-events-none absolute right-3.5 inline-flex text-foreground-subtle"
            aria-hidden="true"
          >
            {trailingIcon}
          </span>
        )}
      </div>
    </FormField>
  );
}
