import { getRandomInt } from '../../utils';

/**
 * Generates statistics for punters (P)
 * @returns {Object} Punter statistics object
 */
const generatePStats = () => ({
  // Kicking attributes
  kickPower: getRandomInt(65, 99),      // How far they can punt
  kickAccuracy: getRandomInt(60, 99),   // Placement accuracy
  kickControl: getRandomInt(60, 99),    // Hang time and placement control
  
  // Physical attributes
  awareness: getRandomInt(60, 99),      // Field awareness
  stamina: getRandomInt(70, 99),        // Endurance for multiple punts
  toughness: getRandomInt(60, 95),      // Ability to take hits
  
  // Special teams specific
  kickReturn: getRandomInt(30, 70),     // Some punters are used in trick plays
  
  // Development
  development: getRandomInt(30, 99)     // Potential for improvement
});

export { generatePStats };
