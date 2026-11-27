import { PortfolioConfig } from '../types/portfolio';

/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ---------------------------------------------------------------------------
 * Replace project copy, image paths, video URLs, links, and verified metrics
 * here. Organized asset directories live under /src/assets/projects/<project>/
 * for storing project-specific production assets.
 */
export const portfolioConfig: PortfolioConfig = {
  owner: {
    name: 'Anvesh Rathore',
    eyebrow: 'Independent Digital Creative and Technologist',
    headlineLine1: 'Design systems, motion graphics, and web engineering.',
    headlineLine2: 'Built for brands and early-stage product teams.',
    supportingCopy:
      'I build digital experiences that bring together design, content, technology and strategy, helping brands communicate clearly and deliver functional digital products.',
    locationLabel: 'Indore, India — Remote and Hybrid Ready',
    availability: {
      enabled: true,
      statusLabel: 'Available for multidisciplinary digital and growth roles',
      detail: 'Open to startup founder teams seeking design, content and web execution',
    },
  },

  heroPlates: [
    {
      id: 'plate-systems',
      indexLabel: '3D Motion & Title',
      title: '0108 Kinetic Motion Anthem',
      subtitle: 'Synchronized kinetic typography, percussive rhythm cuts, and stage projection design',
      image: '/showreel/reel-main-poster.webp',
      linkedProjectSlug: 'edc-aitr',
      linkedProjectName: '0108 Motion Reel',
    },
    {
      id: 'plate-identity',
      indexLabel: 'Keynote Identity',
      title: 'CyberTalks 4.0 Stage Visuals',
      subtitle: '3D spatial branding, vector cyber typography, and national conference stage assets',
      image: '/showreel/cybertalks.webp',
      linkedProjectSlug: 'legacy-and-leadership',
      linkedProjectName: 'CyberTalks 4.0',
    },
    {
      id: 'plate-strategy',
      indexLabel: '3D Brand Mark',
      title: 'Cyberknox Visual Identity System',
      subtitle: 'Neon-infused dimensional identity system built for digital and physical recognition',
      image: '/showreel/cyberknox-logo.webp',
      linkedProjectSlug: 'startup-growth-campaign',
      linkedProjectName: 'Cyberknox Identity',
    },
  ],

  projects: [
    {
      slug: 'edc-aitr',
      number: '01',
      title: 'EDC AITR',
      category: 'Digital Experience & Web Development',
      engagementType: 'Organizational Work',
      templateType: 'standard',
      year: '2025',
      role: 'Design & Web Development Lead',
      context:
        'Entrepreneurship Development Cell (AITR) required a structured digital home to communicate programs, events, and founder resources clearly to students and external mentors.',
      summary:
        'End-to-end information architecture, visual system, and responsive web implementation translating an institutional entrepreneurship cell into a credible digital presence.',
      deliverables: [
        'Information architecture & sitemap',
        'Visual design system & typographic hierarchy',
        'Responsive frontend web development',
        'On-page semantic SEO & metadata setup',
      ],
      toolsAndStack: ['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Semantic HTML'],
      heroImage: {
        src: '/showreel/paragraph-art.webp',
        alt: 'EDC AITR architectural web interface preview on warm studio display',
        caption: 'Representative editorial web layout plate — replace with live production screenshots in /src/assets/projects/01-edc-aitr/',
        isTemporaryPlaceholder: true,
      },
      galleryImages: [
        {
          src: '/portfolio/craft-study.webp',
          alt: 'Grid system and modular typographic layout sheets',
          caption: 'Modular 12-column Swiss layout planning & component hierarchy',
          isTemporaryPlaceholder: true,
        },
        {
          src: '/portfolio/brand-study.webp',
          alt: 'Aligned digital campaign cards extending the web visual language',
          caption: 'Cross-channel alignment between web typography and social graphics',
          isTemporaryPlaceholder: true,
        },
      ],
      overview:
        'Institutional entrepreneurship bodies often suffer from fragmented event links, dated templates, and unclear messaging for external speakers or startup mentors. For EDC AITR, the goal was to build a focused digital platform that balanced editorial clarity with practical navigation.',
      objective:
        'Establish a cohesive web presence that presents initiatives, flagship events, and participation pathways in under three clicks while remaining lightweight and maintainable.',
      myContribution: [
        'Audited existing communication gaps across student onboarding and external outreach',
        'Defined the visual grid, color discipline, and typographic scale across desktop and mobile breakpoints',
        'Engineered responsive UI components with semantic landmarks and accessible keyboard navigation',
        'Structured page metadata, Open Graph cards, and clean URL paths for shareability',
      ],
      researchAndApproach:
        'Instead of packing every announcement into a cluttered portal, content was organized around user intent: discovering upcoming programs, understanding past initiatives, and finding direct contact routes. Typography and whitespace were treated as primary structural tools.',
      execution: [
        {
          phase: '01',
          title: 'Content & IA Restructuring',
          detail:
            'Consolidated scattered program descriptions into clear, scannable sections with predictable navigation hierarchy.',
        },
        {
          phase: '02',
          title: 'Component & Grid Engineering',
          detail:
            'Built modular React sections with consistent spacing tokens, responsive typography, and strict visual contrast.',
        },
        {
          phase: '03',
          title: 'Performance & Metadata Pass',
          detail:
            'Eliminated heavy layout shifts, structured heading hierarchies (H1–H3), and configured descriptive link metadata.',
        },
      ],
      verifiedOutcomes: {
        hasVerifiedMetrics: false,
        statement:
          'Quantitative analytics from deployment are not fabricated or extrapolated here. Value is evidenced through the delivered architecture and cross-channel visual consistency.',
        highlights: [
          'Unified web and event visual identity under one reusable component system',
          'Streamlined participant and partner navigation into clear primary routes',
          'Established semantic markup and clean responsive layouts across mobile and desktop',
        ],
      },
      learnings: [
        'Institutional websites benefit more from disciplined information hierarchy than decorative animation.',
        'Designing reusable web and social templates together drastically reduces turnaround time during event cycles.',
      ],
      comparison: {
        title: 'Structural Clarity Study',
        subtitle: 'Transitioning from ad-hoc announcements to a unified editorial web framework',
        leftLabel: 'Grid & Wireframe Architecture',
        leftCaption: 'Foundational layout rhythm and content zoning',
        leftImage: '/portfolio/craft-study.webp',
        rightLabel: 'Final Interface Presentation',
        rightCaption: 'High-contrast editorial hierarchy and focused focal points',
        rightImage: '/portfolio/systems-study.webp',
      },
    },
    {
      slug: 'legacy-and-leadership',
      number: '02',
      title: 'Legacy & Leadership',
      category: 'Event Branding & Motion Design',
      engagementType: 'Organizational Work',
      templateType: 'standard',
      year: '2025',
      role: 'Event Brand Designer & Motion Editor',
      context:
        'A flagship leadership and entrepreneurship forum requiring an authoritative visual identity across physical stage assets, digital announcements, and promotional motion reels.',
      summary:
        'Cohesive event branding system spanning key visuals, speaker spotlight templates, stage backdrops, and paced promotional motion assets.',
      deliverables: [
        'Event key visual & typographic lockup',
        'Speaker announcement & schedule templates',
        'Stage & print collateral layouts',
        'Promotional teaser & kinetic motion edits',
      ],
      toolsAndStack: ['After Effects', 'Premiere Pro', 'Illustrator', 'Photoshop', 'Figma'],
      heroImage: {
        src: '/showreel/cybertalks.webp',
        alt: 'Legacy & Leadership architectural event poster system on travertine monolith',
        caption: 'Event branding & architectural poster direction — replace with actual event collateral in /src/assets/projects/02-legacy-leadership/',
        isTemporaryPlaceholder: true,
      },
      galleryImages: [
        {
          src: '/portfolio/craft-study.webp',
          alt: 'Dramatic architectural lighting frame for event teaser motion design',
          caption: 'Visual tone exploration for event opener and stage reveal graphics',
          isTemporaryPlaceholder: true,
        },
      ],
      overview:
        'Academic and community leadership events often rely on generic conference templates. For Legacy & Leadership, the visual direction leaned into architectural restraint—commanding typography, structured schedules, and deliberate contrast suited to an executive speaker lineup.',
      objective:
        'Create a scalable branding kit capable of rapid production across 20+ speaker cards, countdowns, physical banners, and short-form promotional videos without diluting visual polish.',
      myContribution: [
        'Developed the central typographic lockup, color rules, and grid system for all event media',
        'Designed reusable multi-format templates for Instagram, LinkedIn, and physical print',
        'Edited kinetic typography teaser sequences timed to percussive audio cues',
        'Maintained visual consistency across pre-event hype, live stage screens, and post-event recaps',
      ],
      researchAndApproach:
        'Studied editorial conference systems and Swiss exhibition posters where schedule legibility and speaker authority take precedence over ornamental clutter.',
      execution: [
        {
          phase: '01',
          title: 'Identity & Grid Definition',
          detail:
            'Locked down high-contrast headline sizing, date/time indexing, and a strict two-tone plus accent palette.',
        },
        {
          phase: '02',
          title: 'Modular Asset Production',
          detail:
            'Built master templates enabling rapid speaker and agenda updates while preserving alignment.',
        },
        {
          phase: '03',
          title: 'Motion & Stage Adaptation',
          detail:
            'Translated static layouts into 16:9 stage loops and 9:16 vertical promotional reels.',
        },
      ],
      verifiedOutcomes: {
        hasVerifiedMetrics: false,
        statement:
          'No fabricated attendance or impression numbers are listed. Outcome focus remains on asset cohesion and production efficiency.',
        highlights: [
          'Delivered a unified multi-channel identity covering print, social, and video formats',
          'Enabled consistent speaker and schedule rollouts through modular template architecture',
        ],
      },
      learnings: [
        'Building static and motion systems from the same grid preserves brand recall across platforms.',
        'Strong typographic contrast reads clearly both on mobile feeds and distant auditorium screens.',
      ],
    },
    {
      slug: 'elevara',
      number: '03',
      title: 'Elevara',
      category: 'Visual Communication & Campaign Design',
      engagementType: 'Personal Project',
      templateType: 'standard',
      year: '2025',
      role: 'Brand & Visual Communication Designer',
      context:
        'An independent brand and campaign design exploration focused on elevated editorial storytelling, print-inspired digital layouts, and cohesive campaign art direction.',
      summary:
        'Refined visual identity and campaign communication system exploring editorial restraint, tactile typography, and high-trust digital storytelling.',
      deliverables: [
        'Visual identity & typographic pairing',
        'Editorial campaign card system',
        'Social narrative & carousel architecture',
        'Art direction & layout guidelines',
      ],
      toolsAndStack: ['Figma', 'Illustrator', 'Photoshop', 'Editorial Typography'],
      heroImage: {
        src: '/showreel/cyberknox-logo.webp',
        alt: 'Elevara minimalist cotton paper campaign print cards on concrete surface',
        caption: 'Elevara tactile visual communication study — replace with final campaign plates in /src/assets/projects/03-elevara/',
        isTemporaryPlaceholder: true,
      },
      galleryImages: [
        {
          src: '/portfolio/systems-study.webp',
          alt: 'Editorial spread and campaign architecture',
          caption: 'Campaign messaging cadence paired with visual layout rhythm',
          isTemporaryPlaceholder: true,
        },
      ],
      overview:
        'Elevara was conceived as a visual communication study investigating how modern digital brands can borrow permanence and structured authority from print monographs.',
      objective:
        'Demonstrate disciplined art direction, serif-grotesk typographic tension, and narrative pacing suited to founder-led consumer or B2B lifestyle brands.',
      myContribution: [
        'Authored brand tone, visual framing, and typographic pairing rules',
        'Designed a multi-piece editorial campaign suite adaptable to web hero banners and social carousels',
        'Balanced generous negative space with concise product and narrative copy',
      ],
      researchAndApproach:
        'Evaluated contemporary luxury and design-forward DTC brands to identify how restraint signals quality faster than heavy visual ornamentation.',
      execution: [
        {
          phase: '01',
          title: 'Tone & Typographic Pairing',
          detail:
            'Paired classical editorial serifs with clean grotesk metadata to establish an understated voice.',
        },
        {
          phase: '02',
          title: 'Campaign Suite Composition',
          detail:
            'Created modular narrative cards designed for sequential storytelling across digital touchpoints.',
        },
      ],
      verifiedOutcomes: {
        hasVerifiedMetrics: false,
        statement:
          'Personal exploration project — no commercial performance metrics are claimed.',
        highlights: [
          'Established a complete art-directed visual system from concept through campaign layouts',
          'Demonstrated print-grade typographic control translated for digital distribution',
        ],
      },
      learnings: [
        'Negative space is an active design element that elevates perceived brand credibility.',
      ],
    },
    {
      slug: 'edc-social-media-creatives',
      number: '04',
      title: 'EDC Social Media Creatives',
      category: 'Graphic Design & Digital Content',
      engagementType: 'Organizational Work',
      templateType: 'standard',
      year: '2024—2025',
      role: 'Graphic Designer & Content Creator',
      context:
        'Ongoing visual communication and social media creative production for EDC AITR across event announcements, educational carousels, and community highlights.',
      summary:
        'Systematic social media design library built to keep multi-format announcements fast to produce, legible on mobile, and visually recognizable in crowded feeds.',
      deliverables: [
        'Carousel & announcement template library',
        'Editorial typography & layout grid rules',
        'Platform-adapted visual assets (4:5, 1:1, 9:16)',
        'Content formatting & visual hierarchy guidelines',
      ],
      toolsAndStack: ['Figma', 'Photoshop', 'Illustrator', 'Canva Pro (Systemized)'],
      heroImage: {
        src: '/showreel/if-you.webp',
        alt: 'Grid of Swiss-inspired graphic design social media cards on warm paper',
        caption: 'Social creative grid system — replace with curated social post exports in /src/assets/projects/04-edc-social/',
        isTemporaryPlaceholder: true,
      },
      galleryImages: [
        {
          src: '/portfolio/brand-study.webp',
          alt: 'Event extension of social design system',
          caption: 'Extending grid discipline from daily social feeds to flagship events',
          isTemporaryPlaceholder: true,
        },
      ],
      overview:
        'High-cadence social accounts frequently lose visual coherence when multiple events and announcements compete for attention. This body of work introduced a repeatable Swiss grid approach to daily and weekly social publishing.',
      objective:
        'Improve feed scannability, reinforce organizational identity across diverse post formats, and shorten creative turnaround from brief to export.',
      myContribution: [
        'Designed core announcement, speaker, workshop, and educational carousel formats',
        'Defined strict margin, headline hierarchy, and accent usage rules for mobile legibility',
        'Adapted complex event details into concise visual storytelling slides',
      ],
      researchAndApproach:
        'Reviewed mobile feed viewing behavior—prioritizing 1-second hook headlines on slide one, generous padding against UI overlays, and clear directional flow across multi-slide carousels.',
      execution: [
        {
          phase: '01',
          title: 'Visual Grammar Standardization',
          detail:
            'Replaced one-off styles with consistent type scales, index numbering, and accent rules.',
        },
        {
          phase: '02',
          title: 'Multi-Format Template Kit',
          detail:
            'Built adaptable grids supporting portrait carousels, square updates, and story frames.',
        },
      ],
      verifiedOutcomes: {
        hasVerifiedMetrics: false,
        statement:
          'Historical engagement data is omitted where unverified; focus rests on systemized creative output and visual consistency.',
        highlights: [
          'Unified social feed visual identity across recurring workshops and flagship announcements',
          'Reduced layout guesswork through standardized typographic and margin specs',
        ],
      },
      learnings: [
        'Mobile-first typography sizing determines whether a carousel earns a swipe.',
      ],
    },
    {
      slug: 'motion-and-promotional-visuals',
      number: '05',
      title: 'Motion & Promotional Visuals',
      category: 'Video Editing & Motion Graphics',
      engagementType: 'Personal Project',
      templateType: 'standard',
      year: '2025',
      role: 'Video Editor & Motion Designer',
      context:
        'A curated collection of short-form vertical reels, kinetic typography promos, and horizontal event/brand teasers focused on pacing, visual rhythm, and message clarity.',
      summary:
        'Short-form and widescreen motion design explorations combining kinetic typography, rhythmic cutting, and stark visual contrast.',
      deliverables: [
        '16:9 promotional teaser sequences',
        '9:16 vertical social reel edits',
        'Kinetic typography title systems',
        'Sound-synced pacing & visual transitions',
      ],
      toolsAndStack: ['After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Sound Design'],
      heroImage: {
        src: '/showreel/reel-main-poster.webp',
        alt: 'Minimalist dark architectural monoliths with vermilion light plane motion frame',
        caption: 'Motion art direction frame — link MP4 reels in portfolioConfig.ts & /src/assets/projects/05-motion-visuals/',
        isTemporaryPlaceholder: true,
      },
      galleryImages: [
        {
          src: '/portfolio/brand-study.webp',
          alt: 'Kinetic event poster frame',
          caption: 'Translating static typographic posters into temporal motion sequences',
          isTemporaryPlaceholder: true,
        },
      ],
      overview:
        'Attention on modern digital channels is won in the first two seconds. This ongoing motion practice focuses on structural pacing—combining crisp typographic animation, audio-reactive timing, and restrained visual transitions.',
      objective:
        'Deliver promotional videos and vertical reels that communicate an announcement or brand narrative cleanly without noisy effects.',
      myContribution: [
        'Storyboarding, script condensation, and visual pacing for short-form promos',
        'Keyframed kinetic typography, mask reveals, and graphic transitions',
        'Color grading and aspect-ratio adaptation across widescreen and vertical formats',
      ],
      researchAndApproach:
        'Focused on contrast, curve easing (fast-out, smooth-settle), and silent-first readability through strong typographic hierarchy.',
      execution: [
        {
          phase: '01',
          title: 'Hook & Script Structuring',
          detail:
            'Condensed core messaging into 15–45 second narrative arcs with clear opening beats.',
        },
        {
          phase: '02',
          title: 'Kinetic Design & Pacing',
          detail:
            'Built custom easing curves and geometric transitions aligned to audio cadence.',
        },
        {
          phase: '03',
          title: 'Multi-Ratio Mastering',
          detail:
            'Exported clean 16:9 and 9:16 deliverables respecting platform safe zones.',
        },
      ],
      verifiedOutcomes: {
        hasVerifiedMetrics: false,
        statement:
          'Presented as a craft and execution showcase. Interactive preview players are available in the Motion Showcase section.',
        highlights: [
          'Developed repeatable kinetic type presets for rapid promo turnaround',
          'Demonstrated disciplined pacing across both vertical social and widescreen formats',
        ],
      },
      learnings: [
        'Clean easing curves and restrained cuts feel more premium than complex plugin transitions.',
      ],
    },
    {
      slug: 'technical-seo-audit',
      number: '06',
      title: 'Technical SEO Audit',
      category: 'Self-Initiated Case Study',
      engagementType: 'Self-Initiated Concept',
      templateType: 'seo-audit',
      year: '2026',
      role: 'Technical SEO & Web Optimization Analyst',
      context:
        'Self-initiated technical SEO and web performance audit framework built to demonstrate systematic crawl diagnostics, metadata engineering, keyword architecture, and implementation roadmaps for growing startups.',
      summary:
        'Structured technical SEO audit template and diagnostic methodology covering crawlability, Lighthouse readiness, metadata optimization, keyword mapping, and prioritized engineering fixes.',
      deliverables: [
        'Technical crawl & indexation diagnostic framework',
        'Editable Lighthouse & Core Web Vitals scorecard',
        'Page-level metadata & schema markup specification',
        'Intent-mapped keyword & competitor gap matrix',
        'Prioritized 3-phase engineering roadmap',
      ],
      toolsAndStack: [
        'Google Search Console',
        'Lighthouse / PageSpeed Insights',
        'Screaming Frog',
        'Schema.org JSON-LD',
        'HTML / React SSR & SPA Auditing',
      ],
      heroImage: {
        src: '/showreel/ai-visual.webp',
        alt: 'Technical SEO audit schematic monograph and structural blueprint sheets',
        caption: 'Technical SEO diagnostic framework — populate verified client audit metrics in portfolioConfig.ts',
        isTemporaryPlaceholder: true,
      },
      galleryImages: [],
      overview:
        'Many early-stage startup websites look visually polished yet remain invisible to search engines due to client-side rendering traps, unindexed metadata, duplicate H1 structures, and unoptimized asset delivery. This self-initiated case study documents the exact diagnostic workflow I apply to uncover and resolve technical bottlenecks.',
      objective:
        'Provide startup founders with an actionable, engineering-ready SEO audit that connects technical site hygiene directly to organic discoverability and conversion readiness.',
      myContribution: [
        'Designed a transparent audit scorecard distinguishing measured baselines from pending runs',
        'Mapped search intent clusters directly to product and landing page architecture',
        'Authored specific code-level recommendations for metadata, canonicals, structured data, and CWV',
      ],
      researchAndApproach:
        'Every audit begins by separating crawl/index barriers (must be fixed first) from on-page semantic alignment and performance tuning—ensuring engineering time goes to highest-impact fixes.',
      execution: [
        {
          phase: '01',
          title: 'Crawl & Indexation Baseline',
          detail:
            'Inspect robots.txt, XML sitemaps, canonical tags, HTTP status codes, and JavaScript rendering parity.',
        },
        {
          phase: '02',
          title: 'On-Page Semantic & Metadata Audit',
          detail:
            'Evaluate title lengths (30–60 chars), meta descriptions (120–160 chars), heading hierarchy, and JSON-LD schema.',
        },
        {
          phase: '03',
          title: 'Keyword Intent & Competitor Mapping',
          detail:
            'Identify high-intent commercial and informational queries underserved by current page structure.',
        },
      ],
      verifiedOutcomes: {
        hasVerifiedMetrics: false,
        statement:
          'This is a self-initiated diagnostic framework. No fabricated Lighthouse scores or invented traffic metrics are populated; fields below are ready for measured site data.',
        highlights: [
          'Transparent audit structure separating concrete findings from unmeasured placeholders',
          'Directly bridges marketing keyword strategy with frontend engineering implementation',
        ],
      },
      learnings: [
        'SEO works best when treated as product architecture rather than post-launch keyword stuffing.',
      ],
      seoData: {
        targetSubject: 'Early-Stage B2B SaaS / Startup Marketing Site (Editable Audit Template)',
        auditScope: 'Technical Crawlability, On-Page Semantics, Core Web Vitals, Search Intent Architecture',
        dataNotice:
          'Integrity Note: Numerical Lighthouse scores and live traffic figures are intentionally left unpopulated until a verified audit run is recorded. You can preview live score inputs below or edit them directly in src/data/portfolioConfig.ts.',
        lighthouseMetrics: [
          {
            id: 'perf',
            category: 'Performance',
            score: null,
            targetThreshold: '90+ target',
            notes: 'Editable field — record verified Lighthouse mobile and desktop run (LCP, INP, CLS).',
          },
          {
            id: 'a11y',
            category: 'Accessibility',
            score: null,
            targetThreshold: '95+ target',
            notes: 'Editable field — verify contrast ratios, landmark roles, and keyboard focus order.',
          },
          {
            id: 'bp',
            category: 'Best Practices',
            score: null,
            targetThreshold: '95+ target',
            notes: 'Editable field — check HTTPS, console error cleanliness, and modern image formats.',
          },
          {
            id: 'seo',
            category: 'SEO',
            score: null,
            targetThreshold: '95+ target',
            notes: 'Editable field — validate crawlable links, robots.txt, meta tags, and canonical URLs.',
          },
        ],
        metadataAnalysis: [
          {
            page: '/ (Homepage)',
            currentTitle: 'Generic Brand Name Only (Placeholder Example)',
            recommendedTitle: 'Brand — Specific Value Proposition & Category (50–58 chars)',
            metaDescriptionStatus: 'Check 120–160 char summary + clear action cue',
            canonicalStatus: 'Verify self-referencing canonical URL',
          },
          {
            page: '/product or /features',
            currentTitle: 'Features | Brand',
            recommendedTitle: 'Primary Workflow Solution for [ICP] | Brand',
            metaDescriptionStatus: 'Align description with commercial search intent',
            canonicalStatus: 'Ensure trailing-slash consistency',
          },
          {
            page: '/case-studies or /resources',
            currentTitle: 'Blog / Resources',
            recommendedTitle: '[Topic] Guides & Implementation Playbooks | Brand',
            metaDescriptionStatus: 'Unique description per indexable article/route',
            canonicalStatus: 'Verify pagination & parameter canonicalization',
          },
        ],
        keywordResearch: [
          {
            cluster: 'Core Category / Solution',
            primaryKeyword: '[Target Category] software for startups',
            searchIntent: 'Commercial',
            priority: 'High',
            targetPage: 'Homepage / Solution Landing Page',
          },
          {
            cluster: 'Problem-Aware Comparison',
            primaryKeyword: 'How to automate [core workflow] without [manual friction]',
            searchIntent: 'Informational',
            priority: 'High',
            targetPage: 'Editorial Guide / Comparison Hub',
          },
          {
            cluster: 'Use-Case Specific',
            primaryKeyword: '[Industry/Role] [workflow] template & checklist',
            searchIntent: 'Transactional',
            priority: 'Medium',
            targetPage: 'Interactive Tool / Resource Page',
          },
          {
            cluster: 'Brand & Trust',
            primaryKeyword: '[Brand Name] pricing & integrations',
            searchIntent: 'Navigational',
            priority: 'Foundational',
            targetPage: 'Pricing / Integrations Page',
          },
        ],
        competitorAnalysis: [
          {
            competitor: 'Competitor A (Category Incumbent)',
            positioningFocus: 'Enterprise feature breadth & legacy trust',
            structuralStrength: 'Deep documentation & programmatic glossary pages',
            identifiedGap: 'Slow page load, dated UX, weak founder-oriented messaging',
          },
          {
            competitor: 'Competitor B (Funded Challenger)',
            positioningFocus: 'Speed & modern developer/team workflows',
            structuralStrength: 'Strong Open Graph sharing & crisp comparison pages',
            identifiedGap: 'Thin middle-of-funnel educational content & missing schema markup',
          },
        ],
        identifiedIssues: [
          {
            id: 'ISS-01',
            severity: 'Critical',
            area: 'Indexation & Routing',
            finding: 'Client-rendered routes lacking fallback headers or unique per-route <title> / <meta> tags.',
            impact: 'Search crawlers index identical metadata across distinct product or case study URLs.',
            recommendation: 'Configure SPA/SSR metadata updates per route, submit clean sitemap.xml, and enforce canonical URLs.',
          },
          {
            id: 'ISS-02',
            severity: 'High',
            area: 'Semantic Structure & Schema',
            finding: 'Multiple H1 elements per page or skipped heading levels paired with missing JSON-LD structured data.',
            impact: 'Weakens topical clarity for search engines and misses rich snippet eligibility.',
            recommendation: 'Enforce single H1 per route, sequential H2/H3 outline, and Organization/SoftwareApplication/FAQ schema.',
          },
          {
            id: 'ISS-03',
            severity: 'Moderate',
            area: 'Media & Asset Delivery',
            finding: 'Uncompressed hero imagery without explicit width/height attributes or lazy loading on below-fold media.',
            impact: 'Increases Largest Contentful Paint (LCP) and causes Cumulative Layout Shift (CLS).',
            recommendation: 'Serve WebP/AVIF assets, define aspect-ratio containers, preload hero asset, and lazy-load secondary media.',
          },
        ],
        roadmap: [
          {
            phase: 'Phase One — Technical Foundation',
            timeframe: 'Week 1–2',
            focus: 'Crawlability, index hygiene & metadata correctness',
            actions: [
              'Validate robots.txt, XML sitemap, and canonical URL parity across all routes',
              'Standardize unique title tags, meta descriptions, and Open Graph tags per page',
              'Fix broken internal links, redirect chains, and heading hierarchy',
            ],
          },
          {
            phase: 'Phase Two — Performance & Schema',
            timeframe: 'Week 3–4',
            focus: 'Core Web Vitals & structured data',
            actions: [
              'Optimize font loading (display=swap, preconnect) and image sizing/compression',
              'Deploy JSON-LD structured data (Organization, Product/WebApplication, FAQ)',
              'Run verified Lighthouse baseline & document before/after deltas',
            ],
          },
          {
            phase: 'Phase Three — Search Content & Iteration',
            timeframe: 'Month 2+',
            focus: 'High-intent landing pages & search console monitoring',
            actions: [
              'Publish intent-mapped comparison and use-case landing pages',
              'Monitor Search Console impressions, CTR, and indexing coverage weekly',
              'Refine internal linking between editorial guides and conversion pages',
            ],
          },
        ],
      },
    },
    {
      slug: 'startup-growth-campaign',
      number: '07',
      title: 'Startup Growth Campaign',
      category: 'Self-Initiated Marketing Strategy',
      engagementType: 'Self-Initiated Concept',
      templateType: 'growth-strategy',
      year: '2026',
      role: 'Digital Marketing Strategist & Content Architect',
      context:
        'A complete, self-initiated 30-day go-to-market content and social distribution strategy designed for an early-stage B2B productivity / workflow startup.',
      summary:
        'Self-initiated marketing strategy demonstration detailing positioning, audience segmentation, 4 content pillars, platform cadence, a 30-day interactive content calendar, reel concepts, and KPI governance.',
      deliverables: [
        'Audience & positioning framework',
        '4-pillar editorial content architecture',
        'Platform-specific distribution strategy',
        '30-day structured content calendar',
        'Sample creative concepts & Reel scripts',
        'Funnel-aligned KPI measurement framework',
      ],
      toolsAndStack: [
        'Content Strategy',
        'LinkedIn & Instagram Distribution',
        'Short-Form Video Scripting',
        'Marketing Automation Thinking',
        'Analytics & KPI Modeling',
      ],
      heroImage: {
        src: '/showreel/reel-project7-poster.webp',
        alt: 'Startup growth strategy workbook showing editorial calendar and strategic flow',
        caption: 'Self-initiated strategy demonstration — replace concept brand details in portfolioConfig.ts when adapting for a live team',
        isTemporaryPlaceholder: true,
      },
      galleryImages: [],
      overview:
        'Early-stage startups rarely fail for lack of posting volume; they stall because content lacks clear positioning, jumps randomly across topics, and fails to connect awareness with product proof. This self-initiated strategy demonstration outlines how I structure a cohesive 30-day campaign from positioning through execution.',
      objective:
        'Demonstrate end-to-end strategic thinking—linking brand narrative, creative formats, short-form video hooks, and measurable KPI tracking without relying on bloated ad budgets.',
      myContribution: [
        'Defined ICP segments, core friction points, and differentiated messaging angles',
        'Built an actionable 30-day multi-platform calendar balanced across education, proof, and conversion',
        'Scripted concrete short-form reel concepts and visual creative briefs ready for immediate production',
      ],
      researchAndApproach:
        'Designed around founder-led distribution principles: pairing high-signal LinkedIn breakdowns with visual Instagram carousels and rapid YouTube/Reels product proof.',
      execution: [
        {
          phase: '01',
          title: 'Positioning & ICP Clarity',
          detail:
            'Anchored all messaging around a concrete operational bottleneck rather than generic feature claims.',
        },
        {
          phase: '02',
          title: 'Pillar & Format Mapping',
          detail:
            'Assigned distinct roles to LinkedIn (authority/narrative), Instagram (visual systems), and Shorts/Reels (hooks & product motion).',
        },
        {
          phase: '03',
          title: 'Cadence & Measurement Design',
          detail:
            'Structured 30 days of topics paired with funnel-stage KPIs to evaluate what actually drives qualified visits.',
        },
      ],
      verifiedOutcomes: {
        hasVerifiedMetrics: false,
        statement:
          'Clearly labeled as a self-initiated strategy demonstration. No fabricated campaign ROI or client results are claimed.',
        highlights: [
          'Ready-to-execute 30-day content calendar filterable by week and channel',
          'Includes production-ready reel hooks and visual creative direction',
        ],
      },
      learnings: [
        'Consistency comes from repeatable content pillars and modular visual formats, not daily brainstorming from scratch.',
      ],
      strategyData: {
        conceptDisclaimer:
          'Self-Initiated Strategy Demonstration — Created to showcase strategic planning, content architecture, and execution readiness. Not a paid client engagement.',
        brandOverview: {
          name: 'KansoFlow (Concept B2B Workflow SaaS)',
          category: 'B2B Operations & Async Collaboration',
          stage: 'Seed / Early Go-To-Market',
          summary:
            'A lightweight operations workspace helping lean startup teams turn fragmented Slack threads, docs, and spreadsheets into structured, auditable weekly execution.',
        },
        targetAudience: [
          {
            segment: 'Startup Founders & COOs (Teams of 5–30)',
            painPoints: 'Tool sprawl, repeated status meetings, and lost context across asynchronous teams.',
            decisionTriggers: 'Fast onboarding under 15 minutes, clear visibility without micromanagement.',
          },
          {
            segment: 'Product & Growth Leads',
            painPoints: 'Disconnected launch checklists between design, marketing, and engineering.',
            decisionTriggers: 'Clean templates, automated handoffs, and measurable sprint accountability.',
          },
        ],
        marketPositioning: [
          {
            axis: 'Against Heavy Enterprise PM Tools',
            insight: 'Position around clarity and 10-minute setup rather than endless configuration menus.',
          },
          {
            axis: 'Against Unstructured Notes/Chat',
            insight: 'Highlight accountability, decision logs, and repeatable operational workflows.',
          },
          {
            axis: 'Core Narrative Hook',
            insight: '"Replace 4 weekly status syncs with one structured operating rhythm."',
          },
        ],
        contentPillars: [
          {
            index: 'Pillar One',
            title: 'Operational Teardowns',
            purpose: 'Build founder credibility by diagnosing common startup workflow bottlenecks.',
            formats: ['LinkedIn text + diagram posts', 'Carousel frameworks'],
          },
          {
            index: 'Pillar Two',
            title: 'Product in Motion',
            purpose: 'Show live software workflows and execution speed without sterile feature lists.',
            formats: ['30-sec vertical UI reels', 'Before and after workflow clips'],
          },
          {
            index: 'Pillar Three',
            title: 'Build-in-Public and Craft',
            purpose: 'Humanize the product through design decisions, shipping notes, and founder POV.',
            formats: ['Founder commentary', 'Short behind-the-scenes clips'],
          },
          {
            index: 'Pillar Four',
            title: 'Playbooks and Templates',
            purpose: 'Capture high-intent leads through immediately usable operational resources.',
            formats: ['Downloadable checklists', 'Interactive workflow walkthroughs'],
          },
        ],
        campaignObjectives: [
          'Establish a recognizable point of view on lean startup operations across LinkedIn and Instagram.',
          'Build a repeatable 4-week publishing cadence sustainable by a small team.',
          'Drive qualified top-of-funnel visitors from educational content to interactive product/template pages.',
        ],
        platformStrategy: [
          {
            platform: 'LinkedIn',
            role: 'Primary B2B Narrative & Founder Credibility',
            cadence: '4x / week',
            creativeApproach: 'Sharp opening hooks, clean architectural diagrams, and practical operational breakdowns.',
          },
          {
            platform: 'Instagram',
            role: 'Visual Identity & Carousel Education',
            cadence: '3–4x / week',
            creativeApproach: 'Swiss-grid typographic carousels + vertical motion reels demonstrating workflow clarity.',
          },
          {
            platform: 'X / Threads',
            role: 'Live Iteration & Short Insights',
            cadence: '4–5x / week',
            creativeApproach: 'Concise observations, micro-threads from longer LinkedIn essays, and build notes.',
          },
          {
            platform: 'YouTube Shorts',
            role: 'Searchable Short-Form Product Walkthroughs',
            cadence: '2x / week',
            creativeApproach: 'Repurposed 9:16 vertical demos optimized with clear spoken/on-screen titles.',
          },
        ],
        calendar30Day: [
          { day: 1, week: 1, platform: 'LinkedIn', pillar: 'Operational Teardowns', format: 'Diagram Post', topic: 'Why 15-person startups still drown in status meetings', cta: 'Read the 3-step async reset' },
          { day: 2, week: 1, platform: 'Instagram', pillar: 'Playbooks & Templates', format: '7-Slide Carousel', topic: 'The 1-page weekly operating review template', cta: 'Save for Monday planning' },
          { day: 3, week: 1, platform: 'X / Threads', pillar: 'Build-in-Public & Craft', format: 'Short Thread', topic: '3 UI details we removed to cut onboarding time', cta: 'Reply with your setup friction' },
          { day: 4, week: 1, platform: 'YouTube Shorts', pillar: 'Product in Motion', format: '30s Vertical Reel', topic: 'Turning a messy Slack thread into an assigned sprint', cta: 'Link to workflow template' },
          { day: 6, week: 1, platform: 'LinkedIn', pillar: 'Build-in-Public & Craft', format: 'Editorial Note', topic: 'How we structure launch checklists across design and dev', cta: 'Download checklist' },
          { day: 8, week: 2, platform: 'LinkedIn', pillar: 'Product in Motion', format: 'Native Video', topic: '60-second walkthrough: Zero-meeting Friday updates', cta: 'Explore interactive demo' },
          { day: 9, week: 2, platform: 'Instagram', pillar: 'Operational Teardowns', format: '5-Slide Carousel', topic: '5 signs your project tracker is creating busywork', cta: 'Share with your ops lead' },
          { day: 11, week: 2, platform: 'X / Threads', pillar: 'Operational Teardowns', format: 'Single Visual', topic: 'Decision log vs. chat history: why teams re-argue choices', cta: 'Bookmark framework' },
          { day: 12, week: 2, platform: 'YouTube Shorts', pillar: 'Product in Motion', format: '25s Kinetic Demo', topic: 'Automating handoff alerts from design review to QA', cta: 'Try workflow setup' },
          { day: 14, week: 2, platform: 'LinkedIn', pillar: 'Playbooks & Templates', format: 'Resource Post', topic: 'Launch Readiness Matrix for lean product teams', cta: 'Access public template' },
          { day: 15, week: 3, platform: 'Instagram', pillar: 'Build-in-Public & Craft', format: 'Vertical Reel', topic: 'Behind the visual system: designing focused software UI', cta: 'Follow series' },
          { day: 17, week: 3, platform: 'LinkedIn', pillar: 'Operational Teardowns', format: 'Case Breakdown', topic: 'Mapping a 48-hour campaign launch without spreadsheet chaos', cta: 'Comment for workflow link' },
          { day: 18, week: 3, platform: 'X / Threads', pillar: 'Playbooks & Templates', format: 'Micro-Checklist', topic: 'Weekly marketing + dev sync agenda in 4 bullet points', cta: 'Copy & adapt' },
          { day: 20, week: 3, platform: 'Instagram', pillar: 'Product in Motion', format: 'Carousel + Motion', topic: 'From raw brief to published asset: tracking status cleanly', cta: 'Save workflow' },
          { day: 22, week: 4, platform: 'LinkedIn', pillar: 'Playbooks & Templates', format: 'Long-Form Essay', topic: 'How lean teams measure marketing execution without vanity KPIs', cta: 'View KPI sheet' },
          { day: 24, week: 4, platform: 'YouTube Shorts', pillar: 'Operational Teardowns', format: '35s Explainer', topic: 'Why "everything is urgent" breaks small startup teams', cta: 'Watch full breakdown' },
          { day: 26, week: 4, platform: 'Instagram', pillar: 'Playbooks & Templates', format: '7-Slide Carousel', topic: '30-day content sprint structure for solo marketers', cta: 'Save & share' },
          { day: 28, week: 4, platform: 'X / Threads', pillar: 'Build-in-Public & Craft', format: 'Month-End Recap', topic: 'What resonated most across 30 days of shipping', cta: 'Follow next month' },
          { day: 30, week: 4, platform: 'LinkedIn', pillar: 'Product in Motion', format: 'Conversion Post', topic: 'Ready to simplify weekly execution? Start with one workflow.', cta: 'Book walkthrough / Start free' },
        ],
        sampleCreatives: [
          {
            title: 'The Async Reset Carousel',
            format: 'Instagram / LinkedIn Carousel (4:5)',
            headline: 'Stop scheduling meetings to ask what is already documented.',
            visualNote: 'High-contrast editorial cover, stark grotesk headline, minimal index tag, clean diagram on the second slide.',
            image: '/portfolio/brand-study.webp',
          },
          {
            title: 'Editorial Brief — 30-Day Execution Map',
            format: 'LinkedIn Document / Strategy Guide',
            headline: 'One operating rhythm for design, growth, and engineering.',
            visualNote: 'Print-inspired grid spread showcasing structured weekly blocks and clear ownership.',
            image: '/portfolio/systems-study.webp',
          },
        ],
        reelConcepts: [
          {
            id: 'REEL-01',
            title: 'The 4-Tab Chaos Cut',
            duration: '25 sec',
            hook: 'Visual split: 4 messy browser tabs slamming shut into 1 clean structured view.',
            visualStructure: 'Three-second kinetic hook text, followed by a rapid screen-recorded workflow, outcome summary, and clean closing slate.',
            objective: 'Drive awareness and saves among founders frustrated by scattered tools.',
          },
          {
            id: 'REEL-02',
            title: '60-Second Launch Checklist',
            duration: '35 sec',
            hook: '"Every startup launch breaks in the handoff—here is the 3-step fix."',
            visualStructure: 'Bold on-screen captions synced to rhythmic beats, alternating UI closeups with typographic callouts.',
            objective: 'Encourage template downloads and profile follows from growth/product leads.',
          },
        ],
        kpiFramework: [
          {
            funnelStage: 'Awareness (Top of Funnel)',
            primaryMetric: 'Impressions & Non-Follower Reach',
            measurementMethod: 'Native platform analytics segmented by content pillar',
            reviewCadence: 'Weekly',
          },
          {
            funnelStage: 'Resonance (Middle of Funnel)',
            primaryMetric: 'Save Rate, Share Rate & Average Watch Time',
            measurementMethod: 'Saves / Impressions ratio on carousels; 3s & 50% retention on reels',
            reviewCadence: 'Bi-weekly',
          },
          {
            funnelStage: 'Intent & Conversion (Bottom of Funnel)',
            primaryMetric: 'UTM-Tracked Site Visits & Template Signups',
            measurementMethod: 'Platform-specific UTM parameters mapped to landing page conversions',
            reviewCadence: 'Monthly',
          },
        ],
      },
    },
  ],

  expertise: [
    {
      number: 'Search',
      title: 'Search and Discoverability',
      summary:
        'Structuring websites and content so high-intent visitors and search engines find, understand, and act on what a brand offers.',
      capabilities: [
        'Keyword research',
        'On-page SEO',
        'Technical SEO audits',
        'Competitor analysis',
        'Search performance reporting',
      ],
      visualTheme: 'grid',
      featuredProjectSlug: 'technical-seo-audit',
      featuredProjectLabel: 'Technical SEO Audit',
      previewImage: '/portfolio/systems-study.webp',
    },
    {
      number: 'Content',
      title: 'Social and Content Systems',
      summary:
        'Turning positioning and product value into consistent, platform-native editorial calendars and campaign systems.',
      capabilities: [
        'Content strategy',
        'Content calendars',
        'Platform-specific creatives',
        'Campaign planning',
        'Social media analytics',
      ],
      visualTheme: 'editorial',
      featuredProjectSlug: 'startup-growth-campaign',
      featuredProjectLabel: 'Startup Growth Campaign',
      previewImage: '/portfolio/systems-study.webp',
    },
    {
      number: 'Design',
      title: 'Design and Visual Communication',
      summary:
        'Art-directed visual identities, campaign graphics, and typographic systems built for clarity and brand recall.',
      capabilities: [
        'Brand identity',
        'Social media graphics',
        'Campaign creatives',
        'Editorial design',
        'Visual storytelling',
      ],
      visualTheme: 'identity',
      featuredProjectSlug: 'elevara',
      featuredProjectLabel: 'Elevara',
      previewImage: '/portfolio/craft-study.webp',
    },
    {
      number: 'Engineering',
      title: 'Motion and Web Technology',
      summary:
        'Bridging creative production and frontend engineering to deliver video assets, fast web builds, and automated workflows.',
      capabilities: [
        'Short-form video editing',
        'Promotional videos',
        'Motion graphics',
        'Website development',
        'Landing page optimization',
        'Marketing automation',
      ],
      visualTheme: 'motion',
      featuredProjectSlug: 'edc-aitr',
      featuredProjectLabel: 'EDC AITR',
      previewImage: '/portfolio/craft-study.webp',
    },
  ],

  motionShowcase: [
    {
      id: 'motion-01',
      number: '01',
      title: '0108 Kinetic Motion Anthem',
      category: 'Motion Direction & 3D Title Sequence',
      projectContext: 'Kinetic Showreel & Visual Identity',
      orientation: 'landscape',
      durationLabel: '00:26',
      thumbnail: '/showreel/reel-main-poster.webp',
      videoUrl: '/showreel/reel-main.mp4',
      isTemporaryVisual: false,
      motionNotes:
        'High-energy 3D kinetic title design synchronized with dynamic percussive cadence, engineered for widescreen auditorium projection and brand openers.',
      palette: { bg: '#09090B', fg: '#F4F4F5', accent: '#C6FF33' },
    },
    {
      id: 'motion-02',
      number: '02',
      title: 'Video Project 07 — Cinematic Direction',
      category: 'Commercial Film & Visual FX',
      projectContext: 'Cinematic Narrative & Color Science',
      orientation: 'landscape',
      durationLabel: '00:35',
      thumbnail: '/showreel/reel-project7-poster.webp',
      videoUrl: '/showreel/reel-project7.mp4',
      isTemporaryVisual: false,
      motionNotes:
        'Atmospheric narrative pacing, dynamic camera transitions, and cinematic color grading engineered for immersive brand storytelling.',
      palette: { bg: '#0C0D0E', fg: '#F4F4F5', accent: '#7D39EB' },
    },
    {
      id: 'motion-03',
      number: '03',
      title: 'Shobhit Gour Digital Film',
      category: 'Vertical Reel & Social Motion',
      projectContext: 'Personal Brand Storytelling',
      orientation: 'vertical',
      durationLabel: '00:15',
      thumbnail: '/showreel/reel-shobhit-poster.webp',
      videoUrl: '/showreel/reel-shobhit.mp4',
      isTemporaryVisual: false,
      motionNotes:
        'Fast-paced 9:16 mobile edit featuring kinetic typography, rhythm cuts, and platform-adapted safe zone composition for peak engagement.',
      palette: { bg: '#111114', fg: '#F4F4F5', accent: '#C6FF33' },
    },
    {
      id: 'motion-04',
      number: '04',
      title: 'CyberTalks 4.0 Stage Visuals',
      category: 'Conference Keynote Identity',
      projectContext: 'Cyberknox Tech Summit',
      orientation: 'landscape',
      durationLabel: 'Keynote',
      thumbnail: '/showreel/cybertalks.webp',
      videoUrl: undefined,
      isTemporaryVisual: false,
      motionNotes:
        'Futuristic 3D spatial typography, glowing vector wireframes, and stage backdrop visuals developed for national cybersecurity summit.',
      palette: { bg: '#0E0E11', fg: '#F4F4F5', accent: '#4BDAA9' },
    },
  ],

  about: {
    statement:
      'My work sits at the intersection of creativity and technology. I approach digital communication through visual design, strategic thinking and technical execution, creating experiences that are not only visually compelling but also functional and purposeful.',
    secondaryParagraph:
      'For early-stage startups and lean product teams, hiring separate specialists for brand visuals, video edits, landing pages, SEO, and campaign planning often slows momentum. I operate as an independent multidisciplinary contributor—able to move fluidly from shaping a campaign narrative to designing the creatives, editing the motion assets, and shipping the web experience.',
    workingPrinciples: [
      {
        index: '01',
        title: 'Strategy Before Decoration',
        description:
          'Every visual or technical build starts with who needs to understand it, what action matters, and how it supports growth.',
      },
      {
        index: '02',
        title: 'Design-to-Code Continuity',
        description:
          'Designing with production engineering in mind eliminates handoff friction and keeps live websites faithful to the visual system.',
      },
      {
        index: '03',
        title: 'Honest Measurement',
        description:
          'Clear KPI frameworks and verified diagnostics over vanity metrics or inflated assumptions.',
      },
    ],
    capabilitiesMatrix: [
      {
        group: 'Visual & Motion Craft',
        items: [
          'Brand & Visual Identity',
          'Social Media Design Systems',
          'Editorial Layout',
          'Video Editing & Motion Graphics',
        ],
      },
      {
        group: 'Web & Technical',
        items: [
          'React & TypeScript Frontend',
          'Responsive UI Architecture',
          'Technical & On-Page SEO',
          'Landing Page Optimization',
        ],
      },
      {
        group: 'Growth & Distribution',
        items: [
          'Digital Marketing Strategy',
          '30-Day Content Calendars',
          'Competitor & Keyword Research',
          'Marketing Automation Workflows',
        ],
      },
    ],
  },

  contact: {
    headline: "Let's make something meaningful.",
    intro:
      'Evaluating for a multidisciplinary digital marketing, creative technologist, or founding growth role? Reach out directly or compose a structured enquiry below.',
    email: 'anveshr312@gmail.com',
    instagramUrl: 'https://instagram.com/anvesh__rathore',
    linkedinUrl: 'https://instagram.com/anvesh__rathore',
    instagramHandle: '@anvesh__rathore',
    linkedinHandle: '@anvesh__rathore',
    githubUrl: 'https://github.com/anveshr312-bit',
    githubHandle: 'github.com/anveshr312-bit',
    resumePdfUrl: undefined,
    enquiryScopeOptions: [
      'Full-Time / Founding Digital Role',
      'Multidisciplinary Marketing & Content',
      'Web Experience & SEO Optimization',
      'Brand & Motion Project',
    ],
  },
};
