import { getRandomInt, weightedRandom } from '../../utils';

const generateTEStats = () => {
  // Base attributes for all TEs
  const baseAttributes = {
    // Receiving
    catching: getRandomInt(50, 90),
    catchInTraffic: getRandomInt(50, 90),
    spectacularCatch: getRandomInt(40, 90),
    routeRunning: getRandomInt(40, 90),
    release: getRandomInt(40, 90),
    
    // Blocking
    runBlock: getRandomInt(50, 95),
    passBlock: getRandomInt(50, 95),
    impactBlocking: getRandomInt(50, 95),
    
    // Physical
    speed: getRandomInt(60, 90),
    acceleration: getRandomInt(60, 90),
    agility: getRandomInt(50, 90),
    strength: getRandomInt(60, 99),
    jumping: getRandomInt(60, 95),
    
    // Running
    elusiveness: getRandomInt(40, 85),
    breakTackle: getRandomInt(50, 95),
    trucking: getRandomInt(50, 95),
    
    // Development
    development: getRandomInt(30, 99),
    
    // Style (0 = Blocking TE, 100 = Receiving TE)
    playStyle: getRandomInt(0, 100)
  };
  
  // Adjust based on play style
  if (baseAttributes.playStyle > 70) {
    // Receiving TE
    baseAttributes.catching = Math.min(99, baseAttributes.catching + 10);
    baseAttributes.routeRunning = Math.min(99, baseAttributes.routeRunning + 10);
    baseAttributes.speed = Math.min(99, baseAttributes.speed + 5);
    baseAttributes.acceleration = Math.min(99, baseAttributes.acceleration + 5);
    
    // Slight penalty to blocking
    baseAttributes.runBlock = Math.max(50, baseAttributes.runBlock - 10);
    baseAttributes.passBlock = Math.max(50, baseAttributes.passBlock - 10);
  } else if (baseAttributes.playStyle < 30) {
    // Blocking TE
    baseAttributes.runBlock = Math.min(99, baseAttributes.runBlock + 10);
    baseAttributes.passBlock = Math.min(99, baseAttributes.passBlock + 10);
    baseAttributes.impactBlocking = Math.min(99, baseAttributes.impactBlocking + 10);
    baseAttributes.strength = Math.min(99, baseAttributes.strength + 5);
    
    // Slight penalty to receiving
    baseAttributes.catching = Math.max(50, baseAttributes.catching - 10);
    baseAttributes.routeRunning = Math.max(40, baseAttributes.routeRunning - 10);
  }
  
  // Calculate overall TE rating (weighted average)
  const overall = Math.round(
    (baseAttributes.catching * 0.1) +
    (baseAttributes.routeRunning * 0.1) +
    (baseAttributes.runBlock * 0.15) +
    (baseAttributes.passBlock * 0.15) +
    (baseAttributes.impactBlocking * 0.1) +
    (baseAttributes.strength * 0.1) +
    (baseAttributes.speed * 0.05) +
    (baseAttributes.acceleration * 0.05) +
    (baseAttributes.breakTackle * 0.05) +
    (baseAttributes.trucking * 0.05) +
    (baseAttributes.catchInTraffic * 0.05)
  );
  
  return {
    ...baseAttributes,
    overall,
    position: 'TE'
  };
};

// Generate specific TE archetype
const generateTEArchetype = (archetype) => {
  const stats = generateTEStats();
  
  switch (archetype) {
    case 'receiving':
      return {
        ...stats,
        playStyle: getRandomInt(70, 100),
        catching: Math.min(99, stats.catching + 10),
        routeRunning: Math.min(99, stats.routeRunning + 10),
        speed: Math.min(99, stats.speed + 5),
        acceleration: Math.min(99, stats.acceleration + 5),
        runBlock: Math.max(50, stats.runBlock - 10),
        passBlock: Math.max(50, stats.passBlock - 10)
      };
      
    case 'blocking':
      return {
        ...stats,
        playStyle: getRandomInt(0, 30),
        runBlock: Math.min(99, stats.runBlock + 15),
        passBlock: Math.min(99, stats.passBlock + 15),
        impactBlocking: Math.min(99, stats.impactBlocking + 10),
        strength: Math.min(99, stats.strength + 10),
        catching: Math.max(50, stats.catching - 10),
        routeRunning: Math.max(40, stats.routeRunning - 10)
      };
      
    case 'hybrid':
      return {
        ...stats,
        playStyle: getRandomInt(40, 60),
        catching: Math.min(99, stats.catching + 5),
        routeRunning: Math.min(99, stats.routeRunning + 5),
        runBlock: Math.min(99, stats.runBlock + 5),
        passBlock: Math.min(99, stats.passBlock + 5),
        impactBlocking: Math.min(99, stats.impactBlocking + 5),
        strength: Math.min(99, stats.strength + 5)
      };
      
    case 'redzone':
      return {
        ...stats,
        playStyle: getRandomInt(50, 80),
        catching: Math.min(99, stats.catching + 10),
        catchInTraffic: Math.min(99, stats.catchInTraffic + 15),
        spectacularCatch: Math.min(99, stats.spectacularCatch + 15),
        jumping: Math.min(99, stats.jumping + 10),
        strength: Math.min(99, stats.strength + 5),
        speed: Math.max(60, stats.speed - 5)
      };
      
    default:
      return stats;
  }
};

export { generateTEStats, generateTEArchetype };
