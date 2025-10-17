import { getRandomInt, weightedRandom } from '../../utils';

// Common OL attributes
const generateBaseOLStats = () => ({
  // Blocking
  passBlock: getRandomInt(60, 99),
  runBlock: getRandomInt(60, 99),
  impactBlocking: getRandomInt(60, 99),
  leadBlock: getRandomInt(50, 95),
  
  // Physical
  strength: getRandomInt(70, 99),
  acceleration: getRandomInt(50, 85),
  agility: getRandomInt(40, 80),
  
  // Mental
  awareness: getRandomInt(50, 95),
  playRecognition: getRandomInt(50, 95),
  
  // Development
  development: getRandomInt(30, 99),
  
  // Penalties
  holdingTendency: getRandomInt(10, 50),
  falseStartTendency: getRandomInt(10, 50)
});

// Generate stats for specific OL position
const generateOLStats = (position) => {
  const baseAttributes = generateBaseOLStats();
  
  // Position-specific adjustments
  switch (position) {
    case 'LT':
    case 'RT':
      // Offensive Tackles
      return {
        ...baseAttributes,
        position: position,
        passBlock: Math.min(99, baseAttributes.passBlock + 5),
        speed: getRandomInt(50, 85),
        agility: Math.max(50, baseAttributes.agility + 5),
        overall: 0 // Will be calculated
      };
      
    case 'LG':
    case 'RG':
      // Guards
      return {
        ...baseAttributes,
        position: position,
        runBlock: Math.min(99, baseAttributes.runBlock + 5),
        impactBlocking: Math.min(99, baseAttributes.impactBlocking + 5),
        strength: Math.min(99, baseAttributes.strength + 5),
        overall: 0 // Will be calculated
      };
      
    case 'C':
      // Center
      return {
        ...baseAttributes,
        position: 'C',
        awareness: Math.min(99, baseAttributes.awareness + 10),
        playRecognition: Math.min(99, baseAttributes.playRecognition + 10),
        strength: Math.min(99, baseAttributes.strength - 5),
        overall: 0 // Will be calculated
      };
      
    default:
      return {
        ...baseAttributes,
        position: 'OL',
        overall: 0
      };
  }
};

// Calculate overall rating for OL
const calculateOLOverall = (stats) => {
  const isTackle = ['LT', 'RT'].includes(stats.position);
  const isGuard = ['LG', 'RG'].includes(stats.position);
  const isCenter = stats.position === 'C';
  
  let overall;
  
  if (isTackle) {
    // Tackles are more valued for pass blocking
    overall = Math.round(
      (stats.passBlock * 0.4) +
      (stats.runBlock * 0.3) +
      (stats.awareness * 0.15) +
      (stats.agility * 0.1) +
      (stats.strength * 0.05)
    );
  } else if (isGuard) {
    // Guards are more valued for run blocking
    overall = Math.round(
      (stats.runBlock * 0.4) +
      (stats.impactBlocking * 0.3) +
      (stats.passBlock * 0.2) +
      (stats.strength * 0.1)
    );
  } else if (isCenter) {
    // Centers are valued for awareness and blocking
    overall = Math.round(
      (stats.awareness * 0.3) +
      (stats.playRecognition * 0.2) +
      (stats.runBlock * 0.25) +
      (stats.passBlock * 0.25)
    );
  } else {
    // Generic OL rating
    overall = Math.round(
      (stats.passBlock * 0.35) +
      (stats.runBlock * 0.35) +
      (stats.awareness * 0.15) +
      (stats.strength * 0.15)
    );
  }
  
  return Math.min(99, Math.max(40, overall));
};

// Generate specific OL archetype
const generateOLArchetype = (position, archetype) => {
  const stats = generateOLStats(position);
  
  switch (archetype) {
    case 'pass_blocker':
      return {
        ...stats,
        passBlock: Math.min(99, stats.passBlock + 10),
        awareness: Math.min(99, stats.awareness + 5),
        agility: Math.min(99, stats.agility + 5),
        runBlock: Math.max(60, stats.runBlock - 5),
        impactBlocking: Math.max(60, stats.impactBlocking - 5),
        overall: 0 // Will be recalculated
      };
      
    case 'run_blocker':
      return {
        ...stats,
        runBlock: Math.min(99, stats.runBlock + 10),
        impactBlocking: Math.min(99, stats.impactBlocking + 10),
        strength: Math.min(99, stats.strength + 5),
        passBlock: Math.max(60, stats.passBlock - 5),
        agility: Math.max(40, stats.agility - 5),
        overall: 0 // Will be recalculated
      };
      
    case 'balanced':
      return {
        ...stats,
        passBlock: Math.min(99, stats.passBlock + 5),
        runBlock: Math.min(99, stats.runBlock + 5),
        awareness: Math.min(99, stats.awareness + 5),
        strength: Math.min(99, stats.strength + 5),
        overall: 0 // Will be recalculated
      };
      
    case 'mauler':
      return {
        ...stats,
        impactBlocking: Math.min(99, stats.impactBlocking + 15),
        strength: Math.min(99, stats.strength + 10),
        runBlock: Math.min(99, stats.runBlock + 10),
        passBlock: Math.max(60, stats.passBlock - 10),
        agility: Math.max(40, stats.agility - 10),
        overall: 0 // Will be recalculated
      };
      
    default:
      return stats;
  }
};

// Generate a complete OL with calculated overall
const generateCompleteOL = (position, archetype = null) => {
  const stats = archetype 
    ? generateOLArchetype(position, archetype)
    : generateOLStats(position);
    
  return {
    ...stats,
    overall: calculateOLOverall(stats)
  };
};

export { generateCompleteOL as generateOLStats, calculateOLOverall, generateOLArchetype };
