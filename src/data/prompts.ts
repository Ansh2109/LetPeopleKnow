import { AITool, Prompt } from '../types';
import { EDITORIAL_IMAGES } from './categories';
import { LPK_SPECIAL_PROMPTS } from './lpk-special';

/**
 * Curated prompts across all 16 core categories (paired with LPK Special = 17 categories total).
 * Structured cleanly for local MVP storage and seamless Phase-2 Supabase migration.
 */
const CATEGORY_PROMPTS: Prompt[] = [
  // 01. AI & Technology
  {
    id: 'pr-tech-01',
    slug: 'emerging-tech-explainer-architect',
    title: 'Emerging Tech Explainer Architect',
    shortDescription:
      'Break down complex AI models, chips, or protocols into crisp layered explanations for both beginners and engineers.',
    categoryId: 'cat-ai-technology',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.automationMatrix,
    posterMotif: 'crosshair-axis',
    featured: true,
    isSpecial: false,
    recommendedTools: ['ChatGPT', 'Claude', 'Perplexity'],
    author: { name: 'LPK Tech Desk', role: 'AI & Systems' },
    keywords: ['ai', 'technology', 'explainer', 'architecture', 'models', 'hardware'],
    cardSize: 'wide',
    rotationDeg: -1.8,
    verticalOffsetPx: -20,
    depthFactor: 1.03,
    promptText: `Act as a Principal Technology Editor who turns dense technical breakthroughs into clear, intellectually honest explanations.

TECHNOLOGY TO EXPLAIN: [Insert AI model, chip, protocol, or software concept]

STRUCTURE YOUR BREAKDOWN IN 3 DEPTH LAYERS:
1. LAYER 1 — THE DINNER-TABLE ANALOGY (3 sentences max)
   Explain what problem it solves without using jargon.
2. LAYER 2 — HOW IT ACTUALLY WORKS UNDER THE HOOD
   Walk through the mechanism step-by-step using a clean text flow diagram and clear definitions for any technical term you introduce.
3. LAYER 3 — REAL-WORLD IMPLICATIONS & LIMITS
   - 3 genuine breakthroughs this unlocks in the next 12 months.
   - 2 hard bottlenecks (cost, latency, physics, or reliability) that hype articles ignore.

Finish with 1 sharp takeaway sentence summarizing why this matters right now.`,
    exampleOutput: `LAYER 1: Think of context caching like keeping your studio reference binder open on the desk instead of re-reading all 400 pages before every single question.
LAYER 3 LIMIT: Caching slashes repeat token latency and cost, but only pays off when your prefix prompt stays stable across requests.`,
    referenceMedia: [
      {
        id: 'ref-tech-01',
        type: 'image',
        title: 'Precision Hardware & Optics Study',
        caption: 'Editorial visual anchor for hardware and systems explainers.',
        url: EDITORIAL_IMAGES.automationMatrix,
      },
    ],
  },
  {
    id: 'pr-tech-02',
    slug: 'ai-stack-decision-matrix',
    title: 'AI Stack Decision Matrix',
    shortDescription:
      'Evaluate models, context windows, latency, and pricing trade-offs to pick the exact AI stack for your product.',
    categoryId: 'cat-ai-technology',
    visualStyle: 'typographic-poster',
    posterMotif: 'grid-lines',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    author: { name: 'LPK Engineering', role: 'Architecture' },
    keywords: ['models', 'comparison', 'llm', 'stack', 'latency', 'cost'],
    cardSize: 'square',
    rotationDeg: 2.1,
    verticalOffsetPx: 24,
    depthFactor: 0.96,
    promptText: `Act as an AI Solutions Architect helping me choose the right model and tooling stack for a concrete use case.

USE CASE DETAILS:
- Core Task: [e.g., Document extraction / Real-time voice / Code generation / Image pipeline]
- Monthly Volume: [Estimated requests]
- Latency Sensitivity: [Sub-second / Interactive 2-5s / Async batch]
- Privacy / Compliance Need: [Standard / Sensitive data]

DELIVER:
1. A comparison table across 3 realistic stack tiers: Lean MVP, Balanced Production, and High-Accuracy Enterprise.
2. Exact routing strategy (when to use a fast small model vs. a heavyweight reasoning model).
3. Top 3 hidden cost traps (token bloat, retry loops, uncached system prompts) and how to prevent each.`,
    exampleOutput: `ROUTING STRATEGY:
- Step 1 (Intent & tagging): Fast Flash-class model (<400ms latency).
- Step 2 (Deep synthesis): Reasoning model triggered only on complex queries (~18% of traffic), reducing unit cost by 62%.`,
    referenceMedia: [],
  },

  // 02. AI Image Generation
  {
    id: 'pr-img-01',
    slug: 'editorial-studio-art-director',
    title: 'Editorial Studio Art Director',
    shortDescription:
      'Generate crisp, museum-grade dark editorial photography prompts with real camera optics, lighting geometry, and film texture.',
    categoryId: 'cat-ai-image',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.instagramEditorial,
    posterMotif: 'concentric-rings',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Midjourney', 'ChatGPT', 'Gemini'],
    author: { name: 'LPK Visual Lab', role: 'Art Direction' },
    keywords: ['midjourney', 'image generation', 'editorial', 'photography', 'lighting', 'prompts'],
    cardSize: 'tall',
    rotationDeg: -2.1,
    verticalOffsetPx: -22,
    depthFactor: 1.04,
    promptText: `Act as an Editorial Art Director crafting precision image-generation prompts for Midjourney, Imagen, and Flux. Avoid plastic CGI words ("8k ultra hyperrealistic trending on artstation"). Use real optical, material, and lighting language instead.

SUBJECT: [Insert object, portrait, space, or concept]
MOOD: [e.g., Dark monochrome minimalism / Warm architectural twilight / Tactile archival print]
ASPECT RATIO: [e.g., 3:4, 4:3, 16:9]

GENERATE 4 DISTINCT VARIATIONS:
For each variation specify:
1. Composition & Framing (camera distance, lens focal length e.g. 50mm f/2, angle)
2. Lighting Ratio & Direction (hard side key light, rim separation, shadow falloff)
3. Surface Materiality & Color Palette (matte basalt, brushed steel, fine 35mm grain)
4. Copy-Ready Final Prompt (one clean paragraph ready to paste into the image model)
5. Negative Prompt / Avoid List (what artifacts to exclude).`,
    exampleOutput: `VARIATION 01 — SCULPTURAL PROFILE
"High-contrast editorial portrait shot on medium format 80mm lens, sharp side key light carving the silhouette of a structured dark wool coat against a matte obsidian backdrop, subtle silver-gelatin film grain, restrained studio mood --ar 3:4 --style raw"`,
    referenceMedia: [
      {
        id: 'ref-img-01',
        type: 'image',
        title: 'Editorial Fashion Silhouette Output',
        caption: 'Example result emphasizing rim light edge control and matte charcoal tone.',
        url: EDITORIAL_IMAGES.instagramEditorial,
      },
      {
        id: 'ref-img-02',
        type: 'image',
        title: 'Dark Studio Still Life Output',
        caption: 'Directional window shadow study for tabletop product imagery.',
        url: EDITORIAL_IMAGES.creatorStudio,
      },
    ],
  },
  {
    id: 'pr-img-02',
    slug: 'consistent-product-campaign-suite',
    title: 'Consistent Product Campaign Suite',
    shortDescription:
      'Produce a matched 5-shot commercial product photography set sharing one cohesive lighting rig, surface, and lens signature.',
    categoryId: 'cat-ai-image',
    visualStyle: 'typographic-poster',
    posterMotif: 'stepped-frame',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Midjourney', 'Gemini', 'ChatGPT'],
    author: { name: 'LPK Visual Lab', role: 'Commercial Visuals' },
    keywords: ['product photography', 'campaign', 'consistency', 'commercial', 'studio'],
    cardSize: 'square',
    rotationDeg: 2.3,
    verticalOffsetPx: 26,
    depthFactor: 0.95,
    promptText: `Act as a Commercial Still-Life Photographer designing a cohesive 5-image product launch campaign.

PRODUCT: [Describe product shape, material, color, and label]
SURFACE WORLD: [e.g., Raw honed basalt stone / Warm travertine / Smoked glass plinth]

CREATE A SHARED LIGHTING & LENS ANCHOR BLOCK FIRST, THEN WRITE 5 MATCHED SHOT PROMPTS:
1. Hero Three-Quarter Establisher
2. Overhead Flat-Lay Composition
3. Macro Material & Texture Detail
4. Human Hand Scale / In-Use Interaction
5. Dramatic Silhouette Teaser Frame

Keep color temperature, shadow softness, and film grain identical across all 5 prompts so they hang together seamlessly on a product page.`,
    exampleOutput: `SHARED ANCHOR: Matte obsidian slate surface, soft overhead scrim + crisp 45-degree warm rim light, 90mm macro lens, deep shadow contrast, subtle analog grain.`,
    referenceMedia: [],
  },

  // 03. AI Video Creation
  {
    id: 'pr-vid-01',
    slug: 'short-form-visual-hook-director',
    title: 'Short-Form Visual Hook Director',
    shortDescription:
      'Choreograph scroll-stopping 3-second visual openings and seamless kinetic transitions for Reels, Shorts, and brand teasers.',
    categoryId: 'cat-ai-video',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.videoDirector,
    posterMotif: 'diagonal-slash',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Runway', 'ChatGPT', 'Claude'],
    author: { name: 'LPK Motion Unit', role: 'Short-Form Film' },
    keywords: ['reels', 'shorts', 'video hooks', 'transitions', 'runway', 'motion'],
    cardSize: 'wide',
    rotationDeg: -1.6,
    verticalOffsetPx: -18,
    depthFactor: 1.05,
    promptText: `Act as a Motion Designer and Short-Form Director. Design 5 visual-first 3-second opening hooks that communicate the premise before a single word of voiceover finishes.

VIDEO CONCEPT: [Insert topic or product]
FORMAT: 9:16 Vertical or 16:9 Landscape

FOR EACH OF THE 5 HOOKS PROVIDE:
- Frame 0.0s (The static thumbnail beat)
- Motion Beat (0.3s to 2.8s camera or kinetic cutout movement)
- Text Overlay (max 5 words, exact timing & entrance style)
- AI Video Generation Prompt (exact camera motion + lighting spec)
- Audio Cue (tactile SFX hit that syncs to the visual cut).`,
    exampleOutput: `HOOK 03 — PAPER-TO-DARK WIPE
0.0s: Tactile crumpled paper frame with bold cutout letters.
1.8s: Crisp mechanical shutter clicks; paper peels upward revealing deep obsidian spatial canvas.
SFX: Crisp paper rip + sub-bass drop on reveal.`,
    referenceMedia: [
      {
        id: 'ref-vid-01',
        type: 'video',
        title: 'LPK.in Kinetic Transition Reference',
        caption: 'Fast cutout rhythm transitioning cleanly into dark editorial motion.',
        url: '/assets/aistudio/VID-20261212-WA0005_8f2be853.mp4',
        posterUrl: EDITORIAL_IMAGES.videoDirector,
      },
    ],
  },
  {
    id: 'pr-vid-02',
    slug: 'ai-broll-storyboard-matrix',
    title: 'AI B-Roll Storyboard Matrix',
    shortDescription:
      'Convert any voiceover script into timed B-roll camera prompts with zero visual repetition and clean visual metaphors.',
    categoryId: 'cat-ai-video',
    visualStyle: 'typographic-poster',
    posterMotif: 'monolith-bars',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Runway', 'Claude', 'Gemini'],
    author: { name: 'LPK Motion Unit', role: 'Storyboarding' },
    keywords: ['b-roll', 'storyboard', 'script to video', 'editing', 'pacing'],
    cardSize: 'square',
    rotationDeg: 1.9,
    verticalOffsetPx: 20,
    depthFactor: 0.96,
    promptText: `Act as a Documentary Film Editor. I will paste a voiceover script below. Convert every 3–5 second spoken beat into a bespoke B-roll shot prompt that elevates the narration through visual metaphor instead of literal stock clichés.

SCRIPT:
[Paste your 30–90 second voiceover script here]

OUTPUT A TABLE WITH COLUMNS:
1. Timestamp & Script Line
2. Shot Type (Wide / Medium / Macro / Abstract Motion)
3. Camera Movement (Static / Slow Push / Lateral Track)
4. Ready-to-Generate AI Video Prompt
5. Cut Rhythm Note (Hard cut / J-cut / Match dissolve).`,
    exampleOutput: `00:08–00:12 ("Most tools add friction...")
Shot: Macro top-down | Slow lateral track
Prompt: "Single metallic domino resting motionless among dark obsidian blocks, sharp directional beam crossing from left to right, shallow focus, minimal industrial film look."`,
    referenceMedia: [],
  },

  // 04. Carousel Prompts
  {
    id: 'pr-car-01',
    slug: 'editorial-8-slide-carousel-architect',
    title: 'Editorial 8-Slide Carousel Architect',
    shortDescription:
      'Craft magazine-sharp Instagram and LinkedIn carousels with ruthless word budgets, swipe tension, and clear slide layout notes.',
    categoryId: 'cat-carousel',
    visualStyle: 'typographic-poster',
    posterMotif: 'monolith-bars',
    featured: true,
    isSpecial: false,
    recommendedTools: ['ChatGPT', 'Claude'],
    author: { name: 'LPK Editorial Lab', role: 'Visual Storytelling' },
    keywords: ['carousel', 'slides', 'instagram', 'linkedin', 'swipe', 'storytelling'],
    cardSize: 'tall',
    rotationDeg: -2.0,
    verticalOffsetPx: -24,
    depthFactor: 1.03,
    promptText: `Act as an Editorial Designer creating an 8-slide swipeable carousel. Every slide must breathe — never cram paragraphs onto a visual card.

TOPIC: [Insert topic]
AUDIENCE: [Insert audience]
GOAL: [High saves / Shares / Community discussion]

STRICT CONSTRAINTS:
- Slide 1 (Cover): Max 6 words headline + 1 short visual cue. Must create an open curiosity loop.
- Slides 2–7 (Body): Max 25 words per slide. One single idea per slide. Include a subtle "Swipe bridge" line connecting each slide to the next.
- Slide 8 (Close): One sharp memorable summary + clean call to save or share.

FOR EACH SLIDE OUTPUT:
- Headline
- Body Line(s)
- Visual Layout Direction (typographic poster vs. split diagram vs. focal photo).`,
    exampleOutput: `SLIDE 01 (COVER): "Why Good Prompts Fail" | Visual: Giant bold display type centered on #101010 with one acid-lime underline.
SLIDE 02: "You gave the AI adjectives instead of constraints." | Bridge: "Here is the 3-constraint swap ->"`,
    referenceMedia: [],
  },
  {
    id: 'pr-car-02',
    slug: 'case-study-teardown-carousel',
    title: 'Case Study Teardown Carousel',
    shortDescription:
      'Turn any product, website, or creative campaign into a visual before-and-after breakdown carousel audiences bookmark.',
    categoryId: 'cat-carousel',
    visualStyle: 'typographic-poster',
    posterMotif: 'grid-lines',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT'],
    author: { name: 'LPK Editorial Lab', role: 'Teardowns' },
    keywords: ['case study', 'teardown', 'carousel', 'design breakdown', 'analysis'],
    cardSize: 'wide',
    rotationDeg: 1.7,
    verticalOffsetPx: 22,
    depthFactor: 0.97,
    promptText: `Act as a Design & Strategy Critic creating a sharp 7-slide teardown carousel of a standout brand, website, or product.

SUBJECT OF TEARDOWN: [Insert brand / website / campaign]
WHAT MAKES IT SPECIAL: [1–2 observations]

BUILD THE 7-SLIDE ARC:
- Slide 1: Bold thesis headline + why everyone is talking about it
- Slide 2: What competitors usually get wrong
- Slides 3–5: The 3 signature moves (each with: The Move / Why It Works / How You Can Steal The Principle)
- Slide 6: The hidden trade-off nobody notices
- Slide 7: 3-bullet takeaway checklist people will screenshot.`,
    exampleOutput: `SLIDE 03 — MOVE 01: DRAG OVER SCROLL
Why it works: Physical momentum turns passive browsing into active exploration, doubling time on page without popups.`,
    referenceMedia: [],
  },

  // 05. Social Media
  {
    id: 'pr-soc-01',
    slug: 'signal-first-hook-laboratory',
    title: 'Signal-First Hook Laboratory',
    shortDescription:
      'Generate 15 crisp, non-cringe opening lines tested across curiosity, utility, contrast, and story frameworks.',
    categoryId: 'cat-social-media',
    visualStyle: 'typographic-poster',
    posterMotif: 'stepped-frame',
    featured: true,
    isSpecial: false,
    recommendedTools: ['ChatGPT', 'Claude'],
    author: { name: 'LPK Growth Studio', role: 'Audience Craft' },
    keywords: ['hooks', 'social media', 'copy', 'retention', 'reels', 'threads'],
    cardSize: 'square',
    rotationDeg: -1.9,
    verticalOffsetPx: -18,
    depthFactor: 1.04,
    promptText: `Act as a High-Retention Creative Copywriter. Write 15 scroll-stopping opening hooks for my post without using tired clickbait phrases ("Stop scrolling!", "Nobody talks about this!", "Game changer!").

CORE INSIGHT: [Paste the main idea of your post]
PLATFORM: [Instagram / X / LinkedIn / YouTube Shorts]

ORGANIZE THE 15 HOOKS INTO 5 CATEGORIES (3 EACH):
1. Sharp Observation (names a truth the audience already feels)
2. Concrete Proof (leads with a specific result, constraint, or comparison)
3. Counter-Intuitive Claim (flips standard advice in one clean sentence)
4. Micro-Story Entry (starts right inside a real moment)
5. Direct Blueprint (promises a clear system in under 10 words)

Star your top 3 picks and explain in 1 line why each earns attention cleanly.`,
    exampleOutput: `SHARP OBSERVATION: "Your prompt library isn't disorganized — you just keep saving prompts you never actually run."
DIRECT BLUEPRINT: "Three lines that turn ChatGPT from a polite intern into a ruthless design critic."`,
    referenceMedia: [],
  },
  {
    id: 'pr-soc-02',
    slug: 'multi-platform-repurposing-engine',
    title: 'Multi-Platform Repurposing Engine',
    shortDescription:
      'Adapt one strong flagship insight natively into Instagram, LinkedIn, X, and WhatsApp Community formats without sounding copy-pasted.',
    categoryId: 'cat-social-media',
    visualStyle: 'typographic-poster',
    posterMotif: 'diagonal-slash',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    author: { name: 'LPK Growth Studio', role: 'Distribution' },
    keywords: ['repurposing', 'distribution', 'whatsapp', 'instagram', 'linkedin'],
    cardSize: 'wide',
    rotationDeg: 2.2,
    verticalOffsetPx: 20,
    depthFactor: 0.95,
    promptText: `Act as a Multi-Channel Content Editor. Take my raw source note below and translate it natively for 4 distinct platforms — honoring each platform's pacing, formatting, and reader psychology.

SOURCE IDEA / DRAFT:
[Paste your rough notes, transcript, or prompt idea]

OUTPUT ALL 4 NATIVE FORMATS:
1. INSTAGRAM CAPTION + REEL HOOK (punchy, visual, tight line breaks)
2. WHATSAPP COMMUNITY DROP (conversational, immediately actionable, formatted with clean bold headers and 1 direct takeaway link/prompt)
3. LINKEDIN EDITORIAL POST (insight-led, structured whitespace, zero corporate jargon)
4. 3-POST X / THREAD SEQUENCE (crisp thesis -> proof -> takeaway).`,
    exampleOutput: `WHATSAPP COMMUNITY DROP:
*Today's Studio Prompt — 2-Minute Brand Audit*
Drop your landing page headline into this 4-line prompt before publishing. It flags vague claims and rewrites them into concrete proof.`,
    referenceMedia: [],
  },

  // 06. Finance & Facts
  {
    id: 'pr-fin-01',
    slug: 'unit-economics-clarity-engine',
    title: 'Unit Economics Clarity Engine',
    shortDescription:
      'Stress-test any business model, creator offer, or investment thesis with clean unit economics and break-even scenarios.',
    categoryId: 'cat-finance-facts',
    visualStyle: 'typographic-poster',
    posterMotif: 'grid-lines',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT', 'Perplexity'],
    author: { name: 'LPK Analysis Desk', role: 'Finance & Economics' },
    keywords: ['finance', 'unit economics', 'margins', 'pricing', 'break-even', 'business model'],
    cardSize: 'square',
    rotationDeg: -2.2,
    verticalOffsetPx: -20,
    depthFactor: 1.02,
    promptText: `Act as a Financial Analyst and Business Model Strategist. Break down the real economics behind the business, product, or financial scenario below.

SCENARIO / OFFER: [Describe pricing, costs, audience size, or company]

DELIVER A CLEAR 4-PART BREAKDOWN:
1. UNIT ECONOMICS TABLE (Revenue per unit, Direct COGS/variable cost, Gross Margin %, Customer Acquisition Cost assumptions, Contribution Margin).
2. 3 SENSITIVITY SCENARIOS (Conservative, Base Case, Optimistic) showing monthly break-even volume.
3. HIDDEN MARGIN LEAKS (3 overlooked costs like payment fees, churn, refunds, or support hours).
4. ONE HIGH-LEVERAGE PRICING OR PACKAGING ADJUSTMENT that improves margin without hurting customer value.

Keep all assumptions explicit and clearly label estimates vs. supplied numbers.`,
    exampleOutput: `BASE CASE CONTRIBUTION:
Price: $49/mo | Compute + Payment Fees: $7.40 | Gross Margin: 84.9%
Break-even on $3,200 fixed stack = 77 active subscribers.`,
    referenceMedia: [],
  },
  {
    id: 'pr-fin-02',
    slug: 'fact-checked-explainer-brief',
    title: 'Fact-Checked Explainer Brief',
    shortDescription:
      'Turn economic trends, historical case studies, and complex data points into crisp, source-aware visual facts.',
    categoryId: 'cat-finance-facts',
    visualStyle: 'typographic-poster',
    posterMotif: 'crosshair-axis',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Perplexity', 'Claude', 'ChatGPT'],
    author: { name: 'LPK Analysis Desk', role: 'Fact Storytelling' },
    keywords: ['facts', 'data storytelling', 'economics', 'verification', 'infographics'],
    cardSize: 'tall',
    rotationDeg: 2.0,
    verticalOffsetPx: 26,
    depthFactor: 0.94,
    promptText: `Act as an Editorial Fact-Checker and Data Storyteller. Help me turn an intriguing economic, historical, or scientific topic into an accurate, high-retention fact breakdown.

TOPIC: [Insert topic]

OUTPUT:
1. THE HEADLINE STATISTIC OR FACT (with exact context, timeframe, and unit — never detached numbers).
2. WHY IT HAPPENED (3 causal drivers in plain English).
3. CONTEXT CHECK (what common misinterpretation to avoid so the claim stays 100% honest).
4. VISUAL COMPARISON IDEA (how to visualize the scale cleanly on a single dark editorial card).
5. VERIFICATION CHECKLIST (exact primary institutions or datasets to confirm before publishing).`,
    exampleOutput: `CONTEXT CHECK: Always specify nominal vs. inflation-adjusted figures and exact reporting year when comparing decade-long cost curves.`,
    referenceMedia: [],
  },

  // 07. Branding & Design
  {
    id: 'pr-des-01',
    slug: 'ruthless-design-critique-partner',
    title: 'Ruthless Design Critique Partner',
    shortDescription:
      'Audit typography, visual hierarchy, spacing rhythm, and contrast on any layout before you ship.',
    categoryId: 'cat-branding-design',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.brandArchitecture,
    posterMotif: 'grid-lines',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    author: { name: 'LPK Brand Studio', role: 'Design Systems' },
    keywords: ['design critique', 'typography', 'hierarchy', 'ui audit', 'branding'],
    cardSize: 'tall',
    rotationDeg: -1.7,
    verticalOffsetPx: -24,
    depthFactor: 1.04,
    promptText: `Act as a Swiss-trained Creative Director conducting a sharp, constructive design critique. I will describe or upload a design screenshot (landing page, poster, packaging, or slide deck).

AUDIT ACROSS 5 STRICT LENSES:
1. FOCAL HIERARCHY: Where does the eye land in the first 0.5 seconds? Are two elements fighting for dominance?
2. TYPOGRAPHY & RHYTHM: Check scale contrast, line length, tracking, orphan words, and weight restraint.
3. SPACING & ALIGNMENT: Identify cramped padding, inconsistent margins, or unnecessary nested boxes.
4. COLOR & CONTRAST: Evaluate 60-30-10 discipline and legibility across text and overlays.
5. DISTINCTIVENESS: Point out any generic template clichés and propose 1 bold structural upgrade.

End with a prioritized "Fix These 3 Things First" action list.`,
    exampleOutput: `FIX THESE 3 THINGS FIRST:
1. Remove the 4 rounded pill tags above the hero title — replace with one crisp inline metadata line.
2. Tighten display headline tracking (-0.03em) and constrain max-width so no single orphan word hangs on line 3.
3. Reserve the accent lime strictly for the primary CTA instead of repeating it on secondary borders.`,
    referenceMedia: [
      {
        id: 'ref-des-01',
        type: 'image',
        title: 'Swiss Grid & Monograph Reference',
        caption: 'Benchmark layout discipline for spacing, grid alignment, and surface restraint.',
        url: EDITORIAL_IMAGES.brandArchitecture,
      },
    ],
  },
  {
    id: 'pr-des-02',
    slug: 'typography-and-palette-systemizer',
    title: 'Typography & Palette Systemizer',
    shortDescription:
      'Pair distinctive Google Fonts with accessible 60-30-10 color tokens ready to drop straight into Tailwind or Figma.',
    categoryId: 'cat-branding-design',
    visualStyle: 'typographic-poster',
    posterMotif: 'stepped-frame',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT'],
    author: { name: 'LPK Brand Studio', role: 'Visual Systems' },
    keywords: ['fonts', 'color palette', 'design tokens', 'tailwind', 'figma'],
    cardSize: 'wide',
    rotationDeg: 2.1,
    verticalOffsetPx: 18,
    depthFactor: 0.96,
    promptText: `Act as a Design Systems Typographer. Create 3 distinctive visual direction kits for my project — avoiding generic defaults like plain Inter + purple gradient.

PROJECT TYPE & PERSONALITY: [e.g., Dark creative studio / Editorial magazine / Technical audio brand]

FOR EACH OF THE 3 DIRECTIONS OUTPUT:
- Display Font + Body Font + Optional Monospace (Google Fonts available)
- Exact Type Scale (Hero, H2, H3, Body, Metadata) with line-heights & tracking
- 60-30-10 Color Token Table (Background, Surface, Border, Primary Ink, Secondary Ink, Accent + Accent Ink) with WCAG AA contrast verification
- Ready-to-copy CSS @theme variables block.`,
    exampleOutput: `DIRECTION 01 — OBSIDIAN ACID STUDIO
Display: Bricolage Grotesque (700, -0.03em) | Body: DM Sans (400/500) | Mono: JetBrains Mono
Canvas: #101010 | Surface: #191919 | Accent: #C5FF45 (Ink #101010, contrast 15.8:1).`,
    referenceMedia: [],
  },

  // 08. Coding & Development
  {
    id: 'pr-code-01',
    slug: 'first-principles-architecture-reviewer',
    title: 'First-Principles Architecture Reviewer',
    shortDescription:
      'Pressure-test your TypeScript, React, or API architecture for edge cases, performance bottlenecks, and clean scalability.',
    categoryId: 'cat-coding-dev',
    visualStyle: 'typographic-poster',
    posterMotif: 'crosshair-axis',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Claude', 'Cursor', 'ChatGPT'],
    author: { name: 'LPK Engineering', role: 'Full-Stack' },
    keywords: ['coding', 'architecture', 'typescript', 'react', 'code review', 'performance'],
    cardSize: 'wide',
    rotationDeg: -1.5,
    verticalOffsetPx: -22,
    depthFactor: 1.05,
    promptText: `Act as a Staff Software Engineer reviewing my technical design or code snippet before implementation. Be direct, practical, and allergic to unnecessary over-engineering.

CODE OR ARCHITECTURE CONTEXT:
[Paste your architecture plan, schema, or component code]

PROVIDE A 4-SECTION REVIEW:
1. STRUCTURAL STRENGTHS (what is clean and worth keeping)
2. HIDDEN FAILURE MODES (race conditions, stale closures, unnecessary re-renders, security gaps, or tight coupling)
3. SIMPLIFICATION OPPORTUNITY (where fewer abstractions make the code clearer and faster)
4. REFACTORED PRODUCTION PATTERN (clean TypeScript implementation with clear types and comments explaining the non-obvious "why").`,
    exampleOutput: `PERFORMANCE FIX: Move pointer drag x/velocity state from React useState into a mutable useRef + requestAnimationFrame loop mutating transform: translate3d() directly — eliminates 60fps virtual DOM reconciliation.`,
    referenceMedia: [],
  },
  {
    id: 'pr-code-02',
    slug: 'root-cause-debugging-protocol',
    title: 'Root-Cause Debugging Protocol',
    shortDescription:
      'Stop guessing at bugs — isolate reproduction paths, trace state mutations, and land clean minimal fixes in one pass.',
    categoryId: 'cat-coding-dev',
    visualStyle: 'typographic-poster',
    posterMotif: 'monolith-bars',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Cursor', 'Claude', 'ChatGPT'],
    author: { name: 'LPK Engineering', role: 'Diagnostics' },
    keywords: ['debugging', 'bugs', 'errors', 'troubleshooting', 'developer'],
    cardSize: 'square',
    rotationDeg: 2.3,
    verticalOffsetPx: 22,
    depthFactor: 0.95,
    promptText: `Act as a Senior Debugging Specialist. Do NOT jump to blind trial-and-error patches. Diagnose the true root cause first.

BUG REPORT:
- Expected Behavior: [What should happen]
- Actual Behavior / Error Log: [Paste exact error]
- Relevant Code: [Paste snippet]

EXECUTE THIS SEQUENCE:
1. Rank the top 3 most likely root causes by probability and explain the exact mechanism behind each.
2. Give me the single fastest diagnostic check to confirm which hypothesis is true.
3. Provide the minimal, surgical fix that resolves the cause without side effects.
4. Write 1 concise regression test case preventing this exact bug from returning.`,
    exampleOutput: `ROOT CAUSE #1 (85%): Event listener captures stale state inside useEffect with empty dependency array. Confirm by logging state ref vs closure value on pointerup.`,
    referenceMedia: [],
  },

  // 09. Website Creation
  {
    id: 'pr-web-01',
    slug: 'high-conversion-landing-page-blueprint',
    title: 'High-Conversion Landing Page Blueprint',
    shortDescription:
      'Structure a crisp, editorial landing page with zero fluff — focal hero, proof adjacency, clear hierarchy, and responsive layout.',
    categoryId: 'cat-website-creation',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.websiteSpatial,
    posterMotif: 'stepped-frame',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT', 'Cursor'],
    author: { name: 'LPK Interactive', role: 'Web Design' },
    keywords: ['landing page', 'website', 'conversion', 'hero', 'ux', 'wireframe'],
    cardSize: 'wide',
    rotationDeg: -2.0,
    verticalOffsetPx: -20,
    depthFactor: 1.04,
    promptText: `Act as a Conversion-Focused Web Designer and Copywriter. Architect a 5-section landing page that feels calm, authoritative, and distinctive.

PRODUCT / SERVICE: [Insert description]
TARGET VISITOR: [Who is landing here and what problem do they feel?]
PRIMARY ACTION: [e.g., Book a demo / Download / Join community / Explore catalog]

DELIVER SECTION BY SECTION:
1. HERO SECTION (1 crisp headline <= 9 words, 1 subheadline <= 22 words, 1 primary CTA, 1 visual anchor description)
2. PROOF STRIP (3 concrete, specific credibility signals — zero vague vanity stats)
3. CORE EXPERIENCE SHOWCASE (3 capabilities with exact micro-copy and layout rhythm)
4. OBJECTION DISSOLVER (clean 4-item FAQ or transparent comparison)
5. CLOSING INVITATION (calm high-contrast final CTA band + minimal footer map).`,
    exampleOutput: `HERO HEADLINE: "Curated AI prompts, built like a creative studio."
SUBHEADLINE: "Drag through 17 niches, inspect real references, and launch directly into ChatGPT or Claude in two clicks."`,
    referenceMedia: [
      {
        id: 'ref-web-01',
        type: 'image',
        title: 'Dark Architectural Web Frame',
        caption: 'Reference spatial depth and crisp light-plane framing for editorial hero sections.',
        url: EDITORIAL_IMAGES.websiteSpatial,
      },
    ],
  },
  {
    id: 'pr-web-02',
    slug: 'interactive-portfolio-choreographer',
    title: 'Interactive Portfolio Choreographer',
    shortDescription:
      'Design a signature portfolio interaction — physics drag, magnetic hover, or scroll choreography — that makes visitors remember your craft.',
    categoryId: 'cat-website-creation',
    visualStyle: 'typographic-poster',
    posterMotif: 'concentric-rings',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Claude', 'Cursor', 'Gemini'],
    author: { name: 'LPK Interactive', role: 'Creative Dev' },
    keywords: ['portfolio', 'interaction', 'motion', 'physics', 'creative coding'],
    cardSize: 'tall',
    rotationDeg: 2.2,
    verticalOffsetPx: 24,
    depthFactor: 0.94,
    promptText: `Act as a Creative Technologist inspired by Awwwards-winning studio portfolios. Design ONE signature interactive mechanic for my portfolio homepage that feels effortless on both desktop mouse and mobile touch.

PORTFOLIO FOCUS: [e.g., Designer / Filmmaker / Developer / Creative Studio]
NUMBER OF FEATURED WORKS: [e.g., 6–12]

SPECIFY:
1. THE INTERACTION METAPHOR (how dragging, hovering, or scrolling feels physically)
2. PHYSICS & TIMING PARAMETERS (friction coefficient, tilt cap in degrees, click-vs-drag pixel threshold, hover settle duration <= 200ms)
3. MOBILE & KEYBOARD PARITY (how touch swipe avoids fighting vertical scroll, plus Left/Right arrow navigation)
4. REDUCED-MOTION FALLBACK (how it degrades gracefully while remaining stylish).`,
    exampleOutput: `PHYSICS SPEC: Friction damping 0.92 per 16ms frame, velocity tilt clamped at ±4deg, click threshold < 6px movement so taps never misfire during swipes.`,
    referenceMedia: [],
  },

  // 10. AI Agents
  {
    id: 'pr-agt-01',
    slug: 'tool-using-agent-system-prompt',
    title: 'Tool-Using Agent System Prompt',
    shortDescription:
      'Write rock-solid system instructions, tool-calling policies, verification loops, and safety boundaries for autonomous AI agents.',
    categoryId: 'cat-ai-agents',
    visualStyle: 'typographic-poster',
    posterMotif: 'concentric-rings',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    author: { name: 'LPK Systems', role: 'Agent Engineering' },
    keywords: ['ai agents', 'system prompt', 'tool calling', 'orchestration', 'guardrails'],
    cardSize: 'square',
    rotationDeg: -1.8,
    verticalOffsetPx: -24,
    depthFactor: 1.03,
    promptText: `Act as an AI Agent Engineer. Write a production-grade System Prompt for an autonomous agent with clear tool boundaries and zero hallucinated actions.

AGENT MISSION: [What the agent must accomplish]
AVAILABLE TOOLS: [List tool names and what each does]
RISK BOUNDARY: [Actions that require explicit user confirmation]

STRUCTURE THE AGENT SPECIFICATION:
1. ROLE & SUCCESS CRITERION (measurable definition of "done")
2. PLAN-ACT-VERIFY LOOP (how the agent checks tool outputs before claiming completion)
3. TOOL SELECTION RULES (when to call a tool vs. answer directly vs. ask a clarifying question)
4. ERROR RECOVERY POLICY (what to do on empty results, timeouts, or ambiguous parameters)
5. EVALUATION SUITE (5 adversarial test cases to verify the agent stays within guardrails).`,
    exampleOutput: `VERIFICATION RULE: Never report a record as updated until the tool returns a 2xx confirmation payload. If a tool fails twice, summarize the exact blocker and ask the user for the missing input.`,
    referenceMedia: [],
  },
  {
    id: 'pr-agt-02',
    slug: 'multi-agent-editorial-pipeline',
    title: 'Multi-Agent Editorial Pipeline',
    shortDescription:
      'Coordinate Researcher, Writer, Critic, and Formatter roles with structured handoff schemas that beat single-prompt outputs.',
    categoryId: 'cat-ai-agents',
    visualStyle: 'typographic-poster',
    posterMotif: 'crosshair-axis',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    author: { name: 'LPK Systems', role: 'Multi-Agent' },
    keywords: ['multi-agent', 'workflow', 'critic loop', 'pipeline', 'handoff'],
    cardSize: 'wide',
    rotationDeg: 1.9,
    verticalOffsetPx: 20,
    depthFactor: 0.96,
    promptText: `Act as an Agent Workflow Designer. Architect a 4-role multi-agent editorial pipeline (Researcher -> Drafter -> Ruthless Critic -> Final Polish) for my content or product workflow.

OUTPUT TYPE: [e.g., Technical newsletter / Client proposal / Video script]

FOR EACH AGENT ROLE DEFINE:
- Single Narrow Responsibility
- Exact Input JSON / Markdown Schema
- Strict Output Schema
- Rubric Score Threshold (when the Critic rejects a draft back to the Drafter with concrete line edits, capped at 2 loops).`,
    exampleOutput: `CRITIC RUBRIC (PASS >= 4/5 ON ALL):
1. Concrete specifics over vague claims
2. Zero unverified stats
3. Opening sentence earns immediate curiosity.`,
    referenceMedia: [],
  },

  // 11. Automation
  {
    id: 'pr-aut-01',
    slug: 'webhook-to-structured-data-router',
    title: 'Webhook to Structured Data Router',
    shortDescription:
      'Convert messy inbound emails, WhatsApp messages, or forms into clean JSON schemas routed to Notion, Sheets, or Slack.',
    categoryId: 'cat-automation',
    visualStyle: 'typographic-poster',
    posterMotif: 'diagonal-slash',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Make / Zapier', 'ChatGPT', 'Claude'],
    author: { name: 'LPK Systems', role: 'No-Code Ops' },
    keywords: ['automation', 'make', 'zapier', 'json', 'webhooks', 'routing'],
    cardSize: 'wide',
    rotationDeg: -2.1,
    verticalOffsetPx: -18,
    depthFactor: 1.04,
    promptText: `Act as a No-Code Automation Engineer (Make, Zapier, n8n). Build a clean extraction and routing module that turns unstructured human messages into reliable structured records.

INBOUND SOURCE: [e.g., Inquiry email / Typeform / WhatsApp message]
DESTINATION: [e.g., Notion database / Airtable / Google Sheet + Slack alert]

DELIVER:
1. STRICT JSON SCHEMA (with enums, nullable fields, and validation rules)
2. COPY-READY EXTRACTION PROMPT (with 2 few-shot examples so the AI never breaks JSON syntax)
3. ROUTING BRANCH LOGIC (Urgent / Standard / Spam or Incomplete)
4. FALLBACK PATH (where malformed payloads land safely for human review).`,
    exampleOutput: `SCHEMA: { "category": "partnership" | "support" | "press" | "other", "urgency": "high" | "normal", "summary": "string <= 140 chars", "missingInfo": ["string"] }`,
    referenceMedia: [],
  },
  {
    id: 'pr-aut-02',
    slug: 'content-ops-auto-archiver',
    title: 'Content Ops Auto-Archiver',
    shortDescription:
      'Automatically tag, summarize, and catalog every asset, link, and prompt idea you save into one searchable workspace.',
    categoryId: 'cat-automation',
    visualStyle: 'typographic-poster',
    posterMotif: 'grid-lines',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Make / Zapier', 'Claude', 'ChatGPT'],
    author: { name: 'LPK Systems', role: 'Knowledge Ops' },
    keywords: ['archive', 'notion', 'tagging', 'knowledge base', 'automation'],
    cardSize: 'square',
    rotationDeg: 1.8,
    verticalOffsetPx: 22,
    depthFactor: 0.95,
    promptText: `Act as a Knowledge Operations Architect. Design an automated capture-to-archive pipeline so every inspiring link, reference video, or prompt snippet I save gets cleaned and tagged automatically.

CAPTURE CHANNEL: [e.g., Telegram/WhatsApp self-note, Slack channel, browser clipper]
ARCHIVE TARGET: [Notion / Airtable / Local Markdown]

PROVIDE:
1. Fixed 12-tag taxonomy (preventing messy duplicate tags)
2. AI auto-summarizer prompt producing: 1-line title, 2-bullet takeaway, assigned category, and "Best Used For" field
3. Weekly digest trigger sending my top 5 archived gems every Sunday morning.`,
    exampleOutput: `AUTO-TAGGED ENTRY:
Title: "Physics Drag Canvas Pattern" | Category: Website Creation | Best Used For: Editorial portfolio showcases.`,
    referenceMedia: [],
  },

  // 12. Business & Marketing
  {
    id: 'pr-biz-01',
    slug: 'category-of-one-positioning-sprint',
    title: 'Category-of-One Positioning Sprint',
    shortDescription:
      'Escape noisy price competition by sharpening your offer positioning, ideal buyer narrative, and unmistakable differentiation.',
    categoryId: 'cat-business-marketing',
    visualStyle: 'typographic-poster',
    posterMotif: 'monolith-bars',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT'],
    author: { name: 'LPK Strategy', role: 'Go-To-Market' },
    keywords: ['marketing', 'positioning', 'offer', 'business', 'gtm', 'differentiation'],
    cardSize: 'tall',
    rotationDeg: -1.9,
    verticalOffsetPx: -24,
    depthFactor: 1.03,
    promptText: `Act as a Go-To-Market Strategist trained in April Dunford's positioning methodology. Help my product or studio stop sounding like every competitor in the feed.

MY OFFER: [What you sell + current price]
MAIN COMPETITIVE ALTERNATIVES: [What customers use instead — including spreadsheets or doing nothing]
BEST CUSTOMERS: [Who gets the fastest value]

DELIVER:
1. COMPETITIVE ALTERNATIVES MATRIX (what each alternative is genuinely good at vs. where it breaks down)
2. OUR 3 UNIQUE CAPABILITIES -> TRANSLATED INTO CONCRETE BUYER OUTCOMES
3. SHARP POSITIONING STATEMENT (internal clarity, not marketing buzzwords)
4. 3 LAUNCH CAMPAIGN ANGLES targeting buyers who feel the exact pain right now.`,
    exampleOutput: `POSITIONING SHIFT: Stop competing as "another AI prompt directory." Own "an interactive creative playground where studio-grade workflows launch in two clicks."`,
    referenceMedia: [],
  },
  {
    id: 'pr-biz-02',
    slug: 'launch-campaign-war-room',
    title: 'Launch Campaign War Room',
    shortDescription:
      'Plan a 14-day product or community drop across teaser reels, founder notes, community countdowns, and launch-day momentum.',
    categoryId: 'cat-business-marketing',
    visualStyle: 'typographic-poster',
    posterMotif: 'stepped-frame',
    featured: false,
    isSpecial: false,
    recommendedTools: ['ChatGPT', 'Claude'],
    author: { name: 'LPK Strategy', role: 'Launches' },
    keywords: ['launch', 'campaign', 'marketing plan', 'community', 'growth'],
    cardSize: 'wide',
    rotationDeg: 2.0,
    verticalOffsetPx: 18,
    depthFactor: 0.96,
    promptText: `Act as a Creative Launch Producer. Map a tight, zero-burnout 14-day launch campaign for my release.

WHAT WE ARE LAUNCHING: [Product / Drop / Community / Feature]
LAUNCH DATE & CHANNELS: [Instagram, WhatsApp Community, Email, X]

BUILD THE 14-DAY TIMELINE:
- Days 1–5 (Curiosity & Behind-The-Scenes Teasers)
- Days 6–10 (Proof, Early Sneak Peeks & Waitlist / Community Priming)
- Day 11–12 (Launch Day Choreography: Morning Announcement, Live Demo Reel, Community Drop, Evening Q&A)
- Days 13–14 (Social Proof Recap & Momentum Follow-Up).`,
    exampleOutput: `DAY 08 — SNEAK PEEK: Share a raw 6-second screen recording dragging through the floating canvas with zero narration — let the interaction spark replies.`,
    referenceMedia: [],
  },

  // 13. Productivity
  {
    id: 'pr-prod-01',
    slug: 'meeting-to-decisions-synthesizer',
    title: 'Meeting to Decisions Synthesizer',
    shortDescription:
      'Turn messy call transcripts or voice notes into crisp decisions, single-owner action items, and unresolved risks in seconds.',
    categoryId: 'cat-productivity',
    visualStyle: 'typographic-poster',
    posterMotif: 'grid-lines',
    featured: true,
    isSpecial: false,
    recommendedTools: ['ChatGPT', 'Claude', 'Gemini'],
    author: { name: 'LPK Collective', role: 'Execution' },
    keywords: ['meetings', 'notes', 'action items', 'summary', 'productivity'],
    cardSize: 'square',
    rotationDeg: -1.6,
    verticalOffsetPx: -20,
    depthFactor: 1.04,
    promptText: `Act as an Executive Chief of Staff. Distill the raw meeting transcript or voice dump below into a crystal-clear action memo that takes 45 seconds to read.

RAW NOTES / TRANSCRIPT:
[Paste transcript or rough notes]

OUTPUT ONLY THESE 4 SECTIONS:
1. DECISIONS LOCKED (bulleted list of what was actually agreed)
2. ACTION ITEMS TABLE (Task | Single Owner | Target Date | Definition of Done)
3. OPEN QUESTIONS & BLOCKERS (anything left vague that will stall progress)
4. 3-LINE SLACK / WHATSAPP UPDATE (ready to paste directly to the team).`,
    exampleOutput: `DECISION LOCKED: Phase 1 launches strictly frontend-only using local TypeScript prompt modules; Supabase member portal begins in Phase 2.`,
    referenceMedia: [],
  },
  {
    id: 'pr-prod-02',
    slug: 'project-deconstructor-into-sprints',
    title: 'Project Deconstructor Into Sprints',
    shortDescription:
      'Break an overwhelming creative or technical goal into concrete 90-minute focus blocks with clear milestone checkpoints.',
    categoryId: 'cat-productivity',
    visualStyle: 'typographic-poster',
    posterMotif: 'diagonal-slash',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT'],
    author: { name: 'LPK Collective', role: 'Planning' },
    keywords: ['sprints', 'planning', 'focus blocks', 'milestones', 'goals'],
    cardSize: 'wide',
    rotationDeg: 2.1,
    verticalOffsetPx: 22,
    depthFactor: 0.95,
    promptText: `Act as a Pragmatic Project Producer. I have a big project that feels blurry. Break it down into shippable 90-minute deep-work sessions.

PROJECT GOAL: [What "finished" looks like]
DEADLINE: [Date or number of days]
AVAILABLE HOURS PER DAY: [Hours]

DELIVER:
1. CRITICAL PATH (the 20% of tasks that unlock 80% of visible progress)
2. SEQUENCED 90-MINUTE SPRINT BLOCKS (each with 1 concrete artifact created by the end of the block)
3. SCOPE-CUT LIST (nice-to-have polish items to park until v1 ships).`,
    exampleOutput: `SPRINT 01 (90m): Finalize data schema + write 8 core records. Artifact: Verified TypeScript module with zero compile errors.`,
    referenceMedia: [],
  },

  // 14. Research & Learning
  {
    id: 'pr-res-01',
    slug: 'feynman-deep-mastery-tutor',
    title: 'Feynman Deep-Mastery Tutor',
    shortDescription:
      'Master any complex topic through interactive first-principles questioning that exposes blind spots instead of passive reading.',
    categoryId: 'cat-research-learning',
    visualStyle: 'typographic-poster',
    posterMotif: 'concentric-rings',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    author: { name: 'LPK Knowledge Desk', role: 'Learning Science' },
    keywords: ['feynman', 'learning', 'study', 'tutor', 'mental models'],
    cardSize: 'tall',
    rotationDeg: -2.0,
    verticalOffsetPx: -22,
    depthFactor: 1.03,
    promptText: `Act as a Socratic Feynman Tutor. Do NOT lecture me with walls of text. Help me genuinely master the subject below by testing my mental model step-by-step.

SUBJECT TO MASTER: [Insert topic]
MY GOAL: [Understand conceptually / Apply practically / Teach others]

RUN THIS INTERACTIVE LOOP:
1. Give me a crisp 4-sentence foundational overview.
2. Ask me to explain the core mechanism back in my own words OR solve 1 short diagnostic scenario.
3. Wait for my response.
4. Pinpoint the exact spot where my understanding is fuzzy, repair ONLY that gap with a vivid example, and escalate difficulty by one notch.

Start with Step 1 and Step 2 now.`,
    exampleOutput: `DIAGNOSTIC SCENARIO: "If a CSS animation triggers layout recalculation on 'left' vs compositor transform 'translate3d', what happens to frame pacing on a 120Hz mobile display? Explain in 2 sentences."`,
    referenceMedia: [],
  },
  {
    id: 'pr-res-02',
    slug: '30-day-skill-sprint-curriculum',
    title: '30-Day Skill Sprint Curriculum',
    shortDescription:
      'Turn any new skill — AI filmmaking, TypeScript, brand design, or motion — into a project-driven 30-day studio syllabus.',
    categoryId: 'cat-research-learning',
    visualStyle: 'typographic-poster',
    posterMotif: 'stepped-frame',
    featured: false,
    isSpecial: false,
    recommendedTools: ['ChatGPT', 'Claude', 'Perplexity'],
    author: { name: 'LPK Knowledge Desk', role: 'Curriculum' },
    keywords: ['curriculum', 'skill', '30-day plan', 'projects', 'self-learning'],
    cardSize: 'square',
    rotationDeg: 1.8,
    verticalOffsetPx: 20,
    depthFactor: 0.96,
    promptText: `Act as a Studio Mentor designing a hands-on 30-day curriculum where I learn by building real artifacts — not watching endless tutorials.

SKILL TO LEARN: [Insert skill]
DAILY TIME BUDGET: [e.g., 60 minutes]
CURRENT EXPERIENCE: [Complete beginner / Some basics]

BUILD MY 4-WEEK ROADMAP:
- Week 1 (Foundations + Mini Artifact #1)
- Week 2 (Core Technique + Mini Artifact #2)
- Week 3 (Taste, Critique & Iteration + Artifact #3)
- Week 4 (Capstone Portfolio Piece)
Include a "Tutorial Trap Warning" listing what to skip so I keep shipping.`,
    exampleOutput: `WEEK 1 ARTIFACT: Ship one dark typographic poster series using only 2 fonts and 1 accent color — zero gradients allowed until spacing feels effortless.`,
    referenceMedia: [],
  },

  // 15. Photography
  {
    id: 'pr-pho-01',
    slug: 'cinematic-shoot-preproduction-brief',
    title: 'Cinematic Shoot Pre-Production Brief',
    shortDescription:
      'Plan lighting diagrams, lens kits, color palettes, and shot lists for portraits, editorial products, or street stories.',
    categoryId: 'cat-photography',
    visualStyle: 'editorial-photo',
    previewImage: EDITORIAL_IMAGES.creatorStudio,
    posterMotif: 'crosshair-axis',
    featured: true,
    isSpecial: false,
    recommendedTools: ['ChatGPT', 'Claude', 'Gemini'],
    author: { name: 'LPK Visual Lab', role: 'Photography' },
    keywords: ['photography', 'lighting', 'shot list', 'portrait', 'pre-production'],
    cardSize: 'wide',
    rotationDeg: -1.7,
    verticalOffsetPx: -20,
    depthFactor: 1.04,
    promptText: `Act as a Director of Photography and Editorial Photographer helping me plan a real camera shoot.

SHOOT CONCEPT: [Portrait / Product / Architecture / Street documentary]
LOCATION & TIME OF DAY: [Studio / Outdoor golden hour / Night neon-free street]
GEAR AVAILABLE: [Camera body, lenses, lights or natural light only]

CREATE MY SHOOT SHEET:
1. LIGHTING SETUP DIAGRAM (text layout showing subject, key source, negative fill, bounce, and camera angle)
2. RECOMMENDED EXPOSURE & FOCAL LENGTH STARTING POINTS
3. 8-FRAME MUST-GET SHOT LIST (varying wide, medium, tight detail, and negative-space frames for typography)
4. COLOR GRADING RECIPE (shadow tint, highlight rolloff, grain, and contrast curve notes).`,
    exampleOutput: `LIGHTING RECIPE: Place subject 1.5m from tall north-facing window; place black foam core on shadow side for crisp 4:1 negative fill contrast. Shoot 50mm at f/2.2.`,
    referenceMedia: [
      {
        id: 'ref-pho-01',
        type: 'image',
        title: 'Window Shadow & Matte Surface Study',
        caption: 'Hard directional window light paired with deep negative fill for sculptural contrast.',
        url: EDITORIAL_IMAGES.creatorStudio,
      },
    ],
  },
  {
    id: 'pr-pho-02',
    slug: 'lightroom-film-grade-translator',
    title: 'Lightroom & Film Grade Translator',
    shortDescription:
      'Translate any visual mood or classic film stock aesthetic into concrete tone-curve, HSL, and color-grading slider settings.',
    categoryId: 'cat-photography',
    visualStyle: 'typographic-poster',
    posterMotif: 'monolith-bars',
    featured: false,
    isSpecial: false,
    recommendedTools: ['ChatGPT', 'Claude'],
    author: { name: 'LPK Visual Lab', role: 'Color Grading' },
    keywords: ['color grading', 'lightroom', 'film look', 'editing', 'presets'],
    cardSize: 'square',
    rotationDeg: 2.2,
    verticalOffsetPx: 24,
    depthFactor: 0.95,
    promptText: `Act as a Senior Colorist. Translate the visual reference or film aesthetic below into a repeatable Lightroom / Capture One grading recipe.

TARGET LOOK: [e.g., High-contrast silver gelatin B&W / Muted editorial tungsten / Kodak Portra architectural dusk]

OUTPUT EXACT STARTING ADJUSTMENTS:
1. Tone Curve shape (blacks lift, midtone contrast, highlight rolloff)
2. Color Grading 3-Way Wheels (Shadows hue/sat, Midtones, Highlights)
3. Key HSL shifts (greens, skin tones, blues)
4. Texture, Clarity, Dehaze & Grain balance so images look organic, never over-sharpened.`,
    exampleOutput: `TONE CURVE: Lift black point +4% for matte ink depth, anchor low-mids slightly down for rich charcoal shadows, gently roll highlights at 94%.`,
    referenceMedia: [],
  },

  // 16. Writing & Copywriting
  {
    id: 'pr-wri-01',
    slug: 'editorial-voice-distiller',
    title: 'Editorial Voice Distiller',
    shortDescription:
      'Rewrite stiff, robotic drafts into sharp, rhythmic human prose while stripping every trace of generic AI phrasing.',
    categoryId: 'cat-writing-copywriting',
    visualStyle: 'typographic-poster',
    posterMotif: 'diagonal-slash',
    featured: true,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT'],
    author: { name: 'LPK Editorial Lab', role: 'Copywriting' },
    keywords: ['copywriting', 'editing', 'voice', 'human writing', 'prose'],
    cardSize: 'tall',
    rotationDeg: -1.8,
    verticalOffsetPx: -22,
    depthFactor: 1.03,
    promptText: `Act as a Senior Magazine Line Editor. Edit my draft below so it reads like a sharp, confident human wrote it — crisp rhythm, concrete nouns, zero corporate filler or AI clichés.

BANNED WORDS & TICS: "delve", "tapestry", "unlock", "game-changer", "realm", "elevate", "in today's fast-paced world", unnecessary triple-adjective lists.

MY DRAFT:
[Paste your draft here]

DELIVER:
1. THE CLEAN REWRITE (preserving my core ideas while tightening word count by ~25%)
2. ALTERNATE OPENING (1 punchier lead sentence)
3. EDITOR'S MARGIN NOTES (3 brief lessons explaining what patterns were cut and why the rhythm improved).`,
    exampleOutput: `BEFORE: "In today's rapidly evolving digital landscape, our innovative platform unlocks creative synergy."
AFTER: "Stop digging through prompt spreadsheets. Drag, preview, and launch studio-tested workflows in two clicks."`,
    referenceMedia: [],
  },
  {
    id: 'pr-wri-02',
    slug: 'manifesto-and-about-page-writer',
    title: 'Manifesto & About Page Writer',
    shortDescription:
      'Write a memorable brand manifesto and About narrative built on conviction, taste, and clear purpose instead of hollow buzzwords.',
    categoryId: 'cat-writing-copywriting',
    visualStyle: 'typographic-poster',
    posterMotif: 'stepped-frame',
    featured: false,
    isSpecial: false,
    recommendedTools: ['Claude', 'ChatGPT'],
    author: { name: 'LPK Editorial Lab', role: 'Brand Narrative' },
    keywords: ['manifesto', 'about page', 'storytelling', 'brand copy', 'writing'],
    cardSize: 'wide',
    rotationDeg: 2.0,
    verticalOffsetPx: 20,
    depthFactor: 0.96,
    promptText: `Act as a Brand Manifesto Writer. Craft an unforgettable About page narrative that makes visitors immediately feel what this project stands for.

PROJECT / COLLECTIVE: [Name & what you build]
WHO IT IS FOR: [Your people]
WHAT FRUSTRATES YOU ABOUT THE STATUS QUO: [Be honest]
CORE BELIEF: [1 sentence]

DELIVER:
1. ONE-LINE OPENING STATEMENT (poster-worthy, <= 14 words)
2. 3-PARAGRAPH EDITORIAL STORY (Tension -> Craft -> Community)
3. 5 SHORT MANIFESTO PRINCIPLES (crisp, rhythmic, quotable)
4. CLOSING INVITATION (warm, confident, zero hard-sell pressure).`,
    exampleOutput: `OPENING STATEMENT: "Technology shouldn't feel locked behind jargon — let people know, let people build."`,
    referenceMedia: [],
  },
];

export const ALL_PROMPTS: Prompt[] = [...LPK_SPECIAL_PROMPTS, ...CATEGORY_PROMPTS];

export const ALL_AI_TOOLS: AITool[] = [
  'ChatGPT',
  'Claude',
  'Gemini',
  'Midjourney',
  'Runway',
  'Perplexity',
  'Cursor',
  'Make / Zapier',
];

export const PROMPT_BY_SLUG: Record<string, Prompt> = Object.fromEntries(
  ALL_PROMPTS.map((p) => [p.slug, p])
);

export function getPromptsForCategory(categoryId: string): Prompt[] {
  if (categoryId === 'cat-lpk-special') {
    return ALL_PROMPTS.filter((p) => p.isSpecial);
  }
  return ALL_PROMPTS.filter((p) => p.categoryId === categoryId);
}

export function getPromptCountForCategory(categoryId: string): number {
  return getPromptsForCategory(categoryId).length;
}

export function getRelatedPrompts(prompt: Prompt, limit = 3): Prompt[] {
  const sameCategory = ALL_PROMPTS.filter(
    (p) => p.id !== prompt.id && p.categoryId === prompt.categoryId
  );
  const overlappingKeywords = ALL_PROMPTS.filter(
    (p) =>
      p.id !== prompt.id &&
      p.categoryId !== prompt.categoryId &&
      p.keywords.some((k) => prompt.keywords.includes(k))
  );
  const fallbackSpecial = ALL_PROMPTS.filter(
    (p) => p.id !== prompt.id && p.isSpecial
  );

  const merged: Prompt[] = [];
  for (const candidate of [...sameCategory, ...overlappingKeywords, ...fallbackSpecial]) {
    if (!merged.some((m) => m.id === candidate.id)) {
      merged.push(candidate);
    }
    if (merged.length >= limit) break;
  }
  return merged;
}
