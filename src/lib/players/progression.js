import { getRandomInt, weightedRandom, randomNormal } from '../utils';

// Development curves by age (0-100 scale)
const AGE_DEVELOPMENT_CURVES = {
  // QB: Peaks around 28-30, longer prime
  QB: [
    0,  // 20
    15, // 21
    30, // 22
    45, // 23
    60, // 24
    70, // 25
    80, // 26
    85, // 27
    90, // 28
    92, // 29
    93, // 30
    92, // 31
    90, // 32
    85, // 33
    80, // 34
    75, // 35
    70, // 36
    65, // 37
    60, // 38
    55, // 39
    50, // 40
  ],
  // RB: Peaks around 26-28, sharper decline
  RB: [
    0,  // 20
    20, // 21
    40, // 22
    60, // 23
    75, // 24
    85, // 25
    90, // 26
    92, // 27
    90, // 28
    85, // 29
    80, // 30
    75, // 31
    70, // 32
    65, // 33
    60, // 34
    55, // 35
    50, // 36
    45, // 37
    40, // 38
    35, // 39
    30, // 40
  ],
  // WR/TE: Peaks around 27-29, moderate decline
  WR: [
    0,  // 20
    15, // 21
    35, // 22
    50, // 23
    65, // 24
    75, // 25
    85, // 26
    90, // 27
    92, // 28
    90, // 29
    88, // 30
    85, // 31
    80, // 32
    75, // 33
    70, // 34
    65, // 35
    60, // 36
    55, // 37
    50, // 38
    45, // 39
    40, // 40
  ],
  // OL: Peaks around 28-32, slower decline
  OL: [
    0,  // 20
    10, // 21
    25, // 22
    40, // 23
    55, // 24
    65, // 25
    75, // 26
    82, // 27
    88, // 28
    90, // 29
    92, // 30
    90, // 31
    88, // 32
    85, // 33
    82, // 34
    80, // 35
    75, // 36
    70, // 37
    65, // 38
    60, // 39
    55, // 40
  ],
  // DL: Peaks around 27-30
  DL: [
    0,  // 20
    15, // 21
    30, // 22
    45, // 23
    60, // 24
    75, // 25
    85, // 26
    90, // 27
    92, // 28
    90, // 29
    88, // 30
    85, // 31
    82, // 32
    80, // 33
    75, // 34
    70, // 35
    65, // 36
    60, // 37
    55, // 38
    50, // 39
    45, // 40
  ],
  // LB: Peaks around 26-29
  LB: [
    0,  // 20
    15, // 21
    35, // 22
    50, // 23
    65, // 24
    80, // 25
    88, // 26
    92, // 27
    90, // 28
    88, // 29
    85, // 30
    82, // 31
    80, // 32
    75, // 33
    70, // 34
    65, // 35
    60, // 36
    55, // 37
    50, // 38
    45, // 39
    40, // 40
  ],
  // DB: Peaks around 26-28
  DB: [
    0,  // 20
    20, // 21
    40, // 22
    55, // 23
    70, // 24
    82, // 25
    88, // 26
    90, // 27
    88, // 28
    85, // 29
    82, // 30
    80, // 31
    75, // 32
    70, // 33
    65, // 34
    60, // 35
    55, // 36
    50, // 37
    45, // 38
    40, // 39
    35, // 40
  ],
  // K/P: Peaks late, declines slowly
  K: [
    0,  // 20
    10, // 21
    25, // 22
    40, // 23
    55, // 24
    65, // 25
    75, // 26
    82, // 27
    88, // 28
    90, // 29
    92, // 30
    92, // 31
    90, // 32
    88, // 33
    85, // 34
    82, // 35
    80, // 36
    78, // 37
    75, // 38
    72, // 39
    70, // 40
  ]
};

// Development traits that affect progression rate
const DEVELOPMENT_TRAITS = {
  // Development speed
  'Superstar': { devRate: 1.4, potentialBoost: 5, consistency: 0.9 },
  'Star': { devRate: 1.2, potentialBoost: 3, consistency: 0.8 },
  'Normal': { devRate: 1.0, potentialBoost: 0, consistency: 0.7 },
  'Slow': { devRate: 0.8, potentialBoost: -2, consistency: 0.6 },
  'Bust': { devRate: 0.6, potentialBoost: -5, consistency: 0.5 },
  
  // Development curve types
  'Early': { curve: 'early', peakAge: 24, declineStart: 28 },
  'Normal': { curve: 'normal', peakAge: 27, declineStart: 31 },
  'Late Bloomer': { curve: 'late', peakAge: 30, declineStart: 34 },
  
  // Injury proneness
  'Injury Prone': { injuryRisk: 1.5, durabilityDecline: 1.5 },
  'Durable': { injuryRisk: 0.7, durabilityDecline: 0.8 },
  'Iron Man': { injuryRisk: 0.5, durabilityDecline: 0.6 }
};

// Get position group for development curves
const getPositionGroup = (position) => {
  const pos = position.toUpperCase();
  
  if (['QB'].includes(pos)) return 'QB';
  if (['RB', 'FB'].includes(pos)) return 'RB';
  if (['WR', 'TE'].includes(pos)) return 'WR';
  if (['LT', 'LG', 'C', 'RG', 'RT', 'OL'].includes(pos)) return 'OL';
  if (['DT', 'DE', 'NT', 'DL'].includes(pos)) return 'DL';
  if (['MLB', 'ILB', 'OLB', 'LB'].includes(pos)) return 'LB';
  if (['CB', 'FS', 'SS', 'DB', 'NB', 'DB'].includes(pos)) return 'DB';
  if (['K', 'P', 'LS'].includes(pos)) return 'K';
  
  return 'NORMAL'; // Default
};

// Calculate age-based development factor (0-1)
const getAgeDevelopmentFactor = (age, position, devTrait = 'Normal') => {
  const positionGroup = getPositionGroup(position);
  const curve = AGE_DEVELOPMENT_CURVES[positionGroup] || AGE_DEVELOPMENT_CURVES['NORMAL'];
  
  // Adjust age index (0-20 corresponds to ages 20-40)
  const ageIndex = Math.min(Math.max(age - 20, 0), 20);
  let factor = curve[ageIndex] / 100;
  
  // Adjust based on development trait
  if (devTrait === 'Early') {
    // Earlier peak, steeper decline
    const peakAge = 24;
    if (age <= peakAge) {
      factor = Math.min(1, factor * (1 + (peakAge - age) * 0.05));
    } else {
      factor = factor * (1 - (age - peakAge) * 0.03);
    }
  } else if (devTrait === 'Late Bloomer') {
    // Slower start, later peak
    const peakAge = 30;
    if (age <= peakAge) {
      factor = factor * (0.8 + (age - 20) * 0.04);
    }
  }
  
  return Math.max(0.1, Math.min(1, factor));
};

// Calculate potential based on age and development trait
const calculatePotential = (basePotential, age, devTrait = 'Normal') => {
  const trait = DEVELOPMENT_TRAITS[devTrait] || {};
  const potentialBoost = trait.potentialBoost || 0;
  
  // Adjust potential based on age
  let adjustedPotential = basePotential + potentialBoost;
  
  // Cap potential based on age
  const maxPotentialByAge = [
    85, // 20
    87, // 21
    89, // 22
    91, // 23
    93, // 24
    95, // 25
    97, // 26
    99, // 27+
  ][Math.min(Math.max(age - 20, 0), 7)];
  
  return Math.min(adjustedPotential, maxPotentialByAge);
};

// Simulate a season of development for a player
const simulateSeasonDevelopment = (player, stats = {}) => {
  const {
    gamesPlayed = 16,
    gamesStarted = 0,
    performanceRating = 0, // -10 to +10
    injuries = [],
    trainingFocus = null,
    devTrait = 'Normal'
  } = stats;
  
  const trait = DEVELOPMENT_TRAITS[devTrait] || {};
  const positionGroup = getPositionGroup(player.position);
  const age = player.age || 22;
  
  // Calculate development factors
  const ageFactor = getAgeDevelopmentFactor(age, player.position, player.devTrait);
  const playTimeFactor = 0.5 + (gamesStarted / 16) * 0.5;
  const performanceFactor = 1 + (performanceRating * 0.02);
  const injuryFactor = injuries.length > 0 ? Math.pow(0.9, injuries.length) : 1;
  
  // Base development points for the season
  let devPoints = 100 * ageFactor * playTimeFactor * performanceFactor * injuryFactor * (trait.devRate || 1);
  
  // Apply random variation
  devPoints *= randomNormal(0.9, 1.1);
  
  // Apply training focus bonus
  if (trainingFocus) {
    // Additional dev points for focused attributes
    devPoints *= 1.2; // 20% bonus for focused training
  }
  
  // Distribute development to attributes
  return distributeAttributePoints(player, devPoints, trainingFocus);
};

// Distribute development points to player attributes
const distributeAttributePoints = (player, points, focus = null) => {
  const updatedPlayer = { ...player };
  const position = player.position;
  const positionGroup = getPositionGroup(position);
  
  // Attribute categories with weights
  const attributeCategories = {
    physical: ['speed', 'acceleration', 'agility', 'strength', 'jumping', 'stamina'],
    mental: ['awareness', 'playRecognition', 'vision', 'decisionMaking', 'clutch'],
    technical: getTechnicalAttributesByPosition(position)
  };
  
  // Base weights for attribute categories by position
  const positionWeights = {
    QB: { physical: 0.3, mental: 0.5, technical: 0.2 },
    RB: { physical: 0.6, mental: 0.2, technical: 0.2 },
    WR: { physical: 0.5, mental: 0.3, technical: 0.2 },
    TE: { physical: 0.5, mental: 0.2, technical: 0.3 },
    OL: { physical: 0.4, mental: 0.3, technical: 0.3 },
    DL: { physical: 0.5, mental: 0.2, technical: 0.3 },
    LB: { physical: 0.5, mental: 0.3, technical: 0.2 },
    DB: { physical: 0.6, mental: 0.3, technical: 0.1 },
    K: { physical: 0.3, mental: 0.4, technical: 0.3 },
    default: { physical: 0.4, mental: 0.3, technical: 0.3 }
  };
  
  // Get weights for player's position
  const weights = positionWeights[positionGroup] || positionWeights.default;
  
  // Adjust weights based on focus
  if (focus === 'physical') {
    weights.physical *= 1.5;
  } else if (focus === 'mental') {
    weights.mental *= 1.5;
  } else if (focus === 'technical') {
    weights.technical *= 1.5;
  }
  
  // Normalize weights
  const totalWeight = weights.physical + weights.mental + weights.technical;
  const physicalPoints = Math.round(points * (weights.physical / totalWeight));
  const mentalPoints = Math.round(points * (weights.mental / totalWeight));
  const technicalPoints = points - physicalPoints - mentalPoints;
  
  // Distribute points to each category
  distributeToCategory(updatedPlayer, attributeCategories.physical, physicalPoints);
  distributeToCategory(updatedPlayer, attributeCategories.mental, mentalPoints);
  distributeToCategory(updatedPlayer, attributeCategories.technical, technicalPoints);
  
  // Update overall rating
  updatedPlayer.overall = calculateOverallRating(updatedPlayer);
  
  return updatedPlayer;
};

// Helper to get technical attributes by position
function getTechnicalAttributesByPosition(position) {
  const pos = position.toUpperCase();
  
  if (pos === 'QB') {
    return ['throwPower', 'throwAccuracyShort', 'throwAccuracyMid', 'throwAccuracyDeep', 'throwOnTheRun', 'playAction'];
  } else if (['RB', 'FB'].includes(pos)) {
    return ['ballCarrierVision', 'elusiveness', 'trucking', 'catching', 'routeRunning', 'passBlock'];
  } else if (pos === 'WR') {
    return ['catching', 'catchInTraffic', 'routeRunning', 'release', 'spectacularCatch'];
  } else if (pos === 'TE') {
    return ['catching', 'routeRunning', 'runBlock', 'passBlock', 'release'];
  } else if (['LT', 'LG', 'C', 'RG', 'RT', 'OL'].includes(pos)) {
    return ['passBlock', 'runBlock', 'impactBlocking', 'leadBlock'];
  } else if (['DT', 'DE', 'DL'].includes(pos)) {
    return ['powerMoves', 'finesseMoves', 'blockShedding', 'tackle', 'hitPower'];
  } else if (['MLB', 'OLB', 'ILB', 'LB'].includes(pos)) {
    return ['tackle', 'hitPower', 'pursuit', 'manCoverage', 'zoneCoverage', 'playRecognition'];
  } else if (['CB', 'FS', 'SS', 'DB', 'NB'].includes(pos)) {
    return ['manCoverage', 'zoneCoverage', 'press', 'playRecognition', 'catchInTraffic'];
  } else if (['K', 'P'].includes(pos)) {
    return ['kickPower', 'kickAccuracy', 'kickReturn', 'kickAiming'];
  }
  
  return [];
}

// Helper to distribute points within a category
function distributeToCategory(player, attributes, points) {
  if (points <= 0 || attributes.length === 0) return;
  
  // Calculate points per attribute with some randomness
  const pointsPerAttr = Math.floor(points / attributes.length);
  const remainingPoints = points % attributes.length;
  
  // Distribute base points
  attributes.forEach(attr => {
    if (!player[attr]) return;
    
    // Calculate improvement (with diminishing returns)
    const current = player[attr];
    const potential = player.potential || 99;
    const roomToGrow = Math.max(0, potential - current);
    const improvement = Math.min(
      roomToGrow,
      pointsPerAttr * (0.5 + Math.random() * 0.5) // 0.5x to 1x points
    );
    
    player[attr] = Math.min(potential, current + improvement);
  });
  
  // Distribute remaining points randomly
  for (let i = 0; i < remainingPoints; i++) {
    const attr = attributes[Math.floor(Math.random() * attributes.length)];
    if (player[attr] < (player.potential || 99)) {
      player[attr] = Math.min((player.potential || 99), player[attr] + 1);
    }
  }
}

// Calculate overall rating based on position and attributes
function calculateOverallRating(player) {
  // This would use the same logic as in the position-specific generators
  // For now, return a simple average as a placeholder
  const attrs = Object.entries(player)
    .filter(([key, value]) => typeof value === 'number' && key !== 'overall' && key !== 'potential')
    .map(([_, value]) => value);
  
  if (attrs.length === 0) return 50;
  
  return Math.round(attrs.reduce((sum, val) => sum + val, 0) / attrs.length);
}

// Age a player by one year
const agePlayer = (player) => {
  const updatedPlayer = { ...player };
  updatedPlayer.age = (player.age || 22) + 1;
  
  // Physical attributes may decline with age
  if (updatedPlayer.age >= 28) {
    const ageFactor = Math.min(1, (updatedPlayer.age - 27) * 0.1); // Start decline after 27
    
    // Physical attributes that decline with age
    const physicalAttrs = ['speed', 'acceleration', 'agility', 'jumping', 'stamina'];
    physicalAttrs.forEach(attr => {
      if (updatedPlayer[attr]) {
        const decline = 1 - (ageFactor * 0.02); // Up to 2% decline per year after 27
        updatedPlayer[attr] = Math.max(40, Math.floor(updatedPlayer[attr] * decline));
      }
    });
    
    // Increase injury risk slightly with age
    if (updatedPlayer.injury) {
      updatedPlayer.injury = Math.max(40, updatedPlayer.injury - 1);
    }
  }
  
  // Mental attributes may improve with experience
  if (updatedPlayer.age <= 32) {
    const mentalAttrs = ['awareness', 'playRecognition', 'vision', 'decisionMaking'];
    mentalAttrs.forEach(attr => {
      if (updatedPlayer[attr] && updatedPlayer[attr] < 99) {
        updatedPlayer[attr] = Math.min(99, updatedPlayer[attr] + 1);
      }
    });
  }
  
  // Update overall rating
  updatedPlayer.overall = calculateOverallRating(updatedPlayer);
  
  return updatedPlayer;
};

export {
  simulateSeasonDevelopment,
  agePlayer,
  calculatePotential,
  getAgeDevelopmentFactor,
  DEVELOPMENT_TRAITS
};
