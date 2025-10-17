// A curated list of common IANA timezones
export const TIMEZONE_OPTIONS = [
  'UTC',
  'GMT',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Moscow',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Asia/Dubai',
  'Asia/Kolkata',
  'Australia/Sydney',
  'Africa/Cairo',
  'America/Sao_Paulo',
];

// Corresponds to Tailwind's default font families
export const FONT_OPTIONS = [
  { name: 'サンセリフ', className: 'font-sans' },
  { name: 'セリフ', className: 'font-serif' },
  { name: 'モノスペース', className: 'font-mono' },
];

// Design style options for clocks
export const ANALOG_STYLE_OPTIONS: { id: 'classic' | 'minimal' | 'sporty', name: string }[] = [
  { id: 'classic', name: 'クラシック' },
  { id: 'minimal', name: 'ミニマル' },
  { id: 'sporty', name: 'スポーティー' },
];

export const DIGITAL_STYLE_OPTIONS: { id: 'modern' | 'compact' | 'segment', name: string }[] = [
  { id: 'modern', name: 'モダン' },
  { id: 'compact', name: 'コンパクト' },
  { id: 'segment', name: 'ライト' },
];