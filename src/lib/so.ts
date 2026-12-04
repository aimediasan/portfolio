/**
 * Turns a figure such as "139,8K" (Vietnamese) or "139.8K" (English), "709" or "94%"
 * into data attributes for the count-up script in Base.astro.
 * Anything else (e.g. "v77.80") returns no attributes and stays static.
 */
export function soDem(text: string, lang: 'vi' | 'en' = 'vi'): Record<string, string> {
  const re = lang === 'en' ? /^(\d+)(?:\.(\d+))?(K|%)?$/ : /^(\d+)(?:,(\d+))?(K|%)?$/;
  const m = re.exec(text.trim());
  if (!m) return {};
  const [, nguyen, thapPhan = '', duoi = ''] = m;
  return {
    'data-count': `${nguyen}${thapPhan ? '.' + thapPhan : ''}`,
    'data-dec': String(thapPhan.length),
    'data-suffix': duoi,
  };
}
