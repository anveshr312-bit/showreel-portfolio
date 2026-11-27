import { PortfolioConfig } from '../types/portfolio';

export const portfolioData: PortfolioConfig = {
  identity: {
    name: 'Anvesh Rathore',
    shortName: 'Anvesh',
    tagline: 'Curious by nature. Creative by instinct. A work in progress.',
    themes: ['Ideas', 'Stories', 'Design', 'Experiences', 'People'],
    location: 'Indore, India',
    headlines: [
      'A little bit of everything. A lot of curiosity.',
      'Curious by nature. Creative by instinct.',
      'Ideas, stories, people, and making things happen.',
      'Still figuring things out. Never standing still.',
      'I like turning ideas into things that exist.',
    ],
    introParagraph:
      "I'm Anvesh Rathore. I'm fascinated by ideas, stories, people, and the process of turning something that doesn't exist into something that does.",
    leadIns: ['Ever since', 'I live to', 'Still exploring'],
  },

  contact: {
    email: 'anveshr312@gmail.com',
    instagramHandle: '@anvesh__rathore',
    instagramUrl: 'https://instagram.com/anvesh__rathore',
    githubHandle: 'github.com/anveshr312-bit',
    githubUrl: 'https://github.com/anveshr312-bit',
    edcUrl: 'https://edcaitr.vercel.app',
  },

  hero: {
    portraitSrc: '/portfolio/anvesh-actual.webp',
    portraitAlt: 'Anvesh Rathore portrait in maroon tee with cat emblem and floating mascot',
    stickerLines: [
      'DESIGNER',
      'STORYTELLER',
      'CREATIVE',
      'WORK IN PROGRESS',
    ],
    leadIns: [
      'I enjoy building things, organising people around ideas, designing experiences, and figuring out how things work.',
      'Sometimes that means working on a project, sometimes designing an event, and sometimes chasing a concept just to see what it could become.',
    ],
  },

  edc: {
    title: 'Entrepreneurship Development Cell (EDC AITR)',
    role: 'Design Team Lead',
    liveUrl: 'https://edcaitr.vercel.app',
    tagline: 'Where student founders take flight.',
    summary:
      "I'm involved in the creative and organisational side of initiatives within my college's entrepreneurship ecosystem at AITR, Indore.",
    highlights: [
      'Contributing to visual communication for events and initiatives.',
      'Designing event creatives, posters, brochures and backdrops.',
      'Helping establish visual direction for event-related communication.',
      'Coordinating and collaborating with members of the design team.',
      'Working with organisers to turn briefs and ideas into tangible visuals.',
      'Iterating on creative work based on feedback, constraints and event requirements.',
    ],
    takeaway:
      'Creative work is rarely just about making something look good. It involves understanding context, communicating clearly, collaborating, handling feedback and getting things ready when they actually need to be ready.',
    previewImageSrc: '/showreel/paragraph-art.webp',
    previewImageAlt: "EDC AITR Founder's Talk event poster featuring Kimirica CEO Mohit Jain",
  },

  showreel: [
    {
      id: 'reel-edc-kinetic',
      title: 'EDC / Workshop Kinetic Motion Reel',
      category: 'motion',
      mediaType: 'video',
      src: '/showreel/reel-main.mp4',
      posterSrc: '/showreel/reel-main-poster.webp',
      caption:
        'High-energy workshop and entrepreneurship motion reel built around percussive pacing and kinetic title frames.',
      roleTag: 'Motion & Edit',
      frameworkTag: 'Creative Experiments',
      durationLabel: '00:26',
      orientation: 'landscape',
    },
    {
      id: 'reel-cybertalks-title',
      title: 'CyberTalks Motion Title',
      category: 'motion',
      mediaType: 'video',
      src: '/showreel/reel-project7.mp4',
      posterSrc: '/showreel/reel-project7-poster.webp',
      caption:
        'Kinetic wireframe title opener created for CyberKnox CyberTalks stage projection and event announcements.',
      roleTag: 'Title Sequence',
      frameworkTag: 'Backdrop Design',
      durationLabel: '00:35',
      orientation: 'landscape',
    },
    {
      id: 'reel-shobhit-creator',
      title: 'EDC / AIIH Shobhit Gour Creator Reel',
      category: 'motion',
      mediaType: 'video',
      src: '/showreel/reel-shobhit.mp4',
      posterSrc: '/showreel/reel-shobhit-poster.webp',
      caption:
        'Fast-paced vertical speaker promo reel edited for the EDC Acropolis and AIIH summit series.',
      roleTag: 'Vertical Reel',
      frameworkTag: 'Event Visuals',
      durationLabel: '00:15',
      orientation: 'vertical',
    },
    {
      id: 'poster-edc-founders-talk',
      title: "EDC AITR Founder's Talk Poster",
      category: 'events',
      mediaType: 'image',
      src: '/showreel/paragraph-art.webp',
      cropBottom: true,
      caption:
        "Event communication poster for Acropolis Summit Indore featuring Founder's Talk with Kimirica CEO Mohit Jain.",
      roleTag: 'EDC Design Team Lead',
      frameworkTag: 'Event Visuals',
    },
    {
      id: 'poster-cybertalks-4',
      title: 'CyberKnox CyberTalks 4.0: The Human Factor',
      category: 'events',
      mediaType: 'image',
      src: '/showreel/cybertalks.webp',
      cropBottom: true,
      caption:
        'Keynote announcement visual developed for CyberKnox at the AITR Information Technology department.',
      roleTag: 'CyberKnox Vice Chair',
      frameworkTag: 'Backdrop Design',
    },
    {
      id: 'poster-cyberknox-recruit',
      title: 'If You Can Notice The Details — CyberKnox Poster',
      category: 'brand',
      mediaType: 'image',
      src: '/showreel/if-you.webp',
      cropBottom: true,
      caption:
        'Editorial recruitment poster built around curiosity, sharp observation, and typography-led composition.',
      roleTag: 'Visual Communication',
      frameworkTag: 'Brochure & Editorial Layouts',
    },
    {
      id: 'emblem-cyberknox-logo',
      title: 'CyberKnox Winged Shield Emblem',
      category: 'brand',
      mediaType: 'image',
      src: '/showreel/cyberknox-logo.webp',
      caption:
        'Club emblem and visual identity mark representing the student-led cybersecurity community at AITR.',
      roleTag: 'Identity Exploration',
      frameworkTag: 'Creative Experiments',
    },
  ],

  roles: [
    {
      id: 'role-edc',
      org: 'Entrepreneurship Development Cell (EDC AITR)',
      role: 'Design Team Lead',
      summary:
        "Contributing to the creative and organisational side of initiatives within my college's entrepreneurship ecosystem.",
      bullets: [
        'Contributing to visual communication for events and initiatives.',
        'Designing event creatives, posters, brochures and backdrops.',
        'Helping establish visual direction for event-related communication.',
        'Coordinating and collaborating with members of the design team.',
        'Working with organisers to turn briefs and ideas into tangible visuals.',
        'Iterating on creative work based on feedback, constraints and event requirements.',
      ],
      takeaway:
        'Creative work is rarely just about making something look good. It involves understanding context, communicating clearly, collaborating, handling feedback and getting things ready when they actually need to be ready.',
      externalUrl: 'https://edcaitr.vercel.app',
      logoSrc: '/showreel/paragraph-art.webp',
    },
    {
      id: 'role-cyberknox',
      org: 'CyberKnox',
      role: 'Vice Chair',
      summary:
        'As Vice Chair of CyberKnox, the cybersecurity club of my department, I contribute to student-community initiatives, event planning and club activities.',
      bullets: [
        'Supporting the organisation and planning of club initiatives.',
        'Helping create opportunities for students to learn and participate.',
        'Collaborating with club members and leadership.',
        'Contributing to event coordination and community engagement.',
        'Supporting the growth of a student-led learning community.',
      ],
      takeaway:
        'Communities do not grow simply because they have a name or a logo. They grow when people have reasons to participate, opportunities to learn and a sense that they belong.',
      logoSrc: '/showreel/cyberknox-logo.webp',
    },
  ],

  achievements: [
    {
      id: 'ai-manthan-2',
      title: 'AI Manthan 2.0',
      award: 'Top 10 — Best Use of Generative AI',
      description:
        'Recognised among the Top 10 teams at AI Manthan 2.0 and awarded Best Use of Generative AI. An opportunity to experiment, work under constraints, turn an idea into a demonstrable solution and communicate the thinking behind it.',
    },
    {
      id: 'mlh-hackday',
      title: 'MLH HackDay',
      award: 'Winner',
      description:
        'Won an MLH HackDay through collaborative problem-solving, rapid experimentation and building within a limited timeframe.',
    },
  ],

  achievementIntro:
    'I value achievements, but I value the process behind them just as much: the experiments, collaboration, decisions, mistakes and moments when an idea finally comes together.',

  chapters: [
    {
      id: 'college-exploration',
      label: 'College & Exploration',
      summary:
        'Exploring interests, experimenting with ideas, learning through projects and discovering the things I enjoy.',
    },
    {
      id: 'chapter-edc',
      label: 'EDC',
      summary:
        'Creative leadership, designing experiences and contributing to entrepreneurial initiatives and events.',
    },
    {
      id: 'chapter-cyberknox',
      label: 'CyberKnox',
      summary:
        'Community involvement, leadership and helping organise student learning initiatives.',
    },
    {
      id: 'chapter-hackathons',
      label: 'Hackathons',
      summary:
        'Building under pressure, collaboration, experimentation and competitive experiences.',
    },
    {
      id: 'chapter-creative-work',
      label: 'Creative Work',
      summary:
        'Visual design, storytelling, event communication and creative experimentation.',
    },
    {
      id: 'chapter-whats-next',
      label: "What's Next?",
      summary: 'Still exploring, still building, still figuring it out.',
    },
  ],

  storytelling: {
    headline: 'Storytelling & World-Building',
    intro:
      'Sometimes I build things that do not exist in the real world. Worlds, characters, histories, possibilities and stories. My interest goes beyond writing a plot into the architecture of how a fictional world feels connected.',
    pillars: [
      'Fictional worlds and lore',
      'Characters and character arcs',
      'Story structure and timelines',
      'Narrative continuity',
      'Fantasy and speculative ideas',
      'The relationship between a world and the people living in it',
    ],
  },

  interests: {
    fandoms: [
      {
        id: 'one-piece',
        title: 'One Piece',
        description:
          'Adventure, world-building, long-running character arcs, friendships, ambition and the joy of discovering a world that keeps expanding.',
        accentColor: 'lime',
        tiltDeg: -3,
      },
      {
        id: 'spider-man',
        title: 'Spider-Man',
        description:
          'A character and universe built around responsibility, humanity, imperfect choices and the struggle to keep going.',
        accentColor: 'pink',
        tiltDeg: 2.5,
      },
      {
        id: 'dr-stone',
        title: 'Dr. Stone',
        description:
          'Science, curiosity, invention, experimentation and the excitement of rebuilding knowledge from the ground up.',
        accentColor: 'paper',
        tiltDeg: -2,
      },
      {
        id: 'adventure-time',
        title: 'Adventure Time',
        description:
          'Imagination, absurdity, unconventional storytelling, strange worlds and unexpectedly meaningful moments.',
        accentColor: 'lime',
        tiltDeg: 3,
      },
      {
        id: 'death-note',
        title: 'Death Note',
        description:
          'Psychological storytelling, strategy, moral ambiguity and characters whose decisions drive the narrative.',
        accentColor: 'pink',
        tiltDeg: -2.5,
      },
      {
        id: 'mario',
        title: 'Mario',
        description:
          'Playful design, memorable worlds, game mechanics and the ability to make an experience feel fun without overcomplicating it.',
        accentColor: 'paper',
        tiltDeg: 2,
      },
    ],
    generalInterests: [
      'Creative design',
      'Fiction and writing',
      'Exploring new ideas',
      'Technology and experimentation',
      'Imagining products and experiences',
      'Learning things simply because they are interesting',
    ],
    beliefs: [
      'Ideas are cheap. Making them real is the interesting part.',
      'Creativity is not restricted to creative people or creative industries.',
      'The best experiences are the ones people remember, not just the ones that look good in photographs.',
      'Sometimes the best way to learn something is to build it, mess it up and build it again.',
      'Not everything needs to become productive. Some things are worth doing simply because they are fun.',
      'A good team can make an ordinary idea extraordinary.',
      'Good design is not decoration; it helps an idea communicate.',
      'Being curious is more useful than pretending to have all the answers.',
    ],
  },

  aboutResume: {
    bioParagraphs: [
      "I don't think I've ever been just one thing. I'm a student, a creative, an organiser, a storyteller, an experimenter and someone who is still figuring out what he wants to become.",
      'I enjoy exploring different interests, bringing ideas to life, working with people and finding ways to make ordinary things a little more interesting—from visual design and events to stories and experiments.',
    ],
    traits: [
      {
        title: 'An idea-driven mind',
        description:
          'Imagining possibilities, questioning the obvious and exploring concepts that might turn into something real.',
      },
      {
        title: 'A builder of experiences',
        description:
          'Contributing to events, visuals and projects with attention to details that make them memorable.',
      },
      {
        title: 'Someone who brings people together',
        description:
          'Coordinating teams, sharing ideas and helping people move from discussion to execution.',
      },
      {
        title: 'A storyteller at heart',
        description:
          'Exploring fictional worlds, characters, narrative continuity and how audiences experience a story.',
      },
      {
        title: 'Constantly curious',
        description:
          'Connecting unexpected dots outside my usual lane and learning through hands-on experimentation.',
      },
      {
        title: 'A work in progress',
        description:
          'Learning, changing my mind, developing new interests and getting better at the things I care about.',
      },
    ],
    education: {
      institution: 'Acropolis Institute of Technology & Research (AITR), Indore',
      department: 'Information Technology',
      note: 'Student ecosystem across EDC AITR and CyberKnox',
    },
    softwareSkills: [
      { code: 'Ps', name: 'Adobe Photoshop', focus: 'Event posters, photo compositing & print graphics' },
      { code: 'Ai', name: 'Adobe Illustrator', focus: 'Emblems, vector graphics & visual identity' },
      { code: 'Id', name: 'Adobe InDesign', focus: 'Brochures & editorial layout compositions' },
      { code: 'Ae', name: 'Adobe After Effects', focus: 'Kinetic typography & stage motion openers' },
      { code: 'Pr', name: 'Adobe Premiere Pro', focus: 'Rhythm-cut event reels & speaker promos' },
      { code: 'Blender', name: 'Blender', focus: '3D title scenes & spatial visual experiments' },
      { code: 'Figma', name: 'Figma', focus: 'Web layout systems & collaborative briefs' },
    ],
    softSkills: [
      'Creative Direction',
      'Team Coordination',
      'Event Planning & Execution',
      'Visual Storytelling',
      'Iterating Under Constraints',
    ],
    recognitions: [
      {
        title: 'AI Manthan 2.0',
        issuer: 'Top 10 Finalist',
        detail: 'Best Use of Generative AI',
      },
      {
        title: 'MLH HackDay',
        issuer: 'Major League Hacking Event',
        detail: 'Winner',
      },
      {
        title: 'Design Team Lead',
        issuer: 'Entrepreneurship Development Cell (EDC AITR)',
        detail: 'Visual direction, event creatives & team coordination',
      },
      {
        title: 'Vice Chair',
        issuer: 'CyberKnox (IT Department, AITR)',
        detail: 'Community initiatives, planning & event coordination',
      },
    ],
    socialsLabel: 'my socials',
    socialLinks: [
      {
        id: 'email',
        label: 'Email',
        value: 'anveshr312@gmail.com',
        href: 'mailto:anveshr312@gmail.com',
        isExternal: false,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        value: '@anvesh__rathore',
        href: 'https://instagram.com/anvesh__rathore',
        isExternal: true,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/anveshr312-bit',
        href: 'https://github.com/anveshr312-bit',
        isExternal: true,
      },
      {
        id: 'edc',
        label: 'EDC AITR',
        value: 'edcaitr.vercel.app',
        href: 'https://edcaitr.vercel.app',
        isExternal: true,
      },
    ],
    contactInvite:
      "Have an interesting idea, a weird project, a story or something worth building? The next chapter is still unwritten. Let's make something interesting.",
  },
};
