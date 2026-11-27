import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const PROJECT_ROOT = path.resolve(__dirname, '../..');

export const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 375, height: 812 },
};

export const SERVER_CONFIG = {
  host: '127.0.0.1',
  preferredPort: Number(process.env.E2E_PORT || 4173),
  startupTimeoutMs: 25000,
};

export const BROWSER_CONFIG = {
  headless: process.env.E2E_HEADLESS !== 'false',
  navigationTimeoutMs: 15000,
  actionTimeoutMs: 8000,
};

export const VERIFIED_CONSTANTS = {
  email: 'anveshr312@gmail.com',
  instagramHandle: '@anvesh__rathore',
  instagramUrl: 'instagram.com/anvesh__rathore',
  githubHandle: 'anveshr312-bit',
  githubUrl: 'github.com/anveshr312-bit',
  edcUrl: 'https://edcaitr.vercel.app',
  sectionIds: ['hero', 'work', 'motion', 'roles', 'interests', 'about'],
  softwareBadges: ['Ps', 'Ai', 'Id', 'Ae', 'Pr', 'Blender', 'Figma'],
  fandoms: [
    'One Piece',
    'Spider-Man',
    'Dr. Stone',
    'Adventure Time',
    'Death Note',
    'Mario',
  ],
  chapters: [
    'College & Exploration',
    'EDC',
    'CyberKnox',
    'Hackathons',
    'Creative Work',
    "What's Next?",
  ],
  authenticMedia: {
    portrait: 'anvesh-actual.webp',
    posters: [
      'paragraph-art.webp',
      'cybertalks.webp',
      'if-you.webp',
      'cyberknox-logo.webp',
    ],
    videos: ['reel-main.mp4', 'reel-project7.mp4', 'reel-shobhit.mp4'],
  },
  bannedStrings: [
    'Technical SEO Audit',
    'Startup Growth Campaign',
    'Elevara',
    'Legacy & Leadership',
    'KansoFlow',
    'anvesh-cutout.webp',
    'portrait.webp',
    'brand-study.webp',
    'craft-study.webp',
    'systems-study.webp',
    'ai-visual.webp',
    'portrait-shot.webp',
    'GPA',
    '3.86',
    '8770699928',
    '0878-8789',
    '+351',
    'Instrument Serif',
  ],
};
