import TiltedCard from './reactbits/TiltedCard';
import React from 'react';

interface HeroProps {
  isDark: boolean;
  onToggleTheme: (dark: boolean) => void;
  onExploreWork: () => void;
  onOpenReelModal: () => void;
  onNavigateProject: (slug: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onOpenReelModal }) => (
  <section className="collage-hero" aria-label="Introduction">
    <div className="collage-top">
      <span>Independent creative & technologist</span>
      <span>Indore, India / Open to collaboration</span>
    </div>
    <div className="collage-layout">
      <div className="portrait-composition">
        <span className="handwritten portrait-note">a little about me</span>
        <figure className="portrait-print">
          <TiltedCard
            imageSrc="/portfolio/anvesh-actual.webp"
            altText="Anvesh Rathore"
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="100%"
            imageWidth="100%"
            rotateAmplitude={10}
            scaleOnHover={1.025}
            glare={0.2}
            radius={0}
            showTooltip={false}
          />
          <figcaption>
            <strong>ANVESH RATHORE</strong>
            <span>Design. Build. Repeat.</span>
          </figcaption>
        </figure>
        <svg className="portrait-doodle" viewBox="0 0 200 200" aria-hidden="true">
          <path
            d="M100 5 111 70 158 25 130 83 197 75 139 107 190 150 128 132 140 198 101 146 64 194 74 133 10 151 64 111 2 81 72 82 44 24 89 70Z"
            fill="currentColor"
          />
        </svg>
        <svg className="portrait-loop" viewBox="0 0 300 200" aria-hidden="true">
          <path d="M10 170C70 160 265 180 275 70S130 20 176 104 296 91 260 45" />
        </svg>
      </div>
      <div className="collage-copy">
        <p className="handwritten intro-note">Nice to meet you.</p>
        <h1>
          I MAKE
          <br />
          <span>IDEAS</span>
          <br />
          HAPPEN.
        </h1>
        <p className="collage-intro">
          I'm Anvesh. I bring together visual design, motion and code to turn an idea into
          something people can see, feel and use.
        </p>
        <div className="collage-actions">
          <button onClick={onExploreWork} className="cursor-pointer">
            Explore my work
          </button>
          <button onClick={onOpenReelModal} className="cursor-pointer">
            Watch motion reel
          </button>
        </div>
      </div>
    </div>
    <div className="collage-bottom">
      <span>Brand identity / Motion / Web experiences</span>
      <span>Keep scrolling, there's more.</span>
    </div>
  </section>
);
