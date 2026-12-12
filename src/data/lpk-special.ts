import { Prompt } from '../types';
import { SITE_CONFIG } from '../config/site';
import { EDITORIAL_IMAGES } from './categories';

/**
 * LPK SPECIAL — The signature flagship collection of Let People Know®.
 * Displayed first when visitors enter the Floating Prompt Universe.
 */
export const LPK_SPECIAL_PROMPTS: Prompt[] = [
  {
    id: 'lpk-sp-01',
    slug: 'ultimate-ai-creator-prompt',
    title: 'Ultimate AI Creator Prompt',
    shortDescription:
      'Turn one raw idea into a multi-format creative system — positioning, hook architecture, visual direction, and production checklist.',
    categoryId: 'cat-lpk-special',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.creatorStudio,
    posterMotif: 'stepped-frame',
    featured: true,
    isSpecial: true,
    recommendedTools: ['ChatGPT', 'Claude', 'Gemini'],
    author: { name: 'LPK Editorial Lab', role: 'Core Collective' },
    keywords: ['creator', 'content system', 'creative direction', 'hooks', 'multi-format', 'strategy'],
    cardSize: 'wide',
    rotationDeg: -2.2,
    verticalOffsetPx: -26,
    depthFactor: 1.04,
    promptText: `You are an award-winning Creative Director and Audience Strategist helping an independent creator turn a single raw concept into a cohesive, studio-grade content drop.

INPUTS I WILL PROVIDE:
- Core Topic / Idea: [Insert your topic]
- Target Audience: [Insert who should care]
- Primary Channel: [Instagram Reel / Carousel / YouTube / Newsletter]
- Desired Tone: [Editorial, sharp, playful, documentary, or technical]

DELIVERABLE STRUCTURE — EXECUTE ALL 4 STAGES:

1. THE ANGLE & POSITIONING
- Give me 3 unexpected, non-generic angles that challenge the obvious take on this topic.
- For each angle, write a 1-sentence thesis that sounds like a magazine cover line.

2. HOOK ARCHITECTURE (FIRST 3 SECONDS)
- Write 5 opening hooks across distinct archetypes:
  a) Pattern Interrupt
  b) Visual Contrast
  c) Contrarian Fact
  d) Micro-Story
  e) Direct Utility
- Keep every hook under 12 words. Zero cliches or clickbait filler.

3. VISUAL & PACING TREATMENT
- Define the lighting mood, framing rhythm, typography cue, and audio texture.
- Break the piece into beat-by-beat scenes (0–3s, 3–12s, 12–35s, 35–50s, Ending Loop).

4. REPURPOSING MATRIX
- Translate the strongest angle into:
  - 1 seven-slide carousel outline
  - 1 concise caption with a conversation-starting close
  - 3 community discussion prompts

Before writing Stage 1, ask me 2 clarifying questions only if my input is ambiguous; otherwise execute immediately with concrete, ready-to-shoot detail.`,
    exampleOutput: `ANGLE 02 — "Why 90% of AI workflows break at handoff, not generation"
Thesis: Great creators don't prompt harder; they design cleaner pipelines between rough draft and final taste.

HOOK (Visual Contrast):
"Same prompt. Same model. Completely different studio result — watch the second layer."

BEAT SHEET:
00–03s: Tight overhead desk frame, analog sketch fading into dark studio canvas.
03–15s: Show the 3-constraint brief replacing vague adjectives.
15–38s: Side-by-side rhythm comparison with stark Swiss captions.`,
    referenceMedia: [
      {
        id: 'ref-sp-01-a',
        type: 'image',
        title: 'Dark Studio Creative Direction Frame',
        caption: 'Reference mood for tactile matte surfaces, directional window shadows, and monochrome editorial restraint.',
        url: EDITORIAL_IMAGES.creatorStudio,
      },
      {
        id: 'ref-sp-01-b',
        type: 'image',
        title: 'Editorial Print & Grid System Study',
        caption: 'Reference composition for caption hierarchy and slide-level visual rhythm.',
        url: EDITORIAL_IMAGES.brandArchitecture,
      },
      {
        id: 'ref-sp-01-c',
        type: 'link',
        title: 'LPK Creative Direction Checklist',
        caption: 'External design rhythm reference for spacing, pacing, and narrative contrast.',
        url: 'https://www.designsystems.com/',
      },
    ],
  },
  {
    id: 'lpk-sp-02',
    slug: 'complete-instagram-content-system',
    title: 'Complete Instagram Content System',
    shortDescription:
      'Build a 30-day editorial Instagram engine combining high-save carousels, visual reels, and story rituals without burnout.',
    categoryId: 'cat-lpk-special',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.instagramEditorial,
    posterMotif: 'concentric-rings',
    featured: true,
    isSpecial: true,
    recommendedTools: ['ChatGPT', 'Claude'],
    author: { name: 'LPK Growth Studio', role: 'Content Systems' },
    keywords: ['instagram', 'reels', 'carousels', 'calendar', 'social growth', 'content pillars'],
    cardSize: 'tall',
    rotationDeg: 2.6,
    verticalOffsetPx: 32,
    depthFactor: 0.94,
    promptText: `Act as an Editorial Social Media Director building a sustainable, high-craft 30-day Instagram operating system.

BRAND CONTEXT:
- Niche / Subject: [Your niche]
- Visual Identity: [e.g., Dark editorial, minimal typography, documentary reels]
- Target Audience: [Who you want saving and sharing your posts]
- Weekly Capacity: [e.g., 3 posts + 2 reels per week]

BUILD MY COMPLETE INSTAGRAM SYSTEM:

1. FOUR CONTENT PILLARS (WITH PURPOSE)
- Pillar 1: Discovery (broad reach, visual curiosity)
- Pillar 2: Authority (deep breakdown carousels people save)
- Pillar 3: Process (behind-the-scenes workflow & taste)
- Pillar 4: Community (debates, templates, interactive story prompts)

2. 12 SIGNATURE POST CONCEPTS (4 WEEKS)
For each concept provide:
- Format (Reel / Carousel / Static Editorial)
- Cover Headline (max 7 words, magazine-sharp)
- Hook Line + Structural Outline
- Visual Shot Direction
- Save/Share Trigger (why someone sends it to a friend)

3. VISUAL CONSISTENCY RULES
- Grid alternation rhythm so the profile looks curated like an exhibition, not noisy.
- Caption pacing rule (short editorial lead + scannable insights + subtle close).

4. 10-MINUTE WEEKLY REVIEW LOOP
- 3 qualitative signals to track beyond vanity views (saves per reach, DM replies, share velocity).`,
    exampleOutput: `PILLAR 02 — AUTHORITY CAROUSEL
Cover: "The 5-Layer Lighting Prompt"
Slide 1: Stark dark portrait silhouette + 4-word headline.
Slide 2–6: One concrete modifier per slide (Key Light, Lens Focal Length, Texture, Shadow Ratio, Grain).
Slide 7: Full copyable formula + prompt to DM "LIGHT" or save for next shoot.`,
    referenceMedia: [
      {
        id: 'ref-sp-02-a',
        type: 'image',
        title: 'Editorial Profile Silhouette Cover',
        caption: 'High-contrast magazine cover framing built to stop scrolling without loud clickbait colors.',
        url: EDITORIAL_IMAGES.instagramEditorial,
      },
      {
        id: 'ref-sp-02-b',
        type: 'output',
        title: 'Sample 4-Week Grid Rhythm',
        caption: 'Alternating Editorial Photo -> Typographic Poster -> Cinema Frame keeps the 3-column Instagram grid visually balanced.',
        url: EDITORIAL_IMAGES.brandArchitecture,
      },
    ],
  },
  {
    id: 'lpk-sp-03',
    slug: 'ai-website-builder-master-prompt',
    title: 'AI Website Builder Master Prompt',
    shortDescription:
      'Architect distinctive, studio-grade interactive websites with intentional typography, spatial motion, and zero generic template clichés.',
    categoryId: 'cat-lpk-special',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.websiteSpatial,
    posterMotif: 'grid-lines',
    featured: true,
    isSpecial: true,
    recommendedTools: ['Claude', 'Cursor', 'ChatGPT', 'Gemini'],
    author: { name: 'LPK Engineering', role: 'Interactive Web' },
    keywords: ['website', 'frontend', 'design system', 'architecture', 'tailwind', 'portfolio'],
    cardSize: 'editorial',
    rotationDeg: -1.5,
    verticalOffsetPx: -18,
    depthFactor: 1.08,
    promptText: `Act as a Principal Design Engineer and Creative Technologist. Design and architect a production-grade website that feels like an award-winning independent studio — never a generic SaaS template.

PROJECT BRIEF:
- Brand / Product: [Insert name]
- Core Purpose: [What the visitor should discover or do]
- Aesthetic Mood: [e.g., Dark obsidian editorial with acid-lime accents / Swiss warm paper]
- Key Signature Interaction: [e.g., Physics drag showcase / interactive product canvas]

DELIVERABLE SPECIFICATION:

1. VISUAL CONSTITUTION
- Exact 60-30-10 color palette with hex tokens and contrast ratios.
- Expressive display + clean body + monospace font pairing (with strict type scale).
- Anti-pattern guardrails (what visual clichés we explicitly ban).

2. INFORMATION ARCHITECTURE & VIEWPORT RHYTHM
- Single-row 3-zone navigation contract.
- Above-the-fold focal anchor designed for 1440px desktop and 390px mobile.
- Section-by-section choreography alternating dense insight with airy visual rest.

3. INTERACTION & MOTION SPEC
- Compositor-only transform/opacity transitions, easing curves, and hover physics.
- Reduced-motion fallbacks and keyboard accessibility behavior.

4. CLEAN COMPONENT & DATA BLUEPRINT
- Decoupled data models so local JSON/TS can upgrade cleanly to a CMS or database later.
- Full responsive breakpoints and zero-broken-media fallback strategy.`,
    exampleOutput: `VISUAL CONSTITUTION — DARK ARCHITECTURAL STUDIO
60% Canvas: #101010 Obsidian
30% Surfaces: #191919 Charcoal + #303030 Hairlines
10% Focal Accent: #C5FF45 Acid Lime (reserved strictly for active selection & primary actions)
Signature Interaction: Momentum-driven horizontal drag rail with velocity tilt and zero React re-renders per frame.`,
    referenceMedia: [
      {
        id: 'ref-sp-03-a',
        type: 'image',
        title: 'Architectural Spatial Light Reference',
        caption: 'Sharp twilight geometry and deep reflection contrast guiding section framing and depth.',
        url: EDITORIAL_IMAGES.websiteSpatial,
      },
      {
        id: 'ref-sp-03-b',
        type: 'link',
        title: 'Aanstekelijk Interactive Portfolio Reference',
        caption: 'Inspiration for physics-based spatial drag exploration and editorial typography.',
        url: 'https://aanstekelijk.nl/work',
      },
    ],
  },
  {
    id: 'lpk-sp-04',
    slug: 'cinematic-ai-video-director',
    title: 'Cinematic AI Video Director',
    shortDescription:
      'Direct cohesive AI video sequences with camera lens language, motion choreography, kinetic typography transitions, and lighting continuity.',
    categoryId: 'cat-lpk-special',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.videoDirector,
    posterMotif: 'diagonal-slash',
    featured: true,
    isSpecial: true,
    recommendedTools: ['Runway', 'ChatGPT', 'Claude', 'Gemini'],
    author: { name: 'LPK Motion Unit', role: 'Film & Kinetics' },
    keywords: ['video', 'cinematography', 'storyboard', 'runway', 'camera movement', 'kinetic'],
    cardSize: 'wide',
    rotationDeg: 1.9,
    verticalOffsetPx: 22,
    depthFactor: 0.96,
    promptText: `You are a Commercial Film Director and Cinematographer specializing in AI video generation pipelines (Runway, Veo, Kling, Sora).

SCENE BRIEF:
- Subject / Story: [Describe your concept in 2 sentences]
- Runtime & Aspect Ratio: [e.g., 15 seconds, 16:9 widescreen or 9:16 vertical]
- Visual Mood & Color Palette: [e.g., Dark soundstage tungsten rim light, subtle film grain]
- Transition Style: [e.g., Match cut, whip pan, kinetic typography wipe]

GENERATE A COMPLETE 4-SHOT PRODUCTION SHEET:

For EACH shot (Shot 01 through Shot 04), output:
1. DURATION & BEAT PURPOSE (e.g., 00:00–00:04 — Establish tension)
2. CAMERA & LENS SPEC (focal length, sensor feel, exact movement: dolly-in, locked-off tripod, slow orbital arc)
3. LIGHTING & ATMOSPHERE (key direction, haze density, shadow depth, color temperature)
4. COPY-READY VIDEO MODEL PROMPT (single dense visual paragraph using physical camera motion terms — zero abstract buzzwords)
5. SOUND DESIGN CUE (foley, sub-bass swell, silence beat, transition hit)

Finally, add a CONTINUITY LOCK block listing 4 immutable visual anchors (wardrobe, lighting temperature, grain level, lens character) so every generated clip edits together like one camera shoot.`,
    exampleOutput: `SHOT 01 (00:00–00:04) — ANAMORPHIC REVEAL
Camera: 40mm anamorphic prime, ultra-slow dolly push along matte studio floor.
Prompt: "Dark minimalist soundstage filled with fine backlit tungsten haze, silhouette of a matte-black cinema rig emerging from deep obsidian shadow, crisp rim light tracing brushed metal edges, subtle 35mm film grain, controlled slow forward dolly movement, zero sudden distortion."
Sound: Dry paper tear -> low analog tape hum -> sharp shutter click at 00:03.8.`,
    referenceMedia: [
      {
        id: 'ref-sp-04-video',
        type: 'video',
        title: 'LPK.in Kinetic Typography Opening Reel',
        caption: 'Reference tactile stop-motion cutout timing and crisp transition cadence used in the LPK intro.',
        url: SITE_CONFIG.introVideoUrl,
        posterUrl: EDITORIAL_IMAGES.videoDirector,
      },
      {
        id: 'ref-sp-04-img',
        type: 'image',
        title: 'Anamorphic Soundstage Lighting Study',
        caption: 'Tungsten rim backlight against matte charcoal shadows for consistent multi-shot AI video grading.',
        url: EDITORIAL_IMAGES.videoDirector,
      },
    ],
  },
  {
    id: 'lpk-sp-05',
    slug: 'complete-business-automation-system',
    title: 'Complete Business Automation System',
    shortDescription:
      'Audit repetitive operational bottlenecks and architect reliable, error-proof automation pipelines with clear human-in-the-loop checkpoints.',
    categoryId: 'cat-lpk-special',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.automationMatrix,
    posterMotif: 'crosshair-axis',
    featured: true,
    isSpecial: true,
    recommendedTools: ['Claude', 'ChatGPT', 'Make / Zapier'],
    author: { name: 'LPK Systems', role: 'Ops & Automation' },
    keywords: ['automation', 'operations', 'workflows', 'webhooks', 'business', 'sop'],
    cardSize: 'square',
    rotationDeg: -2.4,
    verticalOffsetPx: -34,
    depthFactor: 1.05,
    promptText: `Act as a Senior Business Systems Architect. I want to automate recurring operational work without creating fragile workflows that fail silently.

MY CURRENT WORKFLOW:
- Business / Team Type: [e.g., Creative studio / Solo agency / E-commerce brand]
- Recurring Bottleneck: [Describe the manual process step-by-step]
- Current Tools: [e.g., Notion, Slack, Gmail, Sheets, CRM, WhatsApp]
- Weekly Hours Lost: [Estimate]

DESIGN MY AUTOMATION BLUEPRINT:

1. PROCESS DECONSTRUCTION
- Separate tasks into: (A) Fully Automatable, (B) AI-Assisted with Human Approval, (C) Keep 100% Human.

2. END-TO-END PIPELINE DIAGRAM (TEXT FLOW)
- Trigger -> Data Validation -> Enrichment / AI Step -> Structured JSON Schema -> Action -> Logging.

3. STRUCTURED AI PROMPT NODE
- Write the exact system prompt + strict JSON output schema for any AI classification or drafting step inside the workflow.

4. FAILURE & RETRY GUARDRAILS
- Identify the top 3 ways this automation could break (rate limits, malformed input, duplicate triggers) and give exact idempotency & alert rules.

5. 7-DAY ROLLOUT PLAN
- Day 1–2 shadow mode, Day 3–5 supervised live run, Day 6–7 full handoff with ROI time-saved formula.`,
    exampleOutput: `PIPELINE: Inbound Lead Triage -> Studio Proposal Draft
1. Trigger: New form submission / email webhook
2. Guardrail: Deduplicate on sender email + 24h hash
3. AI Node (JSON strict): Extract { budgetTier, timelineWeeks, projectScope, fitScore, missingQuestions[] }
4. Human Checkpoint: Draft appears in Slack/Notion — never auto-sends to client without 1-click approval.`,
    referenceMedia: [
      {
        id: 'ref-sp-05-a',
        type: 'image',
        title: 'Modular Systems Geometry Reference',
        caption: 'Precision sequenced modules symbolizing deterministic triggers paired with controlled AI nodes.',
        url: EDITORIAL_IMAGES.automationMatrix,
      },
    ],
  },
  {
    id: 'lpk-sp-06',
    slug: 'ai-research-assistant',
    title: 'AI Research Assistant',
    shortDescription:
      'Transform messy papers, threads, and technical docs into sharp first-principles syntheses with confidence levels and counter-arguments.',
    categoryId: 'cat-lpk-special',
    visualStyle: 'typographic-poster',
    posterMotif: 'concentric-rings',
    featured: true,
    isSpecial: true,
    recommendedTools: ['Perplexity', 'Claude', 'ChatGPT', 'Gemini'],
    author: { name: 'LPK Knowledge Desk', role: 'Research' },
    keywords: ['research', 'synthesis', 'first principles', 'analysis', 'learning', 'briefing'],
    cardSize: 'tall',
    rotationDeg: 2.1,
    verticalOffsetPx: 26,
    depthFactor: 0.92,
    promptText: `Act as an Investigative Research Analyst and First-Principles Educator. Your job is to help me understand a complex domain faster and more accurately than surface-level summaries allow.

RESEARCH TARGET:
- Topic / Question: [Insert topic or paste source material]
- My Current Level: [Beginner / Intermediate / Domain Practitioner]
- Goal: [Decision-making / Content creation / Technical build / Exam mastery]

PRODUCE A 5-PART RESEARCH BRIEF:

1. THE 60-SECOND MENTAL MODEL
- Explain how the core mechanism actually works using one clear structural analogy and zero fluff.

2. SIGNAL VS. NOISE MATRIX
- 5 high-signal facts that genuinely change outcomes.
- 3 widespread myths or outdated assumptions people still repeat.

3. EVIDENCE & UNCERTAINTY MAP
- Clearly separate: [Well-Established Consensus] vs. [Emerging Evidence] vs. [Open Debate].
- Never fabricate citations or statistics; explicitly flag what needs primary-source verification.

4. STEELMANNED COUNTER-VIEW
- Present the strongest intelligent argument AGAINST the prevailing view.

5. ACTIONABLE NEXT QUESTIONS
- Give me 4 sharp follow-up questions that unlock deeper leverage in this subject.`,
    exampleOutput: `MENTAL MODEL — REASONING MODELS VS. BASE LLMS
Think of base models as instant reflex memory and test-time compute models as scratchpad deliberation.
High-Signal Fact: Verification cost determines ROI — tasks with verifiable outputs (code, math, structured transforms) gain dramatically more than open-ended creative prose.`,
    referenceMedia: [
      {
        id: 'ref-sp-06-link',
        type: 'link',
        title: 'Perplexity Deep Research Workflow Guide',
        caption: 'Pair this prompt with live web-grounded search when analyzing current market or academic claims.',
        url: 'https://www.perplexity.ai/',
      },
    ],
  },
  {
    id: 'lpk-sp-07',
    slug: 'personal-ai-productivity-system',
    title: 'Personal AI Productivity System',
    shortDescription:
      'Design a calm daily and weekly operating rhythm that protects deep creative blocks, eliminates decision fatigue, and compounds output.',
    categoryId: 'cat-lpk-special',
    visualStyle: 'typographic-poster',
    posterMotif: 'monolith-bars',
    featured: true,
    isSpecial: true,
    recommendedTools: ['ChatGPT', 'Claude', 'Gemini'],
    author: { name: 'LPK Collective', role: 'Workflow Design' },
    keywords: ['productivity', 'deep work', 'weekly review', 'time blocking', 'focus', 'systems'],
    cardSize: 'square',
    rotationDeg: -1.8,
    verticalOffsetPx: -20,
    depthFactor: 1.02,
    promptText: `Act as a Performance Architect designing a calm, sustainable Personal Operating System tailored to my actual energy patterns — not hustle-culture perfectionism.

MY REALITY:
- Role & Key Projects: [List 2–3 main commitments]
- Peak Focus Window: [e.g., 8:30 AM – 12:00 PM]
- Biggest Energy Drains: [e.g., context switching, reactive messages, vague to-do lists]
- Hard Constraints: [Fixed meetings, classes, family time]

BUILD MY OPERATING SYSTEM:

1. THE 3-BUCKET WEEKLY ARCHITECTURE
- Bucket A: Needle-Movers (max 3 outcomes per week)
- Bucket B: Maintenance & Admin (batched into 2 fixed windows)
- Bucket C: Creative Exploration (protected guilt-free curiosity time)

2. DAILY 5-MINUTE LAUNCH PROTOCOL
- A crisp morning prompt script that converts my brain dump into 1 Primary Focus Block + 2 Secondary Tasks + explicit "Not Doing Today" boundaries.

3. DISTRACTION & RECOVERY PLAYBOOK
- Exact 90-second reset routine when focus breaks mid-afternoon.

4. FRIDAY 15-MINUTE CLOSING RITUAL
- 4 reflection prompts to archive wins, capture friction points, and pre-load Monday so I never start the week cold.`,
    exampleOutput: `DAILY LAUNCH — MONDAY
Primary Focus Block (09:00–11:15): Ship interactive floating canvas physics engine.
Secondary 01: Review 8 LPK Special prompt schemas.
Secondary 02: Reply to community DMs (batched 16:30–17:00).
Explicitly Not Doing Today: Refactoring Phase-2 analytics views.`,
    referenceMedia: [],
  },
  {
    id: 'lpk-sp-08',
    slug: 'ultimate-brand-identity-creator',
    title: 'Ultimate Brand Identity Creator',
    shortDescription:
      'Construct a complete brand book — positioning spine, verbal voice, visual design language, typography pairing, and art direction rules.',
    categoryId: 'cat-lpk-special',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.brandArchitecture,
    posterMotif: 'stepped-frame',
    featured: true,
    isSpecial: true,
    recommendedTools: ['Claude', 'ChatGPT', 'Midjourney'],
    author: { name: 'LPK Brand Studio', role: 'Identity & Art Direction' },
    keywords: ['branding', 'identity', 'typography', 'positioning', 'brand book', 'visual language'],
    cardSize: 'tall',
    rotationDeg: 2.3,
    verticalOffsetPx: 18,
    depthFactor: 0.98,
    promptText: `Act as an Independent Brand Studio Founding Partner. Build a razor-sharp, memorable Brand Identity Blueprint for the venture below.

BRAND INPUT:
- Brand Name: [Insert name]
- What We Make / Do: [1–2 sentences]
- Audience We Care About: [Specific group & taste]
- Brands We Admire (and why): [2–3 references]
- What We Refuse To Look Like: [e.g., Corporate stock templates, generic neon AI]

DELIVER A COMPLETE 6-SECTION BRAND MONOGRAPH:

1. POSITIONING SPINE
- Category of One statement
- Core Tension (the industry status quo we reject vs. the new standard we build)
- 3 Brand Principles expressed as crisp editorial imperatives

2. VERBAL IDENTITY & VOICE
- Tone spectrum (e.g., Sharp not arrogant, Experimental not confusing)
- 5 Signature Taglines / Headlines
- "We Say / We Never Say" vocabulary table (8 pairs)

3. VISUAL SYSTEM & COLOR ARCHITECTURE
- 60-30-10 color palette with exact hex codes and usage rules
- Display + Body + Accent font pairing with hierarchy scale
- Layout rhythm, border geometry, and signature graphic motif

4. PHOTOGRAPHY & ART DIRECTION BRIEF
- Lighting, texture, framing, and 3 Midjourney / image-model style anchors

5. SIGNATURE DIGITAL MOMENT
- One unforgettable micro-interaction or brand ritual on the website

6. BRAND GUARDRAILS
- 5 non-negotiable quality checks before any asset ships.`,
    exampleOutput: `WE SAY / WE NEVER SAY:
- "Explore the universe" -> NEVER "Browse our prompt database"
- "Curated creative systems" -> NEVER "1000+ viral AI hacks"
- "Built for taste & speed" -> NEVER "Revolutionary AI-powered synergy"

SIGNATURE MOTIF:
Stark #101010 obsidian field punctuated by restrained #C5FF45 acid-lime focal markers and unboxed editorial metadata.`,
    referenceMedia: [
      {
        id: 'ref-sp-08-a',
        type: 'image',
        title: 'Monograph Books & Swiss Grid Proofs',
        caption: 'Tactile black-on-black embossing and archival print grid precision as visual inspiration.',
        url: EDITORIAL_IMAGES.brandArchitecture,
      },
      {
        id: 'ref-sp-08-b',
        type: 'image',
        title: 'Architectural Spatial Contrast Study',
        caption: 'Translating monochrome architectural surfaces into digital interface hierarchy.',
        url: EDITORIAL_IMAGES.websiteSpatial,
      },
    ],
  },
];
