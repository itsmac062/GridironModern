// Position configuration with depth for each position
export const POSITION_CONFIG = {
  Offense: [
    { position: 'QB', depth: 2 },
    { position: 'RB', depth: 3 },
    { position: 'WR', depth: 5 },
    { position: 'TE', depth: 3 },
    { position: 'LT', depth: 1 },
    { position: 'LG', depth: 1 },
    { position: 'C', depth: 1 },
    { position: 'RG', depth: 1 },
    { position: 'RT', depth: 1 },
  ],
  Defense: [
    { position: 'LE', depth: 1 },
    { position: 'DT', depth: 2 },
    { position: 'RE', depth: 1 },
    { position: 'LOLB', depth: 1 },
    { position: 'MLB', depth: 2 },
    { position: 'ROLB', depth: 1 },
    { position: 'CB', depth: 3 },
    { position: 'FS', depth: 1 },
    { position: 'SS', depth: 1 },
  ],
  Special: [
    { position: 'K', depth: 1 },
    { position: 'P', depth: 1 },
  ]
};

// Get position config by position abbreviation
export const getPositionConfig = (position) => {
  for (const category of Object.values(POSITION_CONFIG)) {
    const found = category.find(p => p.position === position);
    if (found) return found;
  }
  return null;
};
