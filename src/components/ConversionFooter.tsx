import React from 'react';
import { ArrowUpRight, Mail, Instagram, Github, Sparkles } from 'lucide-react';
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
  <footer
    id="contact"
    aria-label="Direct contact and commissions"
    className="relative z-10 w-full overflow-hidden border-t border-white/10 bg-[#09090b] pt-20 pb-12 text-white selection:bg-[#c6ff33] selection:text-black"
  >
    {/* Ambient radial glow */}
    <div
      className="pointer-events-none absolute bottom-0 left-1/2 h-[450px] w-[800px] -translate-x-1/2 rounded-full bg-[#c6ff33]/10 blur-[150px]"
      aria-hidden="true"
    />

    <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
      {/* Top Telemetry */}
      <div className="flex items-center justify-between border-b border-white/10 pb-6 font-mono text-xs uppercase tracking-wider text-neutral-400">
        <div className="flex items-center gap-2">
          <Sparkles size={13} className="text-[#c6ff33]" />
          <span className="text-[#c6ff33]">06 / 06 &middot; COMMISSIONS &amp; CONTACT</span>
        </div>
        <span>INDORE, INDIA &middot; GLOBAL REMOTE</span>
      </div>

      {/* Main Editorial Block */}
      <div className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#c6ff33]">
            Have a project in mind?
          </p>
          <h2 className="mt-4 text-5xl font-black tracking-[-0.04em] sm:text-7xl lg:text-[6.5rem] leading-[0.92] text-white">
            LET&apos;S MAKE <br />
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="group inline-flex items-center gap-4 text-left font-editorial italic font-normal text-[#c6ff33] hover:underline cursor-pointer"
            >
              <span>IT HAPPEN.</span>
              <ArrowUpRight className="h-10 w-10 sm:h-16 sm:w-16 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
            </button>
          </h2>

          <p className="mt-8 max-w-lg text-base sm:text-lg text-neutral-300 leading-relaxed font-light">
            Good projects start with a conversation. Open to founding design engineer, creative
            direction, and digital motion commissions.
          </p>
        </div>

        {/* Orbit CTA Button */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="group flex h-36 w-36 sm:h-44 sm:w-44 flex-col items-center justify-center rounded-full border border-white/20 bg-neutral-900/80 p-4 transition-all duration-500 hover:border-[#c6ff33] hover:scale-105 shadow-[0_0_40px_rgba(198,255,51,0.15)] cursor-pointer"
            aria-label="Start a project enquiry"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c6ff33] text-black transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight size={22} />
            </div>
            <span className="mt-3 font-mono text-xs uppercase tracking-wider text-neutral-300 group-hover:text-white">
              Start Project
            </span>
          </button>
        </div>
      </div>

      {/* Contact Links Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/10 pt-8 pb-10">
        <a
          href={`mailto:${portfolioConfig.contact.email}`}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm font-medium text-white transition-all hover:border-[#c6ff33]/40 hover:bg-white/10"
        >
          <Mail size={16} className="text-[#c6ff33]" />
          <span className="truncate">{portfolioConfig.contact.email}</span>
        </a>

        <a
          href={portfolioConfig.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram profile @anvesh__rathore"
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm font-medium text-white transition-all hover:border-[#c6ff33]/40 hover:bg-white/10"
        >
          <Instagram size={16} className="text-[#c6ff33]" />
          <span>Instagram (@anvesh__rathore)</span>
        </a>

        <a
          href={portfolioConfig.contact.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile anveshr312-bit"
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm font-medium text-white transition-all hover:border-[#c6ff33]/40 hover:bg-white/10"
        >
          <Github size={16} className="text-[#c6ff33]" />
          <span>GitHub (@anveshr312-bit)</span>
        </a>

        <button
          type="button"
          onClick={onDownloadProfile}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm font-medium text-white transition-all hover:border-[#c6ff33]/40 hover:bg-white/10 cursor-pointer"
        >
          <Sparkles size={16} className="text-[#c6ff33]" />
          <span>Download Profile Summary</span>
        </button>
      </div>

      {/* Bottom Signoff */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-neutral-400">
        <div className="flex items-center gap-2">
          <img src="/favicon.png" alt="" className="h-5 w-5 rounded object-contain" />
          <span>Anvesh Rathore &middot; Independent Creative &middot; 2026</span>
        </div>

        <span className="text-neutral-500">
          Crafted with React, Motion, OriginKit &amp; Vite
        </span>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer hover:text-[#c6ff33] transition-colors"
        >
          Back to top &uarr;
        </button>
      </div>
    </div>
  </footer>
);
