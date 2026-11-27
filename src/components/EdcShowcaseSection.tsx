import React, { useEffect, useState } from 'react';
import { ExternalLink, Globe, Image as ImageIcon, RotateCw } from 'lucide-react';
import { portfolioData } from '../data/portfolioConfig';

type EdcPreviewMode = 'live' | 'posters';

export const EdcShowcaseSection: React.FC = () => {
  const { edc } = portfolioData;
  const [previewMode, setPreviewMode] = useState<EdcPreviewMode>('live');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeFallback, setIframeFallback] = useState(false);
  const [embedAttempt, setEmbedAttempt] = useState(0);

  const showingLiveIframe = previewMode === 'live' && !iframeFallback;

  // 1. Hang / slow-response fallback timer (re-armed on every fresh live embed mount)
  useEffect(() => {
    if (!showingLiveIframe || iframeLoaded) {
      return;
    }

    const timer = window.setTimeout(() => {
      setIframeFallback(true);
    }, 9000);

    return () => window.clearTimeout(timer);
  }, [showingLiveIframe, iframeLoaded, embedAttempt]);

  // 2. Network reachability + CSP frame-violation probe (not cancelled by chrome-error:// onLoad)
  useEffect(() => {
    if (!showingLiveIframe) {
      return;
    }

    const controller = new AbortController();
    let cancelled = false;

    let targetOrigin = '';
    try {
      targetOrigin = new URL(edc.liveUrl).origin;
    } catch {
      targetOrigin = '';
    }

    const handleSecurityPolicyViolation = (event: SecurityPolicyViolationEvent) => {
      const directive = event.violatedDirective || event.effectiveDirective || '';
      if (!directive.startsWith('frame-')) {
        return;
      }
      if (!event.blockedURI || !targetOrigin || event.blockedURI.startsWith(targetOrigin)) {
        setIframeFallback(true);
      }
    };

    window.addEventListener('securitypolicyviolation', handleSecurityPolicyViolation);

    fetch(edc.liveUrl, {
      mode: 'no-cors',
      cache: 'no-store',
      signal: controller.signal,
    }).catch(() => {
      if (!cancelled && !controller.signal.aborted) {
        setIframeFallback(true);
      }
    });

    return () => {
      cancelled = true;
      controller.abort();
      window.removeEventListener('securitypolicyviolation', handleSecurityPolicyViolation);
    };
  }, [showingLiveIframe, embedAttempt, edc.liveUrl]);

  const handleSelectMode = (mode: EdcPreviewMode) => {
    if (mode === 'posters') {
      setPreviewMode('posters');
      setIframeLoaded(false);
      return;
    }

    if (previewMode !== 'live' || iframeFallback) {
      setIframeFallback(false);
      setIframeLoaded(false);
      setEmbedAttempt((attempt) => attempt + 1);
    }
    setPreviewMode('live');
  };

  const handleRetryEmbed = () => {
    setIframeFallback(false);
    setIframeLoaded(false);
    setPreviewMode('live');
    setEmbedAttempt((attempt) => attempt + 1);
  };

  return (
    <section
      id="work"
      aria-labelledby="edc-showcase-heading"
      className="mx-auto max-w-6xl border-t border-[var(--line-dark)] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left Column: EDC AITR Story, Role & External CTA */}
        <div className="min-w-0 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="ripped-tape inline-block -rotate-2 bg-[var(--color-2-mood)] px-3.5 py-1.5 font-mono text-xs font-bold tracking-wide text-white uppercase">
              {edc.role}
            </span>
            <span className="font-marker text-base text-[var(--color-3-accent)]">
              AITR Campus Ecosystem
            </span>
          </div>

          <h2
            id="edc-showcase-heading"
            className="mt-5 font-display text-2xl font-extrabold leading-[1.08] tracking-tight text-[var(--ink-light)] [overflow-wrap:anywhere] sm:text-4xl lg:text-[1.7rem] xl:text-[1.95rem]"
          >
            {edc.title}
          </h2>

          <p className="mt-3 font-marker text-xl text-[var(--color-2-mood)]">
            {edc.tagline}
          </p>

          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            {edc.summary}
          </p>

          <ul className="mt-6 space-y-2.5" aria-label="EDC AITR design contributions">
            {edc.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-light)]/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 bg-[var(--color-3-accent)]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <blockquote className="mt-6 border-t border-[var(--line-dark)] pt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
            {edc.takeaway}
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={edc.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-2 bg-[var(--color-3-accent)] px-5 py-3 font-mono text-xs font-bold tracking-wide text-[var(--ink-dark)] transition-colors hover:bg-[#d8ff66]"
            >
              <span>Visit Live Site — edcaitr.vercel.app</span>
              <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </a>

            <a
              href="#motion"
              className="border-b-2 border-[var(--color-2-mood)] pb-1 font-mono text-xs font-medium text-[var(--ink-light)] transition-colors hover:border-[var(--color-3-accent)] hover:text-[var(--color-3-accent)]"
            >
              Jump to motion &amp; event visuals
            </a>
          </div>
        </div>

        {/* Right Column: Taped Collage Browser Frame with Live Site / Event Posters Toggle */}
        <div className="min-w-0 lg:col-span-7">
          <div className="relative pt-3">
            {/* Torn-tape collage corner strips kept safely within bounds */}
            <div
              aria-hidden="true"
              className="ripped-tape pointer-events-none absolute top-0 left-5 z-10 h-5 w-20 -rotate-3 bg-[var(--color-3-accent)] opacity-90"
            />
            <div
              aria-hidden="true"
              className="ripped-tape pointer-events-none absolute top-0 right-5 z-10 h-5 w-20 rotate-3 bg-[var(--color-2-mood)] opacity-90"
            />

            <div className="overflow-hidden border border-[var(--line-dark)] bg-[#141418] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              {/* Browser Chrome Header + Interactive Mode Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line-dark)] bg-[#0E0E11] px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 bg-[var(--color-2-mood)]"
                  />
                  <span className="truncate font-mono text-xs text-[var(--ink-muted)]">
                    {edc.liveUrl}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="EDC AITR preview mode"
                  className="inline-flex border border-[var(--line-dark)] bg-[var(--color-1-mood)] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectMode('live')}
                    aria-pressed={previewMode === 'live'}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                      previewMode === 'live'
                        ? 'bg-[var(--color-3-accent)] text-[var(--ink-dark)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-light)]'
                    }`}
                  >
                    <Globe className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Live Site</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectMode('posters')}
                    aria-pressed={previewMode === 'posters'}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                      previewMode === 'posters'
                        ? 'bg-[var(--color-3-accent)] text-[var(--ink-dark)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-light)]'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Event Posters</span>
                  </button>
                </div>
              </div>

              {/* Viewport Body */}
              {showingLiveIframe ? (
                <div className="relative bg-[#0B0B0D]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-dark)] bg-[#151519] px-4 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
                    <span>
                      {iframeLoaded
                        ? 'Embed blocked or blank? View posters instead.'
                        : 'Loading live preview from edcaitr.vercel.app...'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectMode('posters')}
                      className="text-[var(--color-3-accent)] underline underline-offset-2 hover:text-white"
                    >
                      Switch to Event Posters
                    </button>
                  </div>
                  <iframe
                    key={embedAttempt}
                    src={edc.liveUrl}
                    title="EDC AITR Live Website"
                    onLoad={() => setIframeLoaded(true)}
                    onError={() => setIframeFallback(true)}
                    className="block h-[360px] w-full border-0 bg-white sm:h-[440px]"
                  />
                </div>
              ) : (
                <div className="bg-[#101014] p-4 sm:p-6">
                  {previewMode === 'live' && iframeFallback && (
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border border-[var(--color-2-mood)]/50 bg-[var(--color-2-mood)]/10 px-3.5 py-2.5 font-mono text-xs text-[var(--ink-light)]">
                      <span>
                        Live embed unavailable here — showing EDC AITR event poster instead.
                      </span>
                      <button
                        type="button"
                        onClick={handleRetryEmbed}
                        className="inline-flex items-center gap-1.5 bg-[var(--color-1-mood)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-3-accent)] hover:bg-black"
                      >
                        <RotateCw className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                        <span>Retry embed</span>
                      </button>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-7">
                      <div className="relative mx-auto max-w-sm bg-[var(--paper-polaroid)] p-2.5 pb-5 shadow-lg">
                        <div className="aspect-[4/5] w-full overflow-hidden bg-[#141418]">
                          <img
                            src={edc.previewImageSrc}
                            alt={edc.previewImageAlt}
                            loading="lazy"
                            className="poster-crop-bottom h-[107%] w-full object-cover object-top"
                          />
                        </div>
                        <p className="mt-2.5 font-marker text-sm text-[var(--ink-dark)]">
                          EDC AITR Summit — Founder&apos;s Talk
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 sm:col-span-5">
                      <span className="inline-block bg-[var(--color-2-mood)] px-2.5 py-1 font-mono text-[11px] font-bold text-white uppercase">
                        Event Visuals
                      </span>
                      <h3 className="font-display text-xl font-bold text-[var(--ink-light)]">
                        Print, stage &amp; digital direction
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                        Speaker posters, stage backdrops, and visual systems built with organisers
                        for founder talks and campus summits at AITR.
                      </p>
                      <a
                        href={edc.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[var(--color-3-accent)] px-4 py-2 font-mono text-xs font-semibold text-[var(--color-3-accent)] transition-colors hover:bg-[var(--color-3-accent)] hover:text-[var(--ink-dark)]"
                      >
                        <span>Open edcaitr.vercel.app</span>
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Informative Footer Bar with Open in New Tab Fallback */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-dark)] bg-[#0E0E11] px-4 py-3">
                <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {showingLiveIframe
                    ? 'Interactive preview of the live Entrepreneurship Development Cell site.'
                    : 'Poster archive view cropped cleanly for portfolio presentation.'}
                </p>
                <a
                  href={edc.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--color-3-accent)] underline underline-offset-4 hover:text-white"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

