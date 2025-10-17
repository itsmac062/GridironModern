// Player-related utility functions

/**
 * Get a random integer between min (inclusive) and max (inclusive)
 */
export function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a random number from a normal distribution
 */
export function randomNormal(min = 0, max = 1, skew = 1) {
  let u = 0, v = 0;
  while (u === 0) u = Math.random(); // Converting [0,1) to (0,1)
  while (v === 0) v = Math.random();
  
  let num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  
  // Adjust for desired range and skew
  num = num / 10.0 + 0.5; // Translate to 0 -> 1
  if (num > 1 || num < 0) num = randomNormal(min, max, skew); // Resample if out of range
  
  // Apply skew
  num = Math.pow(num, skew);
  
  // Scale to desired range
  return num * (max - min) + min;
}

/**
 * Weighted random selection from an array
 */
export function weightedRandom(items, weights) {
  if (items.length !== weights.length) {
    throw new Error('Items and weights must be of the same size');
  }
  
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  const random = Math.random() * totalWeight;
  
  let weightSum = 0;
  for (let i = 0; i < items.length; i++) {
    weightSum += weights[i];
    if (random <= weightSum) {
      return items[i];
    }
  }
  
  // Fallback to last item (shouldn't reach here if weights are correct)
  return items[items.length - 1];
}

/**
 * Clamp a value between min and max
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Calculate the average of an array of numbers
 */
export function average(arr) {
  return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
}

/**
 * Generate a random boolean with given probability (0-1)
 */
export function randomBool(probability = 0.5) {
  return Math.random() < probability;
}

/**
 * Pick a random element from an array
 */
export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Shuffle an array in place (Fisher-Yates algorithm)
 */
export function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

/**
 * Calculate the percentage of a value relative to min and max
 */
export function calculatePercentage(value, min, max) {
  return ((value - min) / (max - min)) * 100;
}

/**
 * Linear interpolation between two values
 */
export function lerp(start, end, t) {
  return start * (1 - t) + end * t;
}

/**
 * Deep clone an object
 */
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Merge two objects deeply
 */
export function deepMerge(target, source) {
  const output = Object.assign({}, target);
  
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          Object.assign(output, { [key]: source[key] });
        } else {
          output[key] = deepMerge(target[key], source[key]);
        }
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }
  
  return output;
}

/**
 * Check if a value is an object
 */
export function isObject(item) {
  return item && typeof item === 'object' && !Array.isArray(item);
}

/**
 * Generate a random UUID
 */
export function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Format a player's name
 */
export function formatPlayerName(player) {
  if (!player) return '';
  return `${player.firstName} ${player.lastName}`.trim();
}

/**
 * Calculate player's age based on birth date
 */
export function calculateAge(birthDate) {
  if (!birthDate) return null;
  
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
}

/**
 * Get position group for a player
 */
export function getPositionGroup(position) {
  if (!position) return 'OTHER';
  
  const pos = position.toUpperCase();
  
  if (pos === 'QB') return 'QB';
  if (['RB', 'FB'].includes(pos)) return 'RB';
  if (['WR', 'TE'].includes(pos)) return 'RECEIVER';
  if (['LT', 'LG', 'C', 'RG', 'RT', 'OL'].includes(pos)) return 'OL';
  if (['DT', 'NT', 'DE', 'DL'].includes(pos)) return 'DL';
  if (['MLB', 'ILB', 'OLB', 'LB'].includes(pos)) return 'LB';
  if (['CB', 'FS', 'SS', 'DB', 'NB'].includes(pos)) return 'DB';
  if (['K', 'P', 'LS'].includes(pos)) return 'SPECIAL_TEAMS';
  
  return 'OTHER';
}

/**
 * Get experience level based on years in league
 */
export function getExperienceLevel(years) {
  if (years === 0) return 'Rookie';
  if (years === 1) return '2nd Year';
  if (years < 4) return 'Young';
  if (years < 8) return 'Prime';
  if (years < 12) return 'Veteran';
  return 'Seasoned Veteran';
}

/**
 * Calculate player's potential based on age and current rating
 */
export function calculatePotential(rating, age, devTrait = 'Normal') {
  // Base potential is slightly above current rating
  let potential = rating + 5 + Math.floor(Math.random() * 10);
  
  // Adjust based on age
  if (age < 23) potential += 5;
  else if (age < 25) potential += 3;
  else if (age > 28) potential -= (age - 28) * 2;
  
  // Adjust based on development trait
  const devModifiers = {
    'Superstar': 10,
    'Star': 5,
    'Normal': 0,
    'Slow': -5,
    'Bust': -10
  };
  
  potential += devModifiers[devTrait] || 0;
  
  // Ensure potential is within bounds
  return clamp(potential, rating, 99);
}

/**
 * Generate a random development trait based on draft position
 */
export function generateDevTrait(draftRound) {
  // Higher draft picks have better chance of good dev traits
  const traits = ['Superstar', 'Star', 'Normal', 'Slow', 'Bust'];
  const weights = [
    [30, 40, 25, 5, 0],    // 1st round
    [15, 30, 40, 10, 5],   // 2nd round
    [5, 20, 50, 20, 5],    // 3rd round
    [2, 10, 50, 30, 8],    // 4th round
    [1, 5, 40, 40, 14],    // 5th round
    [0, 2, 30, 50, 18],    // 6th round
    [0, 1, 20, 50, 29]     // 7th round / UDFA
  ];
  
  const roundIndex = draftRound ? Math.min(draftRound - 1, 6) : 6;
  return weightedRandom(traits, weights[roundIndex]);
}

/**
 * Calculate the value of a player's contract
 */
export function calculateContractValue(player, years = 4) {
  if (!player || player.overall === undefined) return 0;
  
  const baseValue = Math.pow(player.overall / 10, 2) * 1000000;
  const positionModifiers = {
    'QB': 1.8,
    'EDGE': 1.5,
    'WR': 1.4,
    'CB': 1.3,
    'T': 1.3,
    'DL': 1.2,
    'LB': 1.1,
    'S': 1.0,
    'TE': 0.9,
    'G': 0.9,
    'C': 0.8,
    'RB': 0.7,
    'K': 0.5,
    'P': 0.4,
    'LS': 0.3
  };
  
  const position = getPositionGroup(player.position);
  const positionModifier = positionModifiers[position] || 1.0;
  
  // Adjust for age (players in prime get higher contracts)
  const age = player.age || 25;
  const ageModifier = 1 + (age >= 25 && age <= 29 ? 0.2 : 
                          age < 25 ? -0.1 * (25 - age) : 
                          -0.1 * (age - 29));
  
  // Adjust for potential
  const potential = player.potential || player.overall;
  const potentialModifier = 1 + ((potential - player.overall) * 0.02);
  
  // Calculate total value
  let totalValue = baseValue * positionModifier * ageModifier * potentialModifier * years;
  
  // Add some randomness
  totalValue *= 0.9 + (Math.random() * 0.2);
  
  // Round to nearest 100k
  return Math.round(totalValue / 100000) * 100000;
}
