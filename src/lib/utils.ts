import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function humanizeEnum(value: string) {
  const v = (value || '').toString().trim();
  if (!v) return '';
  return v
    .replace(/^.*\./, '')
    .replace(/-/g, '_')
    .split('_')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function normalizeEnumValue(value: string, prefixWithDot: string) {
  const v = (value || '').toString().trim();
  if (!v) return '';
  if (v.startsWith(prefixWithDot)) return v.slice(prefixWithDot.length);
  if (v.includes('.')) return v.split('.').pop() || v;
  return v;
}

export function tEnum<T extends string>(t: (key: T) => string, prefixWithDot: string, value: string) {
  const normalized = normalizeEnumValue(value, prefixWithDot);
  const key = `${prefixWithDot}${normalized}` as T;
  const translated = t(key);

  // If translation returns the key itself, return a readable fallback.
  if (translated === key || translated.startsWith(prefixWithDot)) {
    return humanizeEnum(normalized || value);
  }

  return translated;
}
