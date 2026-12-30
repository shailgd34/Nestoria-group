export type ClassValue = string | number | bigint | boolean | null | undefined;

/**
 * Simple class name composer that ignores falsy and non-string values.
 */
export function cn(...classes: ClassValue[]): string {
  return classes
    .filter((value): value is string => typeof value === 'string' && value.length > 0)
    .join(' ');
}
