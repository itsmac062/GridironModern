// Offensive positions and their attributes
import { getRandomInt } from '../utils';
import { generateQBStats } from './positions/quarterback';
import { generateRBStats } from './positions/runningback';
import { generateWRStats } from './positions/wideReceiver';
import { generateTEStats } from './positions/tightEnd';
import { generatePStats } from './positions/punter';

/**
 * Generates statistics for defensive backs (CB/S)
 * @returns {Object} DB statistics object
 */
export const generateDBStats = () => ({
  manCoverage: getRandomInt(60, 99),
  zoneCoverage: getRandomInt(60, 99),
  press: getRandomInt(50, 95),
  playRecognition: getRandomInt(50, 95),
  pursuit: getRandomInt(50, 95),
  tackle: getRandomInt(40, 90),
  hitPower: getRandomInt(40, 90),
  speed: getRandomInt(80, 99),
  acceleration: getRandomInt(80, 99),
  agility: getRandomInt(75, 99),
  jumping: getRandomInt(70, 99),
  stamina: getRandomInt(70, 99),
  injury: getRandomInt(70, 99),
  toughness: getRandomInt(70, 99),
  awareness: getRandomInt(50, 95),
  strength: getRandomInt(50, 85),
});

/**
 * Generates statistics for defensive linemen (DE/DT)
 * @returns {Object} DL statistics object
 */
export const generateDLStats = () => ({
  // Pass rush moves
  powerMoves: getRandomInt(60, 99),
  finesseMoves: getRandomInt(50, 95),
  blockShedding: getRandomInt(60, 99),
  
  // Run defense
  tackle: getRandomInt(60, 99),
  pursuit: getRandomInt(60, 95),
  playRecognition: getRandomInt(50, 95),
  
  // Physical attributes
  strength: getRandomInt(75, 99),
  speed: getRandomInt(60, 90),  // Slower than DBs but still mobile
  acceleration: getRandomInt(60, 90),
  agility: getRandomInt(50, 85),
  jumping: getRandomInt(50, 85),
  
  // Mental/physical
  stamina: getRandomInt(70, 99),
  injury: getRandomInt(70, 99),
  toughness: getRandomInt(70, 99),
  awareness: getRandomInt(50, 95),
  
  // Position-specific
  hitPower: getRandomInt(60, 99),
  impactBlocking: getRandomInt(60, 99)
});


/**
 * Generates statistics for linebackers (OLB/ILB)
 * @returns {Object} Linebacker statistics object
 */
export const generateLBStats = () => {
  const isOutsideLinebacker = Math.random() > 0.5;
  
  return {
    // Coverage skills
    zoneCoverage: getRandomInt(50, 95),
    manCoverage: getRandomInt(40, 90),
    
    // Pass rush
    powerMoves: isOutsideLinebacker ? getRandomInt(50, 90) : getRandomInt(40, 80),
    finesseMoves: isOutsideLinebacker ? getRandomInt(50, 95) : getRandomInt(40, 85),
    
    // Run defense
    tackle: getRandomInt(65, 99),
    hitPower: getRandomInt(60, 99),
    pursuit: getRandomInt(65, 99),
    blockShedding: getRandomInt(60, 99),
    playRecognition: getRandomInt(60, 99),
    
    // Physical attributes
    speed: getRandomInt(70, 95),  // Faster than DL, slower than DBs
    acceleration: getRandomInt(70, 95),
    agility: getRandomInt(60, 95),
    jumping: getRandomInt(60, 95),
    strength: getRandomInt(65, 99),
    
    // Mental/physical
    stamina: getRandomInt(70, 99),
    injury: getRandomInt(70, 99),
    toughness: getRandomInt(70, 99),
    awareness: getRandomInt(60, 99),
    
    // Position-specific
    impactBlocking: getRandomInt(60, 99),
    press: isOutsideLinebacker ? getRandomInt(40, 85) : getRandomInt(30, 75)
  };
};

/**
 * Generates statistics for offensive linemen (OT/OG/C)
 * @param {string} position - The specific OL position ('OT', 'OG', or 'C')
 * @returns {Object} Offensive lineman statistics object
 */
export const generateOLStats = (position = 'OT') => {
  const isTackle = position === 'OT';
  const isCenter = position === 'C';
  
  return {
    // Blocking skills
    passBlock: getRandomInt(60, 99),
    runBlock: getRandomInt(60, 99),
    impactBlocking: getRandomInt(65, 99),
    leadBlock: !isTackle ? getRandomInt(50, 95) : getRandomInt(30, 70),  // Higher for interior linemen
    
    // Physical attributes
    strength: getRandomInt(75, 99),
    speed: isTackle ? getRandomInt(45, 75) : getRandomInt(40, 70),  // Tackles are generally more athletic
    acceleration: isTackle ? getRandomInt(50, 80) : getRandomInt(45, 75),
    agility: getRandomInt(45, 80),
    jumping: getRandomInt(40, 75),
    stamina: getRandomInt(70, 99),
    
    // Mental/physical
    injury: getRandomInt(70, 99),
    toughness: getRandomInt(70, 99),
    awareness: getRandomInt(60, 99),
    
    // Position-specific
    runBlockPower: getRandomInt(65, 99),
    runBlockFinesse: getRandomInt(50, 95),
    passBlockPower: getRandomInt(65, 99),
    passBlockFinesse: getRandomInt(50, 95),
    
    // Center-specific
    ...(isCenter && {
      awareness: getRandomInt(70, 99),  // Higher awareness for centers
      strength: getRandomInt(70, 99)    // Often the strongest linemen
    }),
    
    // Tackle-specific
    ...(isTackle && {
      agility: getRandomInt(55, 90),    // More agile to handle edge rushers
      passBlock: getRandomInt(65, 99)   // Higher pass block for tackles
    })
  };
};

export const OFFENSIVE_POSITIONS = [
  {
    position: 'QB',
    attributes: ['throwingPower', 'throwingAccuracy', 'speed', 'awareness', 'breakTackle'],
    ratings: { min: 60, max: 99 },
    weight: { min: 195, max: 250 },
    height: { min: 72, max: 80 },
  },
  {
    position: 'RB',
    attributes: ['speed', 'acceleration', 'carrying', 'breakTackle', 'elusiveness'],
    ratings: { min: 55, max: 99 },
    weight: { min: 190, max: 240 },
    height: { min: 68, max: 74 },
  },
  {
    position: 'WR',
    attributes: ['catching', 'jumping', 'speed', 'routeRunning', 'release'],
    ratings: { min: 50, max: 99 },
    weight: { min: 170, max: 230 },
    height: { min: 70, max: 79 },
  },
  {
    position: 'TE',
    attributes: ['catching', 'runBlock', 'passBlock', 'jumping', 'strength'],
    ratings: { min: 50, max: 99 },
    weight: { min: 230, max: 280 },
    height: { min: 76, max: 82 },
  },
  {
    position: 'OT',
    attributes: ['passBlock', 'runBlock', 'strength', 'impactBlocking', 'stamina'],
    ratings: { min: 50, max: 99 },
    weight: { min: 300, max: 360 },
    height: { min: 76, max: 82 },
  },
  {
    position: 'OG',
    attributes: ['runBlock', 'passBlock', 'strength', 'impactBlocking', 'stamina'],
    ratings: { min: 50, max: 99 },
    weight: { min: 290, max: 350 },
    height: { min: 74, max: 80 },
  },
  {
    position: 'C',
    attributes: ['runBlock', 'passBlock', 'strength', 'awareness', 'impactBlocking'],
    ratings: { min: 55, max: 99 },
    weight: { min: 280, max: 340 },
    height: { min: 74, max: 78 },
  },
];

// Defensive positions and their attributes
export const DEFENSIVE_POSITIONS = [
  {
    position: 'DE',
    attributes: ['powerMoves', 'finesseMoves', 'blockShedding', 'tackle', 'pursuit'],
    ratings: { min: 50, max: 99 },
    weight: { min: 250, max: 320 },
    height: { min: 74, max: 80 },
  },
  {
    position: 'DT',
    attributes: ['strength', 'powerMoves', 'blockShedding', 'tackle', 'pursuit'],
    ratings: { min: 50, max: 99 },
    weight: { min: 290, max: 360 },
    height: { min: 73, max: 79 },
  },
  {
    position: 'OLB',
    attributes: ['tackle', 'pursuit', 'zoneCoverage', 'blockShedding', 'finesseMoves'],
    ratings: { min: 50, max: 99 },
    weight: { min: 225, max: 270 },
    height: { min: 72, max: 78 },
  },
  {
    position: 'ILB',
    attributes: ['tackle', 'pursuit', 'zoneCoverage', 'playRecognition', 'hitPower'],
    ratings: { min: 50, max: 99 },
    weight: { min: 230, max: 260 },
    height: { min: 72, max: 76 },
  },
  {
    position: 'CB',
    attributes: ['manCoverage', 'zoneCoverage', 'speed', 'acceleration', 'jumping'],
    ratings: { min: 50, max: 99 },
    weight: { min: 170, max: 220 },
    height: { min: 69, max: 75 },
  },
  {
    position: 'S',
    attributes: ['zoneCoverage', 'manCoverage', 'tackle', 'hitPower', 'playRecognition'],
    ratings: { min: 50, max: 99 },
    weight: { min: 185, max: 220 },
    height: { min: 70, max: 75 },
  },
];

// Special teams positions and their attributes
export const SPECIAL_TEAMS_POSITIONS = [
  {
    position: 'K',
    attributes: ['kickPower', 'kickAccuracy', 'awareness', 'stamina', 'toughness'],
    ratings: { min: 60, max: 99 },
    weight: { min: 170, max: 220 },
    height: { min: 68, max: 76 },
  },
  {
    position: 'P',
    attributes: ['kickPower', 'kickAccuracy', 'awareness', 'stamina', 'toughness'],
    ratings: { min: 60, max: 99 },
    weight: { min: 180, max: 230 },
    height: { min: 72, max: 78 },
  },
];

// Generate kicker stats
export const generateKStats = () => ({
  kickPower: Math.floor(Math.random() * 40) + 60, // 60-99
  kickAccuracy: Math.floor(Math.random() * 40) + 60, // 60-99
  awareness: Math.floor(Math.random() * 40) + 60, // 60-99
  stamina: Math.floor(Math.random() * 40) + 60, // 60-99
  toughness: Math.floor(Math.random() * 40) + 60, // 60-99
});

// Re-export position-specific stat generators
export { generateQBStats, generateRBStats, generateWRStats, generateTEStats, generatePStats };

// Combine all positions
export const ALL_POSITIONS = [
  ...OFFENSIVE_POSITIONS,
  ...DEFENSIVE_POSITIONS,
  ...SPECIAL_TEAMS_POSITIONS,
];

// Get position config by position abbreviation
export const getPositionConfig = (position) => {
  return ALL_POSITIONS.find(p => p.position === position) || null;
};

// All exports are done inline
