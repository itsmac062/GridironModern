// Common first names for NFL players
const FIRST_NAMES = {
  common: [
    'James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph',
    'Thomas', 'Charles', 'Christopher', 'Daniel', 'Matthew', 'Anthony', 'Donald',
    'Mark', 'Paul', 'Steven', 'Andrew', 'Kenneth', 'Joshua', 'Kevin', 'Brian',
    'George', 'Edward', 'Ronald', 'Timothy', 'Jason', 'Jeffrey', 'Ryan', 'Jacob',
    'Gary', 'Nicholas', 'Eric', 'Stephen', 'Jonathan', 'Larry', 'Justin', 'Scott',
    'Brandon', 'Benjamin', 'Samuel', 'Gregory', 'Alexander', 'Patrick', 'Frank',
    'Raymond', 'Jack', 'Dennis', 'Jerry', 'Tyler', 'Aaron', 'Jose', 'Adam',
    'Nathan', 'Henry', 'Douglas', 'Zachary', 'Peter', 'Kyle', 'Ethan', 'Walter',
    'Noah', 'Jeremy', 'Christian', 'Keith', 'Roger', 'Terry', 'Austin', 'Sean',
    'Gerald', 'Carl', 'Harold', 'Dylan', 'Arthur', 'Lawrence', 'Jordan', 'Dennis',
    'Jesse', 'Bryan', 'Billy', 'Bruce', 'Gabriel', 'Logan', 'Albert', 'Willie',
    'Alan', 'Juan', 'Wayne', 'Elijah', 'Randy', 'Roy', 'Vincent', 'Ralph',
    'Eugene', 'Russell', 'Bobby', 'Mason', 'Philip', 'Louis'
  ],
  // More unique or modern first names
  unique: [
    'Dakota', 'Tristan', 'Sawyer', 'Brayden', 'Peyton', 'Spencer', 'Devin',
    'Cameron', 'Chase', 'Maverick', 'Jaxon', 'Grayson', 'Asher', 'Liam',
    'Noah', 'Elijah', 'Oliver', 'Lucas', 'Mason', 'Logan', 'Ethan', 'Miles',
    'Theo', 'Silas', 'Wesley', 'Malik', 'Amir', 'Darius', 'Kai', 'Enzo',
    'Jett', 'Zane', 'Knox', 'Beckham', 'Kyler', 'Jalen', 'Donovan', 'Tyson',
    'Kendrick', 'Trevon', 'Marquis', 'DeAndre', 'Tyrone', 'Jamal', 'Darnell',
    'Terrance', 'Malik', 'Darius', 'Tyrone', 'Jamal', 'Darnell', 'Terrance',
    'Malik', 'Darius', 'Tyrone', 'Jamal', 'Darnell', 'Terrance', 'Malik',
    'Darius', 'Tyrone', 'Jamal', 'Darnell', 'Terrance', 'Malik', 'Darius',
    'Tyrone', 'Jamal', 'Darnell', 'Terrance', 'Malik', 'Darius', 'Tyrone',
    'Jamal', 'Darnell', 'Terrance', 'Malik', 'Darius', 'Tyrone', 'Jamal',
    'Darnell', 'Terrance', 'Malik', 'Darius', 'Tyrone', 'Jamal', 'Darnell',
    'Terrance', 'Malik', 'Darius', 'Tyrone', 'Jamal', 'Darnell', 'Terrance'
  ]
};

// Common last names for NFL players
const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill',
  'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell',
  'Mitchell', 'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner',
  'Diaz', 'Parker', 'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris',
  'Morales', 'Murphy', 'Cook', 'Rogers', 'Gutierrez', 'Ortiz', 'Morgan',
  'Cooper', 'Peterson', 'Bailey', 'Reed', 'Kelly', 'Howard', 'Ramos', 'Kim',
  'Cox', 'Ward', 'Richardson', 'Watson', 'Brooks', 'Chavez', 'Wood', 'James',
  'Bennett', 'Gray', 'Mendoza', 'Ruiz', 'Hughes', 'Price', 'Alvarez', 'Castillo',
  'Sanders', 'Patel', 'Myers', 'Long', 'Ross', 'Foster', 'Jimenez'
];

// Common suffixes for last names
const SUFFIXES = ['Jr.', 'Sr.', 'II', 'III', 'IV', 'V'];

// Ethnicity-based name generation
const ETHNIC_NAMES = {
  // African American
  africanAmerican: {
    first: [
      'DeAndre', 'Tyrone', 'Jamal', 'Darnell', 'Terrance', 'Malik', 'Darius',
      'Tyrone', 'Jamal', 'Darnell', 'Terrance', 'Malik', 'Darius', 'Tyrone',
      'Jamal', 'Darnell', 'Terrance', 'Malik', 'Darius', 'Tyrone', 'Jamal',
      'Darnell', 'Terrance', 'Malik', 'Darius', 'Tyrone', 'Jamal', 'Darnell',
      'Terrance', 'Malik', 'Darius', 'Tyrone', 'Jamal', 'Darnell', 'Terrance',
      'Malik', 'Darius', 'Tyrone', 'Jamal', 'Darnell', 'Terrance', 'Malik',
      'Darius', 'Tyrone', 'Jamal', 'Darnell', 'Terrance', 'Malik', 'Darius'
    ],
    last: [
      'Washington', 'Jefferson', 'Williams', 'Jackson', 'Brown', 'Davis', 'Wilson',
      'Johnson', 'Jones', 'Robinson', 'Harris', 'Thomas', 'Taylor', 'Moore',
      'Anderson', 'Lewis', 'Lee', 'Walker', 'Hall', 'Allen', 'Young', 'Hernandez',
      'King', 'Wright', 'Lopez', 'Hill', 'Scott', 'Green', 'Adams', 'Baker',
      'Gonzalez', 'Nelson', 'Carter', 'Mitchell', 'Perez', 'Roberts', 'Turner',
      'Phillips', 'Campbell', 'Parker', 'Evans', 'Edwards', 'Collins', 'Stewart',
      'Flores', 'Morris', 'Rogers', 'Reed', 'Cook', 'Morgan', 'Bell', 'Murphy',
      'Bailey', 'Rivera', 'Cooper', 'Richardson', 'Cox', 'Howard', 'Ward',
      'Torres', 'Peterson', 'Gray', 'Ramirez', 'James', 'Watson', 'Brooks',
      'Kelly', 'Sanders', 'Price', 'Bennett', 'Wood', 'Barnes', 'Ross',
      'Henderson', 'Coleman', 'Jenkins', 'Perry', 'Powell', 'Long', 'Patterson',
      'Hughes', 'Washington', 'Butler', 'Simmons', 'Foster', 'Gonzales', 'Bryant',
      'Alexander', 'Russell', 'Griffin', 'Diaz', 'Hayes'
    ]
  },
  // Hispanic
  hispanic: {
    first: [
      'Jose', 'Juan', 'Luis', 'Carlos', 'Jorge', 'Miguel', 'Angel', 'Francisco',
      'Jesus', 'Antonio', 'Pedro', 'Alejandro', 'Manuel', 'Sergio', 'Mario',
      'Eduardo', 'Javier', 'Rafael', 'Daniel', 'Fernando', 'Ricardo', 'Oscar',
      'Andres', 'Raul', 'Hector', 'Diego', 'Gabriel', 'Roberto', 'Ramon',
      'Alberto', 'Santiago', 'Alfredo', 'Enrique', 'Ruben', 'Felipe', 'Victor',
      'Ivan', 'Arturo', 'Joaquin', 'Hugo', 'Eduardo', 'Sergio', 'Mario',
      'Alfonso', 'Adrian', 'Julio', 'Guillermo', 'Omar', 'Salvador', 'Emilio'
    ],
    last: [
      'Garcia', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
      'Perez', 'Sanchez', 'Ramirez', 'Torres', 'Flores', 'Rivera', 'Gomez',
      'Diaz', 'Reyes', 'Morales', 'Cruz', 'Ortiz', 'Gutierrez', 'Chavez',
      'Mendoza', 'Ruiz', 'Alvarez', 'Castillo', 'Jimenez', 'Moreno', 'Romero',
      'Alonso', 'Ortega', 'Delgado', 'Vargas', 'Castro', 'Vazquez', 'Ramos',
      'Suarez', 'Blanco', 'Serrano', 'Molina', 'Moran', 'Aguilar', 'Ochoa',
      'Medina', 'Vega', 'Rivas', 'Soto', 'Cortes', 'Garrido', 'Sanz', 'Iglesias',
      'Santos', 'Lorenzo', 'Dominguez', 'Herrera', 'Mora', 'Vicente', 'Aguirre',
      'Calvo', 'Vidal', 'Marquez', 'Carmona', 'Crespo', 'Leon', 'Herrero',
      'Peña', 'Prieto', 'Santana', 'Lozano', 'Guerrero', 'Cano', 'Mendez',
      'Carrasco', 'Pascual', 'Rojas', 'Sola', 'Soler', 'Moya', 'Esteban',
      'Rubio', 'Saez', 'Pastor', 'Velasco', 'Santiago', 'Benitez', 'Varela',
      'Mata', 'Rey', 'Lara', 'Bravo', 'Gallardo', 'Campos', 'Vera', 'Rico',
      'Galan', 'Pardo', 'Roldan', 'Quintero', 'Bernal', 'Villar', 'Pineda',
      'Palacios', 'Exposito', 'Benito', 'Varela', 'Bermudez', 'Blanco', 'Carrillo'
    ]
  },
  // Polynesian
  polynesian: {
    first: [
      'Tua', 'Marcus', 'Troy', 'Jake', 'Manti', 'Haloti', 'Troy', 'Jesse',
      'Nate', 'Isaac', 'Mana', 'Sione', 'Vai', 'Lofa', 'Deuce', 'Mitch',
      'Sua', 'Penei', 'Tevita', 'Alohi', 'Kendall', 'Solomon', 'Tanoa',
      'Maika', 'Viliami', 'Sekope', 'Vita', 'Alfred', 'Michael', 'Tevita'
    ],
    last: [
      'Tagovailoa', 'Mariota', 'Polamalu', 'Tatupu', 'Ngata', 'Aumavae-Laulu',
      'Sewell', 'Tufele', 'Tufaga', 'Tuipulotu', 'Tuiloma', 'Tupou', 'Tufele',
      'Tuioti', 'Tuiasosopo', 'Tuitama', 'Tukuafu', 'Tumua', 'Tupou', 'Tuioti',
      'Tuiasosopo', 'Tuitama', 'Tukuafu', 'Tumua', 'Tupou', 'Tuioti', 'Tuiasosopo',
      'Tuitama', 'Tukuafu', 'Tumua', 'Tupou', 'Tuioti', 'Tuiasosopo', 'Tuitama',
      'Tukuafu', 'Tumua', 'Tupou', 'Tuioti', 'Tuiasosopo', 'Tuitama', 'Tukuafu',
      'Tumua', 'Tupou', 'Tuioti', 'Tuiasosopo', 'Tuitama', 'Tukuafu', 'Tumua'
    ]
  }
};

// Generate a random name based on ethnicity
const generateName = (ethnicity = null) => {
  // If no ethnicity specified, choose one randomly based on NFL demographics
  if (!ethnicity) {
    const rand = Math.random() * 100;
    if (rand < 60) { // ~60% African American
      ethnicity = 'africanAmerican';
    } else if (rand < 85) { // ~25% White
      ethnicity = 'white';
    } else if (rand < 95) { // ~10% Hispanic
      ethnicity = 'hispanic';
    } else { // ~5% Polynesian/Other
      ethnicity = 'polynesian';
    }
  }

  let firstName, lastName;

  // Generate first name
  if (ethnicity === 'white') {
    // For white players, use common first names
    const nameType = Math.random() > 0.7 ? 'unique' : 'common';
    firstName = FIRST_NAMES[nameType][Math.floor(Math.random() * FIRST_NAMES[nameType].length)];
  } else {
    // For other ethnicities, use ethnic-specific first names
    const ethnicFirstNames = ETHNIC_NAMES[ethnicity]?.first || [];
    if (ethnicFirstNames.length > 0) {
      firstName = ethnicFirstNames[Math.floor(Math.random() * ethnicFirstNames.length)];
    } else {
      // Fallback to common names if no ethnic names available
      firstName = FIRST_NAMES.common[Math.floor(Math.random() * FIRST_NAMES.common.length)];
    }
  }

  // Generate last name
  if (ethnicity === 'white') {
    lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  } else {
    const ethnicLastNames = ETHNIC_NAMES[ethnicity]?.last || [];
    if (ethnicLastNames.length > 0) {
      lastName = ethnicLastNames[Math.floor(Math.random() * ethnicLastNames.length)];
    } else {
      lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    }
  }

  // Add suffix 5% of the time
  let suffix = '';
  if (Math.random() < 0.05) {
    suffix = ' ' + SUFFIXES[Math.floor(Math.random() * SUFFIXES.length)];
  }

  return {
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}${suffix}`,
    ethnicity
  };
};

// Generate a random nickname (optional)
const generateNickname = (firstName, lastName) => {
  const nicknames = [
    // First name based
    `"${firstName.charAt(0)}. ${lastName}"`,
    `"${firstName}"`,
    `"${firstName.substring(0, 3)}-Dog"`,
    
    // Last name based
    `"The ${lastName}"`,
    `"Big ${lastName}"`,
    `"${lastName}-Dawg"`,
    
    // Position/play style based
    `"The Missile"`,
    `"The Freak"`,
    `"The Beast"`,
    `"The Bulldozer"`,
    `"The Flash"`,
    `"The Rocket"`,
    `"The Hammer"`,
    `"The Terminator"`,
    `"The Hitman"`,
    `"The Assassin"`,
    `"The Punisher"`,
    `"The Enforcer"`,
    
    // Random fun nicknames
    `"Primetime"`,
    `"Megatron"`,
    `"Honey Badger"`,
    `"Beast Mode"`,
    `"The Law Firm"`,
    `"Shady"`,
    `"Action"`,
    `"Showtime"`,
    `"Primetime"`,
    `"Sweetness"`,
    `"The Bus"`,
    `"The Minister of Defense"`,
    `"The Fridge"`,
    `"Neon Deion"`,
    `"Megatron"`,
    `"Megatron"`,
    `"Megatron"`,
  ];
  
  // Only give a nickname 30% of the time
  return Math.random() < 0.3 ? nicknames[Math.floor(Math.random() * nicknames.length)] : '';
};

export { generateName, generateNickname };
