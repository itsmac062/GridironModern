import { getRandomInt, weightedRandom } from '../utils';

// Personality traits with descriptions and impacts
const PERSONALITY_TRAITS = {
  // Work Ethic
  workEthic: {
    levels: [
      { name: 'Lazy', weight: 5, impact: { development: -10, teamChemistry: -5 } },
      { name: 'Average', weight: 60, impact: { development: 0, teamChemistry: 0 } },
      { name: 'Hard Worker', weight: 25, impact: { development: 5, teamChemistry: 2 } },
      { name: 'Gym Rat', weight: 10, impact: { development: 10, teamChemistry: 5 } }
    ]
  },
  
  // Intelligence
  intelligence: {
    levels: [
      { name: 'Low Football IQ', weight: 10, impact: { awareness: -10, playRecognition: -10 } },
      { name: 'Average', weight: 60, impact: { awareness: 0, playRecognition: 0 } },
      { name: 'Smart', weight: 25, impact: { awareness: 5, playRecognition: 5 } },
      { name: 'Genius', weight: 5, impact: { awareness: 10, playRecognition: 10 } }
    ]
  },
  
  // Competitiveness
  competitiveness: {
    levels: [
      { name: 'Content', weight: 20, impact: { development: -5, clutch: -5 } },
      { name: 'Average', weight: 50, impact: { development: 0, clutch: 0 } },
      { name: 'Competitor', weight: 25, impact: { development: 5, clutch: 5 } },
      { name: 'Fierce Competitor', weight: 5, impact: { development: 10, clutch: 10 } }
    ]
  },
  
  // Leadership
  leadership: {
    levels: [
      { name: 'Locker Room Cancer', weight: 5, impact: { teamChemistry: -15, leadership: -10 } },
      { name: 'Neutral', weight: 60, impact: { teamChemistry: 0, leadership: 0 } },
      { name: 'Leader', weight: 25, impact: { teamChemistry: 10, leadership: 10 } },
      { name: 'Captain Material', weight: 10, impact: { teamChemistry: 20, leadership: 20 } }
    ]
  },
  
  // Durability
  durability: {
    levels: [
      { name: 'Injury Prone', weight: 10, impact: { injury: -15, toughness: -10 } },
      { name: 'Average', weight: 60, impact: { injury: 0, toughness: 0 } },
      { name: 'Durable', weight: 25, impact: { injury: 10, toughness: 5 } },
      { name: 'Iron Man', weight: 5, impact: { injury: 20, toughness: 10 } }
    ]
  },
  
  // Clutch
  clutch: {
    levels: [
      { name: 'Chokes Under Pressure', weight: 10, impact: { composure: -10, awareness: -5 } },
      { name: 'Average', weight: 60, impact: { composure: 0, awareness: 0 } },
      { name: 'Clutch Performer', weight: 25, impact: { composure: 10, awareness: 5 } },
      { name: 'Ice in Veins', weight: 5, impact: { composure: 20, awareness: 10 } }
    ]
  },
  
  // Team Player
  teamPlayer: {
    levels: [
      { name: 'Selfish', weight: 10, impact: { teamChemistry: -15, leadership: -10 } },
      { name: 'Average', weight: 60, impact: { teamChemistry: 0, leadership: 0 } },
      { name: 'Team Player', weight: 25, impact: { teamChemistry: 10, leadership: 5 } },
      { name: 'Ultimate Teammate', weight: 5, impact: { teamChemistry: 20, leadership: 10 } }
    ]
  },
  
  // Media Savvy
  mediaSavvy: {
    levels: [
      { name: 'Media Nightmare', weight: 10, impact: { marketability: -10, teamChemistry: -5 } },
      { name: 'Average', weight: 60, impact: { marketability: 0, teamChemistry: 0 } },
      { name: 'Media Friendly', weight: 25, impact: { marketability: 10, teamChemistry: 2 } },
      { name: 'Media Darling', weight: 5, impact: { marketability: 20, teamChemistry: 5 } }
    ]
  },
  
  // Off-Field Behavior
  offField: {
    levels: [
      { name: 'Troublemaker', weight: 5, impact: { teamChemistry: -15, marketability: -15 } },
      { name: 'Average', weight: 70, impact: { teamChemistry: 0, marketability: 0 } },
      { name: 'Good Citizen', weight: 20, impact: { teamChemistry: 5, marketability: 5 } },
      { name: 'Community Hero', weight: 5, impact: { teamChemistry: 10, marketability: 15 } }
    ]
  },
  
  // Contract Demands
  contractDemands: {
    levels: [
      { name: 'Team-Friendly', weight: 15, impact: { contractValue: -10, happiness: 5 } },
      { name: 'Fair', weight: 60, impact: { contractValue: 0, happiness: 0 } },
      { name: 'Expensive', weight: 20, impact: { contractValue: 10, happiness: -5 } },
      { name: 'Max Money', weight: 5, impact: { contractValue: 20, happiness: -10 } }
    ]
  },
  
  // Development
  development: {
    levels: [
      { name: 'Bust', weight: 10, impact: { potential: -15, development: -10 } },
      { name: 'Average', weight: 60, impact: { potential: 0, development: 0 } },
      { name: 'Developmental', weight: 20, impact: { potential: 10, development: 10 } },
      { name: 'Diamond in the Rough', weight: 10, impact: { potential: 20, development: 20 } }
    ]
  }
};

// Generate a set of personality traits for a player
const generatePersonalityTraits = () => {
  const traits = {};
  
  // Generate each trait
  for (const [traitName, traitData] of Object.entries(PERSONALITY_TRAITS)) {
    const levels = traitData.levels;
    const weights = levels.map(level => level.weight);
    const selectedLevel = weightedRandom(levels, weights);
    
    traits[traitName] = {
      name: selectedLevel.name,
      impact: selectedLevel.impact
    };
  }
  
  // Add some unique personality quirks
  traits.quirk = generatePersonalityQuirk();
  
  return traits;
};

// Generate a random personality quirk
const generatePersonalityQuirk = () => {
  const quirks = [
    'Superstitious',
    'Trash Talker',
    'Quiet Leader',
    'Film Room Junkie',
    'Gym Rat',
    'Practice Warrior',
    'Game Day Performer',
    'Clutch Performer',
    'Big Game Player',
    'Injury Comeback',
    'Underdog Story',
    'Draft Steal',
    'Draft Bust',
    'Fan Favorite',
    'Media Magnet',
    'Social Media Star',
    'Community Leader',
    'Charity Work',
    'Fashion Icon',
    'Business Minded',
    'Future Coach',
    'Future Broadcaster',
    'Team Captain',
    'Locker Room Leader',
    'Mentor to Rookies',
    'Veteran Presence',
    'Rising Star',
    'Franchise Player',
    'One Team Player',
    'Journeyman',
    'Injury Prone',
    'Iron Man',
    'Clutch Performer',
    'Big Play Threat',
    'Red Zone Specialist',
    'Third Down Back',
    'Slot Receiver',
    'Deep Threat',
    'Possession Receiver',
    'Blocking Tight End',
    'Pass Catching Back',
    'Power Back',
    'Speed Rusher',
    'Run Stopper',
    'Cover Corner',
    'Ball Hawk',
    'Hard Hitter',
    'Special Teams Ace',
    'Kick Return Specialist',
    'Punt Return Specialist',
    'Gunner',
    'Long Snapper',
    'Holder',
    'Kickoff Specialist',
    'Punt Specialist',
    'Field Goal Specialist'
  ];
  
  // Return 1-3 random quirks
  const numQuirks = getRandomInt(1, 4);
  const selectedQuirks = [];
  
  while (selectedQuirks.length < numQuirks) {
    const quirk = quirks[getRandomInt(0, quirks.length - 1)];
    if (!selectedQuirks.includes(quirk)) {
      selectedQuirks.push(quirk);
    }
  }
  
  return selectedQuirks;
};

// Calculate the overall personality type based on traits
const calculatePersonalityType = (traits) => {
  // This is a simplified version - you could make this more sophisticated
  const leadershipScore = traits.leadership.name === 'Captain Material' ? 2 : 
                        traits.leadership.name === 'Leader' ? 1 : 0;
  
  const workEthicScore = traits.workEthic.name === 'Gym Rat' ? 2 :
                        traits.workEthic.name === 'Hard Worker' ? 1 : 0;
  
  const teamPlayerScore = traits.teamPlayer.name === 'Ultimate Teammate' ? 2 :
                         traits.teamPlayer.name === 'Team Player' ? 1 : 0;
  
  const totalScore = leadershipScore + workEthicScore + teamPlayerScore;
  
  if (totalScore >= 5) return 'Franchise Leader';
  if (totalScore >= 3) return 'Team Leader';
  if (totalScore >= 1) return 'Role Player';
  return 'Lone Wolf';
};

// Generate a personality summary based on traits
const generatePersonalitySummary = (traits) => {
  const type = calculatePersonalityType(traits);
  const strengths = [];
  const weaknesses = [];
  
  // Analyze strengths and weaknesses
  if (traits.workEthic.name === 'Gym Rat') strengths.push('Incredible work ethic');
  if (traits.leadership.name === 'Captain Material') strengths.push('Natural leader');
  if (traits.teamPlayer.name === 'Ultimate Teammate') strengths.push('Great team player');
  if (traits.mediaSavvy.name === 'Media Darling') strengths.push('Media friendly');
  if (traits.offField.name === 'Community Hero') strengths.push('Community leader');
  
  if (traits.workEthic.name === 'Lazy') weaknesses.push('Questionable work ethic');
  if (traits.leadership.name === 'Locker Room Cancer') weaknesses.push('Negative influence');
  if (traits.teamPlayer.name === 'Selfish') weaknesses.push('Selfish attitude');
  if (traits.mediaSavvy.name === 'Media Nightmare') weaknesses.push('Media trouble');
  if (traits.offField.name === 'Troublemaker') weaknesses.push('Off-field issues');
  
  // Add some random positive/negative traits if not enough
  if (strengths.length < 2) {
    const potentialStrengths = [
      'High football IQ',
      'Great competitor',
      'Durable player',
      'Clutch performer',
      'Consistent performer',
      'High character',
      'Great teammate',
      'Hard worker',
      'Natural leader',
      'High motor',
      'Great intangibles',
      'High football character',
      'Great work ethic',
      'Team-first mentality',
      'High energy',
      'Great attitude',
      'Coachable',
      'High football IQ',
      'Great competitor',
      'Durable player',
      'Clutch performer',
      'Consistent performer',
      'High character',
      'Great teammate',
      'Hard worker',
      'Natural leader',
      'High motor',
      'Great intangibles',
      'High football character',
      'Great work ethic',
      'Team-first mentality',
      'High energy',
      'Great attitude',
      'Coachable'
    ];
    
    while (strengths.length < 2) {
      const strength = potentialStrengths[getRandomInt(0, potentialStrengths.length - 1)];
      if (!strengths.includes(strength)) {
        strengths.push(strength);
      }
    }
  }
  
  if (weaknesses.length < 2) {
    const potentialWeaknesses = [
      'Needs to improve work ethic',
      'Questionable character',
      'Injury concerns',
      'Inconsistent performer',
      'Needs to improve intangibles',
      'Needs to improve football IQ',
      'Needs to improve leadership',
      'Needs to improve work ethic',
      'Needs to improve character',
      'Needs to improve durability',
      'Needs to improve consistency',
      'Needs to improve intangibles',
      'Needs to improve football IQ',
      'Needs to improve leadership',
      'Needs to improve work ethic',
      'Needs to improve character',
      'Needs to improve durability',
      'Needs to improve consistency',
      'Needs to improve intangibles',
      'Needs to improve football IQ',
      'Needs to improve leadership'
    ];
    
    while (weaknesses.length < 2) {
      const weakness = potentialWeaknesses[getRandomInt(0, potentialWeaknesses.length - 1)];
      if (!weaknesses.includes(weakness)) {
        weaknesses.push(weakness);
      }
    }
  }
  
  return {
    type,
    strengths,
    weaknesses,
    summary: `${type} with ${strengths[0].toLowerCase()} and ${strengths[1].toLowerCase()}, but ${weaknesses[0].toLowerCase()} and ${weaknesses[1].toLowerCase()}.`
  };
};

export {
  generatePersonalityTraits,
  generatePersonalityQuirk,
  calculatePersonalityType,
  generatePersonalitySummary
};
