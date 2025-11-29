import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const TOTAL_USERS = 1000;
const TOTAL_SKILLS = 1000;
const TOTAL_USER_SKILLS = 2400;
const TOTAL_REQUESTS = 500;
const TOTAL_OFFERS = 500;
const TOTAL_MATCHES = 300;
const TOTAL_TRANSACTIONS = 300;
const TOTAL_RATINGS = 300;
const TOTAL_LEADERBOARD = 300;

const firstNames = [
  'Aarav','Ishita','Kabir','Diya','Advait','Vivaan','Charvi','Navya','Reyansh','Lavanya',
  'Vihaan','Kiara','Arjun','Sara','Ira','Viha','Rudra','Ananya','Myra','Atharv',
  'Riya','Kian','Zara','Shaurya','Anika','Dev','Amaira','Kaira','Pranav','Mira',
  'Neil','Tara','Rohan','Saanvi','Krish','Anvi','Yuvan','Meera','Ayan','Aashi'
];

const lastNames = [
  'Sharma','Verma','Iyer','Patel','Rao','Kapoor','Bose','Singh','Chopra','Nair',
  'Reddy','Das','Sen','Malhotra','Bhandari','Mehta','Khanna','Sawant','Pillai','Bhatt',
  'Kulkarni','Bakshi','Roy','Dutta','Goswami','Mahajan','Pandey','Tyagi','Gill','Ahluwalia',
  'Grover','Chhabra','Kohli','Kaul','Deshmukh','Naik','Pathak','Talwar','Trivedi','Upadhyay'
];

const cities = [
  'Delhi','Mumbai','Bengaluru','Hyderabad','Chennai','Pune','Ahmedabad','Kolkata','Surat','Jaipur',
  'Lucknow','Indore','Bhopal','Chandigarh','Noida','Gurugram','Nagpur','Vadodara','Patna','Kochi',
  'Coimbatore','Vizag','Rajkot','Ranchi','Mysuru','Dehradun','Goa','Udaipur','Guwahati','Agra'
];

const countries = ['India','Singapore','UAE','Canada','UK','USA','Germany','Australia'];

const timezones = ['UTC+5:30','UTC+4:00','UTC+8:00','UTC+1:00','UTC-5:00','UTC+10:00'];

const skillTopics = [
  { name: 'React', category: 'Frontend' },
  { name: 'Vue', category: 'Frontend' },
  { name: 'Angular', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express', category: 'Backend' },
  { name: 'Django', category: 'Backend' },
  { name: 'Flask', category: 'Backend' },
  { name: 'Spring Boot', category: 'Backend' },
  { name: 'SQL', category: 'Database' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MySQL', category: 'Database' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'DevOps', category: 'DevOps' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Kubernetes', category: 'DevOps' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Azure', category: 'Cloud' },
  { name: 'GCP', category: 'Cloud' },
  { name: 'Figma', category: 'Design' },
  { name: 'UI/UX', category: 'Design' },
  { name: 'Graphic Design', category: 'Design' },
  { name: 'Illustrator', category: 'Design' },
  { name: 'Content Writing', category: 'Content' },
  { name: 'SEO Strategy', category: 'Content' },
  { name: 'Copywriting', category: 'Content' },
  { name: 'Public Speaking', category: 'Soft Skills' },
  { name: 'Career Coaching', category: 'Soft Skills' },
  { name: 'Data Analysis', category: 'Data' },
  { name: 'Power BI', category: 'Data' },
  { name: 'Tableau', category: 'Data' },
  { name: 'Machine Learning', category: 'AI/ML' },
  { name: 'Deep Learning', category: 'AI/ML' },
  { name: 'NLP', category: 'AI/ML' },
  { name: 'Cybersecurity', category: 'Security' },
  { name: 'Penetration Testing', category: 'Security' },
  { name: 'Mobile App Dev', category: 'Mobile' },
  { name: 'Flutter', category: 'Mobile' },
  { name: 'React Native', category: 'Mobile' },
  { name: 'Game Design', category: 'Creative' },
  { name: '3D Modeling', category: 'Creative' },
  { name: 'Video Editing', category: 'Creative' },
  { name: 'Photography', category: 'Creative' }
];

const descriptors = [
  'Advanced','Creative','Collaborative','Remote','Weekend','Evening','On-demand','Guided','Hands-on','Premium',
  'Applied','Elite','Rapid','Growth','Immersive','Studio','Collective','Insight','Mentor-led','Community'
];

const suffixes = [
  'Bootcamp','Coaching','Clinic','Sessions','Projects','Mentorship','Lab','Workshop','Guild','Circle',
  'Program','Accelerator','Squad','Summit','Collective','Alliance','Network','Hub','Studio','Launchpad'
];

const proficiencyLevels = ['Beginner','Intermediate','Advanced'];
const availabilities = ['Weekdays', 'Weekends', 'Evenings', 'Flexible'];
const requestStatuses = ['open','matched','completed','cancelled'];
const urgencies = ['low','medium','high'];
const matchStatuses = ['pending','in_progress','completed'];
const transactionStatuses = ['completed'];
const reviewSnippets = [
  'Outstanding collaboration and timely delivery.',
  'Great communication and solid technical depth.',
  'Appreciated the patience and detailed explanations.',
  'Went above and beyond expectations.',
  'Very professional and easy to work with.',
  'Excellent mentoring support throughout the barter.',
  'Clear, concise, and highly actionable guidance.',
  'Creative ideas that improved the final outcome.',
  'Reliable contributor with strong ownership.',
  'Friendly approach with great attention to detail.'
];

const randomItem = (arr, offset = 0) => arr[(Math.floor(Math.random() * arr.length) + offset) % arr.length];
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min, max, decimals = 2) =>
  (Math.random() * (max - min) + min).toFixed(decimals);

const randomDate = (start = new Date('2022-01-01'), end = new Date()) => {
  const timestamp = start.getTime() + Math.random() * (end.getTime() - start.getTime());
  return new Date(timestamp);
};

const formatDate = (date) => date.toISOString().slice(0, 19).replace('T', ' ');

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const sqlLiteral = (value) => {
  if (value === null || value === undefined) return 'NULL';
  if (typeof value === 'number' || /^-?\d+(\.\d+)?$/.test(value)) return value.toString();
  return `'${value.replace(/'/g, "''")}'`;
};

const chunkInsert = (table, columns, rows, chunkSize = 200) => {
  const statements = [];
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    const values = chunk.map((row) => `  (${row.map(sqlLiteral).join(', ')})`).join(',\n');
    statements.push(`INSERT INTO ${table} (${columns.join(', ')}) VALUES\n${values};`);
  }
  return statements;
};

const users = [];
const userMeta = new Map();

for (let i = 1; i <= TOTAL_USERS; i++) {
  const first = firstNames[i % firstNames.length];
  const last = lastNames[(i * 7) % lastNames.length];
  const fullName = `${first} ${last}`;
  const username = `${slugify(first)}.${slugify(last)}${1000 + i}`;
  const email = `${username}@skillbarter.io`;
  const city = cities[(i * 11) % cities.length];
  const country = countries[i % countries.length];
  const timezone = timezones[(i * 5) % timezones.length];
  const headline = `${randomItem(['Full-stack','Creative','Product','Cloud','Data','Mobile'])} ${randomItem(['Specialist','Designer','Engineer','Mentor','Strategist'])}`;
  const bio = `Helping peers with ${randomItem(skillTopics).name.toLowerCase()} challenges through collaborative barter sessions.`;
  const createdAt = randomDate(new Date('2023-01-01'), new Date());
  const baseRating = Number(randomFloat(3.4, 4.9));

  users.push({
    id: i,
    username,
    email,
    password_hash: '$2b$10$placeholderhashvaluetokeepstructureintact',
    full_name: fullName,
    headline,
    bio,
    city,
    country,
    timezone,
    rating: baseRating,
    completed_trades: 0,
    credits_balance: randomInt(40, 400),
    profile_views: randomInt(50, 1800),
    status: 'active',
    created_at: formatDate(createdAt),
    updated_at: formatDate(createdAt)
  });

  userMeta.set(i, {
    completed: 0,
    credits: 0,
    baseRating,
    ratingsSum: 0,
    ratingsCount: 0
  });
}

const skills = [];
const skillNameSet = new Set();
for (let i = 1; i <= TOTAL_SKILLS; i++) {
  const topic = skillTopics[i % skillTopics.length];
  const descriptor = descriptors[i % descriptors.length];
  const suffix = suffixes[(i * 3) % suffixes.length];
  const level = proficiencyLevels[i % proficiencyLevels.length];
  const cityTag = cities[(i * 13) % cities.length].split(' ')[0];
  
  // Ensure unique skill names by appending index if needed
  let name = `${descriptor} ${topic.name} ${suffix} ${cityTag}`;
  let counter = 0;
  while (skillNameSet.has(name)) {
    counter++;
    name = `${descriptor} ${topic.name} ${suffix} ${cityTag} ${counter}`;
  }
  skillNameSet.add(name);

  skills.push({
    id: i,
    name,
    category: topic.category,
    difficulty: level.toLowerCase(),
    description: `${name} focuses on ${topic.category.toLowerCase()} excellence through barter-friendly engagements.`,
    created_at: formatDate(randomDate(new Date('2023-01-01'), new Date()))
  });
}

const userSkills = [];
let userSkillId = 1;
for (let i = 1; i <= TOTAL_USER_SKILLS; i++) {
  const userId = ((i * 17) % TOTAL_USERS) + 1;
  const skillId = ((i * 19) % TOTAL_SKILLS) + 1;
  userSkills.push({
    id: userSkillId++,
    user_id: userId,
    skill_id: skillId,
    level: proficiencyLevels[i % proficiencyLevels.length],
    experience_years: randomInt(1, 8),
    hourly_value: randomInt(15, 80) * 5,
    availability: randomItem(availabilities),
    created_at: formatDate(randomDate(new Date('2023-03-01'), new Date()))
  });
}

const requests = [];
for (let i = 1; i <= TOTAL_REQUESTS; i++) {
  const skillId = ((i * 7) % TOTAL_SKILLS) + 1;
  const userId = ((i * 13) % TOTAL_USERS) + 1;
  const status = requestStatuses[i % requestStatuses.length];
  const urgency = urgencies[(i * 5) % urgencies.length];
  const createdAt = randomDate(new Date('2023-06-01'), new Date());

  requests.push({
    id: i,
    user_id: userId,
    skill_id: skillId,
    title: `${randomItem(['Need','Looking for','Seeking'])} ${skills[skillId - 1].name}`,
    summary: `Barter request for ${skills[skillId - 1].name} with focus on ${skills[skillId - 1].category}.`,
    status,
    urgency,
    credits_offered: randomInt(40, 200),
    created_at: formatDate(createdAt),
    updated_at: formatDate(createdAt)
  });
}

const offers = [];
for (let i = 1; i <= TOTAL_OFFERS; i++) {
  const pairedRequest = requests[(i - 1) % requests.length];
  let skillId = pairedRequest.skill_id;
  const userId = ((i * 23) % TOTAL_USERS) + 1;
  const createdAt = randomDate(new Date('2023-06-01'), new Date());

  if (userId === pairedRequest.user_id) {
    // ensure request and offer users differ to ease matching
    skillId = ((skillId + 11) % TOTAL_SKILLS) + 1;
  }

  offers.push({
    id: i,
    user_id: userId,
    skill_id: skillId,
    title: `${randomItem(['Offering','Sharing','Mentoring in'])} ${skills[skillId - 1].name}`,
    summary: `Hands-on barter offer around ${skills[skillId - 1].category} workflows.`,
    availability: randomItem(availabilities),
    credits_expected: randomInt(50, 220),
    status: matchStatuses[i % matchStatuses.length],
    created_at: formatDate(createdAt),
    updated_at: formatDate(createdAt)
  });
}

const requestMap = new Map(requests.map((req) => [req.id, req]));
const offerMap = new Map(offers.map((offer) => [offer.id, offer]));

const matches = [];
for (let i = 0; i < requests.length && matches.length < TOTAL_MATCHES; i++) {
  const request = requests[i];
  const offer = offers[i];

  if (!offer || offer.user_id === request.user_id) continue;

  matches.push({
    id: matches.length + 1,
    request_id: request.id,
    offer_id: offer.id,
    skill_id: request.skill_id,
    compatibility_score: randomInt(72, 98),
    status: matchStatuses[matches.length % matchStatuses.length],
    created_at: formatDate(randomDate(new Date(request.created_at), new Date()))
  });
}

const matchMap = new Map(matches.map((match) => [match.id, match]));

const transactions = [];
for (let i = 0; i < matches.length && transactions.length < TOTAL_TRANSACTIONS; i++) {
  const match = matches[i];
  const request = requestMap.get(match.request_id);
  const offer = offerMap.get(match.offer_id);
  const credits = randomInt(60, 240);
  const completedAt = randomDate(new Date(match.created_at), new Date());
  const status = transactionStatuses[i % transactionStatuses.length];

  transactions.push({
    id: transactions.length + 1,
    match_id: match.id,
    request_user_id: request.user_id,
    offer_user_id: offer.user_id,
    credits_exchanged: credits,
    status,
    completed_at: formatDate(completedAt),
    notes: `Skill barter covering ${skills[match.skill_id - 1].name}.`
  });

  const requesterMeta = userMeta.get(request.user_id);
  requesterMeta.completed += 1;
  requesterMeta.credits += credits;

  const offerMeta = userMeta.get(offer.user_id);
  offerMeta.completed += 1;
  offerMeta.credits += credits;
}

const ratings = [];
for (let i = 0; i < transactions.length && ratings.length < TOTAL_RATINGS; i++) {
  const txn = transactions[i];
  const match = matchMap.get(txn.match_id);
  const request = requestMap.get(match.request_id);
  const offer = offerMap.get(match.offer_id);
  const score = Number(randomFloat(3.6, 5.0));
  const createdAt = randomDate(new Date(txn.completed_at), new Date());
  const comment = randomItem(reviewSnippets, i);

  ratings.push({
    id: ratings.length + 1,
    transaction_id: txn.id,
    rater_id: request.user_id,
    ratee_id: offer.user_id,
    score,
    comment,
    created_at: formatDate(createdAt)
  });

  const offerMeta = userMeta.get(offer.user_id);
  offerMeta.ratingsSum += score;
  offerMeta.ratingsCount += 1;
}

users.forEach((user) => {
  const meta = userMeta.get(user.id);
  const avg = meta.ratingsCount ? meta.ratingsSum / meta.ratingsCount : meta.baseRating;
  user.rating = Number(((avg * 0.75) + (meta.baseRating * 0.25)).toFixed(2));
  user.completed_trades = meta.completed;
  user.credits_balance = user.credits_balance + Math.floor(meta.credits * 0.1);
});

const leaderboard = [];
const sortedUsers = [...users]
  .sort((a, b) => {
    const scoreA = a.completed_trades * 15 + a.rating * 10;
    const scoreB = b.completed_trades * 15 + b.rating * 10;
    return scoreB - scoreA;
  })
  .slice(0, TOTAL_LEADERBOARD);

sortedUsers.forEach((user, index) => {
  leaderboard.push({
    id: index + 1,
    user_id: user.id,
    rank_position: index + 1,
    score: Math.round(user.completed_trades * 15 + user.rating * 10),
    total_credits: userMeta.get(user.id).credits
  });
});

const createStatements = () => {
  const statements = [
    '-- Auto-generated Skill Barter dataset',
    '-- Run `node scripts/generate-skill-barter-sql.mjs` to refresh the data.',
    'DROP DATABASE IF EXISTS skill_barter;',
    'CREATE DATABASE skill_barter CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    'USE skill_barter;',
    'SET FOREIGN_KEY_CHECKS = 0;'
  ];

  statements.push(
    'CREATE TABLE users (' +
      'id INT AUTO_INCREMENT PRIMARY KEY,' +
      'username VARCHAR(150) NOT NULL UNIQUE,' +
      'email VARCHAR(200) NOT NULL UNIQUE,' +
      'password_hash VARCHAR(255) NOT NULL,' +
      'full_name VARCHAR(200) NOT NULL,' +
      'headline VARCHAR(200),' +
      'bio TEXT,' +
      'city VARCHAR(120),' +
      'country VARCHAR(120),' +
      'timezone VARCHAR(50),' +
      'rating DECIMAL(3,2) DEFAULT 0,' +
      'completed_trades INT DEFAULT 0,' +
      'credits_balance INT DEFAULT 0,' +
      'profile_views INT DEFAULT 0,' +
      "status ENUM('active','inactive') DEFAULT 'active'," +
      'created_at DATETIME DEFAULT CURRENT_TIMESTAMP,' +
      'updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,' +
      'INDEX idx_city (city),' +
      'INDEX idx_rating (rating)' +
      ') ENGINE=InnoDB;'
  );

  statements.push(
    'CREATE TABLE skills (' +
      'id INT AUTO_INCREMENT PRIMARY KEY,' +
      'name VARCHAR(200) NOT NULL,' +
      'category VARCHAR(100) NOT NULL,' +
      "difficulty ENUM('beginner','intermediate','advanced') DEFAULT 'intermediate'," +
      'description TEXT,' +
      'created_at DATETIME DEFAULT CURRENT_TIMESTAMP,' +
      'UNIQUE KEY uk_skill_name (name),' +
      'INDEX idx_category (category)' +
      ') ENGINE=InnoDB;'
  );

  statements.push(
    'CREATE TABLE user_skills (' +
      'id INT AUTO_INCREMENT PRIMARY KEY,' +
      'user_id INT NOT NULL,' +
      'skill_id INT NOT NULL,' +
      "level ENUM('Beginner','Intermediate','Advanced') DEFAULT 'Intermediate'," +
      'experience_years DECIMAL(4,1) DEFAULT 0,' +
      'hourly_value INT DEFAULT 0,' +
      'availability VARCHAR(50),' +
      'created_at DATETIME DEFAULT CURRENT_TIMESTAMP,' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,' +
      'FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE,' +
      'INDEX idx_user_skill (user_id, skill_id)' +
      ') ENGINE=InnoDB;'
  );

  statements.push(
    'CREATE TABLE requests (' +
      'id INT AUTO_INCREMENT PRIMARY KEY,' +
      'user_id INT NOT NULL,' +
      'skill_id INT NOT NULL,' +
      'title VARCHAR(255) NOT NULL,' +
      'summary TEXT,' +
      "status ENUM('open','matched','completed','cancelled') DEFAULT 'open'," +
      "urgency ENUM('low','medium','high') DEFAULT 'medium'," +
      'credits_offered INT DEFAULT 0,' +
      'created_at DATETIME DEFAULT CURRENT_TIMESTAMP,' +
      'updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,' +
      'FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE,' +
      'INDEX idx_request_status (status)' +
      ') ENGINE=InnoDB;'
  );

  statements.push(
    'CREATE TABLE offers (' +
      'id INT AUTO_INCREMENT PRIMARY KEY,' +
      'user_id INT NOT NULL,' +
      'skill_id INT NOT NULL,' +
      'title VARCHAR(255) NOT NULL,' +
      'summary TEXT,' +
      'availability VARCHAR(100),' +
      'credits_expected INT DEFAULT 0,' +
      "status ENUM('pending','in_progress','completed') DEFAULT 'pending'," +
      'created_at DATETIME DEFAULT CURRENT_TIMESTAMP,' +
      'updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,' +
      'FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE,' +
      'INDEX idx_offer_status (status)' +
      ') ENGINE=InnoDB;'
  );

  statements.push(
    'CREATE TABLE matches (' +
      'id INT AUTO_INCREMENT PRIMARY KEY,' +
      'request_id INT NOT NULL,' +
      'offer_id INT NOT NULL,' +
      'skill_id INT NOT NULL,' +
      'compatibility_score INT DEFAULT 0,' +
      "status ENUM('pending','in_progress','completed') DEFAULT 'pending'," +
      'created_at DATETIME DEFAULT CURRENT_TIMESTAMP,' +
      'FOREIGN KEY (request_id) REFERENCES requests(id) ON DELETE CASCADE,' +
      'FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE,' +
      'FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE' +
      ') ENGINE=InnoDB;'
  );

  statements.push(
    'CREATE TABLE transactions (' +
      'id INT AUTO_INCREMENT PRIMARY KEY,' +
      'match_id INT NOT NULL,' +
      'request_user_id INT NOT NULL,' +
      'offer_user_id INT NOT NULL,' +
      'credits_exchanged INT DEFAULT 0,' +
      "status ENUM('completed') DEFAULT 'completed'," +
      'completed_at DATETIME,' +
      'notes TEXT,' +
      'FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE,' +
      'FOREIGN KEY (request_user_id) REFERENCES users(id) ON DELETE CASCADE,' +
      'FOREIGN KEY (offer_user_id) REFERENCES users(id) ON DELETE CASCADE,' +
      'INDEX idx_transaction_status (status)' +
      ') ENGINE=InnoDB;'
  );

  statements.push(
    'CREATE TABLE ratings (' +
      'id INT AUTO_INCREMENT PRIMARY KEY,' +
      'transaction_id INT NOT NULL,' +
      'rater_id INT NOT NULL,' +
      'ratee_id INT NOT NULL,' +
      'score DECIMAL(3,2) NOT NULL,' +
      'comment TEXT,' +
      'created_at DATETIME DEFAULT CURRENT_TIMESTAMP,' +
      'FOREIGN KEY (transaction_id) REFERENCES transactions(id) ON DELETE CASCADE,' +
      'FOREIGN KEY (rater_id) REFERENCES users(id) ON DELETE CASCADE,' +
      'FOREIGN KEY (ratee_id) REFERENCES users(id) ON DELETE CASCADE,' +
      'INDEX idx_rating (ratee_id, score)' +
      ') ENGINE=InnoDB;'
  );

  statements.push(
    'CREATE TABLE leaderboard (' +
      'id INT AUTO_INCREMENT PRIMARY KEY,' +
      'user_id INT NOT NULL,' +
      'rank_position INT,' +
      'score INT,' +
      'total_credits INT,' +
      'updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,' +
      'INDEX idx_rank (rank_position)' +
      ') ENGINE=InnoDB;'
  );

  return statements;
};

const buildSql = () => {
  const blocks = [...createStatements()];

  blocks.push(...chunkInsert(
    'users',
    [
      'id','username','email','password_hash','full_name','headline','bio','city','country',
      'timezone','rating','completed_trades','credits_balance','profile_views','status','created_at','updated_at'
    ],
    users.map((user) => [
      user.id,
      user.username,
      user.email,
      user.password_hash,
      user.full_name,
      user.headline,
      user.bio,
      user.city,
      user.country,
      user.timezone,
      user.rating,
      user.completed_trades,
      user.credits_balance,
      user.profile_views,
      user.status,
      user.created_at,
      user.updated_at
    ])
  ));

  blocks.push(...chunkInsert(
    'skills',
    ['id','name','category','difficulty','description','created_at'],
    skills.map((skill) => [
      skill.id,
      skill.name,
      skill.category,
      skill.difficulty,
      skill.description,
      skill.created_at
    ])
  ));

  blocks.push(...chunkInsert(
    'user_skills',
    ['id','user_id','skill_id','level','experience_years','hourly_value','availability','created_at'],
    userSkills.map((item) => [
      item.id,
      item.user_id,
      item.skill_id,
      item.level,
      item.experience_years,
      item.hourly_value,
      item.availability,
      item.created_at
    ])
  ));

  blocks.push(...chunkInsert(
    'requests',
    ['id','user_id','skill_id','title','summary','status','urgency','credits_offered','created_at','updated_at'],
    requests.map((req) => [
      req.id,
      req.user_id,
      req.skill_id,
      req.title,
      req.summary,
      req.status,
      req.urgency,
      req.credits_offered,
      req.created_at,
      req.updated_at
    ])
  ));

  blocks.push(...chunkInsert(
    'offers',
    ['id','user_id','skill_id','title','summary','availability','credits_expected','status','created_at','updated_at'],
    offers.map((offer) => [
      offer.id,
      offer.user_id,
      offer.skill_id,
      offer.title,
      offer.summary,
      offer.availability,
      offer.credits_expected,
      offer.status,
      offer.created_at,
      offer.updated_at
    ])
  ));

  blocks.push(...chunkInsert(
    'matches',
    ['id','request_id','offer_id','skill_id','compatibility_score','status','created_at'],
    matches.map((match) => [
      match.id,
      match.request_id,
      match.offer_id,
      match.skill_id,
      match.compatibility_score,
      match.status,
      match.created_at
    ])
  ));

  blocks.push(...chunkInsert(
    'transactions',
    ['id','match_id','request_user_id','offer_user_id','credits_exchanged','status','completed_at','notes'],
    transactions.map((txn) => [
      txn.id,
      txn.match_id,
      txn.request_user_id,
      txn.offer_user_id,
      txn.credits_exchanged,
      txn.status,
      txn.completed_at,
      txn.notes
    ])
  ));

  blocks.push(...chunkInsert(
    'ratings',
    ['id','transaction_id','rater_id','ratee_id','score','comment','created_at'],
    ratings.map((rating) => [
      rating.id,
      rating.transaction_id,
      rating.rater_id,
      rating.ratee_id,
      rating.score,
      rating.comment,
      rating.created_at
    ])
  ));

  blocks.push(...chunkInsert(
    'leaderboard',
    ['id','user_id','rank_position','score','total_credits'],
    leaderboard.map((entry) => [
      entry.id,
      entry.user_id,
      entry.rank_position,
      entry.score,
      entry.total_credits
    ])
  ));

  blocks.push('SET FOREIGN_KEY_CHECKS = 1;');
  return blocks.join('\n\n');
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputPath = path.resolve(__dirname, '../database/skill_barter.sql');

const sql = buildSql();
fs.writeFileSync(outputPath, sql, 'utf-8');
console.log(`skill_barter.sql generated with ${TOTAL_USERS} users, ${TOTAL_SKILLS} skills, ${TOTAL_REQUESTS} requests, ${TOTAL_OFFERS} offers, ${TOTAL_MATCHES} matches, ${TOTAL_TRANSACTIONS} transactions, and ${TOTAL_RATINGS} ratings.`);

