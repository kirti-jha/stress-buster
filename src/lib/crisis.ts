const CRISIS_KEYWORDS = [
  'i want to die',
  'ending my life',
  'kill myself',
  'suicide',
  'suicidal',
  'cant go on',
  'no point in living',
  'end it all',
  'better off dead',
  'self harm',
  'cutting myself'
];

export function isCrisis(message: string): boolean {
  const normalized = message.toLowerCase();
  return CRISIS_KEYWORDS.some(keyword => normalized.includes(keyword));
}

export const HELPLINE_INDIA = {
  name: 'AASRA',
  number: '+91-9820466726',
  message: "You're not alone. Please consider reaching out to a professional."
};
