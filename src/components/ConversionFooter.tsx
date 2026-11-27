import React from 'react';
import { portfolioConfig } from '../data/portfolioConfig';

interface ConversionFooterProps {
  isDark: boolean;
  onToggleTheme: (dark: boolean) => void;
  selectedScope: string;
  onSelectScope: (scope: string) => void;
  onOpenEnquiry: () => void;
  onDownloadProfile: () => void;
}

export const ConversionFooter: React.FC<ConversionFooterProps> = ({
  onOpenEnquiry,
  onDownloadProfile,
}) => (
  <footer id="contact" className="contact-editorial">
    <div className="contact-heading">
      <span className="handwritten">Have something in mind?</span>
      <h2>
        LET'S MAKE
        <br />
        <button onClick={onOpenEnquiry} className="group">
          IT HAPPEN.
          <svg viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true">
            <path d="M5 22Q230 2 590 15M80 28Q350 14 540 25" />
          </svg>
        </button>
      </h2>
      <p>
        Good projects start with a conversation.
        <br />
        Tell me what you're thinking.
      </p>
    </div>

    <button
      className="contact-orbit"
      onClick={onOpenEnquiry}
      aria-label="Start a project enquiry"
    >
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <circle cx="70" cy="70" r="63" />
        <path d="M40 70h60M70 40v60" />
      </svg>
      <span>Say hello</span>
    </button>

    <div className="contact-links">
      <a href={`mailto:${portfolioConfig.contact.email}`}>
        {portfolioConfig.contact.email}
      </a>
      <a
        href={portfolioConfig.contact.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram profile @anvesh__rathore"
      >
        Instagram <span className="text-xs opacity-70">(@anvesh__rathore)</span>
      </a>
      <a
        href={portfolioConfig.contact.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile anveshr312-bit"
      >
        GitHub
      </a>
      <button onClick={onDownloadProfile} className="cursor-pointer">
        Profile summary
      </button>
    </div>

    <div className="contact-signoff">
      <span>Anvesh Rathore / Independent creative</span>
      <span className="opacity-80">
        Crafted with React, Motion & OriginKit
      </span>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="cursor-pointer hover:underline"
      >
        Back to top
      </button>
    </div>
  </footer>
);
