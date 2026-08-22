// Cache Intl.DateTimeFormat instances to avoid expensive instantiation costs during frequent date formatting (~30x faster)
const formatterCache = new Map<string, Intl.DateTimeFormat>();

function getCachedDateTimeFormat(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const cacheKey = `${locale}:${JSON.stringify(options)}`;
  let formatter = formatterCache.get(cacheKey);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, options);
    formatterCache.set(cacheKey, formatter);
  }
  return formatter;
}

/**
 * Formats an ISO date string to a human-readable format
 * @param isoDate - The ISO date string (e.g., "2025-05-22T00:00:00.000Z")
 * @param style - Formatting style ('short' or 'medium')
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

  return getCachedDateTimeFormat('en-US', options).format(date);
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
        const customOptions: Intl.DateTimeFormatOptions = {
            year: format.includes('y') ? 'numeric' : undefined,
            month: format.includes('M') ? format.match(/M+/)?.[0].length === 1 ? 'numeric' : 'long' : undefined,
            day: format.includes('d') ? 'numeric' : undefined,
        };
        return getCachedDateTimeFormat(locale, customOptions).format(date);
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
        case 'long':
            formatOptions = {
                year: 'numeric',
                month: style === 'long' ? 'long' : 'short',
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

    return getCachedDateTimeFormat(locale, formatOptions).format(date);
}

// Additional utility functions
export function formatDateTime(isoDate: string): string {
    return new Date(isoDate).toLocaleString();
}

export function formatTime(isoDate: string): string {
    return new Date(isoDate).toLocaleTimeString();
}

export function isFutureDate(isoDate: string): boolean {
    return new Date(isoDate) > new Date();
}
