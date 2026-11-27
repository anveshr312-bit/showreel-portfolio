// Strict domain interfaces for Anvesh Rathore's creative portfolio

export interface PortfolioIdentity {
  name: string;
  shortName: string;
  tagline: string;
  themes: string[];
  location: string;
  headlines: string[];
  introParagraph: string;
  leadIns: string[];
}

export interface ContactInfo {
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  githubHandle: string;
  githubUrl: string;
  edcUrl: string;
}

export interface HeroConfig {
  portraitSrc: string;
  portraitAlt: string;
  stickerLines: string[];
  leadIns: string[];
}

export interface EdcShowcaseConfig {
  title: string;
  role: string;
  liveUrl: string;
  tagline: string;
  summary: string;
  highlights: string[];
  takeaway: string;
  previewImageSrc: string;
  previewImageAlt: string;
}

export type ShowreelCategory = 'motion' | 'events' | 'brand';

export interface ShowreelItem {
  id: string;
  title: string;
  category: ShowreelCategory;
  mediaType: 'video' | 'image';
  src: string;
  posterSrc?: string;
  cropBottom?: boolean;
  caption: string;
  roleTag: string;
  frameworkTag: string;
  durationLabel?: string;
  orientation?: 'landscape' | 'vertical';
}

export interface RoleCard {
  id: string;
  org: string;
  role: string;
  summary: string;
  bullets: string[];
  takeaway: string;
  externalUrl?: string;
  logoSrc?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  award: string;
  description: string;
}

export interface ChapterItem {
  id: string;
  label: string;
  summary: string;
}

export interface StorytellingConfig {
  headline: string;
  intro: string;
  pillars: string[];
}

export interface InterestSticker {
  id: string;
  title: string;
  description: string;
  accentColor: 'pink' | 'lime' | 'paper';
  tiltDeg: number;
}

export type SoftwareBadgeCode = 'Ps' | 'Ai' | 'Id' | 'Ae' | 'Pr' | 'Blender' | 'Figma';

export interface SoftwareSkill {
  code: SoftwareBadgeCode;
  name: string;
  focus: string;
}

export interface RecognitionItem {
  title: string;
  issuer: string;
  detail: string;
}

export interface SocialLink {
  id: string;
  label: string;
  value: string;
  href: string;
  isExternal: boolean;
}

export interface AboutResumeConfig {
  bioParagraphs: string[];
  traits: {
    title: string;
    description: string;
  }[];
  education: {
    institution: string;
    department: string;
    note: string;
  };
  softwareSkills: SoftwareSkill[];
  softSkills: string[];
  recognitions: RecognitionItem[];
  socialsLabel: string;
  socialLinks: SocialLink[];
  contactInvite: string;
}

export interface PortfolioConfig {
  identity: PortfolioIdentity;
  contact: ContactInfo;
  hero: HeroConfig;
  edc: EdcShowcaseConfig;
  showreel: ShowreelItem[];
  roles: RoleCard[];
  achievements: AchievementItem[];
  achievementIntro: string;
  chapters: ChapterItem[];
  storytelling: StorytellingConfig;
  interests: {
    fandoms: InterestSticker[];
    generalInterests: string[];
    beliefs: string[];
  };
  aboutResume: AboutResumeConfig;
}
