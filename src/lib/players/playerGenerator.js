import { getRandomInt, weightedRandom } from '../utils';
import { generateName } from './names';
import { generatePhysicalAttributes, generateMentalAttributes } from './attributes';
import { generatePersonalityTraits } from './traits';
import { 
  generateQBStats, 
  generateRBStats, 
  generateWRStats, 
  generateTEStats, 
  generateOLStats, 
  generateDLStats, 
  generateLBStats, 
  generateDBStats, 
  generateKStats, 
  generatePStats 
} from './positions';

const POSITIONS = {
  QB: 'QB',
  RB: 'RB',
  WR: 'WR',
  TE: 'TE',
  OT: 'OT',
  OG: 'OG',
  C: 'C',
  DT: 'DT',
  DE: 'DE',
  OLB: 'OLB',
  ILB: 'ILB',
  CB: 'CB',
  S: 'S',
  K: 'K',
  P: 'P'
};

const POSITION_WEIGHTS = {
  [POSITIONS.QB]: 3,
  [POSITIONS.RB]: 8,
  [POSITIONS.WR]: 10,
  [POSITIONS.TE]: 5,
  [POSITIONS.OT]: 8,
  [POSITIONS.OG]: 8,
  [POSITIONS.C]: 4,
  [POSITIONS.DT]: 6,
  [POSITIONS.DE]: 6,
  [POSITIONS.OLB]: 6,
  [POSITIONS.ILB]: 5,
  [POSITIONS.CB]: 10,
  [POSITIONS.S]: 6,
  [POSITIONS.K]: 1,
  [POSITIONS.P]: 1
};

const POSITION_GROUPS = {
  [POSITIONS.QB]: 'QB',
  [POSITIONS.RB]: 'RB',
  [POSITIONS.WR]: 'WR',
  [POSITIONS.TE]: 'TE',
  [POSITIONS.OT]: 'OL',
  [POSITIONS.OG]: 'OL',
  [POSITIONS.C]: 'OL',
  [POSITIONS.DT]: 'DL',
  [POSITIONS.DE]: 'DL',
  [POSITIONS.OLB]: 'LB',
  [POSITIONS.ILB]: 'LB',
  [POSITIONS.CB]: 'DB',
  [POSITIONS.S]: 'DB',
  [POSITIONS.K]: 'K',
  [POSITIONS.P]: 'P'
};

const POSITION_ABBREVIATIONS = {
  [POSITIONS.QB]: 'QB',
  [POSITIONS.RB]: 'RB',
  [POSITIONS.WR]: 'WR',
  [POSITIONS.TE]: 'TE',
  [POSITIONS.OT]: 'OT',
  [POSITIONS.OG]: 'OG',
  [POSITIONS.C]: 'C',
  [POSITIONS.DT]: 'DT',
  [POSITIONS.DE]: 'DE',
  [POSITIONS.OLB]: 'OLB',
  [POSITIONS.ILB]: 'ILB',
  [POSITIONS.CB]: 'CB',
  [POSITIONS.S]: 'S',
  [POSITIONS.K]: 'K',
  [POSITIONS.P]: 'P'
};

const POSITION_NAMES = {
  [POSITIONS.QB]: 'Quarterback',
  [POSITIONS.RB]: 'Running Back',
  [POSITIONS.WR]: 'Wide Receiver',
  [POSITIONS.TE]: 'Tight End',
  [POSITIONS.OT]: 'Offensive Tackle',
  [POSITIONS.OG]: 'Offensive Guard',
  [POSITIONS.C]: 'Center',
  [POSITIONS.DT]: 'Defensive Tackle',
  [POSITIONS.DE]: 'Defensive End',
  [POSITIONS.OLB]: 'Outside Linebacker',
  [POSITIONS.ILB]: 'Inside Linebacker',
  [POSITIONS.CB]: 'Cornerback',
  [POSITIONS.S]: 'Safety',
  [POSITIONS.K]: 'Kicker',
  [POSITIONS.P]: 'Punter'
};

const POSITION_TYPES = {
  OFFENSE: [
    POSITIONS.QB, POSITIONS.RB, POSITIONS.WR, 
    POSITIONS.TE, POSITIONS.OT, POSITIONS.OG, POSITIONS.C
  ],
  DEFENSE: [
    POSITIONS.DT, POSITIONS.DE, POSITIONS.OLB, 
    POSITIONS.ILB, POSITIONS.CB, POSITIONS.S
  ],
  SPECIAL_TEAMS: [POSITIONS.K, POSITIONS.P]
};

const generatePlayer = (options = {}) => {
  const position = options.position || getRandomPosition();
  const age = options.age || getRandomInt(20, 35);
  const draftYear = new Date().getFullYear() - (age - 22);
  
  const player = {
    // Core Identity
    id: generatePlayerId(),
    firstName: '',
    lastName: '',
    fullName: '',
    position,
    positionGroup: POSITION_GROUPS[position],
    positionName: POSITION_NAMES[position],
    jerseyNumber: generateJerseyNumber(position),
    age,
    birthDate: generateBirthDate(age),
    height: generateHeight(position),
    weight: generateWeight(position),
    dominantHand: Math.random() > 0.1 ? 'Right' : 'Left',
    college: generateCollege(),
    draftStatus: generateDraftStatus(draftYear),
    yearsPro: age - 22,
    
    // Attributes
    physical: generatePhysicalAttributes(position, age),
    mental: generateMentalAttributes(age),
    technical: generateTechnicalAttributes(position),
    
    // Development
    overall: 0, // Will be calculated
    potential: 0, // Will be calculated
    developmentTrait: generateDevelopmentTrait(age),
    
    // Personality & Traits
    personality: generatePersonalityTraits(),
    
    // Career
    stats: {},
    awards: [],
    injuryHistory: [],
    contract: null,
    
    // Metadata
    isGenerated: true,
    lastUpdated: new Date().toISOString()
  };
  
  // Generate position-specific attributes
  generatePositionSpecificAttributes(player);
  
  // Calculate overall and potential
  calculateRatings(player);
  
  return player;
};

const getRandomPosition = () => {
  const positions = Object.keys(POSITION_WEIGHTS);
  const weights = Object.values(POSITION_WEIGHTS);
  return weightedRandom(positions, weights);
};

const generatePlayerId = () => {
  return 'P' + Math.random().toString(36).substr(2, 9).toUpperCase();
};

const generateJerseyNumber = (position) => {
  // NFL position-based number ranges
  const ranges = {
    QB: [1, 19],
    RB: [20, 49],
    WR: [10, 19, 80, 89],
    TE: [80, 89],
    OL: [50, 79],
    DL: [50, 79, 90, 99],
    LB: [40, 59, 90, 99],
    DB: [20, 49],
    K: [1, 19],
    P: [1, 19]
  };
  
  const group = POSITION_GROUPS[position];
  const range = ranges[group];
  
  if (range.length === 2) {
    return getRandomInt(range[0], range[1]);
  } else {
    // For positions with multiple valid ranges
    const rangeIdx = Math.floor(Math.random() * (range.length / 2)) * 2;
    return getRandomInt(range[rangeIdx], range[rangeIdx + 1]);
  }
};

const generateBirthDate = (age) => {
  const now = new Date();
  const birthYear = now.getFullYear() - age;
  const birthMonth = getRandomInt(1, 12);
  const daysInMonth = new Date(birthYear, birthMonth, 0).getDate();
  const birthDay = getRandomInt(1, daysInMonth);
  
  return new Date(birthYear, birthMonth - 1, birthDay).toISOString().split('T')[0];
};

const generateHeight = (position) => {
  // Height in inches
  const baseHeights = {
    QB: 75,    // 6'3"
    RB: 70,    // 5'10"
    WR: 72,    // 6'0"
    TE: 77,    // 6'5"
    OT: 78,    // 6'6"
    OG: 76,    // 6'4"
    C: 76,     // 6'4"
    DT: 75,    // 6'3"
    DE: 76,    // 6'4"
    OLB: 74,   // 6'2"
    ILB: 73,   // 6'1"
    CB: 71,    // 5'11"
    S: 72,     // 6'0"
    K: 72,     // 6'0"
    P: 74      // 6'2"
  };
  
  const baseHeight = baseHeights[position] || 72;
  const variance = getRandomInt(-3, 3);
  return Math.max(66, Math.min(84, baseHeight + variance));
};

const generateWeight = (position) => {
  // Weight in lbs
  const baseWeights = {
    QB: 225,
    RB: 215,
    WR: 200,
    TE: 255,
    OT: 315,
    OG: 310,
    C: 300,
    DT: 310,
    DE: 285,
    OLB: 245,
    ILB: 240,
    CB: 195,
    S: 205,
    K: 190,
    P: 210
  };
  
  const baseWeight = baseWeights[position] || 220;
  const variance = getRandomInt(-20, 20);
  return Math.max(170, Math.min(400, baseWeight + variance));
};

const generateCollege = () => {
  // This would be expanded with a real list of colleges
  const colleges = [
    'Alabama', 'Clemson', 'Ohio State', 'Georgia', 'LSU',
    'Oklahoma', 'Notre Dame', 'Michigan', 'USC', 'Texas',
    'Florida', 'Miami', 'Penn State', 'Oregon', 'Auburn',
    'Texas A&M', 'Florida State', 'Tennessee', 'Wisconsin', 'Iowa'
  ];
  return colleges[Math.floor(Math.random() * colleges.length)];
};

const generateDraftStatus = (draftYear) => {
  const currentYear = new Date().getFullYear();
  const yearsSinceDraft = currentYear - draftYear;
  
  if (yearsSinceDraft < 0) {
    // Future draft pick
    return {
      year: draftYear,
      round: getRandomInt(1, 7),
      pick: getRandomInt(1, 32),
      team: 'Draft Prospect'
    };
  } else {
    // Already drafted or undrafted
    if (Math.random() > 0.2) {
      return {
        year: draftYear,
        round: getRandomInt(1, 7),
        pick: getRandomInt(1, 256),
        team: 'Team ' + String.fromCharCode(65 + Math.floor(Math.random() * 26)),
        draftClass: draftYear
      };
    } else {
      return {
        year: draftYear,
        undrafted: true,
        team: 'FA',
        draftClass: draftYear
      };
    }
  }
};

const generateDevelopmentTrait = (age) => {
  if (age <= 24) {
    // Younger players more likely to be fast developers
    const traits = ['Normal', 'Normal', 'Normal', 'Star', 'Star', 'Superstar'];
    return traits[Math.floor(Math.random() * traits.length)];
  } else if (age >= 30) {
    // Older players more likely to regress
    const traits = ['Normal', 'Normal', 'Normal', 'Injury Prone', 'Injury Prone', 'Regressing'];
    return traits[Math.floor(Math.random() * traits.length)];
  } else {
    // Prime age players
    const traits = ['Normal', 'Normal', 'Normal', 'Star', 'Injury Prone'];
    return traits[Math.floor(Math.random() * traits.length)];
  }
};

const generateTechnicalAttributes = (position) => {
  switch (POSITION_GROUPS[position]) {
    case 'QB':
      return generateQBStats();
    case 'RB':
      return generateRBStats();
    case 'WR':
      return generateWRStats();
    case 'TE':
      return generateTEStats();
    case 'OL':
      return generateOLStats(position);
    case 'DL':
      return generateDLStats(position);
    case 'LB':
      return generateLBStats(position);
    case 'DB':
      return generateDBStats(position);
    case 'K':
      return generateKStats();
    case 'P':
      return generatePStats();
    default:
      return {};
  }
};

const generatePositionSpecificAttributes = (player) => {
  // This would be implemented to add position-specific attributes
  // based on the player's position and other characteristics
};

const calculateRatings = (player) => {
  // This would be implemented to calculate overall and potential ratings
  // based on the player's attributes, age, and development trait
  
  // Placeholder implementation
  const baseRating = 50 + Math.random() * 30; // 50-80
  const potentialVariance = 5 + Math.random() * 10; // 5-15
  
  player.overall = Math.round(baseRating);
  player.potential = Math.min(99, Math.round(baseRating + potentialVariance));
};

export {
  generatePlayer,
  POSITIONS,
  POSITION_GROUPS,
  POSITION_ABBREVIATIONS,
  POSITION_NAMES,
  POSITION_TYPES
};
