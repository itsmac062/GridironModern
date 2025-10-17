import { getRandomInt, weightedRandom } from '../../utils';

const generateRBStats = () => {
  // Base attributes for all RBs
  const baseAttributes = {
    // Running
    speed: getRandomInt(75, 99),
    acceleration: getRandomInt(75, 99),
    agility: getRandomInt(70, 99),
    elusiveness: getRandomInt(60, 99),
    breakTackle: getRandomInt(50, 99),
    trucking: getRandomInt(40, 95),
    ballCarrierVision: getRandomInt(60, 99),
    
    // Receiving
    catching: getRandomInt(40, 90),
    routeRunning: getRandomInt(30, 85),
    
    // Blocking
    passBlock: getRandomInt(30, 85),
    runBlock: getRandomInt(30, 85),
    
    // Physical
    strength: getRandomInt(50, 95),
    stamina: getRandomInt(60, 99),
    injury: getRandomInt(50, 95),
    toughness: getRandomInt(50, 99),
    
    // Development
    development: getRandomInt(30, 99),
    
    // Style (0 = Power Back, 100 = Scat Back)
    playStyle: getRandomInt(0, 100)
  };
  
  // Adjust based on play style
  if (baseAttributes.playStyle > 70) {
    // Scat Back (elusive, receiving back)
    baseAttributes.speed = Math.min(99, baseAttributes.speed + 5);
    baseAttributes.acceleration = Math.min(99, baseAttributes.acceleration + 5);
    baseAttributes.agility = Math.min(99, baseAttributes.agility + 5);
    baseAttributes.elusiveness = Math.min(99, baseAttributes.elusiveness + 5);
    baseAttributes.catching = Math.min(99, baseAttributes.catching + 5);
    baseAttributes.routeRunning = Math.min(99, baseAttributes.routeRunning + 5);
    
    // Slight penalty to power running
    baseAttributes.trucking = Math.max(40, baseAttributes.trucking - 10);
    baseAttributes.strength = Math.max(50, baseAttributes.strength - 5);
  } else if (baseAttributes.playStyle < 30) {
    // Power Back
    baseAttributes.strength = Math.min(99, baseAttributes.strength + 10);
    baseAttributes.trucking = Math.min(99, baseAttributes.trucking + 10);
    baseAttributes.breakTackle = Math.min(99, baseAttributes.breakTackle + 5);
    baseAttributes.toughness = Math.min(99, baseAttributes.toughness + 5);
    
    // Slight penalty to speed and elusiveness
    baseAttributes.speed = Math.max(70, baseAttributes.speed - 5);
    baseAttributes.agility = Math.max(65, baseAttributes.agility - 5);
  }
  
  // Calculate overall RB rating (weighted average)
  const overall = Math.round(
    (baseAttributes.speed * 0.15) +
    (baseAttributes.acceleration * 0.15) +
    (baseAttributes.agility * 0.1) +
    (baseAttributes.elusiveness * 0.1) +
    (baseAttributes.breakTackle * 0.1) +
    (baseAttributes.trucking * 0.05) +
    (baseAttributes.ballCarrierVision * 0.15) +
    (baseAttributes.catching * 0.1) +
    (baseAttributes.passBlock * 0.05) +
    (baseAttributes.strength * 0.05)
  );
  
  return {
    ...baseAttributes,
    overall,
    position: 'RB'
  };
};

// Generate specific RB archetype
const generateRBArchetype = (archetype) => {
  const stats = generateRBStats();
  
  switch (archetype) {
    case 'power_back':
      return {
        ...stats,
        playStyle: getRandomInt(0, 30),
        strength: Math.min(99, stats.strength + 10),
        trucking: Math.min(99, stats.trucking + 10),
        breakTackle: Math.min(99, stats.breakTackle + 5),
        toughness: Math.min(99, stats.toughness + 5),
        speed: Math.max(70, stats.speed - 5),
        agility: Math.max(65, stats.agility - 5)
      };
      
    case 'scat_back':
      return {
        ...stats,
        playStyle: getRandomInt(70, 100),
        speed: Math.min(99, stats.speed + 5),
        acceleration: Math.min(99, stats.acceleration + 5),
        agility: Math.min(99, stats.agility + 5),
        elusiveness: Math.min(99, stats.elusiveness + 5),
        catching: Math.min(99, stats.catching + 5),
        routeRunning: Math.min(99, stats.routeRunning + 5),
        trucking: Math.max(40, stats.trucking - 10),
        strength: Math.max(50, stats.strength - 5)
      };
      
    case 'receiving_back':
      return {
        ...stats,
        playStyle: getRandomInt(60, 90),
        catching: Math.min(99, stats.catching + 10),
        routeRunning: Math.min(99, stats.routeRunning + 10),
        elusiveness: Math.min(99, stats.elusiveness + 5),
        agility: Math.min(99, stats.agility + 5),
        passBlock: Math.min(99, stats.passBlock + 5),
        trucking: Math.max(40, stats.trucking - 5),
        strength: Math.max(50, stats.strength - 5)
      };
      
    case 'balanced':
      return {
        ...stats,
        playStyle: getRandomInt(30, 70),
        // Slight boost to all attributes for a well-rounded back
        speed: Math.min(99, stats.speed + 3),
        acceleration: Math.min(99, stats.acceleration + 3),
        strength: Math.min(99, stats.strength + 3),
        agility: Math.min(99, stats.agility + 3),
        elusiveness: Math.min(99, stats.elusiveness + 3),
        breakTackle: Math.min(99, stats.breakTackle + 3),
        catching: Math.min(99, stats.catching + 3)
      };
      
    default:
      return stats;
  }
};

export { generateRBStats, generateRBArchetype };
