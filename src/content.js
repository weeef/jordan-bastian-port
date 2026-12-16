// Everything the portfolio says, kept apart from the layout so it's easy to update.

export const EMAIL = 'bastianjordan056@gmail.com';
export const RESUME = '/jordan-bastian-resume.pdf';
export const GITHUB = 'https://github.com/weeef';
export const LINKEDIN = 'https://www.linkedin.com/in/bastian-jordan';

export const STATS = [
  ['~20%', 'more work through from my SQL and Power BI dashboards'],
  ['Award', 'Accountability in Action, August 2026'],
  ['5+', 'workstreams at once, all landed on time'],
];

export const HABIT = {
  id: 'habit',
  name: 'Habit',
  tagline: 'Walk in. Say hi.',
  badge: 'Founder · Working prototype',
  desc: "A cosy virtual world where every chatroom is a real room. You can see who's inside before you go in, hang out without talking, and join the conversation when you're ready. I started it because joining a Discord server full of strangers feels like crashing a party, and I wanted to find out if a place could make that first hello easier.",
  tags: ['Go', 'WebSockets', 'PostgreSQL', 'Canvas 2D', 'JavaScript', 'Argon2id'],
  shots: [
    { src: '/images/habit/plaza.jpg', label: 'The Plaza', alt: 'Habit: avatars chatting by the fountain in the Plaza, with chat on the right', caption: 'The Plaza, a little New York where everyone arrives. The storefronts along the skyline are doors into communities.' },
    { src: '/images/habit/plaza-night.jpg', label: 'Night', alt: 'Habit: the Plaza at night with the skyline lit up', caption: 'The world runs on a shared 24-minute day, and the skyline lights up at dusk.' },
    { src: '/images/habit/board.jpg', label: 'Board', alt: 'Habit: the Plaza board with threads, votes and sort filters', caption: 'Every room has a board. Threads stay, with votes and filters for Latest, Hot and Top.' },
    { src: '/images/habit/signup.jpg', label: 'Sign-up', alt: 'Habit: the sign-up dialog with username, password, birth year and a character creator', caption: 'Sign-up only appears when you try to talk: a username, a password and your character. No email or phone.' },
    { src: '/images/habit/arcade.jpg', label: 'Arcade', alt: 'Habit: the Gaming room, a neon arcade with cabinets and a couch', caption: 'Gaming is a neon arcade with cabinets you can play.' },
    { src: '/images/habit/gym.jpg', label: 'Gym', alt: 'Habit: the Gym room with treadmills, weights and a punching bag', caption: 'The Gym: punching bags, weights and leg-day talk.' },
  ],
  points: [
    ['Designed around the first 60 seconds.', 'Guests can look around and peek through doors without an account. Sign-up only appears when you try to talk. The target I design against: from a shared link to a first message in under a minute.'],
    ['A renderer written from scratch.', 'The world is an isometric voxel renderer on Canvas 2D with no framework. Characters are cached by look, direction and pose, so a crowd of about 255 people draws in roughly 7 ms.'],
    ['Live chat, plus boards that last.', 'Speech bubbles and a chat log for the moment, and a board in every room with votes and reply notifications. A Go server moves every avatar on its own tick over WebSockets, and Postgres keeps accounts and threads.'],
    ['Private by default.', "No email or phone number. Anonymous names stay the same within a room for a day but can't be linked across rooms, and teen accounts get a personal-info filter."],
  ],
  links: [['Read the case study', '/habit/', 'doc']],
};

export const COMMAND_CENTER = {
  id: 'command-center',
  name: 'AI Command Center',
  tagline: 'Local AI, one memory',
  badge: 'Case study',
  desc: 'A control panel for running AI models on your own Windows PC. Chat, long-term memory, coding agents and phone access, all in one place.',
  tags: ['Python', 'JavaScript', 'SQLite', 'llama.cpp', 'Embeddings', 'Git worktrees', 'Local LLMs'],
  shots: [
    { src: '/images/command-center/brain.jpg', label: 'Memory', alt: 'The memory tab drawn as a brain, with each saved memory shown as a glowing neuron in its topic region', caption: "Every memory is a neuron in its topic's region. Bigger ones are recalled more often. Sample data." },
    { src: '/images/command-center/network.jpg', label: 'Network', alt: 'The same memories drawn as a network of topic clusters around a central recall node', caption: 'The same memories as a network, linked by related meaning. Sample data.' },
    { src: '/images/command-center/team.jpg', label: 'Agent team', alt: 'The team tab: one goal split into two tasks, each with its own agent and its own files', caption: 'One goal split between two coding agents. Each one owns its own files. Sample project.' },
  ],
  points: [
    ['One memory for every model.', 'It picks up lasting facts from chats and brings back only the relevant ones. I tuned recall against a fixed test set instead of by feel.'],
    ['Tuned by measuring.', 'Code rewrites went from 74 to 292 tokens per second in my benchmark, on the same graphics card.'],
    ['A team of coding agents.', 'A planner splits one goal, each agent works on its own branch, and a person reviews and merges.'],
    ['Private by default.', 'Models, chats and memories stay on your own machine. Phone access and cloud tools are optional.'],
  ],
  links: [
    ['Read the case study', '/ai-command-center/', 'doc'],
    ['Source', 'https://github.com/weeef/ai-command-center', 'github'],
  ],
};

export const GARAGE = {
  id: 'garage',
  name: 'Garage Log',
  badge: 'Live demo',
  desc: "A Windows app for keeping up with maintenance on any vehicle, with a companion mobile app for iPhone and Android. Track services, fuel and costs, and see at a glance what's due by mileage or by date. The window below is the real desktop app running in your browser with sample data. Click around.",
  tags: ['JavaScript', 'Electron', 'three.js', 'pdf.js', 'PWA', 'NHTSA API'],
  points: [
    ['A mobile app to go with it.', 'Log an oil change or a fill-up from your phone in the parking lot, and it shows up on your PC. The mobile app has the same features, installs from the browser on iPhone or Android with no app store, and works offline.'],
    ['A 3D model of your car:', "either a real model of your exact car from Sketchfab, or one generated to its real dimensions from the VIN, painted your color and carrying your state's license plate. Drag it to spin."],
    ['Imports shop invoices', 'from PDFs, emails and CARFAX history, and maps each line item onto your maintenance schedule.'],
    ['Local-first:', 'your data stays on your own devices. The desktop and mobile apps sync through a private GitHub gist, and edits made on both while apart are merged, not lost.'],
  ],
  links: [
    ['Open full screen', '/garage-demo/index.html', 'external'],
    ['Mobile app', 'https://weeef.github.io/garage/', 'phone'],
    ['Source', 'https://github.com/weeef/garage', 'github'],
  ],
};

export const OPTIPEP = {
  id: 'optipep',
  name: 'OptiPep',
  badge: 'Current project',
  desc: 'A mobile app for keeping track of your health in one place: medications, injections, peptides, and supplements.',
  tags: ['TypeScript', 'Expo / React Native', 'Expo Router', 'NativeWind (Tailwind)', 'Zustand', 'HealthKit / Fit', 'LLM / AI'],
  points: [
    ['Connects to Google Health and Apple Health', 'so your vitals show up next to everything else.'],
    ['An AI assistant', 'that looks at your medication and supplement stack and gives suggestions based on your own data.'],
  ],
};

export const EXPERIENCE = [
  {
    when: 'Nov 2025 – Present',
    title: 'Associate, Program Operations',
    org: 'Element Fleet Management',
    points: [
      "One of the main points of contact for Amazon's team on the Amazon Armada program. I lead those client conversations and work deliveries and operational issues on their fleet units through to resolution.",
      'Juggle five or more operational and technical workstreams with vendors, data analysts and engineers. Everything I\'ve owned so far has landed on time.',
      'Manage two vendors directly: weekly performance meetings, KPI data presented to stakeholders, and work volume shifted between them based on performance. That earned me the Accountability in Action award in August 2026.',
      'Built SQL and Power BI dashboards to track what keeps slowing us down, which helped the team get about 20% more work through.',
      'Built my own automation system with Claude and Microsoft Fabric: AI agents that pull data on demand and record handoffs and touchpoints. I also jump in on Salesforce cases.',
    ],
    tags: ['SQL', 'Power BI', 'Microsoft Fabric', 'Claude', 'Salesforce'],
  },
  {
    when: 'May – Sep 2024',
    title: 'Frontend Developer Intern',
    org: 'GBCS Group',
    points: [
      'Acted as project lead for a team of 4–6 developers, turning what the business needed into tasks the team could pick up, and keeping the work lined up with what stakeholders asked for.',
      'Built front-end features in TypeScript and tested our APIs with Postman.',
      'Coordinated handoffs between engineering and QA across several projects at once, so everything got tested and what we shipped held up.',
    ],
    tags: ['TypeScript', 'Postman', 'QA'],
  },
  {
    when: 'Aug 2024 – May 2025',
    title: 'IT Support & Digital Media Intern',
    org: 'St. Olaf College Library',
    points: ['Did tech support for students and faculty. Resolved 50+ issues and logged software bugs for the central IT department.'],
  },
  {
    when: 'May 2018 – Present',
    title: 'Technical Project Assistant',
    org: "JB's Landscaping and Lawn Care LLC",
    points: [
      "My parents' business. I started on a crew mowing lawns and moved into the office. Seeing everything that goes into running a business, from hiring crews to dealing with difficult clients, taught me that technology only matters if it actually helps the business.",
    ],
  },
  {
    when: 'Aug 2021 – May 2025',
    title: 'B.A. Computer Science & Psychology',
    org: 'St. Olaf College',
    points: [
      'First in my family to finish college.',
      'Algorithms Club and Linux Ladies. 2nd place in the Petal Programming competition.',
    ],
  },
];

export const STORY = [
  {
    when: 'May 3, 2003',
    title: 'Hello World (Literally)',
    text: "I was my parents' first kid. My dad is from Mexico and my mom is from the States, so I grew up with a foot in both cultures. I like to think that gave me a head start on seeing things from other people's point of view (and a pretty good sense of humor).",
    images: [{ src: '/images/kid.jpg', position: 'center 20%' }],
  },
  {
    when: '2006',
    title: 'The Spark',
    text: "I got a Nintendo DS Lite for my 3rd birthday, and that was pretty much it. Between video games and messing around on old PCs, I've been hooked on computers ever since.",
  },
  {
    when: '2008 – 2017',
    title: 'Foundations',
    text: "From kindergarten through 8th grade I was in a dual language program, with classes split between English and Spanish. In middle school we'd take a subject like math in Spanish and history in English for a semester, then switch.\n\nBetween that and speaking both languages at home, I'm fluent in Spanish (reading, writing and speaking), and it still comes in handy at work.",
  },
  {
    when: '2017 – 2021',
    title: 'Kamiakin High School & Game Dev',
    text: 'I took every computer class my school offered (hardware engineering, networking, and so on). In the summers I went to programs at WSU and Tri-Tech to learn how to make games in Unity. I was writing code before I could drive.',
  },
  {
    when: 'Feb 2019',
    title: 'First PC Build',
    text: 'Picked out the parts and built my first PC: a Ryzen 3 2200G with 16GB of RAM. Putting it together myself is what really got me into hardware.',
  },
  {
    when: 'Aug 2021 – May 2025',
    title: 'St. Olaf College',
    text: "I graduated with a dual degree in Computer Science and Psychology, and I'm the first in my family to finish college, which means a lot to all of us. Studying both taught me how software works and why people use it the way they do. I also stayed up way too late, way too often, running on caffeine to finish coding projects. It was exhausting, but it taught me how to keep going on hard problems.\n\nAt St. Olaf I was in the Algorithms Club and Linux Ladies, two small CS groups where we built projects, worked through problems together, and helped each other get better. At a Linux Ladies event I took 2nd place in a \"Petal Programming\" competition: I built a flower out of nothing but HTML and CSS, and the prize was a real succulent.",
    images: ['/images/petal programming.jpg'],
  },
  {
    when: 'April 2025',
    title: 'Seattle Alumni Connection & Tech Hub Tour',
    text: 'Went to Seattle for an alumni event and toured the Meta, Microsoft, and Amazon offices. Seeing how those teams work made something clear to me: the part I love is where design and engineering meet. Hearing what users need, prototyping it fast, and building it with the team until it feels right.',
    images: ['/images/mcsf spring.jpg'],
  },
  {
    when: 'May 22, 2025',
    title: 'Graduation',
    text: 'Walked across the stage with my dual degree in Computer Science and Psychology. Four years of hard projects, research, and late nights, done.',
    images: [{ src: '/images/grad.jpg', position: 'center 15%' }],
  },
];

export const HOBBIES = [
  ['Local LLMs & AI', 'Running open-source models on my own machine with LM Studio to see what they can do. The dream is a rig that can run a 512B-parameter model locally.'],
  ['3D Printing', 'Designing and printing parts I actually use, plus quick prototypes.'],
  ['Fitness', "I'm a regular at the gym. Sticking to a routine there helps keep the rest of my life balanced."],
  ['Pickleball', 'Playing with friends whenever we can get a court.'],
  ['Hardware', 'Always curious about computer hardware and how all the parts fit together.'],
  ['Automotive', "I'm into how cars are engineered and what makes them fast. I love driving stick, even if my left leg doesn't in heavy traffic."],
];

export const CERTS = [
  {
    title: 'Lean Six Sigma White Belt',
    issuer: 'CSSC',
    url: 'https://www.credly.com/badges/cc541b2c-3a7a-4058-82f2-8e83d945daf2/linked_in_profile',
    points: ['The DMAIC method: Define, Measure, Analyze, Improve, Control.', 'The basics of Lean and Six Sigma for cutting waste and variation out of a process.', 'How to spot where a process can be improved.'],
  },
  {
    title: 'Career Essentials in Project Management',
    issuer: 'Microsoft & LinkedIn',
    url: 'https://www.linkedin.com/learning/certificates/aa826693f88f9173dbe3464abe44a44edbeb66146630a7d57be8e9d1c34082b0',
    points: ['The full project lifecycle, from kickoff and figuring out stakeholders to final delivery.', 'Running projects with both traditional and Agile approaches.', 'Communicating with a team and working across departments.'],
  },
  {
    title: 'Project Management Foundations',
    issuer: 'IBM',
    url: 'https://www.coursera.org/account/accomplishments/verify/AE8STY50ZEXB',
    points: ['Starting a project, documenting it, and planning resources.', 'Managing risk so projects stay on track and meet their SLAs.', 'Tracking progress with data and reporting it to leadership.'],
  },
];

export const RELOCATION = ['California', 'Washington', 'Idaho', 'Colorado', 'Oregon', 'New York', 'Boston', 'Minnesota'];
