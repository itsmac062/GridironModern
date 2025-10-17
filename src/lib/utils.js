import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines multiple class names and merges Tailwind CSS classes
 * @param {...any} inputs - Class names to combine and merge
 * @returns {string} Merged class names
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Generates a random integer between min (inclusive) and max (inclusive)
 * @param {number} min - The minimum value (inclusive)
 * @param {number} max - The maximum value (inclusive)
 * @returns {number} A random integer between min and max
 */
export function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Returns a random item from an array based on weights
 * @param {Array} items - Array of items to choose from
 * @param {Array} weights - Array of weights corresponding to items
 * @returns {*} A randomly selected item based on weights
 */
export function weightedRandom(items, weights) {
  if (items.length !== weights.length) {
    throw new Error('Items and weights must be of the same size');
  }
  if (items.length === 0) {
    throw new Error('Items must not be empty');
  }

  // Calculate cumulative weights
  const cumulativeWeights = [];
  for (let i = 0; i < weights.length; i++) {
    cumulativeWeights.push(weights[i] + (cumulativeWeights[i - 1] || 0));
  }

  // Get a random value between 0 and the total weight
  const maxCumulativeWeight = cumulativeWeights[cumulativeWeights.length - 1];
  const randomNumber = Math.random() * maxCumulativeWeight;

  // Find the first item where cumulative weight is greater than the random number
  for (let i = 0; i < items.length; i++) {
    if (cumulativeWeights[i] >= randomNumber) {
      return items[i];
    }
  }

  // Fallback to uniform random if something goes wrong
  return items[Math.floor(Math.random() * items.length)];
}