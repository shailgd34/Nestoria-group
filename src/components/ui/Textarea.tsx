'use client';

import { useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { FIELD_CONTROL_BASE, FormField } from './FormField';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

/**
 * Accessible multi-line textarea control matching Input and Select tokens.
 */
export function Textarea({
  id,
  label,
  hint,
  error,
  required = false,
  disabled = false,
  rows = 4,
  containerClassName,
  className,
  ...props
}: TextareaProps) {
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
      <textarea
        id={fieldId}
        rows={rows}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={cn(
          FIELD_CONTROL_BASE,
          'min-h-[7.5rem] p-4 text-[0.9375rem] leading-[1.55] resize-y',
          error && 'border-danger focus:border-danger',
          className
        )}
        {...props}
      />
    </FormField>
  );
}
