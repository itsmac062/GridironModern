import { getRandomInt, weightedRandom } from '../../utils';

const generateWRStats = () => {
  // Base attributes for all WRs
  const baseAttributes = {
    // Receiving
    catching: getRandomInt(65, 99),
    catchInTraffic: getRandomInt(60, 99),
    spectacularCatch: getRandomInt(60, 99),
    routeRunning: getRandomInt(60, 99),
    release: getRandomInt(60, 99),
    
    // Physical
    speed: getRandomInt(75, 99),
    acceleration: getRandomInt(75, 99),
    agility: getRandomInt(70, 99),
    jumping: getRandomInt(60, 99),
    
    // Running
    elusiveness: getRandomInt(50, 95),
    breakTackle: getRandomInt(40, 90),
    trucking: getRandomInt(30, 80),
    
    // Blocking
    runBlock: getRandomInt(30, 80),
    
    // Physical
    strength: getRandomInt(40, 90),
    stamina: getRandomInt(60, 99),
    injury: getRandomInt(50, 95),
    toughness: getRandomInt(50, 95),
    
    // Development
    development: getRandomInt(30, 99),
    
    // Style (0 = Possession, 100 = Deep Threat)
    playStyle: getRandomInt(0, 100)
  };
  
  // Adjust based on play style
  if (baseAttributes.playStyle > 70) {
    // Deep Threat
    baseAttributes.speed = Math.min(99, baseAttributes.speed + 10);
    baseAttributes.acceleration = Math.min(99, baseAttributes.acceleration + 10);
    baseAttributes.spectacularCatch = Math.min(99, baseAttributes.spectacularCatch + 5);
    
    // Slight penalty to possession skills
    baseAttributes.catchInTraffic = Math.max(60, baseAttributes.catchInTraffic - 5);
    baseAttributes.runBlock = Math.max(30, baseAttributes.runBlock - 10);
  } else if (baseAttributes.playStyle < 30) {
    // Possession Receiver
    baseAttributes.catching = Math.min(99, baseAttributes.catching + 5);
    baseAttributes.catchInTraffic = Math.min(99, baseAttributes.catchInTraffic + 10);
    baseAttributes.routeRunning = Math.min(99, baseAttributes.routeRunning + 5);
    baseAttributes.runBlock = Math.min(99, baseAttributes.runBlock + 10);
    
    // Slight penalty to speed
    baseAttributes.speed = Math.max(75, baseAttributes.speed - 5);
  }
  
  // Calculate overall WR rating (weighted average)
  const overall = Math.round(
    (baseAttributes.catching * 0.15) +
    (baseAttributes.routeRunning * 0.15) +
    (baseAttributes.speed * 0.1) +
    (baseAttributes.acceleration * 0.1) +
    (baseAttributes.catchInTraffic * 0.1) +
    (baseAttributes.spectacularCatch * 0.05) +
    (baseAttributes.release * 0.05) +
    (baseAttributes.agility * 0.05) +
    (baseAttributes.jumping * 0.05) +
    (baseAttributes.elusiveness * 0.05) +
    (baseAttributes.runBlock * 0.05)
  );
  
  return {
    ...baseAttributes,
    overall,
    position: 'WR'
  };
};

// Generate specific WR archetype
const generateWRArchetype = (archetype) => {
  const stats = generateWRStats();
  
  switch (archetype) {
    case 'deep_threat':
      return {
        ...stats,
        playStyle: getRandomInt(70, 100),
        speed: Math.min(99, stats.speed + 10),
        acceleration: Math.min(99, stats.acceleration + 10),
        spectacularCatch: Math.min(99, stats.spectacularCatch + 10),
        jumping: Math.min(99, stats.jumping + 5),
        catchInTraffic: Math.max(60, stats.catchInTraffic - 5),
        runBlock: Math.max(30, stats.runBlock - 10)
      };
      
    case 'possession':
      return {
        ...stats,
        playStyle: getRandomInt(0, 30),
        catching: Math.min(99, stats.catching + 10),
        catchInTraffic: Math.min(99, stats.catchInTraffic + 10),
        routeRunning: Math.min(99, stats.routeRunning + 5),
        release: Math.min(99, stats.release + 5),
        runBlock: Math.min(99, stats.runBlock + 10),
        speed: Math.max(75, stats.speed - 5)
      };
      
    case 'slot':
      return {
        ...stats,
        playStyle: getRandomInt(40, 70),
        agility: Math.min(99, stats.agility + 10),
        elusiveness: Math.min(99, stats.elusiveness + 10),
        acceleration: Math.min(99, stats.acceleration + 5),
        routeRunning: Math.min(99, stats.routeRunning + 10),
        release: Math.min(99, stats.release + 5),
        strength: Math.max(40, stats.strength - 5),
        jumping: Math.max(60, stats.jumping - 5)
      };
      
    case 'redzone':
      return {
        ...stats,
        playStyle: getRandomInt(20, 60),
        jumping: Math.min(99, stats.jumping + 10),
        spectacularCatch: Math.min(99, stats.spectacularCatch + 10),
        catchInTraffic: Math.min(99, stats.catchInTraffic + 10),
        strength: Math.min(99, stats.strength + 10),
        speed: Math.max(75, stats.speed - 5),
        acceleration: Math.max(75, stats.acceleration - 5)
      };
      
    default:
      return stats;
  }
};

export { generateWRStats, generateWRArchetype };
