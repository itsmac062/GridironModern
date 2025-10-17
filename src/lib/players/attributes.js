import { getRandomInt, weightedRandom } from '../utils';

const generatePhysicalAttributes = (position, age) => {
  const baseAttributes = {
    speed: generateAttributeScore(40, 99, position, 'speed'),
    acceleration: generateAttributeScore(40, 99, position, 'acceleration'),
    strength: generateAttributeScore(40, 99, position, 'strength'),
    agility: generateAttributeScore(40, 99, position, 'agility'),
    jumping: generateAttributeScore(40, 99, position, 'jumping'),
    stamina: generateAttributeScore(40, 99, position, 'stamina'),
    injury: generateAttributeScore(40, 99, position, 'injury'),
    toughness: generateAttributeScore(40, 99, position, 'toughness'),
  };

  // Adjust for position-specific physical attributes
  adjustForPosition(baseAttributes, position);
  
  // Adjust for age
  adjustForAge(baseAttributes, age);

  return baseAttributes;
};

const generateMentalAttributes = (age) => {
  const baseAttributes = {
    awareness: getRandomInt(40, 99),
    composure: getRandomInt(40, 99),
    leadership: getRandomInt(30, 99),
    workEthic: getRandomInt(50, 99),
    discipline: getRandomInt(40, 99),
    footballIQ: getRandomInt(40, 99),
    playRecognition: getRandomInt(40, 99),
    confidence: getRandomInt(40, 99),
  };

  // Leadership and football IQ tend to improve with experience
  if (age > 27) {
    baseAttributes.leadership = Math.min(99, baseAttributes.leadership + getRandomInt(5, 15));
    baseAttributes.footballIQ = Math.min(99, baseAttributes.footballIQ + getRandomInt(5, 15));
    baseAttributes.playRecognition = Math.min(99, baseAttributes.playRecognition + getRandomInt(5, 15));
  }

  return baseAttributes;
};

const generateAttributeScore = (min, max, position, attribute) => {
  // Base score with some randomness
  let score = getRandomInt(min, max);
  
  // Position-specific adjustments
  score = applyPositionAdjustments(score, position, attribute);
  
  // Ensure score is within bounds
  return Math.max(min, Math.min(max, score));
};

const applyPositionAdjustments = (score, position, attribute) => {
  const positionAdjustments = {
    // Quarterbacks
    QB: {
      speed: -5,
      acceleration: -5,
      strength: -5,
      agility: -5,
      awareness: 10,
      composure: 10,
    },
    // Running Backs
    RB: {
      speed: 5,
      acceleration: 10,
      agility: 10,
      strength: -5,
    },
    // Wide Receivers
    WR: {
      speed: 10,
      acceleration: 10,
      jumping: 5,
      agility: 5,
      strength: -10,
    },
    // Offensive Line
    OT: {
      strength: 15,
      speed: -15,
      acceleration: -15,
      agility: -10,
    },
    OG: {
      strength: 15,
      speed: -15,
      acceleration: -15,
      agility: -10,
    },
    C: {
      strength: 10,
      awareness: 10,
      speed: -10,
      acceleration: -10,
    },
    // Defensive Line
    DT: {
      strength: 15,
      speed: -10,
      acceleration: -10,
    },
    DE: {
      strength: 10,
      speed: 5,
      acceleration: 5,
    },
    // Linebackers
    OLB: {
      speed: 5,
      acceleration: 5,
      strength: 5,
      agility: 5,
    },
    ILB: {
      speed: 0,
      acceleration: 0,
      strength: 5,
      awareness: 5,
    },
    // Defensive Backs
    CB: {
      speed: 10,
      acceleration: 15,
      agility: 10,
      jumping: 5,
      strength: -10,
    },
    S: {
      speed: 5,
      acceleration: 5,
      awareness: 5,
      jumping: 5,
    },
    // Special Teams
    K: {
      strength: -10,
      speed: -10,
      acceleration: -10,
    },
    P: {
      strength: -5,
      speed: -5,
      acceleration: -5,
    },
  };

  const adjustment = positionAdjustments[position]?.[attribute] || 0;
  return score + adjustment;
};

const adjustForPosition = (attributes, position) => {
  // This function makes more significant adjustments based on position
  switch (position) {
    case 'QB':
      attributes.awareness = Math.max(attributes.awareness, 60);
      attributes.composure = Math.max(attributes.composure, 60);
      break;
    case 'RB':
      attributes.speed = Math.max(attributes.speed, 70);
      attributes.acceleration = Math.max(attributes.acceleration, 75);
      break;
    case 'WR':
      attributes.speed = Math.max(attributes.speed, 75);
      attributes.acceleration = Math.max(attributes.acceleration, 75);
      break;
    case 'TE':
      attributes.strength = Math.max(attributes.strength, 65);
      attributes.catching = Math.max(attributes.catching || 0, 60);
      break;
    case 'OT':
    case 'OG':
    case 'C':
      attributes.strength = Math.max(attributes.strength, 80);
      break;
    case 'DT':
      attributes.strength = Math.max(attributes.strength, 85);
      break;
    case 'DE':
      attributes.strength = Math.max(attributes.strength, 75);
      break;
    case 'OLB':
    case 'ILB':
      attributes.tackling = Math.max(attributes.tackling || 0, 70);
      break;
    case 'CB':
      attributes.speed = Math.max(attributes.speed, 85);
      attributes.acceleration = Math.max(attributes.acceleration, 85);
      break;
    case 'S':
      attributes.awareness = Math.max(attributes.awareness, 70);
      break;
  }
};

const adjustForAge = (attributes, age) => {
  // Physical attributes peak around 27-28 and then decline
  if (age > 28) {
    const ageDecline = Math.min(10, (age - 28) * 1.5);
    
    attributes.speed = Math.max(40, attributes.speed - ageDecline);
    attributes.acceleration = Math.max(40, attributes.acceleration - ageDecline);
    attributes.agility = Math.max(40, attributes.agility - ageDecline);
    attributes.jumping = Math.max(40, attributes.jumping - ageDecline);
    
    // Strength and toughness decline more slowly
    attributes.strength = Math.max(40, attributes.strength - Math.floor(ageDecline * 0.7));
    attributes.toughness = Math.max(40, attributes.toughness - Math.floor(ageDecline * 0.5));
    
    // Injury risk increases with age
    attributes.injury = Math.max(40, attributes.injury - Math.floor(ageDecline * 1.2));
  }
  
  // Young players (under 24) have more room to grow
  if (age < 24) {
    const potentialBoost = (24 - age) * 2;
    
    attributes.speed = Math.min(99, attributes.speed + potentialBoost);
    attributes.acceleration = Math.min(99, attributes.acceleration + potentialBoost);
    attributes.agility = Math.min(99, attributes.agility + potentialBoost);
    attributes.strength = Math.min(99, attributes.strength + potentialBoost);
  }
};

export {
  generatePhysicalAttributes,
  generateMentalAttributes,
  generateAttributeScore,
  adjustForPosition,
  adjustForAge
};
