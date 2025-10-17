import { getRandomInt, weightedRandom } from '../../utils';

// Base LB attributes
const generateBaseLBStats = (position) => {
  const isILB = ['ILB', 'MLB'].includes(position);
  const isOLB = ['OLB', 'EDGE'].includes(position);
  
  return {
    // Tackling
    tackle: getRandomInt(60, 99),
    hitPower: getRandomInt(60, 99),
    pursuit: getRandomInt(60, 99),
    
    // Coverage
    manCoverage: getRandomInt(40, 90),
    zoneCoverage: getRandomInt(50, 95),
    playRecognition: getRandomInt(50, 95),
    
    // Pass Rush
    powerMoves: getRandomInt(40, 90),
    finesseMoves: getRandomInt(40, 90),
    blockShedding: getRandomInt(50, 95),
    
    // Physical
    speed: isILB ? getRandomInt(70, 90) : getRandomInt(75, 95),
    acceleration: isILB ? getRandomInt(70, 90) : getRandomInt(75, 95),
    agility: getRandomInt(60, 95),
    strength: isILB ? getRandomInt(65, 95) : getRandomInt(60, 90),
    stamina: getRandomInt(60, 99),
    
    // Mental
    awareness: getRandomInt(50, 95),
    
    // Development
    development: getRandomInt(30, 99),
    
    // Position-specific attributes
    position: position,
    
    // Style (0 = Coverage LB, 100 = Pass Rusher)
    playStyle: getRandomInt(0, 100)
  };
};

// Generate stats for specific LB position
const generateLBStats = (position = null) => {
  // If no position specified, choose between ILB and OLB
  if (!position) {
    position = Math.random() > 0.5 ? 'ILB' : 'OLB';
  }
  
  const baseAttributes = generateBaseLBStats(position);
  const isILB = ['ILB', 'MLB'].includes(position);
  const isOLB = ['OLB', 'EDGE'].includes(position);
  
  // Position-specific adjustments
  if (isILB) {
    // Inside Linebacker
    baseAttributes.awareness = Math.min(99, baseAttributes.awareness + 5);
    baseAttributes.playRecognition = Math.min(99, baseAttributes.playRecognition + 5);
    baseAttributes.zoneCoverage = Math.min(99, baseAttributes.zoneCoverage + 5);
    baseAttributes.speed = Math.max(70, baseAttributes.speed - 5);
    baseAttributes.acceleration = Math.max(70, baseAttributes.acceleration - 5);
  } else if (isOLB) {
    // Outside Linebacker
    baseAttributes.speed = Math.min(99, baseAttributes.speed + 5);
    baseAttributes.acceleration = Math.min(99, baseAttributes.acceleration + 5);
    baseAttributes.powerMoves = Math.min(99, baseAttributes.powerMoves + 5);
    baseAttributes.finesseMoves = Math.min(99, baseAttributes.finesseMoves + 5);
    baseAttributes.zoneCoverage = Math.max(50, baseAttributes.zoneCoverage - 5);
  }
  
  // Style adjustments
  if (baseAttributes.playStyle > 70) {
    // Pass Rusher
    baseAttributes.powerMoves = Math.min(99, baseAttributes.powerMoves + 10);
    baseAttributes.finesseMoves = Math.min(99, baseAttributes.finesseMoves + 10);
    baseAttributes.speed = Math.min(99, baseAttributes.speed + 5);
    baseAttributes.zoneCoverage = Math.max(40, baseAttributes.zoneCoverage - 10);
    baseAttributes.manCoverage = Math.max(40, baseAttributes.manCoverage - 10);
  } else if (baseAttributes.playStyle < 30) {
    // Coverage LB
    baseAttributes.zoneCoverage = Math.min(99, baseAttributes.zoneCoverage + 10);
    baseAttributes.manCoverage = Math.min(99, baseAttributes.manCoverage + 10);
    baseAttributes.awareness = Math.min(99, baseAttributes.awareness + 5);
    baseAttributes.speed = Math.min(99, baseAttributes.speed + 5);
    baseAttributes.acceleration = Math.min(99, baseAttributes.acceleration + 5);
    baseAttributes.powerMoves = Math.max(40, baseAttributes.powerMoves - 10);
    baseAttributes.finesseMoves = Math.max(40, baseAttributes.finesseMoves - 10);
  }
  
  // Calculate overall rating
  const overall = calculateLBOverall(baseAttributes, position);
  
  return {
    ...baseAttributes,
    overall
  };
};

// Calculate overall rating for LB
const calculateLBOverall = (stats, position) => {
  const isILB = ['ILB', 'MLB'].includes(position);
  
  if (isILB) {
    // Inside Linebacker rating (more emphasis on awareness and coverage)
    return Math.round(
      (stats.awareness * 0.2) +
      (stats.playRecognition * 0.2) +
      (stats.tackle * 0.15) +
      (stats.zoneCoverage * 0.15) +
      (stats.manCoverage * 0.1) +
      (stats.hitPower * 0.05) +
      (stats.blockShedding * 0.05) +
      (stats.speed * 0.05) +
      (stats.acceleration * 0.05)
    );
  } else {
    // Outside Linebacker rating (balanced between pass rush and coverage)
    return Math.round(
      (stats.speed * 0.15) +
      (stats.acceleration * 0.15) +
      (stats.powerMoves * 0.15) +
      (stats.finesseMoves * 0.15) +
      (stats.blockShedding * 0.1) +
      (stats.tackle * 0.1) +
      (stats.zoneCoverage * 0.1) +
      (stats.awareness * 0.05) +
      (stats.playRecognition * 0.05)
    );
  }
};

// Generate specific LB archetype
const generateLBArchetype = (position, archetype) => {
  const stats = generateLBStats(position);
  
  switch (archetype) {
    case 'pass_rush':
      return {
        ...stats,
        playStyle: getRandomInt(70, 100),
        powerMoves: Math.min(99, stats.powerMoves + 15),
        finesseMoves: Math.min(99, stats.finesseMoves + 15),
        speed: Math.min(99, stats.speed + 5),
        acceleration: Math.min(99, stats.acceleration + 5),
        blockShedding: Math.min(99, stats.blockShedding + 5),
        zoneCoverage: Math.max(40, stats.zoneCoverage - 10),
        manCoverage: Math.max(40, stats.manCoverage - 10),
        overall: calculateLBOverall({ ...stats, 
          powerMoves: Math.min(99, stats.powerMoves + 15),
          finesseMoves: Math.min(99, stats.finesseMoves + 15),
          speed: Math.min(99, stats.speed + 5),
          acceleration: Math.min(99, stats.acceleration + 5),
          blockShedding: Math.min(99, stats.blockShedding + 5),
          zoneCoverage: Math.max(40, stats.zoneCoverage - 10),
          manCoverage: Math.max(40, stats.manCoverage - 10)
        }, stats.position)
      };
      
    case 'coverage':
      return {
        ...stats,
        playStyle: getRandomInt(0, 30),
        zoneCoverage: Math.min(99, stats.zoneCoverage + 15),
        manCoverage: Math.min(99, stats.manCoverage + 15),
        awareness: Math.min(99, stats.awareness + 10),
        playRecognition: Math.min(99, stats.playRecognition + 10),
        speed: Math.min(99, stats.speed + 5),
        acceleration: Math.min(99, stats.acceleration + 5),
        powerMoves: Math.max(40, stats.powerMoves - 10),
        finesseMoves: Math.max(40, stats.finesseMoves - 10),
        overall: calculateLBOverall({ ...stats, 
          zoneCoverage: Math.min(99, stats.zoneCoverage + 15),
          manCoverage: Math.min(99, stats.manCoverage + 15),
          awareness: Math.min(99, stats.awareness + 10),
          playRecognition: Math.min(99, stats.playRecognition + 10),
          speed: Math.min(99, stats.speed + 5),
          acceleration: Math.min(99, stats.acceleration + 5),
          powerMoves: Math.max(40, stats.powerMoves - 10),
          finesseMoves: Math.max(40, stats.finesseMoves - 10)
        }, stats.position)
      };
      
    case 'run_stopper':
      return {
        ...stats,
        playStyle: getRandomInt(20, 50),
        tackle: Math.min(99, stats.tackle + 15),
        hitPower: Math.min(99, stats.hitPower + 15),
        blockShedding: Math.min(99, stats.blockShedding + 10),
        strength: Math.min(99, stats.strength + 10),
        speed: Math.max(70, stats.speed - 5),
        acceleration: Math.max(70, stats.acceleration - 5),
        zoneCoverage: Math.max(40, stats.zoneCoverage - 5),
        manCoverage: Math.max(40, stats.manCoverage - 5),
        overall: calculateLBOverall({ ...stats, 
          tackle: Math.min(99, stats.tackle + 15),
          hitPower: Math.min(99, stats.hitPower + 15),
          blockShedding: Math.min(99, stats.blockShedding + 10),
          strength: Math.min(99, stats.strength + 10),
          speed: Math.max(70, stats.speed - 5),
          acceleration: Math.max(70, stats.acceleration - 5),
          zoneCoverage: Math.max(40, stats.zoneCoverage - 5),
          manCoverage: Math.max(40, stats.manCoverage - 5)
        }, stats.position)
      };
      
    default:
      return stats;
  }
};

export { generateLBStats, generateLBArchetype, calculateLBOverall };
