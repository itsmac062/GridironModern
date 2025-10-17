import { generatePlayer } from './players/playerGenerator';

// Generate a team of players
export const generateTeamRoster = (teamSize = 53) => {
  const roster = [];
  
  // Generate players for each position group with realistic distribution
  const positionCounts = {
    QB: 3, RB: 4, FB: 1, WR: 6, TE: 3,
    LT: 2, LG: 2, C: 2, RG: 2, RT: 2,
    DE: 4, DT: 4, OLB: 4, ILB: 4, CB: 6, S: 4,
    K: 1, P: 1, LS: 1
  };

  for (const [pos, count] of Object.entries(positionCounts)) {
    for (let i = 0; i < count; i++) {
      if (roster.length >= teamSize) break;
      
      const player = generatePlayer({ position: pos });
      
      // Format player data for the roster view
      roster.push({
        id: player.id,
        name: `${player.firstName} ${player.lastName}`,
        pos: player.position,
        age: player.age,
        ovr: Math.round(player.overallRating || 0),
        salary: formatSalary(player.contract?.yearlySalary || 0),
        years: player.contract?.years || 0,
        // Include the full player data for future use
        playerData: player
      });
    }
  }

  return roster;
};

// Format salary to display in a user-friendly way
const formatSalary = (salary) => {
  if (salary >= 1000000) {
    return `$${(salary / 1000000).toFixed(1)}M`;
  } else if (salary >= 1000) {
    return `$${Math.round(salary / 1000)}K`;
  }
  return `$${salary}`;
};

// Get a player's overall rating
const calculateOverallRating = (player) => {
  const ratings = [
    player.physicalAttributes?.overall,
    player.mentalAttributes?.overall,
    player.technicalAttributes?.overall,
    player.positionSpecificAttributes?.overall
  ].filter(Boolean);
  
  return Math.round(ratings.reduce((a, b) => a + b, 0) / ratings.length) || 0;
};

export const rosterUtils = {
  generateTeamRoster,
  formatSalary,
  calculateOverallRating
};
