const ADJECTIVES = [
  'Gentle', 'Quiet', 'Peaceful', 'Serene', 'Bright', 
  'Calm', 'Brave', 'Strong', 'Kind', 'Wise', 
  'Patient', 'Steady', 'Hopeful', 'Warm', 'Deep'
];

const NOUNS = [
  'Forest', 'Sky', 'Mountain', 'River', 'Panda', 
  'Willow', 'Fox', 'Oak', 'Ocean', 'Moon', 
  'Sun', 'Meadow', 'Mist', 'Stone', 'Bloom'
];

export function generateAnonymousName(): string {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  return `${adj} ${noun}`;
}
