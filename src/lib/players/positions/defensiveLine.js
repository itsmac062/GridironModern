import { getRandomInt, weightedRandom } from '../../utils';

// Base DL attributes
const generateBaseDLStats = (position) => {
  const isDT = ['DT', 'NT'].includes(position);
  const isDE = ['DE', 'EDGE'].includes(position);
  
  return {
    // Pass Rush
    powerMoves: getRandomInt(50, 99),
    finesseMoves: getRandomInt(50, 99),
    blockShedding: getRandomInt(50, 99),
    
    // Run Defense
    tackle: getRandomInt(50, 99),
    hitPower: getRandomInt(50, 99),
    pursuit: getRandomInt(50, 99),
    
    // Physical
    strength: getRandomInt(70, 99),
    speed: isDT ? getRandomInt(50, 80) : getRandomInt(60, 90),
    acceleration: isDT ? getRandomInt(50, 85) : getRandomInt(60, 95),
    agility: getRandomInt(40, 90),
    stamina: getRandomInt(60, 99),
    
    // Mental
    awareness: getRandomInt(50, 95),
    playRecognition: getRandomInt(50, 95),
    
    // Development
    development: getRandomInt(30, 99),
    
    // Penalties
    offsidesTendency: getRandomInt(10, 50),
    
    // Position-specific attributes
    position: position,
    
    // Style (0 = Run Stopper, 100 = Pass Rusher)
    playStyle: getRandomInt(0, 100)
  };
};

// Generate stats for specific DL position
const generateDLStats = (position = null) => {
  // If no position specified, choose between DT and DE
  if (!position) {
    position = Math.random() > 0.5 ? 'DT' : 'DE';
  }
  
  const baseAttributes = generateBaseDLStats(position);
  const isDT = ['DT', 'NT'].includes(position);
  
  // Position-specific adjustments
  if (isDT) {
    // Defensive Tackle
    baseAttributes.strength = Math.min(99, baseAttributes.strength + 10);
    baseAttributes.powerMoves = Math.min(99, baseAttributes.powerMoves + 5);
    baseAttributes.speed = Math.max(50, baseAttributes.speed - 5);
    baseAttributes.agility = Math.max(40, baseAttributes.agility - 5);
  } else {
    // Defensive End / Edge
    baseAttributes.speed = Math.min(99, baseAttributes.speed + 5);
    baseAttributes.acceleration = Math.min(99, baseAttributes.acceleration + 5);
    baseAttributes.finesseMoves = Math.min(99, baseAttributes.finesseMoves + 5);
    baseAttributes.strength = Math.max(70, baseAttributes.strength - 5);
  }
  
  // Style adjustments
  if (baseAttributes.playStyle > 70) {
    // Pass Rusher
    baseAttributes.powerMoves = Math.min(99, baseAttributes.powerMoves + 10);
    baseAttributes.finesseMoves = Math.min(99, baseAttributes.finesseMoves + 10);
    baseAttributes.blockShedding = Math.max(50, baseAttributes.blockShedding - 5);
  } else if (baseAttributes.playStyle < 30) {
    // Run Stopper
    baseAttributes.strength = Math.min(99, baseAttributes.strength + 10);
    baseAttributes.blockShedding = Math.min(99, baseAttributes.blockShedding + 10);
    baseAttributes.tackle = Math.min(99, baseAttributes.tackle + 5);
    baseAttributes.powerMoves = Math.max(50, baseAttributes.powerMoves - 5);
  }
  
  // Calculate overall rating
  const overall = calculateDLOverall(baseAttributes, position);
  
  return {
    ...baseAttributes,
    overall
  };
};

// Calculate overall rating for DL
const calculateDLOverall = (stats, position) => {
  const isDT = ['DT', 'NT'].includes(position);
  
  if (isDT) {
    // Defensive Tackle rating (more emphasis on run stopping)
    return Math.round(
      (stats.strength * 0.2) +
      (stats.blockShedding * 0.2) +
      (stats.powerMoves * 0.15) +
      (stats.tackle * 0.15) +
      (stats.awareness * 0.1) +
      (stats.playRecognition * 0.1) +
      (stats.hitPower * 0.05) +
      (stats.finesseMoves * 0.05)
    );
  } else {
    // Defensive End / Edge rating (balanced between pass rush and run defense)
    return Math.round(
      (stats.powerMoves * 0.2) +
      (stats.finesseMoves * 0.2) +
      (stats.blockShedding * 0.15) +
      (stats.speed * 0.1) +
      (stats.acceleration * 0.1) +
      (stats.strength * 0.1) +
      (stats.awareness * 0.05) +
      (stats.playRecognition * 0.05) +
      (stats.tackle * 0.05)
    );
  }
};

// Generate specific DL archetype
const generateDLArchetype = (position, archetype) => {
  const stats = generateDLStats(position);
  
  switch (archetype) {
    case 'pass_rush':
      return {
        ...stats,
        playStyle: getRandomInt(70, 100),
        powerMoves: Math.min(99, stats.powerMoves + 10),
        finesseMoves: Math.min(99, stats.finesseMoves + 10),
        speed: Math.min(99, stats.speed + 5),
        acceleration: Math.min(99, stats.acceleration + 5),
        blockShedding: Math.max(50, stats.blockShedding - 5),
        tackle: Math.max(50, stats.tackle - 5),
        overall: calculateDLOverall({ ...stats, 
          powerMoves: Math.min(99, stats.powerMoves + 10),
          finesseMoves: Math.min(99, stats.finesseMoves + 10),
          speed: Math.min(99, stats.speed + 5),
          acceleration: Math.min(99, stats.acceleration + 5),
          blockShedding: Math.max(50, stats.blockShedding - 5),
          tackle: Math.max(50, stats.tackle - 5)
        }, stats.position)
      };
      
    case 'run_stuffer':
      return {
        ...stats,
        playStyle: getRandomInt(0, 30),
        strength: Math.min(99, stats.strength + 10),
        blockShedding: Math.min(99, stats.blockShedding + 10),
        tackle: Math.min(99, stats.tackle + 10),
        hitPower: Math.min(99, stats.hitPower + 5),
        powerMoves: Math.max(50, stats.powerMoves - 5),
        finesseMoves: Math.max(50, stats.finesseMoves - 5),
        overall: calculateDLOverall({ ...stats, 
          strength: Math.min(99, stats.strength + 10),
          blockShedding: Math.min(99, stats.blockShedding + 10),
          tackle: Math.min(99, stats.tackle + 10),
          hitPower: Math.min(99, stats.hitPower + 5),
          powerMoves: Math.max(50, stats.powerMoves - 5),
          finesseMoves: Math.max(50, stats.finesseMoves - 5)
        }, stats.position)
      };
      
    case 'versatile':
      return {
        ...stats,
        playStyle: getRandomInt(30, 70),
        powerMoves: Math.min(99, stats.powerMoves + 5),
        finesseMoves: Math.min(99, stats.finesseMoves + 5),
        blockShedding: Math.min(99, stats.blockShedding + 5),
        tackle: Math.min(99, stats.tackle + 5),
        strength: Math.min(99, stats.strength + 5),
        speed: Math.max(50, stats.speed - 3),
        overall: calculateDLOverall({ ...stats, 
          powerMoves: Math.min(99, stats.powerMoves + 5),
          finesseMoves: Math.min(99, stats.finesseMoves + 5),
          blockShedding: Math.min(99, stats.blockShedding + 5),
          tackle: Math.min(99, stats.tackle + 5),
          strength: Math.min(99, stats.strength + 5),
          speed: Math.max(50, stats.speed - 3)
        }, stats.position)
      };
      
    default:
      return stats;
  }
};

export { generateDLStats, generateDLArchetype, calculateDLOverall };
