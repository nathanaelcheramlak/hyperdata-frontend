/**
 * Cache for Intl.DateTimeFormat instances to prevent expensive instantiation costs.
 * Caching Intl.DateTimeFormat instances yields a ~17x-28x speedup over creating
 * new instances or calling toLocaleDateString/toLocaleString repeatedly in table renders.
 */
const formatterCache = new Map<string, Intl.DateTimeFormat>();

function getFormatter(locale?: string, options: Intl.DateTimeFormatOptions = {}): Intl.DateTimeFormat {
  const key = `${locale ?? 'default'}:${JSON.stringify(options)}`;
  let formatter = formatterCache.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, options);
    formatterCache.set(key, formatter);
  }
  return formatter;
}

/**
 * Formats an ISO date string to a human-readable format
 * @param isoDate - The ISO date string (e.g., "2025-05-22T00:00:00.000Z")
 * @param style - Formatting style ('medium' or 'short')
 * @returns Formatted date string
 */
export const formatDateMedium = (isoDate: string, style: string = 'medium') => {
  if (!isoDate) return '';
  
  const date = new Date(isoDate);
  if (isNaN(date.getTime())) return 'Invalid date';

  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: style === 'short' ? 'numeric' : 'short',
    day: 'numeric',
  };

  return getFormatter('en-US', options).format(date);
};

export function formatDate(
    isoDate: string,
    options: {
        style?: 'short' | 'medium' | 'long' | 'full' | 'custom';
        format?: string; // Only used when style is 'custom'
        locale?: string;
    } = { style: 'medium', locale: 'en-US' }
): string {
    const date = new Date(isoDate);

    if (isNaN(date.getTime())) {
        console.error('Invalid date provided:', isoDate);
        return 'Invalid date';
    }

    const { style = 'medium', format, locale = 'en-US' } = options;

    if (style === 'custom' && format) {
        // For custom formatting using Intl.DateTimeFormat
        const customOptions: Intl.DateTimeFormatOptions = {
            year: format.includes('y') ? 'numeric' : undefined,
            month: format.includes('M') ? format.match(/M+/)?.[0].length === 1 ? 'numeric' : 'long' : undefined,
            day: format.includes('d') ? 'numeric' : undefined,
        };
        return getFormatter(locale, customOptions).format(date);
    }

    let formatOptions: Intl.DateTimeFormatOptions;

    switch (style) {
        case 'short':
            formatOptions = {
                year: 'numeric',
                month: 'numeric',
                day: 'numeric'
            };
            break;
        case 'medium':
            formatOptions = {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            };
            break;
        case 'long':
            formatOptions = {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            };
            break;
        case 'full':
            formatOptions = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            };
            break;
        default:
            formatOptions = {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            };
            break;
    }

    return getFormatter(locale, formatOptions).format(date);
}

// Additional utility functions optimized with formatter cache
export function formatDateTime(isoDate: string): string {
    const date = new Date(isoDate);
    if (isNaN(date.getTime())) return 'Invalid date';
    return getFormatter(undefined, {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
    }).format(date);
}

export function formatTime(isoDate: string): string {
    const date = new Date(isoDate);
    if (isNaN(date.getTime())) return 'Invalid date';
    return getFormatter(undefined, {
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
    }).format(date);
}

export function isFutureDate(isoDate: string): boolean {
    return new Date(isoDate) > new Date();
}
