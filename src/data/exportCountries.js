/**
 * EXPORT COUNTRIES SHOWCASE (36 COUNTRIES WITH AUTHENTIC 4:3 SVG FLAGS)
 * ----------------------------------------------------------------------
 * Editable list of target and serviceable international markets for ISO tank
 * container spare parts and maintenance chemicals.
 *
 * Replace or update entries below with confirmed Rexon export destinations.
 * Every code maps automatically to its bundled authentic SVG flag in src/assets/flags/.
 */

const flagModules = import.meta.glob('../assets/flags/*.svg', {
  eager: true,
  import: 'default',
});

function resolveFlag(code) {
  const key = `../assets/flags/${code.toLowerCase()}.svg`;
  return flagModules[key] || '';
}

const TARGET_MARKET_ENTRIES = [
  { code: 'in', name: 'India' },
  { code: 'ae', name: 'United Arab Emirates' },
  { code: 'sa', name: 'Saudi Arabia' },
  { code: 'qa', name: 'Qatar' },
  { code: 'om', name: 'Oman' },
  { code: 'kw', name: 'Kuwait' },
  { code: 'bh', name: 'Bahrain' },
  { code: 'sg', name: 'Singapore' },
  { code: 'my', name: 'Malaysia' },
  { code: 'th', name: 'Thailand' },
  { code: 'vn', name: 'Vietnam' },
  { code: 'id', name: 'Indonesia' },
  { code: 'kr', name: 'South Korea' },
  { code: 'jp', name: 'Japan' },
  { code: 'cn', name: 'China' },
  { code: 'tw', name: 'Taiwan' },
  { code: 'de', name: 'Germany' },
  { code: 'nl', name: 'Netherlands' },
  { code: 'be', name: 'Belgium' },
  { code: 'gb', name: 'United Kingdom' },
  { code: 'fr', name: 'France' },
  { code: 'it', name: 'Italy' },
  { code: 'es', name: 'Spain' },
  { code: 'pl', name: 'Poland' },
  { code: 'tr', name: 'Turkey' },
  { code: 'us', name: 'United States' },
  { code: 'ca', name: 'Canada' },
  { code: 'mx', name: 'Mexico' },
  { code: 'br', name: 'Brazil' },
  { code: 'ar', name: 'Argentina' },
  { code: 'cl', name: 'Chile' },
  { code: 'za', name: 'South Africa' },
  { code: 'eg', name: 'Egypt' },
  { code: 'ng', name: 'Nigeria' },
  { code: 'ke', name: 'Kenya' },
  { code: 'au', name: 'Australia' },
];

export const EXPORT_COUNTRIES_LIST = TARGET_MARKET_ENTRIES.map((country) => ({
  ...country,
  flagSrc: resolveFlag(country.code),
}));
