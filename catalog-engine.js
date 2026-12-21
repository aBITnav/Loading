/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Loading Studio — 1,040-Item Catalog Engine (104 Archetypes x 10 Skins)
   Maps across 10 Real-World Use Cases including AI & Agentic UI
   Pure ES6, Zero Dependencies, Browser & JavaScriptCore compatible
   ========================================================================== */

const LOADER_SKINS = [
  {
    id: 'material3',
    className: 'skin-material3',
    label: 'Material 3 Tonal',
    shortLabel: 'Material 3',
    prefix: 'Material Tonal',
    icon: '◈',
    description: 'Expressive tonal surface container with soft elevation and MD3 status chip.',
    tags: ['material3', 'md3', 'tonal', 'google', 'elevation']
  },
  {
    id: 'glass',
    className: 'skin-glass',
    label: 'Frosted Glass',
    shortLabel: 'Glass',
    prefix: 'Frosted Glass',
    icon: '◇',
    description: 'Translucent glassmorphic prism with diagonal specular highlight and frosted pill.',
    tags: ['glass', 'glassmorphism', 'frosted', 'blur', 'translucent']
  },
  {
    id: 'neumorph',
    className: 'skin-neumorph',
    label: 'Soft Neumorph',
    shortLabel: 'Neumorph',
    prefix: 'Soft Neumorph',
    icon: '◉',
    description: 'Tactile dual-shadow recessed bay with extruded soft-UI status capsule.',
    tags: ['neumorph', 'neumorphism', 'soft-ui', 'embossed', 'tactile']
  },
  {
    id: 'brutalist',
    className: 'skin-brutalist',
    label: 'Neo-Brutalist',
    shortLabel: 'Brutalist',
    prefix: 'Brutalist',
    icon: '■',
    description: 'High-contrast dotted frame with crisp thick borders and hard offset drop shadow.',
    tags: ['brutalist', 'neo-brutalist', 'bold', 'high-contrast', 'retro']
  },
  {
    id: 'cyber',
    className: 'skin-cyber',
    label: 'Cyber Neon',
    shortLabel: 'Cyber',
    prefix: 'Cyber Neon',
    icon: '⌘',
    description: 'Illuminated HUD grid with chamfered corner brackets and neon bloom aura.',
    tags: ['cyber', 'cyberpunk', 'neon', 'hud', 'glow', 'sci-fi']
  },
  {
    id: 'minimal',
    className: 'skin-minimal',
    label: 'Swiss Minimal',
    shortLabel: 'Minimal',
    prefix: 'Swiss Minimal',
    icon: '○',
    description: 'Precision low-noise frame with hairline borders and understated typographic rhythm.',
    tags: ['minimal', 'swiss', 'clean', 'hairline', 'modern']
  },
  {
    id: 'clay',
    className: 'skin-clay',
    label: '3D Claymorph',
    shortLabel: 'Clay',
    prefix: 'Clay 3D',
    icon: '●',
    description: 'Plump pillowy claymorphic stage with dual inner-bevel lighting and candy badge.',
    tags: ['clay', 'claymorphism', '3d', 'playful', 'soft']
  },
  {
    id: 'terminal',
    className: 'skin-terminal',
    label: 'Retro Terminal',
    shortLabel: 'Terminal',
    prefix: 'CRT Terminal',
    icon: '>_',
    description: 'Phosphor green CRT scanline chamber with blinking command-line cursor prompt.',
    tags: ['terminal', 'cli', 'crt', 'phosphor', 'hacker', 'retro']
  },
  {
    id: 'aurora',
    className: 'skin-aurora',
    label: 'Aurora Mesh',
    shortLabel: 'Aurora',
    prefix: 'Aurora Mesh',
    icon: '✦',
    description: 'Iridescent multi-stop ambient mesh backdrop with luminous halo glow.',
    tags: ['aurora', 'mesh', 'gradient', 'ambient', 'luminous']
  },
  {
    id: 'editorial',
    className: 'skin-editorial',
    label: 'Editorial Serif',
    shortLabel: 'Editorial',
    prefix: 'Editorial',
    icon: '¶',
    description: 'Archival warm print frame with double hairline rules and italic serif caption.',
    tags: ['editorial', 'serif', 'print', 'luxury', 'magazine']
  }
];

const LOADER_USE_CASES = [
  {
    id: 'AI & Agentic',
    label: 'AI & Agentic',
    icon: '🤖',
    shortTag: 'AI Agent',
    tags: ['ai', 'agent', 'agentic', 'llm', 'mcp', 'rag', 'streaming', 'tokens', 'subagents'],
    captions: [
      'Streaming tokens...',
      'Orchestrating 4 subagents...',
      'Calling MCP tool...',
      'Verifying RAG citations...',
      'Synthesizing diff...',
      'Reasoning through plan...',
      'Evaluating tool output...',
      'Indexing vector chunks...',
      'Routing multimodal context...',
      'Compacting memory trace...',
      'Running autonomous checks...',
      'Streaming structured JSON...'
    ]
  },
  {
    id: 'SaaS & Cloud',
    label: 'SaaS & Cloud',
    icon: '☁️',
    shortTag: 'SaaS',
    tags: ['saas', 'cloud', 'workspace', 'deploy', 'edge', 'sync'],
    captions: [
      'Provisioning edge cluster...',
      'Syncing workspace state...',
      'Deploying zero-downtime release...',
      'Hydrating tenant cache...',
      'Connecting regional replica...',
      'Validating webhook payload...',
      'Warming serverless worker...',
      'Replicating multi-region state...',
      'Applying workspace permissions...',
      'Loading organization settings...',
      'Refreshing API credentials...',
      'Preparing cloud snapshot...'
    ]
  },
  {
    id: 'Fintech & Banking',
    label: 'Fintech & Banking',
    icon: '💳',
    shortTag: 'Fintech',
    tags: ['fintech', 'banking', 'payment', 'checkout', 'ledger', 'crypto', 'finance'],
    captions: [
      'Verifying 3DS2 settlement...',
      'Reconciling ledger entries...',
      'Computing real-time FX rate...',
      'Authorizing instant transfer...',
      'Encrypting vault handshake...',
      'Auditing compliance rules...',
      'Confirming ACH clearing...',
      'Updating portfolio valuation...',
      'Checking fraud risk score...',
      'Settling card authorization...',
      'Fetching market orderbook...',
      'Generating tax statement...'
    ]
  },
  {
    id: 'Developer & IDE',
    label: 'Developer & IDE',
    icon: '⌘',
    shortTag: 'DevTools',
    tags: ['developer', 'ide', 'code', 'build', 'compile', 'ci', 'git', 'tests'],
    captions: [
      'Compiling TypeScript AST...',
      'Running 128 unit tests...',
      'Resolving dependency graph...',
      'Attaching remote debugger...',
      'Indexing workspace symbols...',
      'Building container image...',
      'Linting staged changes...',
      'Fetching Git commit history...',
      'Analyzing bundle tree-shake...',
      'Hot-reloading dev module...',
      'Executing schema migration...',
      'Checking CI pipeline gates...'
    ]
  },
  {
    id: 'E-Commerce',
    label: 'E-Commerce',
    icon: '🛍️',
    shortTag: 'Commerce',
    tags: ['ecommerce', 'shop', 'cart', 'checkout', 'store', 'retail', 'shipping'],
    captions: [
      'Locking inventory reservation...',
      'Calculating express shipping...',
      'Applying promo validation...',
      'Confirming checkout order...',
      'Loading tailored storefront...',
      'Checking warehouse stock...',
      'Estimating delivery window...',
      'Preparing digital receipt...',
      'Syncing shopping bag items...',
      'Verifying gift card balance...',
      'Curating similar styles...',
      'Updating live cart totals...'
    ]
  },
  {
    id: 'Media & Audio',
    label: 'Media & Audio',
    icon: '🎧',
    shortTag: 'Media',
    tags: ['media', 'audio', 'video', 'stream', 'podcast', 'music', 'waveform'],
    captions: [
      'Buffering lossless FLAC...',
      'Transcoding 4K HDR frames...',
      'Analyzing stem waveforms...',
      'Mastering spatial audio...',
      'Syncing subtitle tracks...',
      'Rendering timeline preview...',
      'Optimizing adaptive bitrate...',
      'Extracting chapter keyframes...',
      'Connecting live broadcast...',
      'Balancing loudness LUFS...',
      'Loading studio soundbank...',
      'Encoding WebM clip...'
    ]
  },
  {
    id: 'Analytics & Data',
    label: 'Analytics & Data',
    icon: '📊',
    shortTag: 'Analytics',
    tags: ['analytics', 'data', 'dashboard', 'bi', 'metrics', 'charts', 'sql'],
    captions: [
      'Aggregating 2.4M events...',
      'Running cohort funnel query...',
      'Refreshing warehouse cubes...',
      'Computing anomaly scores...',
      'Streaming telemetry metrics...',
      'Building retention heatmap...',
      'Compiling executive KPIs...',
      'Querying columnar shards...',
      'Normalizing time-series...',
      'Exporting Parquet dataset...',
      'Calculating attribution lift...',
      'Evaluating forecast intervals...'
    ]
  },
  {
    id: 'Gaming & 3D',
    label: 'Gaming & 3D',
    icon: '🎮',
    shortTag: 'Gaming',
    tags: ['gaming', '3d', 'webgl', 'shaders', 'lobby', 'matchmaking', 'engine'],
    captions: [
      'Compiling GLSL shaders...',
      'Connecting to match lobby...',
      'Streaming PBR lightmaps...',
      'Syncing physics tickrate...',
      'Loading procedural terrain...',
      'Calibrating raytraced GI...',
      'Entering ranked matchmaking...',
      'Decompressing mesh LODs...',
      'Checking anti-cheat token...',
      'Hydrating inventory loadout...',
      'Caching skeletal animations...',
      'Joining squad voice relay...'
    ]
  },
  {
    id: 'Mobile & OS',
    label: 'Mobile & OS',
    icon: '📱',
    shortTag: 'Mobile OS',
    tags: ['mobile', 'ios', 'android', 'os', 'native', 'splash', 'biometric'],
    captions: [
      'Authenticating Face ID...',
      'Restoring encrypted backup...',
      'Optimizing app assets...',
      'Pairing Bluetooth device...',
      'Syncing offline queue...',
      'Checking system update...',
      'Calibrating haptic engine...',
      'Refreshing widget timeline...',
      'Locating nearby AirDrop...',
      'Unlocking secure enclave...',
      'Preloading native screens...',
      'Verifying push token...'
    ]
  },
  {
    id: 'Editorial & Brand',
    label: 'Editorial & Brand',
    icon: '✦',
    shortTag: 'Editorial',
    tags: ['editorial', 'brand', 'portfolio', 'agency', 'magazine', 'luxury', 'story'],
    captions: [
      'Typesetting issue layout...',
      'Preparing lookbook gallery...',
      'Curating featured stories...',
      'Rendering print proofs...',
      'Loading monograph archive...',
      'Staging interactive essay...',
      'Composing campaign showcase...',
      'Fetching exhibition plates...',
      'Opening studio dossier...',
      'Revealing seasonal collection...',
      'Polishing brand motion...',
      'Arranging visual index...'
    ]
  }
];

const SKIN_STAGE_BASE_CSS = [
  '.loader-skin-stage {',
  '  position: relative;',
  '  display: inline-flex;',
  '  flex-direction: column;',
  '  align-items: center;',
  '  justify-content: center;',
  '  gap: 10px;',
  '  min-width: 220px;',
  '  min-height: 148px;',
  '  padding: 18px 16px 14px;',
  '  overflow: hidden;',
  '  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;',
  '}',
  '.loader-skin-stage .skin-loader-wrap {',
  '  position: relative;',
  '  z-index: 2;',
  '  display: grid;',
  '  place-items: center;',
  '  min-height: 68px;',
  '  transform: scale(var(--loader-scale, 1));',
  '}',
  '.loader-skin-stage .skin-caption {',
  '  position: relative;',
  '  z-index: 2;',
  '  font-size: 11px;',
  '  font-weight: 600;',
  '  line-height: 1.2;',
  '  letter-spacing: 0.01em;',
  '}'
].join('\n');

const SKIN_CSS_MAP = {
  material3: [
    '.skin-material3 {',
    '  border-radius: 18px;',
    '  background: radial-gradient(circle at 50% 0%, var(--accent-soft), transparent 68%), linear-gradient(180deg, #192034, #101524);',
    '  border: 1px solid rgba(255, 255, 255, 0.1);',
    '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 4px 14px rgba(0, 0, 0, 0.24);',
    '}',
    '.skin-material3 .skin-caption {',
    '  padding: 4px 11px;',
    '  border-radius: 999px;',
    '  background: var(--accent-soft);',
    '  color: var(--loader-ink);',
    '}'
  ].join('\n'),
  glass: [
    '.skin-glass {',
    '  border-radius: 16px;',
    '  background: linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 48%, var(--accent-soft) 100%);',
    '  border: 1px solid rgba(255, 255, 255, 0.22);',
    '  backdrop-filter: blur(18px) saturate(150%);',
    '  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.28), 0 10px 26px rgba(0, 0, 0, 0.28);',
    '}',
    '.skin-glass .skin-loader-wrap { filter: drop-shadow(0 6px 14px var(--accent-soft)); }',
    '.skin-glass .skin-caption {',
    '  padding: 4px 11px;',
    '  border-radius: 999px;',
    '  background: rgba(255, 255, 255, 0.12);',
    '  border: 1px solid rgba(255, 255, 255, 0.24);',
    '  color: var(--loader-ink);',
    '}'
  ].join('\n'),
  neumorph: [
    '.skin-neumorph {',
    '  border-radius: 20px;',
    '  background: #171d2c;',
    '  box-shadow: inset 6px 6px 14px rgba(6, 9, 16, 0.85), inset -5px -5px 12px rgba(42, 52, 78, 0.42);',
    '}',
    '.skin-neumorph .skin-caption {',
    '  padding: 4px 12px;',
    '  border-radius: 10px;',
    '  background: #171d2c;',
    '  color: var(--loader-ink);',
    '  box-shadow: 3px 3px 7px rgba(6, 9, 16, 0.78), -2px -2px 6px rgba(42, 52, 78, 0.42);',
    '}'
  ].join('\n'),
  brutalist: [
    '.skin-brutalist {',
    '  border-radius: 2px;',
    '  background-color: #161822;',
    '  background-image: radial-gradient(rgba(255, 255, 255, 0.16) 1.25px, transparent 1.25px);',
    '  background-size: 12px 12px;',
    '  border: 2.5px solid #f8fafc;',
    '  box-shadow: 4px 4px 0 var(--accent);',
    '}',
    '.skin-brutalist .skin-caption {',
    '  padding: 3px 9px;',
    '  background: var(--accent);',
    '  color: #ffffff;',
    '  border: 2px solid #f8fafc;',
    '  box-shadow: 2px 2px 0 #f8fafc;',
    '  font-family: ui-monospace, monospace;',
    '  text-transform: uppercase;',
    '}'
  ].join('\n'),
  cyber: [
    '.skin-cyber {',
    '  border-radius: 6px;',
    '  background-color: #060914;',
    '  background-image: linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);',
    '  background-size: 16px 16px;',
    '  border: 1px solid var(--accent);',
    '  box-shadow: inset 0 0 22px var(--accent-soft), 0 0 14px var(--accent-soft);',
    '}',
    '.skin-cyber .skin-loader-wrap { filter: drop-shadow(0 0 8px var(--accent)); }',
    '.skin-cyber .skin-caption {',
    '  padding: 3px 9px;',
    '  border-radius: 3px;',
    '  background: rgba(6, 9, 20, 0.85);',
    '  border: 1px solid var(--accent);',
    '  color: var(--accent);',
    '  font-family: ui-monospace, monospace;',
    '  text-transform: uppercase;',
    '}'
  ].join('\n'),
  minimal: [
    '.skin-minimal {',
    '  border-radius: 8px;',
    '  background: #0e121c;',
    '  border: 1px solid rgba(255, 255, 255, 0.12);',
    '}',
    '.skin-minimal .skin-caption {',
    '  color: #94a3b8;',
    '  letter-spacing: 0.06em;',
    '  text-transform: uppercase;',
    '  border-bottom: 1px solid var(--loader-track);',
    '}'
  ].join('\n'),
  clay: [
    '.skin-clay {',
    '  border-radius: 24px;',
    '  background: linear-gradient(145deg, #212a44, #141a2d);',
    '  border: 1px solid rgba(255, 255, 255, 0.14);',
    '  box-shadow: inset 0 6px 12px rgba(255,255,255,0.12), inset 0 -8px 16px rgba(0,0,0,0.42), 0 8px 18px rgba(0,0,0,0.28);',
    '}',
    '.skin-clay .skin-caption {',
    '  padding: 5px 12px;',
    '  border-radius: 999px;',
    '  background: linear-gradient(145deg, var(--accent), var(--accent-2));',
    '  color: #ffffff;',
    '  box-shadow: inset 0 2px 4px rgba(255,255,255,0.4), 0 4px 10px var(--accent-soft);',
    '}'
  ].join('\n'),
  terminal: [
    '.skin-terminal {',
    '  border-radius: 6px;',
    '  background-color: #050b07;',
    '  background-image: repeating-linear-gradient(0deg, rgba(34,197,94,0.07) 0px, rgba(34,197,94,0.07) 1px, transparent 1px, transparent 4px);',
    '  border: 1.5px solid rgba(34, 197, 94, 0.45);',
    '  --accent: #22c55e; --accent-2: #86efac; --accent-soft: rgba(34, 197, 94, 0.22); --loader-ink: #86efac;',
    '}',
    '.skin-terminal .skin-caption {',
    '  font-family: ui-monospace, monospace;',
    '  color: #4ade80;',
    '}',
    '.skin-terminal .skin-caption::before { content: "> "; opacity: 0.75; }',
    '.skin-terminal .skin-caption::after { content: "_"; margin-left: 2px; animation: skin-term-blink 0.9s steps(2, start) infinite; }',
    '@keyframes skin-term-blink { to { opacity: 0; } }'
  ].join('\n'),
  aurora: [
    '.skin-aurora {',
    '  border-radius: 18px;',
    '  background: radial-gradient(circle at 18% 18%, var(--accent-soft), transparent 56%), radial-gradient(circle at 84% 80%, rgba(168,85,247,0.28), transparent 56%), #0e1324;',
    '  border: 1px solid rgba(168, 85, 247, 0.34);',
    '}',
    '.skin-aurora .skin-caption {',
    '  padding: 4px 12px;',
    '  border-radius: 999px;',
    '  background: rgba(15, 23, 42, 0.56);',
    '  border: 1px solid rgba(255, 255, 255, 0.18);',
    '  color: #f8fafc;',
    '}'
  ].join('\n'),
  editorial: [
    '.skin-editorial {',
    '  border-radius: 4px;',
    '  background: #171513;',
    '  border: 1px solid rgba(245, 236, 222, 0.24);',
    '  outline: 1px solid rgba(245, 236, 222, 0.08);',
    '  outline-offset: -5px;',
    '  --loader-ink: #f5ecde;',
    '}',
    '.skin-editorial .skin-caption {',
    '  font-family: Georgia, "Times New Roman", serif;',
    '  font-style: italic;',
    '  color: #f5ecde;',
    '}'
  ].join('\n')
};

const SKIN_BY_ID = Object.create(null);
LOADER_SKINS.forEach((s) => {
  SKIN_BY_ID[s.id] = s;
});

const USE_CASE_BY_ID = Object.create(null);
LOADER_USE_CASES.forEach((u) => {
  USE_CASE_BY_ID[u.id] = u;
});

const ARCHETYPE_BY_ID = Object.create(null);
if (typeof LOADERS !== 'undefined') {
  LOADERS.forEach((arch) => {
    ARCHETYPE_BY_ID[arch.id] = arch;
  });
}

function pad4(n) {
  const s = String(n);
  if (s.length >= 4) return s;
  return '0000'.slice(s.length) + s;
}

/**
 * Deterministically builds 1,040 unique catalog loaders (104 archetypes x 10 skins)
 * distributed evenly across all 10 use cases (104 items per skin, 104 per use case).
 * Round-interleaved ordering ensures Page 1 showcases all 10 skins, all 10 use cases,
 * and 48 distinct handcrafted archetypes right out of the gate.
 */
function buildCatalogLoaders() {
  if (typeof LOADERS === 'undefined' || !Array.isArray(LOADERS)) {
    return [];
  }

  const items = [];
  const skinCount = LOADER_SKINS.length;
  const useCaseCount = LOADER_USE_CASES.length;
  let seq = 1;

  for (let round = 0; round < skinCount; round++) {
    for (let archIdx = 0; archIdx < LOADERS.length; archIdx++) {
      const arch = LOADERS[archIdx];
      const skinIdx = (archIdx + round) % skinCount;
      const useCaseIdx = (round + Math.floor(archIdx / 10) + archIdx * 3) % useCaseCount;

      const skin = LOADER_SKINS[skinIdx];
      const useCase = LOADER_USE_CASES[useCaseIdx];
      const num = pad4(seq);
      const id = 'ld-' + num;

      const captionIdx = (archIdx + round * 3) % useCase.captions.length;
      const caption = useCase.captions[captionIdx];

      const name = skin.prefix + ' ' + arch.name;
      const description =
        arch.description +
        ' Styled in ' +
        skin.label +
        ' for ' +
        useCase.label +
        ' workflows.';

      const tagSet = Object.create(null);
      const mergedTags = [];
      const addTag = (t) => {
        const clean = String(t).toLowerCase();
        if (!tagSet[clean]) {
          tagSet[clean] = true;
          mergedTags.push(clean);
        }
      };
      arch.tags.forEach(addTag);
      skin.tags.slice(0, 3).forEach(addTag);
      useCase.tags.slice(0, 3).forEach(addTag);

      items.push({
        id: id,
        num: num,
        seq: seq,
        name: name,
        archetype: arch.id,
        archetypeNum: arch.num,
        archetypeName: arch.name,
        category: arch.category,
        skin: skin.id,
        skinClass: skin.className,
        skinLabel: skin.label,
        useCase: useCase.id,
        useCaseIcon: useCase.icon,
        caption: caption,
        description: description,
        tags: mergedTags,
        featured: Boolean(arch.featured && round === 0),
        html: arch.html,
        searchBlob: (
          num + ' ' + id + ' ' + arch.id + ' ' + name + ' ' +
          arch.category + ' ' + skin.label + ' ' + skin.id + ' ' +
          useCase.id + ' ' + caption + ' ' + mergedTags.join(' ')
        ).toLowerCase()
      });
      seq++;
    }
  }

  return items;
}

const CATALOG_LOADERS = buildCatalogLoaders();
const CATALOG_BY_ID = Object.create(null);
CATALOG_LOADERS.forEach((item) => {
  CATALOG_BY_ID[item.id] = item;
});
