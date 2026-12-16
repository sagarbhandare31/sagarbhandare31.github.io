// Editable portfolio data: add thumbnails, YouTube/MP4 videos, multiple screenshots, and role bullets for each project.
const skills = [
  ['Unity 3D', 'Game engine'],
  ['C# & OOP', 'Architecture'],
  ['Multiplayer', 'Photon · Sockets'],
  ['GraphQL & APIs', 'Real-time data'],
  ['AR / VR', 'Immersive XR'],
  ['UI Frameworks', 'Responsive UI'],
  ['Addressables', 'Asset Bundles'],
  ['Platforms', 'Android · iOS · WebGL'],
  ['CI / CD', 'Jenkins · Cloud Build'],
  ['Optimization', 'Profiling · Memory'],
  ['Firebase', 'Analytics · IAP'],
  ['Game Domains', 'Casual · Casino · PvP']
];

const projects = [
  {
    id: 'secret-planner',
    name: 'Secret Planner: Merge & Seek',
    category: 'Merge & Hidden Object',
    platform: 'Android · iOS',
    symbol: 'SECRET PLANNER',
    art: 'linear-gradient(135deg,#2b5876,#c86d8a 52%,#e8b458)',
    thumb: 'projects/secret-planner-1.jpg',
    video: 'https://www.youtube.com/shorts/fz3EMWWGaYg',
    screenshots: [
      'projects/secret-planner-1.jpg',
      'projects/secret-planner-2.jpg',
      'projects/secret-planner-3.jpg',
      'projects/secret-planner-4.jpg',
      'projects/secret-planner-5.jpg'
    ],
    summary: 'Story-driven merge puzzle and hidden-object venue renovation game where players craft orders, uncover hidden items, and transform spaces into dream venues.',
    role: [
      'Architected core merge-board mechanics, item generator chains, and order fulfillment loops in Unity and C#.',
      'Built interactive hidden-object seek scenes with zoom/pan controls, hint systems, and target tracking.',
      'Engineered chapter-based venue makeover flows, narrative progression states, and save-data persistence.',
      'Designed responsive portrait mobile UI systems with smooth animations, particle feedback, and audio cues.',
      'Optimized asset bundles, memory footprint, and frame pacing for smooth cross-device Android and iOS delivery.'
    ],
    tech: ['Unity', 'C#', 'Merge Puzzle', 'Hidden Object', 'Android', 'iOS'],
    links: [
      // Add Google Play / App Store links here when live:
      // ['Google Play', 'https://play.google.com/store/apps/details?id=...'],
      // ['App Store', 'https://apps.apple.com/app/...']
    ]
  },
  {
    id: 'virbhumi',
    name: 'Virbhumi',
    category: 'Card & Strategy',
    platform: 'Android · iOS',
    symbol: 'VIRBHUMI',
    art: 'linear-gradient(135deg,#174b69,#b8793f 55%,#28385c)',
    thumb: 'projects/virbhumi-1.jpg',
    video: 'https://www.youtube.com/watch?v=YpfmshDEIAI',
    screenshots: [
      'projects/virbhumi-1.jpg',
      'projects/virbhumi-2.jpg',
      'projects/virbhumi-3.jpg',
      'projects/virbhumi-4.jpg'
    ],
    summary: 'Collectible card and strategy game with deck-building and competitive mechanics.',
    role: [
      'Architected a modular, deterministic card-battle state machine and turn-resolution engine in Unity and C#.',
      'Implemented deck-building rules, card synergy validation, and data-driven ability configurations.',
      'Built competitive match flow, progression milestones, and responsive cross-aspect mobile UI.',
      'Integrated backend APIs for player inventory, matchmaking, and real-time match state synchronization.',
      'Profiled and optimized draw calls, asset loading, and runtime memory across Android and iOS devices.'
    ],
    tech: ['Unity', 'C#', 'Android', 'iOS'],
    links: [
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.virbhumi.original']
      // Add App Store link when available: ['App Store', 'https://apps.apple.com/app/...']
    ]
  },
  {
    id: 'gati-lite',
    name: 'Gati Lite',
    category: 'Multiplayer Runner',
    platform: 'Android',
    symbol: 'GATI LITE',
    art: 'linear-gradient(135deg,#167d82,#6cbf75 55%,#e0b84b)',
    thumb: 'projects/gati-lite-1.jpg',
    video: 'https://www.youtube.com/watch?v=TgVXztpIi3A&t=2s',
    screenshots: [
      'projects/gati-lite-1.jpg',
      'projects/gati-lite-2.jpg',
      'projects/gati-lite-3.jpg'
    ],
    summary: 'Fast-paced gameplay and competitive match experience optimized for smooth mobile performance.',
    role: [
      'Architected core runner gameplay systems, obstacle spawning, and responsive player controls in Unity and C#.',
      'Implemented real-time multiplayer match flow, leaderboard scoring, and tournament progression screens.',
      'Engineered lightweight UI state management and HUD transitions for high-speed competitive sessions.',
      'Optimized runtime garbage collection, object pooling, and frame pacing for low-to-mid-tier Android hardware.'
    ],
    tech: ['Unity', 'C#', 'Multiplayer', 'Optimization', 'Android'],
    links: [
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.virbhumi.gatilite']
    ]
  },
  {
    id: 'solaright',
    name: 'Solaright',
    category: 'VR Experience',
    platform: 'Steam VR',
    symbol: 'SOLARIGHT',
    art: 'linear-gradient(135deg,#251e78,#7a4de0 55%,#182d61)',
    thumb: 'projects/solaright-1.jpg',
    video: '',
    screenshots: [
      'projects/solaright-1.jpg',
      'projects/solaright-2.jpg',
      'projects/solaright-3.jpg',
      'projects/solaright-4.jpg'
    ],
    summary: 'Immersive VR game with custom interaction systems and frame-rate tuning.',
    role: [
      'Developed immersive 6DoF VR gameplay mechanics and intuitive motion-controller interaction systems.',
      'Engineered spatial audio cues, diegetic world UI, and environmental feedback for VR comfort.',
      'Implemented locomotion and comfort settings to minimize motion sickness during extended play sessions.',
      'Profiled GPU/CPU bottlenecks and tuned VR stereo rendering to sustain locked Steam VR frame rates.'
    ],
    tech: ['Unity', 'VR', 'Steam VR'],
    links: [
      ['Steam Store', 'https://store.steampowered.com/app/615590/Solaright/']
    ]
  },
  {
    id: 'vr-snow-ball',
    name: 'VR Snow Ball',
    category: 'VR Arcade',
    platform: 'Steam VR',
    symbol: 'VR SNOW BALL',
    art: 'linear-gradient(135deg,#244d7b,#6fa3c7 55%,#273c5e)',
    thumb: 'projects/vr-snow-ball-1.jpg',
    video: '',
    screenshots: [
      'projects/vr-snow-ball-1.jpg',
      'projects/vr-snow-ball-2.jpg',
      'projects/vr-snow-ball-3.jpg',
      'projects/vr-snow-ball-4.jpg'
    ],
    summary: 'Fast-paced VR snow battle game with physics interactions and smooth frame pacing.',
    role: [
      'Implemented realistic VR snowball grabbing, velocity-assisted throwing, and physics collision mechanics.',
      'Designed escalating wave-based AI targets, power-ups, and arcade scoring loops in Unity and C#.',
      'Built tactile haptic controller feedback and dynamic snow impact particle effects.',
      'Optimized physics timestep, draw calls, and stereo rendering for responsive Steam VR frame pacing.'
    ],
    tech: ['Unity', 'VR', 'Steam VR'],
    links: [
      ['Steam Store', 'https://store.steampowered.com/app/574190/VR_Snowballs/']
    ]
  },
  {
    id: 'leapbridge',
    name: 'Leapbridge',
    category: 'Educational',
    platform: 'Android',
    symbol: 'LEAPBRIDGE',
    art: 'linear-gradient(135deg,#346d49,#d0a74d 55%,#2c4c63)',
    thumb: '',
    hideMedia: true,
    highlights: [
      ['Gameplay Loop', 'Interactive phonics & activity modules designed for young learners'],
      ['UI & UX', 'Touch-friendly animations, audio cues & intuitive navigation'],
      ['Optimization', 'Low-memory footprint tuned for entry-level Android tablets & phones']
    ],
    summary: 'Interactive educational Unity game focused on learning workflows and smooth UX.',
    role: [
      'Built modular educational mini-game workflows and progressive curriculum activity loops in Unity.',
      'Designed child-friendly touch interactions, voice-over synchronization, and visual reward animations.',
      'Implemented offline progress tracking and structured lesson unlocking across learning stages.',
      'Optimized texture compression and memory usage for smooth performance on entry-level Android tablets.'
    ],
    tech: ['Unity', 'Education', 'Android'],
    links: []
  },
  {
    id: 'pokerfishes',
    name: 'PokerFishes',
    category: 'Casino Card',
    platform: 'Android · iOS',
    symbol: 'POKERFISHES',
    art: 'linear-gradient(135deg,#173b3a,#267b70 55%,#b59c4d)',
    thumb: '',
    hideMedia: true,
    highlights: [
      ['Networking', 'Real-time multiplayer table sync, turn timers & reconnection handling'],
      ['Game Logic', 'Server-validated hand evaluation, pot splitting & betting states'],
      ['Cross-Platform', 'Responsive portrait/landscape table UI shipped on Android & iOS']
    ],
    summary: 'Multiplayer casino card game with real-time networking, game logic, and UI.',
    role: [
      'Developed real-time socket networking integration for multi-table synchronization, turn timers, and auto-reconnect.',
      'Implemented client-side card dealing animations, betting state machines, and pot-distribution visualizations.',
      'Built scalable, responsive casino table UI supporting multiple screen ratios across Android and iOS.',
      'Integrated in-game wallet updates, chip animations, and anti-cheat state validation with backend services.'
    ],
    tech: ['Unity', 'C#', 'Networking', 'UI', 'Android', 'iOS'],
    links: []
  }
];
