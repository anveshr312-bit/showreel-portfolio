// Type declarations for portfolio domain models
import 'react';

export type ProjectCaseStudy = any;
export type MotionShowcaseItem = any;
export type SeoAuditCaseStudyData = any;
export type SeoCaseStudy = any;
export type StrategyCaseStudyData = any;
export type StrategyCaseStudy = any;
export type PortfolioConfig = any;
export type Project = any;
export type MotionReelItem = any;

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'sakuga-tooltip': any;
      'sakuga-button': any;
      'sakuga-input': any;
      'sakuga-toast': any;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'sakuga-tooltip': any;
      'sakuga-button': any;
      'sakuga-input': any;
      'sakuga-toast': any;
    }
  }
}
