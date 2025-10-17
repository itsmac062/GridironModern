import { getRandomInt, weightedRandom } from '../../utils';

const generateQBStats = () => {
  // Base attributes for all QBs
  const baseAttributes = {
    // Passing
    throwPower: getRandomInt(60, 95),
    throwAccuracyShort: getRandomInt(60, 99),
    throwAccuracyMid: getRandomInt(60, 99),
    throwAccuracyDeep: getRandomInt(50, 95),
    throwOnTheRun: getRandomInt(50, 95),
    playAction: getRandomInt(50, 95),
    throwUnderPressure: getRandomInt(50, 95),
    
    // Mobility
    speed: getRandomInt(50, 90),
    acceleration: getRandomInt(55, 95),
    agility: getRandomInt(50, 95),
    elusiveness: getRandomInt(40, 90),
    breakSack: getRandomInt(40, 90),
    
    // Mental
    awareness: getRandomInt(60, 99),
    vision: getRandomInt(60, 99),
    decisionMaking: getRandomInt(60, 99),
    clutch: getRandomInt(50, 99),
    
    // Physical
    toughness: getRandomInt(50, 95),
    injury: getRandomInt(50, 95),
    stamina: getRandomInt(60, 99),
    
    // Development
    development: getRandomInt(30, 99),
    
    // Style (0 = Pocket Passer, 100 = Mobile QB)
    playStyle: getRandomInt(0, 100)
  };
  
  // Adjust based on play style
  if (baseAttributes.playStyle > 70) {
    // Mobile QB
    baseAttributes.speed = Math.min(99, baseAttributes.speed + 5);
    baseAttributes.acceleration = Math.min(99, baseAttributes.acceleration + 5);
    baseAttributes.agility = Math.min(99, baseAttributes.agility + 5);
    baseAttributes.throwOnTheRun = Math.min(99, baseAttributes.throwOnTheRun + 5);
    baseAttributes.breakSack = Math.min(99, baseAttributes.breakSack + 5);
    
    // Slight penalty to pure passing stats
    baseAttributes.throwAccuracyMid = Math.max(50, baseAttributes.throwAccuracyMid - 3);
    baseAttributes.throwAccuracyDeep = Math.max(45, baseAttributes.throwAccuracyDeep - 5);
  } else if (baseAttributes.playStyle < 30) {
    // Pocket Passer
    baseAttributes.throwPower = Math.min(99, baseAttributes.throwPower + 5);
    baseAttributes.throwAccuracyShort = Math.min(99, baseAttributes.throwAccuracyShort + 3);
    baseAttributes.throwAccuracyMid = Math.min(99, baseAttributes.throwAccuracyMid + 5);
    baseAttributes.throwAccuracyDeep = Math.min(99, baseAttributes.throwAccuracyDeep + 3);
    baseAttributes.awareness = Math.min(99, baseAttributes.awareness + 5);
    baseAttributes.decisionMaking = Math.min(99, baseAttributes.decisionMaking + 5);
    
    // Slight penalty to mobility
    baseAttributes.speed = Math.max(40, baseAttributes.speed - 10);
    baseAttributes.acceleration = Math.max(45, baseAttributes.acceleration - 5);
  }
  
  // Calculate overall QB rating (weighted average)
  const overall = Math.round(
    (baseAttributes.throwPower * 0.15) +
    (baseAttributes.throwAccuracyShort * 0.1) +
    (baseAttributes.throwAccuracyMid * 0.15) +
    (baseAttributes.throwAccuracyDeep * 0.1) +
    (baseAttributes.throwOnTheRun * 0.05) +
    (baseAttributes.playAction * 0.05) +
    (baseAttributes.throwUnderPressure * 0.1) +
    (baseAttributes.awareness * 0.15) +
    (baseAttributes.decisionMaking * 0.1) +
    (baseAttributes.vision * 0.05)
  );
  
  return {
    ...baseAttributes,
    overall
  };
};

// Generate specific QB archetype (e.g., Pocket Passer, Mobile QB, Game Manager)
const generateQBArchetype = (archetype) => {
  const stats = generateQBStats();
  
  switch (archetype) {
    case 'pocket_passer':
      return {
        ...stats,
        playStyle: getRandomInt(0, 30),
        throwPower: Math.min(99, stats.throwPower + 5),
        throwAccuracyShort: Math.min(99, stats.throwAccuracyShort + 5),
        throwAccuracyMid: Math.min(99, stats.throwAccuracyMid + 5),
        throwAccuracyDeep: Math.min(99, stats.throwAccuracyDeep + 5),
        awareness: Math.min(99, stats.awareness + 5),
        decisionMaking: Math.min(99, stats.decisionMaking + 5),
        speed: Math.max(40, stats.speed - 5),
        acceleration: Math.max(45, stats.acceleration - 5)
      };
      
    case 'mobile':
      return {
        ...stats,
        playStyle: getRandomInt(70, 100),
        speed: Math.min(99, stats.speed + 10),
        acceleration: Math.min(99, stats.acceleration + 10),
        agility: Math.min(99, stats.agility + 10),
        elusiveness: Math.min(99, stats.elusiveness + 10),
        breakSack: Math.min(99, stats.breakSack + 10),
        throwOnTheRun: Math.min(99, stats.throwOnTheRun + 10)
      };
      
    case 'game_manager':
      return {
        ...stats,
        playStyle: getRandomInt(20, 50),
        throwPower: Math.max(60, stats.throwPower - 5),
        throwAccuracyShort: Math.min(99, stats.throwAccuracyShort + 5),
        throwAccuracyMid: Math.min(99, stats.throwAccuracyMid + 5),
        throwAccuracyDeep: Math.max(50, stats.throwAccuracyDeep - 5),
        awareness: Math.min(99, stats.awareness + 5),
        decisionMaking: Math.min(99, stats.decisionMaking + 10),
        throwUnderPressure: Math.min(99, stats.throwUnderPressure + 5)
      };
      
    case 'gunslinger':
      return {
        ...stats,
        playStyle: getRandomInt(30, 70),
        throwPower: Math.min(99, stats.throwPower + 10),
        throwAccuracyShort: stats.throwAccuracyShort,
        throwAccuracyMid: Math.min(99, stats.throwAccuracyMid + 5),
        throwAccuracyDeep: Math.min(99, stats.throwAccuracyDeep + 10),
        awareness: Math.max(60, stats.awareness - 5),
        decisionMaking: Math.max(50, stats.decisionMaking - 10),
        throwUnderPressure: Math.min(99, stats.throwUnderPressure + 10),
        toughness: Math.min(99, stats.toughness + 10)
      };
      
    default:
      return stats;
  }
};

export { generateQBStats, generateQBArchetype };
