/**
 * Turns a Vietnamese-formatted figure such as "139,8K", "1,3K", "709" or "94%"
 * into data attributes for the count-up script in Base.astro.
 * Anything else (e.g. "v77.80") returns no attributes and stays static.
 */
export function soDem(text: string): Record<string, string> {
  const m = /^(\d+)(?:,(\d+))?(K|%)?$/.exec(text.trim());
  if (!m) return {};
  const [, nguyen, thapPhan = '', duoi = ''] = m;
  return {
    'data-count': `${nguyen}${thapPhan ? '.' + thapPhan : ''}`,
    'data-dec': String(thapPhan.length),
    'data-suffix': duoi,
  };
}
