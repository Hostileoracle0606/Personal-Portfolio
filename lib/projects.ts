import { Project } from './types/project'

const synapseGallery = [
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/528/999/datas/gallery.jpg', caption: 'Add seed source' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/528/773/datas/gallery.jpg', caption: 'Describe topic or paste text' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/528/781/datas/gallery.jpg', caption: 'Discovery and knowledge base expansion' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/528/946/datas/gallery.jpg', caption: 'Analyzing to create links' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/528/957/datas/gallery.jpg', caption: 'Graph view' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/529/029/datas/gallery.jpg', caption: 'Ask questions' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/529/022/datas/gallery.jpg', caption: 'Explore sources with summaries' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/528/785/datas/gallery.jpg', caption: 'Add custom sources' },
]

const grafsGallery = [
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/179/797/datas/gallery.jpg' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/179/802/datas/gallery.jpg' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/179/799/datas/gallery.jpg' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/183/627/datas/gallery.jpg' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/183/626/datas/gallery.jpg' },
  { src: 'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/183/628/datas/gallery.jpg' },
]

const ampGallery = [
  {
    src: 'https://raw.githubusercontent.com/Hostileoracle0606/AudioVis/main/docs/demo.gif',
    caption: 'AMP running — Spotify metadata, FFT spectrum, Braille scope, beat pads',
  },
  {
    src: '/projects/amp/console.png',
    caption: 'Lose Yourself · Eminem · 136bpm — quadrant-block album art, time-synced lyrics, 16-band spectrum',
  },
]

export const projects: Project[] = [
  {
    slug: 'lumen',
    title: 'Lumen',
    subtitle: 'Voice journal knowledge graph',
    description:
      "A voice that thinks with you, and a mind palace that assembles itself as you talk. Lumen listens, asks one warm clarifying question, and quietly extracts the entities of your thinking (people, places, projects, emotions, concepts) into a living graph.",
    status: 'SHIPPED',
    tags: ['react', 'tanstack', 'gemini', 'supabase', 'cloudflare', 'voice'],
    year: '2026',
    role: 'Solo build',
    redactedLines: [
      'Sub 600ms voice loop via Gemini Live.',
      'BYOK: Gemini key lives only in localStorage.',
    ],
    featuredImage: 'https://img.youtube.com/vi/SnFJbT8ITbo/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/SnFJbT8ITbo',
    metrics: [
      { label: 'SPEED', value: '<600 MS' },
      { label: 'INPUT', value: 'VOICE' },
      { label: 'PLATFORM', value: 'WEB · iOS SOON' },
      { label: 'OUTPUT', value: 'OBSIDIAN VAULT' },
    ],
    story: {
      inspiration:
        "The best thinking happens out loud, and almost none of it survives the moment. Lumen is a voice that thinks with you, and a mind palace that assembles itself as you talk.",
      whatItDoes:
        "Press the mic and start talking. Lumen listens, asks one warm clarifying question, and extracts the entities of your thinking (people, places, projects, emotions, concepts) into a living graph. Months later, half formed thoughts resurface beside new ones.",
      howBuilt:
        "Frontend in TanStack Start (React 19, Vite, Tailwind 4) with an interactive force graph. Voice and AI use Gemini Live for real time bidirectional speech and Gemini 2.5 flash for low latency entity extraction, governed by a custom Dialogue Policy that enforces tone and brevity. Backend on Supabase and Cloudflare Workers, with a bring your own key architecture so the API key never touches a server.",
      challenges:
        "The hardest part wasn't the model, it was making the conversation feel like one. Staying under a ~600ms voice latency ceiling meant running two pipelines in parallel: Gemini Live for the voice loop, and Gemini 2.5-flash extracting silently from cumulative sentence fragments (3 to 5 calls per turn at ~500ms each), with each new sentence firing an AbortController that cancels the prior call. The tonal problem was harder. Prompting alone produces an interrogator, so I treated dialogue as a specification: a 372 line Dialogue Policy where the LLM owns content, tone, and forbidden filler ('got it,' 'I see'), and a client state machine owns timing, mic preemption, a 30 item rolling cap on past questions, and a FOCUS_BATCH_SIZE=5 ceiling on entities under active probing. The AI wasn't the engineering challenge. Making it feel human was.",
      accomplishments:
        "Lumen behaves like a presence rather than a chatbot: listening without filler, asking grounded questions, and surfacing what you said three months ago when it becomes relevant today. Voice agent, graph engine, dialogue policy, deployment, and design system: all built solo.",
      learned:
        "Voice agents are a coordination problem before a model problem. The bottleneck is the choreography between server side VAD, client endpointing, streaming transcripts, parallel extraction, and request cancellation; most of the perceived intelligence of a voice product is actually latency, hiding. Behavioral specs deserve to be treated as code: a specification with numbered rules and split enforcement between LLM and client is testable in ways a system prompt isn't, and the underlying model could be swapped without changing how Lumen feels because the policy is the product. Cancellation matters more than throughput, too. Voice flips the default fire and forget instinct into 'latest sentence wins,' so the extraction pipeline runs on AbortControllers rather than naive async/await. Trust in voice AI lives in the small absences: no 'I see,' no premature summary. The unglamorous parts (endpointing, debounce timing, per node graph damping, local time day boundaries on the Obsidian export) are never visible and never forgiven if missing.",
      next:
        "Live now on the web. iOS, a built in palace viewer, and MCP support are next in the queue.",
    },
    links: {
      demo: 'https://lumen.trigo.workers.dev',
    },
  },
  {
    slug: 'amp',
    title: 'AMP',
    subtitle: 'Terminal music visualiser',
    description:
      'A Spotify-connected music console rendered entirely in your shell. Quadrant-block album art, Braille Lissajous scope, 16-band cava-style spectrum, BPM-synced beat pads, time-synced lyrics — at 30 fps using only ANSI. No GPU. No Electron. Just glyphs.',
    status: 'SHIPPED',
    tags: ['typescript', 'node', 'ansi', 'fft', 'dsp', 'spotify', 'terminal'],
    year: '2026',
    role: 'Solo build',
    redactedLines: [
      'Hand-rolled Cooley–Tukey FFT, no DSP library.',
      'Sub-pixel ANSI: quadrant blocks for art, Braille for the scope.',
    ],
    featuredImage: 'https://raw.githubusercontent.com/Hostileoracle0606/AudioVis/main/docs/demo.gif',
    gallery: ampGallery,
    metrics: [
      { label: 'SPEED', value: '30 FPS' },
      { label: 'INPUT', value: 'SPOTIFY + AUDIO' },
      { label: 'PLATFORM', value: 'MAC · LIN · WIN' },
      { label: 'OUTPUT', value: 'REACTIVE VIS · KINETIC LYRICS' },
    ],
    story: {
      inspiration:
        'The Spotify desktop app shows a thin sliver of waveform at the bottom of Now Playing and that is it. Music feels like motion, but the listening surface gives you almost nothing — no spectrum, no phase, no texture. Meanwhile the terminal sits idle while I work. AMP turns the terminal itself into the listening surface, compressing album art, lyrics, FFT, and beat into a single ANSI canvas, so the music has somewhere to live while you work.',
      whatItDoes:
        'Press one key and the terminal becomes a music console. AMP pulls track metadata, album art, and playback control from Spotify, captures system audio locally through a loopback device, runs a 2048-point FFT on it, and renders everything (quadrant-block album art, a Braille Lissajous scope, a 16-band cava-style spectrum, BPM-synced beat pads, and time-synced karaoke) at 30 fps using only ANSI escape sequences. No GPU, no Electron, no browser. Just glyphs.',
      howBuilt:
        'Node.js + TypeScript, ESM. The architecture splits cleanly into a control plane and a signal plane. Spotify Web API drives metadata, playback state, and album art on a 1 Hz poll. Local system audio comes from spawned subprocesses (parecord on Linux, ffmpeg WASAPI on Windows, ffmpeg + BlackHole on macOS), chosen specifically to avoid native Node modules. The DSP path runs a hand-rolled Cooley–Tukey FFT with no external library, bins it into 16 logarithmic bands with gamma correction and spectral tilt, then feeds a frame-buffer renderer that writes only dirty rows per frame to kill flicker. Album art uses Unicode quadrant glyphs (▘▝▖▗▚▞▙▛▜▟) for 2×2 sub-pixel resolution. The Lissajous scope uses Braille bitmasks (U+2800 to U+28FF) for 2×4 sub-pixels with phosphor decay. Lyrics come from lrclib with a 250 ms look-ahead. Track DNA (bpm, key, lufs, energy, valence) is generated deterministically from track name + artist via djb2 and splitmix32, because Spotify deprecated the audio-features endpoint mid-build.',
      challenges:
        "Three were harder than expected. Audio capture across three OSes without native modules — each platform exposes loopback differently and most Node audio libraries either compile from source or don't exist at all for loopback. Spawning ffmpeg or parecord and parsing raw PCM off stdout was the portable answer, but synchronising subprocess lifecycle with Node's stream backpressure took several rewrites. Terminal flicker — a naïve clear-and-redraw loop strobes brutally at 30 fps; the fix was a per-cell dirty buffer that emits cursor-positioned writes only for changed cells, never a full clear. Spotify deprecating the audio-features endpoint a few weeks in, which was the entire data source behind Track DNA. Rather than cut the feature, I derived deterministic stand-ins from a hash of track name + artist. Same track always gets the same fingerprint; different tracks feel different. Imperfect, but visually it is the right behaviour.",
      accomplishments:
        'A 30 fps audio visualiser that runs in 108×28 of plain terminal, with no native dependencies, no GPU, and no Electron — just spawned subprocesses, a hand-rolled FFT, and ANSI escape codes. The dirty-row renderer holds frame rate steady on modest hardware. Sub-pixel Unicode rendering (quadrant blocks for art, Braille for the scope) gets a visual density most CLI tools do not attempt. 132 tests pass with zero network calls, and the renderer exposes a debugLines() hook so frames can be snapshot-asserted offline. A first-run setup flow walks the user through creating their own Spotify Developer app and stores tokens locally, so the project does not depend on a shared backend or hosted credentials.',
      learned:
        'Constraints make better products. Choosing the terminal as the rendering target forced a sub-pixel Unicode aesthetic that turned out to be the most distinctive thing about the app. Choosing no native modules forced a subprocess architecture that turned out to be cleanly portable. The "limitations" became the look. I also learned that anything touching a third-party API needs a graceful degradation path the moment that API changes — Spotify removing audio-features would have killed Track DNA without the deterministic fallback. Build for the API you have, design for the API getting taken away.',
      next:
        'Two directions. Locally, a presets system so layout, palette, and active widgets become user-editable themes — wavefield mode, minimal mode, stage mode. Outward, a small plugin contract so external surfaces (MIDI controllers, OBS scenes, Discord status, smart-light bridges) can subscribe to the same beat, spectrum, and Track-DNA stream the renderer already computes. The DSP and beat-detection pipeline is the core asset. Right now only the terminal sees it. Letting other surfaces subscribe is the natural next step.',
    },
    links: {
      github: 'https://github.com/Hostileoracle0606/AudioVis/tree/main',
      linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7452454393192452097/',
    },
  },
  {
    slug: 'wesify',
    title: 'Wesify',
    subtitle: 'Wes Anderson photo classifier',
    description:
      "See if your photos are accidentally Wes Anderson. Wesify classifies images into three classes (WES_ANDERSON, NOT_WES_ANDERSON, OTHER) using a custom MobileNetV2 transfer learning pipeline, deployed identically to the web (TensorFlow.js) and iOS (TensorFlow Lite). Inference runs entirely on the client: no backend, no cost per call.",
    status: 'SHIPPED',
    tags: ['tensorflow', 'mobilenetv2', 'react', 'swiftui', 'tfjs', 'tflite'],
    year: '2026',
    role: 'Solo build',
    redactedLines: [
      'MobileNetV2 transfer learning, two phase fine tune.',
      'Same model on web and iOS. Zero backend cost.',
    ],
    featuredImage: '/projects/wesify/hero_new.png',
    metrics: [
      { label: 'SPEED', value: 'ON-DEVICE' },
      { label: 'INPUT', value: 'PHOTO' },
      { label: 'PLATFORM', value: 'WEB + IOS' },
      { label: 'OUTPUT', value: '3-CLASS VERDICT' },
    ],
    story: {
      inspiration:
        "Wes Anderson has a recognizable visual grammar (symmetry, pastel palettes, frontal framing) that occasionally appears by accident in everyday photos. Wesify is a classifier that tells you whether you've actually pulled it off, and one that refuses to rubber stamp anything saturated and pink.",
      whatItDoes:
        "Upload a photo. Wesify runs it through a custom MobileNetV2 classifier with a 95% confidence gate and returns one of three labels: WES_ANDERSON, NOT_WES_ANDERSON, or OTHER. Inference runs entirely in the browser on web and on device on iOS, so no image ever leaves your machine.",
      howBuilt:
        "Three layers: dataset, model, deploy. The dataset came from a five API scraper (SerpApi, Bing, Apify Pinterest, Pexels, with a Pinterest fallback) with retry logic, content type validation, and per class keyword strategies, targeting ~200 images each across three classes. The model is a MobileNetV2 backbone pretrained on ImageNet, with Phase 1 training the classifier head at lr=1e-3 and Phase 2 unfreezing the last 30 layers for fine tuning at lr=1e-4 once a custom AccuracyThresholdCallback hits 90% validation accuracy. The trained .h5 converts to TensorFlow.js (~2 MB) for the React web app and TensorFlow Lite for the SwiftUI iOS app, both running an identical 224×224 input, three labels, and 95% confidence gate, fully client side.",
      challenges:
        "Most of the work was data, not modeling. The first scrape pulled 30 images before SerpApi cut me off, which is why the scraper now falls through five providers with retry logic and content validation. Early checkpoints predicted WES_ANDERSON on anything pink, so harder negatives (saturated street photography, abstract art) joined the OTHER class until the model stopped rubber stamping color. Porting to iOS exposed how little TFLite tolerates tensor shape drift compared to TF.js, forcing explicit shape and dtype logging in ModelManager.swift to reverse engineer the expected layout. And the 95% confidence gate started at 80%; watching real outputs in production raised it, because reliability on a validation split is not the same as reliability in the wild.",
      accomplishments:
        "All three layers shipped: live web app on a custom domain, working iOS build, and a custom training pipeline I wrote myself after outgrowing Teachable Machine. The 95% confidence gate is one line of code, but it's the line that made the product feel honest. The five API scraper fallback chain is overengineered for a hobby project, and that's exactly what kept the dataset from being held hostage by any single provider's rate limit.",
      learned:
        "Most ML problems are dataset problems. I spent roughly three times more time on data than on training, and that ratio stopped surprising me halfway through. Transfer learning forced me to actually understand why you freeze the base, why you unfreeze later, and why the second stage learning rate has to be smaller. And client side inference changes the deployment economics: a 2 MB model means no servers, no scaling, no per inference cost, which is an architectural choice and not a hack.",
      next:
        "Per attribute scoring (symmetry, palette, frontality) so the output reads as a critique rather than a verdict. A bigger curated dataset around 2k examples to graduate past MobileNetV2. CoreML on iOS to unlock Neural Engine acceleration. And confidence calibration via temperature scaling, since raw softmax outputs are notoriously over confident.",
    },
    links: {
      github: 'https://github.com/Hostileoracle0606/WESIFY',
      demo: 'https://wesify.netlify.app',
    },
  },
  {
    slug: 'synapse',
    title: 'Synapse',
    subtitle: 'AI research notebook',
    description:
      'Turn one useful link into a full picture. Synapse takes a seed URL or text, discovers related sources, crawls + summarizes them, and renders an interactive D3 knowledge graph with source-grounded chat.',
    status: 'SHIPPED',
    tags: ['react', 'fastapi', 'gemini', 'pgvector', 'd3', 'celery', 'redis'],
    year: '2026',
    event: 'DDC × Ignition Hacks',
    role: 'Solo build',
    redactedLines: [
      'Async pipeline: Celery + Redis stages.',
      'Source-grounded RAG with Supabase + pgvector.',
    ],
    featuredImage: synapseGallery[4].src,
    videoUrl: 'https://youtu.be/F46bvA7UCR4',
    gallery: synapseGallery,
    metrics: [
      { label: 'SPEED', value: '<60 SEC' },
      { label: 'INPUT', value: 'URL → ~12 SOURCES' },
      { label: 'PLATFORM', value: 'WEB' },
      { label: 'OUTPUT', value: 'QUERYABLE KB' },
    ],
    story: {
      inspiration:
        "Most AI research assistants flatten the work into a chat thread: ask, answer, lose the trail. Real research looks like a network of papers cross-referencing each other, lectures explaining the papers, blog posts critiquing both. Synapse makes the graph of how ideas connect the primary surface, with chat as a way to navigate it rather than the other way around.",
      whatItDoes:
        "Paste a URL. Synapse reads the seed with the right parser for its type (trafilatura for HTML, Gemini for PDFs, YouTube captions API for video), discovers ~12 related sources via three parallel grounded Gemini calls, and crawls and summarizes them in parallel under a 40 second global deadline. The result is a knowledge graph in under a minute, with edges weighted by keyword overlap on titles and summaries. Chat with the corpus and answers cite [Source N] references that light up the corresponding nodes as halos on the graph.",
      howBuilt:
        "Frontend in React 19, Vite, and Tailwind 4. The graph renders as SVG with d3-force for layout, and citation pills are custom react-markdown components. Backend is FastAPI on Python 3.13: the notebook pipeline runs on asyncio.gather, asyncio.wait with timeouts, and bounded semaphores, with no separate worker process; a single asyncio.create_task spawns the pipeline as a background task while the HTTP response returns immediately. Gemini 2.5 Flash does four distinct jobs: three parallel grounded discovery calls; native PDF parsing via inline_data; ingest via Gemini tools (url_context + google_search) for sites that block direct fetches; and long-context chat with the full corpus packed into the prompt. Hosting is split: Cloudflare Workers for the static frontend, Fly.io for the backend in an auto-stop microVM.",
      challenges:
        "The frozen citations bug ran for weeks. Highlights on the graph stuck to whatever the first chat question returned, and subsequent questions seemingly didn't update. The root cause was a regex matching only the simplest bracket form [Source 1], while Gemini actually emits [Source 1, 2, 3] or [Source 1, Source 3]; a silent fallback then attributed every unparsed citation to the first three sources, which looked identical between questions. Two interlocking bugs that masked each other. The fix was a permissive bracket-aware parser plus deleting the misleading fallback. YouTube was the next constraint: Gemini's video API takes 30 to 90 seconds per lecture-length video, well past the 40 second deadline, and the SDK's VideoMetadata.end_offset is in the type hints but not actually supported by the API. I pivoted to youtube-transcript-api as the primary path (~1 second), with slow Gemini as the fallback for videos without captions. Architectural pivots also accreted dead code: the RAG to long-context move and the Celery to plain asyncio move left hundreds of lines of unused chunk stores, embedding pipelines, and worker scaffolding behind. A late cleanup pass removed ~600 net lines.",
      accomplishments:
        "Sub 60 second pipeline for discovery, parallel crawl, summarize, and graph across ~10 sources. True multi-modal corpus: a single notebook mixes arXiv PDFs, YouTube lectures, news articles, Reddit threads, and Twitter posts, each routed to the right ingest path. Chat citations literally light up the cited graph nodes, so the graph is the navigation surface rather than decoration. A late cleanup pass removed ~600 net lines of vestigial code; the codebase is smaller now than two weeks before launch despite shipping more features. Live on free tiers at $0 a month, frontend at the edge globally, backend cold starts in 5 to 10 seconds.",
      learned:
        "Long-context grounding can replace RAG for small corpora, and the grounding is stronger because the model sees full articles instead of retrieved chunks; RAG's complexity is justified when the corpus doesn't fit in context, and ours always does. Per-platform deployment assumptions matter more than expected: Cloudflare Workers' edge model fundamentally conflicts with 60 second async pipelines, while Fly.io's auto-sleep microVM model fits perfectly. There is no universally best cloud, only one that matches the workload. Also: don't trust SDK type hints alone (the VideoMetadata.end_offset case is the lesson), and vestigial code from architectural pivots accretes faster than you think; periodic cleanup passes catch it before the codebase gets scary.",
      next:
        "Multi-notebook UX backed by Supabase so notebooks persist across sessions. Audio sources (podcasts, lectures) via Gemini's native audio understanding, same pattern as the PDF path. Source caching keyed on SHA256 of normalized text, since repeat sources across related topics would have a high hit rate. Chunk-level citation precision so answers underline specific quoted sentences instead of citing whole sources. And export: PNG of the graph, markdown of the chat with inline citations, and a bundled JSON of the whole notebook for sharing.",
    },
    links: {
      github: 'https://github.com/Hostileoracle0606/Synapse',
      devpost: 'https://devpost.com/software/synapse-nsd6wu',
      demo: 'https://synapse.trigo.workers.dev',
    },
  },
  {
    slug: 'grafs',
    title: 'GraFS',
    subtitle: 'Semantic file system',
    description:
      "You never have to hunt through your files again. GraFS turns your file system into an interactive 3D knowledge graph where documents connect semantically, with a chat sidebar that reasons over them and an agent that runs natural language actions like 'email the project lead.'",
    status: 'SHIPPED',
    tags: ['electron', 'react', 'fastapi', 'neo4j', 'gemini', 'graphrag'],
    year: '2026',
    event: 'McHacks 13',
    role: 'Solo build',
    redactedLines: [
      '3D force graph over thousands of files.',
      'Agent executes file actions from plain English.',
    ],
    featuredImage: 'https://img.youtube.com/vi/p3228_0URhs/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/p3228_0URhs',
    gallery: grafsGallery,
    metrics: [
      { label: 'SPEED', value: '<1 SEC' },
      { label: 'INPUT', value: 'LOCAL FILES' },
      { label: 'PLATFORM', value: 'DESKTOP' },
      { label: 'OUTPUT', value: 'SEMANTIC FS' },
    ],
    story: {
      inspiration:
        "Folder hierarchies don't reflect how documents actually relate. The same email shows up in the wrong project, the right reference sits two folders away from where you'd ever look, and search returns matches without context. GraFS rebuilds the file system around meaning rather than nesting.",
      whatItDoes:
        "GraFS turns your local files into an interactive 3D knowledge graph where documents connect semantically. A persistent chat sidebar runs context aware RAG over the graph, and an agent takes natural language commands like 'email the project lead,' identifying the right contact across documents and executing the action.",
      howBuilt:
        "Frontend in Electron + React (Vite) with TailwindCSS and react-force-graph for the 3D visualization. Backend in FastAPI with Neo4j as the graph database, holding both structural relationships and vector embeddings. Google Gemini 2.0 Flash powers embeddings, reasoning snippets, and the agent layer; LlamaIndex handles document chunking.",
      challenges:
        "Bridging vector similarity search with graph traversal needed careful query tuning to keep the two retrieval modes from undercutting each other. Rendering thousands of nodes in a 3D force graph required layout optimization and an Ambient Mode for idle scenes. The agent layer, turning 'email X' into a real action, needed tight system instructions and tool schemas before it stopped hallucinating contacts.",
      accomplishments:
        "One shot agent actions that correctly resolve context across documents, sub second semantic search with inline reasoning explanations, and a polished 3D interface that stays legible at consumer file counts. Built solo at McHacks 13.",
      learned:
        "GraphRAG outperforms vanilla RAG when queries depend on relationships rather than raw similarity. Combining a visual graph with a chat surface is a stronger interaction model than either alone, because the graph gives users a place to point at what they mean.",
      next:
        "Local LLM support so the graph never leaves the machine, and deeper OS integration so file manipulation runs through the graph interface itself rather than as a sidecar.",
    },
    links: {
      github: 'https://github.com/Hostileoracle0606/GraphFS',
      devpost: 'https://devpost.com/software/grafs',
    },
  },

]
