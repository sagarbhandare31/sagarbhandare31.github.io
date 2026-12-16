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
      'Architected core merge-board mechanics, order fulfillment loops, and chapter progression systems in Unity and C#.',
      'Built hidden-object seek scenes, venue makeover customization flows, and responsive portrait mobile UI.',
      'Optimized asset loading, animations, and runtime memory for smooth cross-device mobile performance.'
    ],
    tech: ['Unity', 'C#', 'Merge Puzzle', 'Hidden Object', 'Android', 'iOS'],
    links: [
      ['Gameplay Video', 'https://www.youtube.com/shorts/fz3EMWWGaYg']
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
      'Architected modular card-battle state machine and deck-building mechanics in Unity and C#.',
      'Implemented competitive match flow, card effect resolution, and responsive mobile UI.',
      'Optimized runtime performance and asset loading for smooth gameplay across Android and iOS.'
    ],
    tech: ['Unity', 'C#', 'Android', 'iOS'],
    links: [
      ['Gameplay Video', 'https://www.youtube.com/watch?v=YpfmshDEIAI'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.virbhumi.original']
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
      'Architected core gameplay systems, match flow, and responsive UI states in Unity and C#.',
      'Integrated gameplay video showcase, battle screens, and tournament/team progression flows.',
      'Optimized runtime performance, memory usage, and frame pacing for smooth mobile play.'
    ],
    tech: ['Unity', 'C#', 'Multiplayer', 'Optimization', 'Android'],
    links: [
      ['Gameplay Video', 'https://www.youtube.com/watch?v=TgVXztpIi3A&t=2s'],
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
      'Developed immersive VR gameplay, spatial interaction mechanics, and world feedback.',
      'Profiled and tuned VR rendering and performance for Steam VR.'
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
    video: 'https://store.steampowered.com/app/574190/VR_Snowballs/',
    screenshots: [
      'projects/vr-snow-ball-1.jpg',
      'projects/vr-snow-ball-2.jpg',
      'projects/vr-snow-ball-3.jpg',
      'projects/vr-snow-ball-4.jpg'
    ],
    summary: 'Fast-paced VR snow battle game with physics interactions and smooth frame pacing.',
    role: [
      'Implemented VR throwing/interaction mechanics and physics-driven gameplay.',
      'Optimized frame rates for a responsive Steam VR experience.'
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
      'Built interactive educational gameplay loops and intuitive UI flows.',
      'Improved mobile performance and user experience across Android devices.'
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
      'Developed real-time networking integration and multiplayer card game state logic.',
      'Built responsive casino UI systems and gameplay feedback in Unity across Android and iOS.'
    ],
    tech: ['Unity', 'C#', 'Networking', 'UI', 'Android', 'iOS'],
    links: []
  }
];
