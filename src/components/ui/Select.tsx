'use client';

import { useId, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { FIELD_CONTROL_BASE, FIELD_SIZE_CLASSES, FormField } from './FormField';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  hint?: string;
  error?: string;
  containerClassName?: string;
}

/**
 * Accessible native select control styled cleanly without floating browser inconsistencies.
 */
export function Select({
  id,
  label,
  options,
  placeholder,
  size = 'md',
  hint,
  error,
  required = false,
  disabled = false,
  containerClassName,
  className,
  ...props
}: SelectProps) {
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
        <select
          id={fieldId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            FIELD_CONTROL_BASE,
            FIELD_SIZE_CLASSES[size],
            'appearance-none pr-10 cursor-pointer',
            error && 'border-danger focus:border-danger',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 h-4 w-4 text-foreground-muted"
          aria-hidden="true"
        />
      </div>
    </FormField>
  );
}
