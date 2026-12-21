/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Loading Studio — 104 Unique Pure-CSS Loaders Inventory Data
   ========================================================================== */

const LOADER_CATEGORIES = [
  { id: 'all', label: 'All Loaders', icon: '✦' },
  { id: 'Liquid & Organic', label: 'Liquid & Organic', icon: '💧' },
  { id: 'Geometric & Origami', label: 'Geometric & Origami', icon: '◆' },
  { id: 'Orbital & Cosmic', label: 'Orbital & Cosmic', icon: '🪐' },
  { id: 'Minimal & Material', label: 'Minimal & Material', icon: '○' },
  { id: 'Kinetic & Physics', label: 'Kinetic & Physics', icon: '⚡' },
  { id: 'Audio & Signal', label: 'Audio & Signal', icon: '〰' },
  { id: 'Cyber & Matrix', label: 'Cyber & Matrix', icon: '▣' },
  { id: 'Progress & Skeleton', label: 'Progress & Skeleton', icon: '▬' },
  { id: 'Typography & Brand', label: 'Typography & Brand', icon: 'Aa' },
  { id: 'Playful & Creative', label: 'Playful & Creative', icon: '★' }
];

const LOADERS = [
  // 1. Liquid & Organic (11)
  {
    id: 'ld-001',
    num: '001',
    name: 'Classic Coffee Cup Fill',
    category: 'Liquid & Organic',
    description: 'Tribute to the original Cup/ demo — rising liquid wave inside a steaming mug.',
    tags: ['cup', 'coffee', 'classic', 'legacy', 'liquid', 'fill', 'steam'],
    featured: true,
    html: '<div class="ld-001" role="status" aria-label="Loading"><div class="cup-steam"></div><div class="cup-inner"><div class="cup-fill"></div></div></div>'
  },
  {
    id: 'ld-002',
    num: '002',
    name: 'Wave Fill Sphere',
    category: 'Liquid & Organic',
    description: 'Circular glass porthole sloshing with twin counter-rotating wave crests.',
    tags: ['wave', 'sphere', 'water', 'ocean', 'liquid', 'glass'],
    html: '<div class="ld-002" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-003',
    num: '003',
    name: 'Lava Blob',
    category: 'Liquid & Organic',
    description: 'Organic morphing fluid droplet with glossy specular highlight.',
    tags: ['blob', 'lava', 'morph', 'organic', 'fluid'],
    html: '<div class="ld-003" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-004',
    num: '004',
    name: 'DNA Double Helix',
    category: 'Liquid & Organic',
    description: 'Twin phase-shifted molecular strands oscillating in depth.',
    tags: ['dna', 'helix', 'bio', 'science', 'dots', 'organic'],
    html: '<div class="ld-004" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-005',
    num: '005',
    name: 'Ink Ripple',
    category: 'Liquid & Organic',
    description: 'Concentric fluid shockwaves expanding from a steady central droplet.',
    tags: ['ripple', 'ink', 'water', 'rings', 'drop'],
    html: '<div class="ld-005" role="status" aria-label="Loading"><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-006',
    num: '006',
    name: 'Mercury Merge',
    category: 'Liquid & Organic',
    description: 'Viscous liquid metal droplets separating and snapping back into fusion.',
    tags: ['mercury', 'metaball', 'merge', 'droplet', 'metal'],
    html: '<div class="ld-006" role="status" aria-label="Loading"><span></span><span></span></div>'
  },
  {
    id: 'ld-007',
    num: '007',
    name: 'Hourglass Sand',
    category: 'Liquid & Organic',
    description: 'Pinched glass vessel draining granular sand and flipping 180 degrees.',
    tags: ['hourglass', 'sand', 'timer', 'time', 'flip'],
    html: '<div class="ld-007" role="status" aria-label="Loading"><div class="hg-top"></div><div class="hg-bot"></div></div>'
  },
  {
    id: 'ld-008',
    num: '008',
    name: 'Rain Fill',
    category: 'Liquid & Organic',
    description: 'Cascading rain streaks collecting inside a rising translucent basin.',
    tags: ['rain', 'weather', 'drops', 'basin', 'fill'],
    html: '<div class="ld-008" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-009',
    num: '009',
    name: 'Bubble Rise',
    category: 'Liquid & Organic',
    description: 'Effervescent sparkling bubbles ascending inside a vertical cylinder.',
    tags: ['bubbles', 'soda', 'fizzy', 'tube', 'rise'],
    html: '<div class="ld-009" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-010',
    num: '010',
    name: 'Tide Gauge',
    category: 'Liquid & Organic',
    description: 'Calibrated vertical capsule rising and ebbing across graduated ticks.',
    tags: ['tide', 'gauge', 'thermometer', 'level', 'fill'],
    html: '<div class="ld-010" role="status" aria-label="Loading"><div class="tide-bar"></div></div>'
  },
  {
    id: 'ld-011',
    num: '011',
    name: 'Cell Mitosis',
    category: 'Liquid & Organic',
    description: 'Single nucleus stretching, pinching, dividing into twin cells, and merging.',
    tags: ['cell', 'mitosis', 'biology', 'split', 'organic'],
    html: '<div class="ld-011" role="status" aria-label="Loading"><span></span><span></span></div>'
  },

  // 2. Geometric & Origami (11)
  {
    id: 'ld-012',
    num: '012',
    name: 'Folding Cube',
    category: 'Geometric & Origami',
    description: 'Four origami quadrants folding sequentially in 3D perspective.',
    tags: ['cube', 'fold', 'origami', '3d', 'square'],
    html: '<div class="ld-012" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-013',
    num: '013',
    name: 'Isometric 3D Grid',
    category: 'Geometric & Origami',
    description: 'Tilted 3x3 isometric diamond tiles undulating in a diagonal wave.',
    tags: ['isometric', 'grid', '3d', 'tiles', 'wave'],
    html: '<div class="ld-013" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-014',
    num: '014',
    name: 'Hex Hive',
    category: 'Geometric & Origami',
    description: 'Seven-cell honeycomb cluster pulsing radially around its core.',
    tags: ['hex', 'hexagon', 'hive', 'honeycomb', 'polygon'],
    html: '<div class="ld-014" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-015',
    num: '015',
    name: 'Triangle Morph',
    category: 'Geometric & Origami',
    description: 'Polygon morphing fluidly between triangle, diamond, and hexagon.',
    tags: ['triangle', 'morph', 'polygon', 'clip-path', 'shape'],
    html: '<div class="ld-015" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-016',
    num: '016',
    name: 'Prism Rotate',
    category: 'Geometric & Origami',
    description: 'Six-face translucent 3D wireframe cube tumbling along twin axes.',
    tags: ['prism', 'cube', '3d', 'wireframe', 'rotate'],
    html: '<div class="ld-016" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-017',
    num: '017',
    name: 'Diamond Lattice',
    category: 'Geometric & Origami',
    description: 'Four diamond panes breathing outward while snapping in 90-degree turns.',
    tags: ['diamond', 'lattice', 'rhombus', 'geometric', 'snap'],
    html: '<div class="ld-017" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-018',
    num: '018',
    name: 'Tangram Pulse',
    category: 'Geometric & Origami',
    description: 'Four triangular shards separating and interlocking into a square.',
    tags: ['tangram', 'shards', 'triangles', 'puzzle', 'origami'],
    html: '<div class="ld-018" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-019',
    num: '019',
    name: 'Nested Squares',
    category: 'Geometric & Origami',
    description: 'Concentric square frames twisting with harmonic phase delays.',
    tags: ['squares', 'nested', 'vortex', 'geometric', 'twist'],
    html: '<div class="ld-019" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-020',
    num: '020',
    name: 'Mandala Bloom',
    category: 'Geometric & Origami',
    description: 'Eight symmetrical petals opening and closing as the blossom rotates.',
    tags: ['mandala', 'flower', 'petals', 'bloom', 'radial'],
    html: '<div class="ld-020" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-021',
    num: '021',
    name: 'Concentric Hex',
    category: 'Geometric & Origami',
    description: 'Three layered hexagonal prisms counter-spinning with subtle breathing.',
    tags: ['hexagon', 'concentric', 'layers', 'spin', 'geometric'],
    html: '<div class="ld-021" role="status" aria-label="Loading"><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-022',
    num: '022',
    name: 'Origami Pinwheel',
    category: 'Geometric & Origami',
    description: 'Four folded paper blades spinning briskly around a central axis.',
    tags: ['pinwheel', 'origami', 'paper', 'windmill', 'blades'],
    html: '<div class="ld-022" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },

  // 3. Orbital & Cosmic (10)
  {
    id: 'ld-023',
    num: '023',
    name: 'Solar System Orbit',
    category: 'Orbital & Cosmic',
    description: 'Radiant sun core encircled by three planetary orbits at staggered speeds.',
    tags: ['solar', 'planets', 'orbit', 'space', 'cosmic'],
    html: '<div class="ld-023" role="status" aria-label="Loading"><div class="sun"></div><div class="orbit o1"></div><div class="orbit o2"></div><div class="orbit o3"></div></div>'
  },
  {
    id: 'ld-024',
    num: '024',
    name: 'Binary Stars',
    category: 'Orbital & Cosmic',
    description: 'Twin luminous suns locked in a tight mutual gravitational dance.',
    tags: ['binary', 'stars', 'gravity', 'orbit', 'glow'],
    html: '<div class="ld-024" role="status" aria-label="Loading"><span></span><span></span></div>'
  },
  {
    id: 'ld-025',
    num: '025',
    name: 'Atom Electrons',
    category: 'Orbital & Cosmic',
    description: 'Bohr atomic model with three elliptical shells and racing electrons.',
    tags: ['atom', 'electrons', 'physics', 'science', 'orbit'],
    html: '<div class="ld-025" role="status" aria-label="Loading"><div class="core"></div><div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div></div>'
  },
  {
    id: 'ld-026',
    num: '026',
    name: 'Eclipse Corona',
    category: 'Orbital & Cosmic',
    description: 'Dark lunar disc passing across a glowing solar flare disc.',
    tags: ['eclipse', 'moon', 'sun', 'corona', 'space'],
    html: '<div class="ld-026" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-027',
    num: '027',
    name: 'Pulsar Rings',
    category: 'Orbital & Cosmic',
    description: 'Tilted electromagnetic shockwave rings radiating from a bright core.',
    tags: ['pulsar', 'rings', 'waves', 'star', 'cosmic'],
    html: '<div class="ld-027" role="status" aria-label="Loading"><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-028',
    num: '028',
    name: 'Accretion Swirl',
    category: 'Orbital & Cosmic',
    description: 'Conic plasma vortex swirling around a dark event horizon.',
    tags: ['blackhole', 'accretion', 'swirl', 'vortex', 'conic'],
    html: '<div class="ld-028" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-029',
    num: '029',
    name: 'Saturn Orbit',
    category: 'Orbital & Cosmic',
    description: 'Planetary sphere framed by a gently wobbling, rotating ring belt.',
    tags: ['saturn', 'planet', 'ring', 'space', 'orbit'],
    html: '<div class="ld-029" role="status" aria-label="Loading"><div class="planet"></div><div class="belt"></div></div>'
  },
  {
    id: 'ld-030',
    num: '030',
    name: 'Comet Arc',
    category: 'Orbital & Cosmic',
    description: 'Tapered luminous conic comet tail streaking around a circular orbit.',
    tags: ['comet', 'arc', 'tail', 'spinner', 'gradient'],
    html: '<div class="ld-030" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-031',
    num: '031',
    name: 'Gyroscope 3D',
    category: 'Orbital & Cosmic',
    description: 'Three orthogonal gimbal rings rotating simultaneously in 3D space.',
    tags: ['gyroscope', '3d', 'rings', 'gimbal', 'orbit'],
    html: '<div class="ld-031" role="status" aria-label="Loading"><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-032',
    num: '032',
    name: 'Warp Tunnel',
    category: 'Orbital & Cosmic',
    description: 'Expanding hyperspace rings rushing outward in recursive depth.',
    tags: ['warp', 'tunnel', 'hyperspace', 'rings', 'zoom'],
    html: '<div class="ld-032" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },

  // 4. Minimal & Material (11)
  {
    id: 'ld-033',
    num: '033',
    name: 'Material 3 Indeterminate Arc',
    category: 'Minimal & Material',
    description: 'Elastic SVG circular stroke expanding and contracting with M3 pacing.',
    tags: ['material', 'm3', 'google', 'svg', 'spinner', 'minimal'],
    html: '<div class="ld-033" role="status" aria-label="Loading"><svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="20"></circle></svg></div>'
  },
  {
    id: 'ld-034',
    num: '034',
    name: 'Apple Activity Spinner',
    category: 'Minimal & Material',
    description: 'Twelve radial capsule spokes fading smoothly in a clockwise sweep.',
    tags: ['apple', 'ios', 'macos', 'activity', 'minimal', 'ticks'],
    html: '<div class="ld-034" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-035',
    num: '035',
    name: 'Fluent Chase Ring',
    category: 'Minimal & Material',
    description: 'Six micro-dots accelerating and bunching along a smooth circular orbit.',
    tags: ['fluent', 'windows', 'chase', 'dots', 'ring'],
    html: '<div class="ld-035" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-036',
    num: '036',
    name: 'Dual Counter-Ring',
    category: 'Minimal & Material',
    description: 'Nested split arcs spinning cleanly in opposing directions.',
    tags: ['dual', 'ring', 'counter', 'minimal', 'spinner'],
    html: '<div class="ld-036" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-037',
    num: '037',
    name: 'Stretchy Pill',
    category: 'Minimal & Material',
    description: 'Capsule indicator gliding and stretching elastically along its rail.',
    tags: ['pill', 'capsule', 'stretch', 'bar', 'minimal'],
    html: '<div class="ld-037" role="status" aria-label="Loading"><span></span></div>'
  },
  {
    id: 'ld-038',
    num: '038',
    name: 'Breath Pulse',
    category: 'Minimal & Material',
    description: 'Calm mindfulness halo softly inhaling and exhaling in sync.',
    tags: ['breath', 'pulse', 'calm', 'halo', 'minimal'],
    html: '<div class="ld-038" role="status" aria-label="Loading"><span></span><span></span></div>'
  },
  {
    id: 'ld-039',
    num: '039',
    name: 'Hairline Sweep',
    category: 'Minimal & Material',
    description: 'Ultra-thin architectural circle swept by a crisp accent highlight.',
    tags: ['hairline', 'thin', 'clean', 'ring', 'minimal'],
    html: '<div class="ld-039" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-040',
    num: '040',
    name: 'Focus Iris',
    category: 'Minimal & Material',
    description: 'Viewfinder brackets tightening around a pulsing camera aperture.',
    tags: ['focus', 'camera', 'iris', 'brackets', 'scan'],
    html: '<div class="ld-040" role="status" aria-label="Loading"><div class="iris"></div><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-041',
    num: '041',
    name: 'Chasing Dots',
    category: 'Minimal & Material',
    description: 'Four clean dots hopping rhythmically along a minimalist baseline.',
    tags: ['dots', 'typing', 'chat', 'minimal', 'bounce'],
    html: '<div class="ld-041" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-042',
    num: '042',
    name: 'Split Arc',
    category: 'Minimal & Material',
    description: 'Opposing semicircular arcs expanding apart as they revolve.',
    tags: ['split', 'arc', 'minimal', 'spinner', 'expand'],
    html: '<div class="ld-042" role="status" aria-label="Loading"><span></span><span></span></div>'
  },
  {
    id: 'ld-043',
    num: '043',
    name: 'Swiss Cross Spin',
    category: 'Minimal & Material',
    description: 'Crisp Swiss-style plus emblem performing rhythmic 90-degree snaps.',
    tags: ['swiss', 'cross', 'plus', 'minimal', 'snap'],
    html: '<div class="ld-043" role="status" aria-label="Loading"></div>'
  },

  // 5. Kinetic & Physics (10)
  {
    id: 'ld-044',
    num: '044',
    name: "Newton's Cradle",
    category: 'Kinetic & Physics',
    description: 'Five suspended spheres transferring momentum from end to end.',
    tags: ['newton', 'cradle', 'physics', 'momentum', 'swing'],
    html: '<div class="ld-044" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-045',
    num: '045',
    name: 'Pendulum Arc',
    category: 'Kinetic & Physics',
    description: 'Weighted luminous bob swinging beneath a horizontal pivot rail.',
    tags: ['pendulum', 'swing', 'physics', 'harmonic', 'kinetic'],
    html: '<div class="ld-045" role="status" aria-label="Loading"><div class="arm"></div></div>'
  },
  {
    id: 'ld-046',
    num: '046',
    name: 'Bouncing Ball + Shadow',
    category: 'Kinetic & Physics',
    description: 'Squash-and-stretch elastic sphere rebounding over a responsive shadow.',
    tags: ['ball', 'bounce', 'squash', 'shadow', 'physics'],
    html: '<div class="ld-046" role="status" aria-label="Loading"><div class="ball"></div><div class="shadow"></div></div>'
  },
  {
    id: 'ld-047',
    num: '047',
    name: 'Domino Cascade',
    category: 'Kinetic & Physics',
    description: 'Five vertical domino tiles toppling in a synchronized chain reaction.',
    tags: ['domino', 'cascade', 'chain', 'fall', 'kinetic'],
    html: '<div class="ld-047" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-048',
    num: '048',
    name: 'Spring Coil',
    category: 'Kinetic & Physics',
    description: 'Helical stacked coils compressing tightly and rebounding upward.',
    tags: ['spring', 'coil', 'elastic', 'bounce', 'physics'],
    html: '<div class="ld-048" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-049',
    num: '049',
    name: 'Seesaw Tilt',
    category: 'Kinetic & Physics',
    description: 'Fulcrum-balanced plank rocking while a rolling orb slides across.',
    tags: ['seesaw', 'balance', 'tilt', 'roll', 'physics'],
    html: '<div class="ld-049" role="status" aria-label="Loading"><div class="plank"></div><div class="pivot"></div></div>'
  },
  {
    id: 'ld-050',
    num: '050',
    name: 'Interlocking Gears',
    category: 'Kinetic & Physics',
    description: 'Twin mechanical cogwheels turning together in counter-rotation.',
    tags: ['gears', 'cogs', 'mechanical', 'settings', 'machine'],
    html: '<div class="ld-050" role="status" aria-label="Loading"><div class="gear g1"></div><div class="gear g2"></div></div>'
  },
  {
    id: 'ld-051',
    num: '051',
    name: 'Piston Pump',
    category: 'Kinetic & Physics',
    description: 'Three reciprocating engine cylinders pumping out of phase.',
    tags: ['piston', 'engine', 'pump', 'mechanical', 'bars'],
    html: '<div class="ld-051" role="status" aria-label="Loading"><div class="cyl"></div><div class="cyl"></div><div class="cyl"></div></div>'
  },
  {
    id: 'ld-052',
    num: '052',
    name: 'Metronome',
    category: 'Kinetic & Physics',
    description: 'Weighted tempo wand ticking steadily across a pyramidal casing.',
    tags: ['metronome', 'tempo', 'rhythm', 'tick', 'music'],
    html: '<div class="ld-052" role="status" aria-label="Loading"><div class="body"></div><div class="wand"></div></div>'
  },
  {
    id: 'ld-053',
    num: '053',
    name: 'Pac-Chomp',
    category: 'Kinetic & Physics',
    description: 'Retro arcade chomper devouring a continuous conveyor of glowing dots.',
    tags: ['pacman', 'arcade', 'chomp', 'game', 'retro'],
    html: '<div class="ld-053" role="status" aria-label="Loading"><div class="pac"></div><div class="dots"></div></div>'
  },

  // 6. Audio & Signal (10)
  {
    id: 'ld-054',
    num: '054',
    name: 'Equalizer Bars',
    category: 'Audio & Signal',
    description: 'Seven-band studio audio equalizer bars pulsing to a rhythm.',
    tags: ['equalizer', 'eq', 'audio', 'music', 'bars'],
    html: '<div class="ld-054" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-055',
    num: '055',
    name: 'Sine Wave Dots',
    category: 'Audio & Signal',
    description: 'Eight floating beads tracing a smooth traveling sinusoidal wave.',
    tags: ['sine', 'wave', 'dots', 'signal', 'oscillation'],
    html: '<div class="ld-055" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-056',
    num: '056',
    name: 'ECG Heartbeat',
    category: 'Audio & Signal',
    description: 'Glowing SVG cardiac waveform tracing a steady pulse monitor line.',
    tags: ['ecg', 'heartbeat', 'pulse', 'medical', 'svg'],
    html: '<div class="ld-056" role="status" aria-label="Loading"><svg viewBox="0 0 90 44"><polyline class="bg" points="0,24 22,24 30,24 36,6 44,38 52,14 58,24 90,24"></polyline><polyline class="pulse" points="0,24 22,24 30,24 36,6 44,38 52,14 58,24 90,24"></polyline></svg></div>'
  },
  {
    id: 'ld-057',
    num: '057',
    name: 'Radar Sweep',
    category: 'Audio & Signal',
    description: 'Phosphor conic radar beam sweeping across a target detection blip.',
    tags: ['radar', 'sweep', 'scanner', 'signal', 'tracking'],
    html: '<div class="ld-057" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-058',
    num: '058',
    name: 'Sonar Ping',
    category: 'Audio & Signal',
    description: 'Acoustic transducer broadcasting expanding radial ping waves.',
    tags: ['sonar', 'ping', 'beacon', 'pulse', 'signal'],
    html: '<div class="ld-058" role="status" aria-label="Loading"><span></span><span></span></div>'
  },
  {
    id: 'ld-059',
    num: '059',
    name: 'Spectrum Wave',
    category: 'Audio & Signal',
    description: 'Symmetric nine-bar voice spectrum rippling from the center channel.',
    tags: ['spectrum', 'voice', 'waveform', 'sound', 'audio'],
    html: '<div class="ld-059" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-060',
    num: '060',
    name: 'Vinyl Turntable',
    category: 'Audio & Signal',
    description: 'Grooved LP record spinning smoothly around a dual-tone center label.',
    tags: ['vinyl', 'record', 'turntable', 'music', 'disc'],
    html: '<div class="ld-060" role="status" aria-label="Loading"><div class="label"></div></div>'
  },
  {
    id: 'ld-061',
    num: '061',
    name: 'Cassette Reels',
    category: 'Audio & Signal',
    description: 'Retro cassette tape window with dual spoked hubs turning in tandem.',
    tags: ['cassette', 'tape', 'retro', 'audio', 'reels'],
    html: '<div class="ld-061" role="status" aria-label="Loading"><div class="reel"></div><div class="reel"></div></div>'
  },
  {
    id: 'ld-062',
    num: '062',
    name: 'Oscilloscope',
    category: 'Audio & Signal',
    description: 'Traveling dashed waveform gliding across a framed CRT viewport.',
    tags: ['oscilloscope', 'wave', 'crt', 'svg', 'signal'],
    html: '<div class="ld-062" role="status" aria-label="Loading"><svg viewBox="0 0 80 36"><path d="M0 18 Q 10 2, 20 18 T 40 18 T 60 18 T 80 18"></path></svg></div>'
  },
  {
    id: 'ld-063',
    num: '063',
    name: 'Morse Blink',
    category: 'Audio & Signal',
    description: 'Glowing dot-dot-dash telegraph sequence flashing in stepped cadence.',
    tags: ['morse', 'code', 'signal', 'blink', 'telegraph'],
    html: '<div class="ld-063" role="status" aria-label="Loading"><span class="dot"></span><span class="dot"></span><span class="dash"></span></div>'
  },

  // 7. Cyber & Matrix (10)
  {
    id: 'ld-064',
    num: '064',
    name: 'Glitch Scan',
    category: 'Cyber & Matrix',
    description: 'Chromatic RGB-shifted bars jittering with cyberpunk slice distortion.',
    tags: ['glitch', 'cyberpunk', 'rgb', 'bars', 'scan'],
    html: '<div class="ld-064" role="status" aria-label="Loading"><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-065',
    num: '065',
    name: 'Terminal Blink',
    category: 'Cyber & Matrix',
    description: 'Command-line prompt frame with crisp blinking block cursor.',
    tags: ['terminal', 'cli', 'console', 'code', 'cursor'],
    html: '<div class="ld-065" role="status" aria-label="Loading">&gt;_<span class="caret"></span></div>'
  },
  {
    id: 'ld-066',
    num: '066',
    name: 'Binary Rain',
    category: 'Cyber & Matrix',
    description: 'Five falling digital streams of glowing binary bits.',
    tags: ['binary', 'matrix', 'rain', 'code', 'cyber'],
    html: '<div class="ld-066" role="status" aria-label="Loading"><span>101101</span><span>010011</span><span>110101</span><span>001110</span><span>101001</span></div>'
  },
  {
    id: 'ld-067',
    num: '067',
    name: 'Circuit Pulse',
    category: 'Cyber & Matrix',
    description: 'Crossed PCB pathways firing data impulses through a glowing microchip.',
    tags: ['circuit', 'chip', 'pcb', 'hardware', 'pulse'],
    html: '<div class="ld-067" role="status" aria-label="Loading"><span class="h"></span><span class="v"></span><div class="chip"></div></div>'
  },
  {
    id: 'ld-068',
    num: '068',
    name: 'Laser Scanline',
    category: 'Cyber & Matrix',
    description: 'Biometric grid viewport swept vertically by a glowing laser line.',
    tags: ['laser', 'scanline', 'biometric', 'scanner', 'cyber'],
    html: '<div class="ld-068" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-069',
    num: '069',
    name: 'Neon Flicker',
    category: 'Cyber & Matrix',
    description: 'Dual glowing neon rings pulsing with electric ballast flicker.',
    tags: ['neon', 'glow', 'flicker', 'cyberpunk', 'ring'],
    html: '<div class="ld-069" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-070',
    num: '070',
    name: 'Hologram Wire',
    category: 'Cyber & Matrix',
    description: 'Luminous emitter pad projecting rising holographic scan rings.',
    tags: ['hologram', 'wireframe', 'projection', 'scifi', 'rings'],
    html: '<div class="ld-070" role="status" aria-label="Loading"><div class="base"></div><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-071',
    num: '071',
    name: 'Hex Matrix',
    category: 'Cyber & Matrix',
    description: '3x3 LED pixel matrix illuminating in a spiral chase sequence.',
    tags: ['matrix', 'led', 'grid', 'pixel', 'chase'],
    html: '<div class="ld-071" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-072',
    num: '072',
    name: 'Cyber Shield',
    category: 'Cyber & Matrix',
    description: 'Pulsing security emblem encircled by a rotating dashed perimeter.',
    tags: ['shield', 'security', 'firewall', 'auth', 'cyber'],
    html: '<div class="ld-072" role="status" aria-label="Loading"><div class="arc"></div><div class="shield"></div></div>'
  },
  {
    id: 'ld-073',
    num: '073',
    name: 'Grid Sweep',
    category: 'Cyber & Matrix',
    description: 'Precision blueprint grid illuminated by a diagonal light beam.',
    tags: ['grid', 'sweep', 'blueprint', 'scanner', 'cyber'],
    html: '<div class="ld-073" role="status" aria-label="Loading"></div>'
  },

  // 8. Progress & Skeleton (10)
  {
    id: 'ld-074',
    num: '074',
    name: 'Card Shimmer Skeleton',
    category: 'Progress & Skeleton',
    description: 'Placeholder UI card with media thumbnail and text lines under shimmer.',
    tags: ['skeleton', 'card', 'shimmer', 'placeholder', 'ui'],
    html: '<div class="ld-074" role="status" aria-label="Loading"><span class="thumb"></span><span class="line1"></span><span class="line2"></span></div>'
  },
  {
    id: 'ld-075',
    num: '075',
    name: 'Profile Skeleton',
    category: 'Progress & Skeleton',
    description: 'Avatar circle paired with shimmering heading and bio placeholders.',
    tags: ['skeleton', 'profile', 'avatar', 'shimmer', 'ui'],
    html: '<div class="ld-075" role="status" aria-label="Loading"><div class="avatar"></div><div class="meta"><span></span><span></span></div></div>'
  },
  {
    id: 'ld-076',
    num: '076',
    name: 'Candy Stripe Bar',
    category: 'Progress & Skeleton',
    description: 'Rounded progress track animated with scrolling diagonal barber stripes.',
    tags: ['stripe', 'progress', 'bar', 'candy', 'linear'],
    html: '<div class="ld-076" role="status" aria-label="Loading"></div>'
  },
  {
    id: 'ld-077',
    num: '077',
    name: 'Segmented Battery',
    category: 'Progress & Skeleton',
    description: 'Five-cell battery housing charging sequentially from empty to full.',
    tags: ['battery', 'charge', 'power', 'segments', 'progress'],
    html: '<div class="ld-077" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-078',
    num: '078',
    name: 'Stepper Flow',
    category: 'Progress & Skeleton',
    description: 'Four milestone checkpoints illuminating sequentially along a rail.',
    tags: ['stepper', 'steps', 'wizard', 'progress', 'nodes'],
    html: '<div class="ld-078" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-079',
    num: '079',
    name: 'Speedometer Gauge',
    category: 'Progress & Skeleton',
    description: 'Semicircular tachometer dial with an accelerating revving needle.',
    tags: ['speedometer', 'gauge', 'meter', 'dial', 'dashboard'],
    html: '<div class="ld-079" role="status" aria-label="Loading"><div class="arc"></div><div class="needle"></div></div>'
  },
  {
    id: 'ld-080',
    num: '080',
    name: 'Indeterminate Track',
    category: 'Progress & Skeleton',
    description: 'Material-inspired dual-head linear progress indicator.',
    tags: ['linear', 'indeterminate', 'material', 'progress', 'bar'],
    html: '<div class="ld-080" role="status" aria-label="Loading"><span></span><span></span></div>'
  },
  {
    id: 'ld-081',
    num: '081',
    name: 'Dual Buffer Bar',
    category: 'Progress & Skeleton',
    description: 'Streaming media bar displaying both buffered range and playhead.',
    tags: ['buffer', 'video', 'stream', 'progress', 'bar'],
    html: '<div class="ld-081" role="status" aria-label="Loading"><div class="buf"></div><div class="play"></div></div>'
  },
  {
    id: 'ld-082',
    num: '082',
    name: 'Circular Meter',
    category: 'Progress & Skeleton',
    description: 'Clean SVG radial gauge sweeping smoothly toward completion.',
    tags: ['circular', 'meter', 'svg', 'progress', 'ring'],
    html: '<div class="ld-082" role="status" aria-label="Loading"><svg viewBox="0 0 54 54"><circle class="track" cx="27" cy="27" r="22"></circle><circle class="meter" cx="27" cy="27" r="22"></circle></svg></div>'
  },
  {
    id: 'ld-083',
    num: '083',
    name: 'Liquid Bar',
    category: 'Progress & Skeleton',
    description: 'Glowing horizontal plasma tube expanding with a flowing gradient.',
    tags: ['liquid', 'plasma', 'bar', 'gradient', 'progress'],
    html: '<div class="ld-083" role="status" aria-label="Loading"><div class="plasma"></div></div>'
  },

  // 9. Typography & Brand (10)
  {
    id: 'ld-084',
    num: '084',
    name: 'Bouncing Letters',
    category: 'Typography & Brand',
    description: 'Monospace LOADING characters leaping sequentially in a crisp wave.',
    tags: ['text', 'letters', 'bounce', 'typography', 'wordmark'],
    html: '<div class="ld-084" role="status" aria-label="Loading"><span>L</span><span>O</span><span>A</span><span>D</span><span>I</span><span>N</span><span>G</span></div>'
  },
  {
    id: 'ld-085',
    num: '085',
    name: 'Typewriter Caret',
    category: 'Typography & Brand',
    description: 'Stepped character-by-character typing loop with blinking caret.',
    tags: ['typewriter', 'text', 'caret', 'typing', 'mono'],
    html: '<div class="ld-085" role="status" aria-label="Loading">LOADING...</div>'
  },
  {
    id: 'ld-086',
    num: '086',
    name: 'Flipping Tiles',
    category: 'Typography & Brand',
    description: 'Split-flap departure tiles tumbling 3D in staggered cadence.',
    tags: ['flip', 'tiles', 'airport', '3d', 'typography'],
    html: '<div class="ld-086" role="status" aria-label="Loading"><span>L</span><span>O</span><span>A</span><span>D</span></div>'
  },
  {
    id: 'ld-087',
    num: '087',
    name: 'Wave Text',
    category: 'Typography & Brand',
    description: 'SYNCING wordmark riding an effortless sinusoidal height crest.',
    tags: ['wave', 'text', 'sync', 'typography', 'motion'],
    html: '<div class="ld-087" role="status" aria-label="Loading"><span>S</span><span>Y</span><span>N</span><span>C</span><span>I</span><span>N</span><span>G</span></div>'
  },
  {
    id: 'ld-088',
    num: '088',
    name: 'Split Reveal',
    category: 'Typography & Brand',
    description: 'Editorial wordmark sliding crisply through a sharp baseline mask.',
    tags: ['reveal', 'mask', 'editorial', 'brand', 'text'],
    html: '<div class="ld-088" role="status" aria-label="Loading"><span>READY</span></div>'
  },
  {
    id: 'ld-089',
    num: '089',
    name: 'Kinetic Stack',
    category: 'Typography & Brand',
    description: 'Layered typographic echoes splitting vertically and snapping back.',
    tags: ['kinetic', 'stack', 'echo', 'brand', 'typography'],
    html: '<div class="ld-089" role="status" aria-label="Loading"><span>WAIT</span><span>WAIT</span><span>WAIT</span></div>'
  },
  {
    id: 'ld-090',
    num: '090',
    name: 'Glitch Word',
    category: 'Typography & Brand',
    description: 'Sliced chromatic aberration wordmark twitching in digital bursts.',
    tags: ['glitch', 'word', 'text', 'cyber', 'brand'],
    html: '<div class="ld-090" data-text="BOOT" role="status" aria-label="Loading">BOOT</div>'
  },
  {
    id: 'ld-091',
    num: '091',
    name: 'Orbiting Dots Text',
    category: 'Typography & Brand',
    description: 'Circular brand badge circled by a luminous orbiting beacon dot.',
    tags: ['badge', 'orbit', 'brand', 'logo', 'text'],
    html: '<div class="ld-091" role="status" aria-label="Loading">LOAD</div>'
  },
  {
    id: 'ld-092',
    num: '092',
    name: 'Blur Focus Text',
    category: 'Typography & Brand',
    description: 'Letters smoothly sharpening from soft Gaussian blur into clarity.',
    tags: ['blur', 'focus', 'lens', 'text', 'typography'],
    html: '<div class="ld-092" role="status" aria-label="Loading"><span>F</span><span>O</span><span>C</span><span>U</span><span>S</span></div>'
  },
  {
    id: 'ld-093',
    num: '093',
    name: 'Slide Counter',
    category: 'Typography & Brand',
    description: 'Vertical odometer drums rolling percentage digits in real time.',
    tags: ['counter', 'odometer', 'numbers', 'percent', 'digits'],
    html: '<div class="ld-093" role="status" aria-label="Loading"><div class="drum"><span>0<br>1<br>2<br>3<br>4<br>5</span></div><div class="drum fast"><span>0<br>2<br>4<br>6<br>8<br>9</span></div><span>%</span></div>'
  },

  // 10. Playful & Creative (11)
  {
    id: 'ld-094',
    num: '094',
    name: 'Paper Plane Loop',
    category: 'Playful & Creative',
    description: 'Origami paper dart banking smoothly around a dashed flight path.',
    tags: ['plane', 'paper', 'flight', 'send', 'playful'],
    html: '<div class="ld-094" role="status" aria-label="Loading"><div class="plane"></div></div>'
  },
  {
    id: 'ld-095',
    num: '095',
    name: 'Rocket Thrust',
    category: 'Playful & Creative',
    description: 'Hovering launch vehicle powered by a flickering thruster plume.',
    tags: ['rocket', 'launch', 'space', 'startup', 'playful'],
    html: '<div class="ld-095" role="status" aria-label="Loading"><div class="ship"></div><div class="flame"></div></div>'
  },
  {
    id: 'ld-096',
    num: '096',
    name: 'Clock Hands',
    category: 'Playful & Creative',
    description: 'Minimalist watch dial with synchronized sweeping minute and hour hands.',
    tags: ['clock', 'watch', 'time', 'hands', 'wait'],
    html: '<div class="ld-096" role="status" aria-label="Loading"><div class="hr"></div><div class="min"></div></div>'
  },
  {
    id: 'ld-097',
    num: '097',
    name: 'Compass Spin',
    category: 'Playful & Creative',
    description: 'Magnetized explorer needle hunting and locking onto true north.',
    tags: ['compass', 'navigation', 'travel', 'explore', 'needle'],
    html: '<div class="ld-097" role="status" aria-label="Loading"><div class="needle"></div></div>'
  },
  {
    id: 'ld-098',
    num: '098',
    name: 'Steaming Mug',
    category: 'Playful & Creative',
    description: 'Cozy filled ceramic mug releasing three curling steam wisps.',
    tags: ['mug', 'tea', 'coffee', 'steam', 'cozy'],
    html: '<div class="ld-098" role="status" aria-label="Loading"><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-099',
    num: '099',
    name: 'Ferris Wheel',
    category: 'Playful & Creative',
    description: 'Revolving carnival wheel carrying six color-coded gondolas.',
    tags: ['ferris', 'wheel', 'carnival', 'fun', 'playful'],
    html: '<div class="ld-099" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-100',
    num: '100',
    name: 'Pizza Slice',
    category: 'Playful & Creative',
    description: 'Six radial pie wedges appearing slice by slice to build a full circle.',
    tags: ['pizza', 'pie', 'food', 'slices', 'playful'],
    html: '<div class="ld-100" role="status" aria-label="Loading"><span></span><span></span><span></span><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-101',
    num: '101',
    name: 'Rubik Shift',
    category: 'Playful & Creative',
    description: 'Three sliding puzzle tiles orbiting continuously around an open cell.',
    tags: ['rubik', 'puzzle', 'tiles', 'sliding', 'game'],
    html: '<div class="ld-101" role="status" aria-label="Loading"><span></span><span></span><span></span></div>'
  },
  {
    id: 'ld-102',
    num: '102',
    name: 'Infinity Ribbon',
    category: 'Playful & Creative',
    description: 'Luminous glowing light ribbon racing endlessly along a figure-eight loop.',
    tags: ['infinity', 'loop', 'ribbon', 'svg', 'endless'],
    html: '<div class="ld-102" role="status" aria-label="Loading"><svg viewBox="0 0 88 44"><path class="track" d="M22 22 C22 8, 40 8, 44 22 C48 36, 66 36, 66 22 C66 8, 48 8, 44 22 C40 36, 22 36, 22 22 Z"></path><path class="ribbon" d="M22 22 C22 8, 40 8, 44 22 C48 36, 66 36, 66 22 C66 8, 48 8, 44 22 C40 36, 22 36, 22 22 Z"></path></svg></div>'
  },
  {
    id: 'ld-103',
    num: '103',
    name: 'Bouncing Cube',
    category: 'Playful & Creative',
    description: 'Playful cube tumbling 90 degrees per hop over a soft ground shadow.',
    tags: ['cube', 'bounce', 'hop', 'tumble', 'playful'],
    html: '<div class="ld-103" role="status" aria-label="Loading"><div class="cube"></div><div class="ground"></div></div>'
  },
  {
    id: 'ld-104',
    num: '104',
    name: 'Origami Butterfly',
    category: 'Playful & Creative',
    description: 'Twin geometric gradient wings flapping gracefully in 3D perspective.',
    tags: ['butterfly', 'origami', 'wings', 'nature', 'playful'],
    html: '<div class="ld-104" role="status" aria-label="Loading"><div class="wing left"></div><div class="wing right"></div></div>'
  }
];

// Auto-synced exact CSS snippets from loaders.css
const LOADER_CSS_MAP = {
  "ld-001": ".ld-001 {\n  width: 54px;\n  height: 54px;\n  border: 3px solid var(--loader-ink);\n  border-top: none;\n  border-radius: 4px 4px 16px 16px;\n  position: relative;\n  margin-top: 8px;\n}\n.ld-001::after {\n  content: \"\";\n  position: absolute;\n  right: -14px;\n  top: 7px;\n  width: 12px;\n  height: 22px;\n  border: 3px solid var(--loader-ink);\n  border-left: none;\n  border-radius: 0 10px 10px 0;\n}\n.ld-001 .cup-inner {\n  position: absolute;\n  inset: 3px;\n  border-radius: 2px 2px 12px 12px;\n  overflow: hidden;\n}\n.ld-001 .cup-fill {\n  position: absolute;\n  left: -30%;\n  bottom: 0;\n  width: 160%;\n  height: 100%;\n  background: linear-gradient(180deg, var(--accent), var(--accent-2));\n  border-radius: 38% 42% 0 0;\n  animation: ld001-fill calc(3.2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-001 .cup-steam {\n  position: absolute;\n  top: -16px;\n  left: 50%;\n  width: 4px;\n  height: 12px;\n  border-radius: 99px;\n  background: var(--accent);\n  opacity: 0;\n  transform: translateX(-10px);\n  box-shadow: 10px -2px 0 var(--accent-2), 20px 1px 0 var(--accent);\n  animation: ld001-steam calc(2s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld001-fill {\n  0%, 100% { transform: translateY(96%) rotate(0deg); }\n  50% { transform: translateY(10%) rotate(180deg); }\n  85% { transform: translateY(12%) rotate(320deg); }\n}\n@keyframes ld001-steam {\n  0% { opacity: 0; transform: translate(-10px, 6px) scaleY(0.6); }\n  50% { opacity: 0.85; transform: translate(-10px, -4px) scaleY(1); }\n  100% { opacity: 0; transform: translate(-10px, -12px) scaleY(0.7); }\n}",
  "ld-002": ".ld-002 {\n  width: 58px;\n  height: 58px;\n  border-radius: 50%;\n  border: 2px solid var(--accent);\n  overflow: hidden;\n  background: var(--accent-soft);\n  box-shadow: inset 0 0 12px var(--accent-soft);\n}\n.ld-002::before,\n.ld-002::after {\n  content: \"\";\n  position: absolute;\n  width: 116px;\n  height: 116px;\n  left: 50%;\n  top: 44%;\n  background: var(--loader-surface);\n  border-radius: 42%;\n  transform: translate(-50%, -100%);\n  animation: ld002-wave calc(3.6s / var(--speed, 1)) linear infinite;\n}\n.ld-002::after {\n  border-radius: 38%;\n  opacity: 0.55;\n  top: 48%;\n  animation-duration: calc(2.5s / var(--speed, 1));\n  animation-direction: reverse;\n}\n@keyframes ld002-wave {\n  0% { transform: translate(-50%, -94%) rotate(0deg); }\n  50% { transform: translate(-50%, -106%) rotate(180deg); }\n  100% { transform: translate(-50%, -94%) rotate(360deg); }\n}",
  "ld-003": ".ld-003 {\n  width: 54px;\n  height: 54px;\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;\n  box-shadow: 0 8px 22px var(--accent-soft);\n  animation: ld003-morph calc(3.2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-003::after {\n  content: \"\";\n  position: absolute;\n  top: 11px;\n  left: 12px;\n  width: 14px;\n  height: 8px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.45);\n  transform: rotate(-28deg);\n}\n@keyframes ld003-morph {\n  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: rotate(0deg) scale(1); }\n  33% { border-radius: 34% 66% 62% 38% / 44% 58% 42% 56%; transform: rotate(90deg) scale(1.06); }\n  66% { border-radius: 55% 45% 40% 60% / 35% 65% 55% 45%; transform: rotate(210deg) scale(0.95); }\n}",
  "ld-004": ".ld-004 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: 52px;\n}\n.ld-004 span {\n  position: relative;\n  width: 8px;\n  height: 44px;\n}\n.ld-004 span::before,\n.ld-004 span::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n}\n.ld-004 span::before {\n  top: 0;\n  background: var(--accent);\n  animation: ld004-a calc(1.6s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-004 span::after {\n  bottom: 0;\n  background: var(--accent-2);\n  animation: ld004-b calc(1.6s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-004 span:nth-child(2)::before, .ld-004 span:nth-child(2)::after { animation-delay: calc(-0.22s / var(--speed, 1)); }\n.ld-004 span:nth-child(3)::before, .ld-004 span:nth-child(3)::after { animation-delay: calc(-0.44s / var(--speed, 1)); }\n.ld-004 span:nth-child(4)::before, .ld-004 span:nth-child(4)::after { animation-delay: calc(-0.66s / var(--speed, 1)); }\n.ld-004 span:nth-child(5)::before, .ld-004 span:nth-child(5)::after { animation-delay: calc(-0.88s / var(--speed, 1)); }\n.ld-004 span:nth-child(6)::before, .ld-004 span:nth-child(6)::after { animation-delay: calc(-1.10s / var(--speed, 1)); }\n@keyframes ld004-a {\n  0%, 100% { transform: translateY(0) scale(1); z-index: 2; }\n  50% { transform: translateY(36px) scale(0.65); z-index: 1; opacity: 0.55; }\n}\n@keyframes ld004-b {\n  0%, 100% { transform: translateY(0) scale(0.65); opacity: 0.55; }\n  50% { transform: translateY(-36px) scale(1); opacity: 1; }\n}",
  "ld-005": ".ld-005 {\n  width: 60px;\n  height: 60px;\n}\n.ld-005 span {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  border: 2.5px solid var(--accent);\n  opacity: 0;\n  animation: ld005-ripple calc(2.1s / var(--speed, 1)) cubic-bezier(0.2, 0.7, 0.4, 1) infinite;\n}\n.ld-005 span:nth-child(2) { border-color: var(--accent-2); animation-delay: calc(0.7s / var(--speed, 1)); }\n.ld-005 span:nth-child(3) { animation-delay: calc(1.4s / var(--speed, 1)); }\n.ld-005::after {\n  content: \"\";\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 10px;\n  height: 10px;\n  margin: -5px 0 0 -5px;\n  border-radius: 50%;\n  background: var(--accent);\n}\n@keyframes ld005-ripple {\n  0% { transform: scale(0.15); opacity: 0.95; }\n  100% { transform: scale(1); opacity: 0; }\n}",
  "ld-006": ".ld-006 {\n  width: 66px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.ld-006 span {\n  position: absolute;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 32% 32%, #ffffff 0%, var(--accent) 42%, var(--accent-2) 100%);\n}\n.ld-006 span:first-child {\n  animation: ld006-left calc(1.6s / var(--speed, 1)) cubic-bezier(0.65, 0, 0.35, 1) infinite;\n}\n.ld-006 span:last-child {\n  animation: ld006-right calc(1.6s / var(--speed, 1)) cubic-bezier(0.65, 0, 0.35, 1) infinite;\n}\n@keyframes ld006-left {\n  0%, 100% { transform: translateX(0) scale(1.15, 0.9); }\n  50% { transform: translateX(-20px) scale(0.85, 1.08); }\n}\n@keyframes ld006-right {\n  0%, 100% { transform: translateX(0) scale(1.15, 0.9); }\n  50% { transform: translateX(20px) scale(0.85, 1.08); }\n}",
  "ld-007": ".ld-007 {\n  width: 36px;\n  height: 56px;\n  border-top: 3px solid var(--loader-ink);\n  border-bottom: 3px solid var(--loader-ink);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  padding: 2px 0;\n  animation: ld007-flip calc(3s / var(--speed, 1)) cubic-bezier(0.7, 0, 0.3, 1) infinite;\n}\n.ld-007 .hg-top,\n.ld-007 .hg-bot {\n  width: 28px;\n  height: 22px;\n  border: 2px solid var(--loader-track);\n  overflow: hidden;\n  position: relative;\n}\n.ld-007 .hg-top {\n  clip-path: polygon(0 0, 100% 0, 56% 100%, 44% 100%);\n  background: var(--loader-track);\n}\n.ld-007 .hg-bot {\n  clip-path: polygon(44% 0, 56% 0, 100% 100%, 0 100%);\n  background: var(--loader-track);\n}\n.ld-007 .hg-top::after,\n.ld-007 .hg-bot::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(180deg, var(--accent), var(--accent-2));\n}\n.ld-007 .hg-top::after {\n  transform-origin: bottom;\n  animation: ld007-drain calc(3s / var(--speed, 1)) linear infinite;\n}\n.ld-007 .hg-bot::after {\n  transform-origin: bottom;\n  animation: ld007-fill calc(3s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld007-flip {\n  0%, 75% { transform: rotate(0deg); }\n  95%, 100% { transform: rotate(180deg); }\n}\n@keyframes ld007-drain {\n  0% { transform: scaleY(1); }\n  75%, 100% { transform: scaleY(0); }\n}\n@keyframes ld007-fill {\n  0% { transform: scaleY(0); }\n  75%, 100% { transform: scaleY(1); }\n}",
  "ld-008": ".ld-008 {\n  width: 58px;\n  height: 54px;\n  border-bottom: 3px solid var(--accent);\n  border-radius: 0 0 10px 10px;\n  overflow: hidden;\n}\n.ld-008 span {\n  position: absolute;\n  top: -12px;\n  width: 3px;\n  height: 12px;\n  border-radius: 99px;\n  background: linear-gradient(180deg, transparent, var(--accent));\n  animation: ld008-drop calc(1.1s / var(--speed, 1)) ease-in infinite;\n}\n.ld-008 span:nth-child(1) { left: 10px; animation-delay: 0s; }\n.ld-008 span:nth-child(2) { left: 22px; background: linear-gradient(180deg, transparent, var(--accent-2)); animation-delay: calc(0.28s / var(--speed, 1)); }\n.ld-008 span:nth-child(3) { left: 34px; animation-delay: calc(0.55s / var(--speed, 1)); }\n.ld-008 span:nth-child(4) { left: 46px; background: linear-gradient(180deg, transparent, var(--accent-2)); animation-delay: calc(0.18s / var(--speed, 1)); }\n.ld-008::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 10px;\n  background: var(--accent-soft);\n  animation: ld008-level calc(2.2s / var(--speed, 1)) ease-in-out infinite alternate;\n}\n@keyframes ld008-drop {\n  0% { transform: translateY(0); opacity: 0; }\n  20% { opacity: 1; }\n  90% { transform: translateY(52px); opacity: 1; }\n  100% { transform: translateY(56px); opacity: 0; }\n}\n@keyframes ld008-level {\n  from { height: 6px; }\n  to { height: 22px; }\n}",
  "ld-009": ".ld-009 {\n  width: 44px;\n  height: 58px;\n  border: 2px solid var(--loader-track);\n  border-radius: 22px;\n  overflow: hidden;\n  background: var(--accent-soft);\n}\n.ld-009 span {\n  position: absolute;\n  bottom: -10px;\n  border-radius: 50%;\n  border: 2px solid var(--accent);\n  background: rgba(255, 255, 255, 0.25);\n  animation: ld009-rise calc(2s / var(--speed, 1)) ease-in infinite;\n}\n.ld-009 span:nth-child(1) { width: 10px; height: 10px; left: 8px; animation-delay: 0s; }\n.ld-009 span:nth-child(2) { width: 14px; height: 14px; left: 19px; border-color: var(--accent-2); animation-delay: calc(0.55s / var(--speed, 1)); }\n.ld-009 span:nth-child(3) { width: 8px; height: 8px; left: 26px; animation-delay: calc(1.1s / var(--speed, 1)); }\n.ld-009 span:nth-child(4) { width: 11px; height: 11px; left: 12px; border-color: var(--accent-2); animation-delay: calc(1.5s / var(--speed, 1)); }\n@keyframes ld009-rise {\n  0% { transform: translate(0, 0) scale(0.5); opacity: 0; }\n  25% { opacity: 1; }\n  50% { transform: translate(3px, -30px) scale(0.95); }\n  100% { transform: translate(-3px, -68px) scale(1.1); opacity: 0; }\n}",
  "ld-010": ".ld-010 {\n  width: 28px;\n  height: 58px;\n  border: 2.5px solid var(--loader-ink);\n  border-radius: 14px;\n  overflow: hidden;\n  padding: 2px;\n}\n.ld-010 .tide-bar {\n  position: absolute;\n  left: 2px;\n  right: 2px;\n  bottom: 2px;\n  border-radius: 4px 4px 10px 10px;\n  background: linear-gradient(180deg, var(--accent), var(--accent-2));\n  animation: ld010-tide calc(2.4s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-010::after {\n  content: \"\";\n  position: absolute;\n  right: 4px;\n  top: 10px;\n  width: 6px;\n  height: 2px;\n  background: var(--loader-ink);\n  box-shadow: 0 10px 0 var(--loader-ink), 0 20px 0 var(--loader-ink), 0 30px 0 var(--loader-ink);\n  opacity: 0.55;\n}\n@keyframes ld010-tide {\n  0%, 100% { height: 18%; }\n  50% { height: 88%; }\n}",
  "ld-011": ".ld-011 {\n  width: 64px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.ld-011 span {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: var(--accent);\n  box-shadow: inset 0 0 0 5px var(--accent-soft);\n}\n.ld-011 span:nth-child(1) {\n  animation: ld011-split-l calc(2.2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-011 span:nth-child(2) {\n  background: var(--accent-2);\n  animation: ld011-split-r calc(2.2s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld011-split-l {\n  0%, 100% { transform: translateX(0) scale(1); border-radius: 50%; }\n  35% { transform: translateX(-8px) scale(1.2, 0.78); border-radius: 48% 52% 52% 48%; }\n  65% { transform: translateX(-18px) scale(0.85); border-radius: 50%; }\n}\n@keyframes ld011-split-r {\n  0%, 100% { transform: translateX(0) scale(1); border-radius: 50%; }\n  35% { transform: translateX(8px) scale(1.2, 0.78); border-radius: 52% 48% 48% 52%; }\n  65% { transform: translateX(18px) scale(0.85); border-radius: 50%; }\n}",
  "ld-012": ".ld-012 {\n  width: 44px;\n  height: 44px;\n  transform: rotate(45deg);\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n.ld-012 span {\n  position: relative;\n  perspective: 120px;\n}\n.ld-012 span::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background: var(--accent);\n  transform-origin: 100% 100%;\n  animation: ld012-fold calc(2.4s / var(--speed, 1)) linear infinite;\n}\n.ld-012 span:nth-child(2) { transform: rotate(90deg); }\n.ld-012 span:nth-child(2)::before { background: var(--accent-2); animation-delay: calc(0.3s / var(--speed, 1)); }\n.ld-012 span:nth-child(4) { transform: rotate(180deg); }\n.ld-012 span:nth-child(4)::before { animation-delay: calc(0.6s / var(--speed, 1)); }\n.ld-012 span:nth-child(3) { transform: rotate(270deg); }\n.ld-012 span:nth-child(3)::before { background: var(--accent-2); animation-delay: calc(0.9s / var(--speed, 1)); }\n@keyframes ld012-fold {\n  0%, 10% { transform: rotateX(-180deg); opacity: 0; }\n  25%, 75% { transform: rotateX(0deg); opacity: 1; }\n  90%, 100% { transform: rotateY(180deg); opacity: 0; }\n}",
  "ld-013": ".ld-013 {\n  width: 48px;\n  height: 48px;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 4px;\n  transform: rotateX(55deg) rotateZ(45deg);\n}\n.ld-013 span {\n  border-radius: 3px;\n  background: var(--accent);\n  box-shadow: 2px 2px 0 var(--accent-2);\n  animation: ld013-iso calc(1.5s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-013 span:nth-child(2), .ld-013 span:nth-child(4) { animation-delay: calc(0.15s / var(--speed, 1)); }\n.ld-013 span:nth-child(3), .ld-013 span:nth-child(5), .ld-013 span:nth-child(7) { animation-delay: calc(0.3s / var(--speed, 1)); }\n.ld-013 span:nth-child(6), .ld-013 span:nth-child(8) { animation-delay: calc(0.45s / var(--speed, 1)); }\n.ld-013 span:nth-child(9) { animation-delay: calc(0.6s / var(--speed, 1)); }\n@keyframes ld013-iso {\n  0%, 100% { transform: translateZ(0) scale(1); opacity: 0.45; }\n  50% { transform: translate(-4px, -4px) scale(1.08); opacity: 1; }\n}",
  "ld-014": ".ld-014 {\n  width: 60px;\n  height: 54px;\n}\n.ld-014 span {\n  position: absolute;\n  width: 16px;\n  height: 18px;\n  background: var(--accent);\n  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);\n  animation: ld014-hex calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-014 span:nth-child(1) { top: 18px; left: 22px; background: var(--accent-2); animation-delay: 0s; }\n.ld-014 span:nth-child(2) { top: 2px; left: 13px; animation-delay: calc(0.15s / var(--speed, 1)); }\n.ld-014 span:nth-child(3) { top: 2px; left: 31px; animation-delay: calc(0.3s / var(--speed, 1)); }\n.ld-014 span:nth-child(4) { top: 18px; left: 40px; animation-delay: calc(0.45s / var(--speed, 1)); }\n.ld-014 span:nth-child(5) { top: 34px; left: 31px; animation-delay: calc(0.6s / var(--speed, 1)); }\n.ld-014 span:nth-child(6) { top: 34px; left: 13px; animation-delay: calc(0.75s / var(--speed, 1)); }\n.ld-014 span:nth-child(7) { top: 18px; left: 4px; animation-delay: calc(0.9s / var(--speed, 1)); }\n@keyframes ld014-hex {\n  0%, 100% { transform: scale(0.55); opacity: 0.35; }\n  50% { transform: scale(1); opacity: 1; }\n}",
  "ld-015": ".ld-015 {\n  width: 52px;\n  height: 52px;\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n  animation: ld015-morph calc(2.4s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld015-morph {\n  0%, 100% { clip-path: polygon(50% 4%, 96% 92%, 4% 92%); transform: rotate(0deg); }\n  33% { clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%); transform: rotate(120deg); }\n  66% { clip-path: polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%); transform: rotate(240deg); }\n}",
  "ld-016": ".ld-016 {\n  width: 36px;\n  height: 36px;\n  transform-style: preserve-3d;\n  animation: ld016-spin calc(3.2s / var(--speed, 1)) linear infinite;\n}\n.ld-016 span {\n  position: absolute;\n  inset: 0;\n  border: 2px solid var(--accent);\n  background: var(--accent-soft);\n}\n.ld-016 span:nth-child(1) { transform: translateZ(18px); }\n.ld-016 span:nth-child(2) { transform: rotateY(180deg) translateZ(18px); }\n.ld-016 span:nth-child(3) { transform: rotateY(90deg) translateZ(18px); border-color: var(--accent-2); }\n.ld-016 span:nth-child(4) { transform: rotateY(-90deg) translateZ(18px); border-color: var(--accent-2); }\n.ld-016 span:nth-child(5) { transform: rotateX(90deg) translateZ(18px); }\n.ld-016 span:nth-child(6) { transform: rotateX(-90deg) translateZ(18px); }\n@keyframes ld016-spin {\n  0% { transform: rotateX(0deg) rotateY(0deg); }\n  100% { transform: rotateX(360deg) rotateY(360deg); }\n}",
  "ld-017": ".ld-017 {\n  width: 48px;\n  height: 48px;\n  animation: ld017-spin calc(2.4s / var(--speed, 1)) cubic-bezier(0.6, 0, 0.4, 1) infinite;\n}\n.ld-017 span {\n  position: absolute;\n  width: 18px;\n  height: 18px;\n  border-radius: 3px;\n  background: var(--accent);\n  transform: rotate(45deg);\n}\n.ld-017 span:nth-child(1) { top: 2px; left: 15px; animation: ld017-p1 calc(2.4s / var(--speed, 1)) ease-in-out infinite; }\n.ld-017 span:nth-child(2) { top: 15px; right: 2px; background: var(--accent-2); animation: ld017-p2 calc(2.4s / var(--speed, 1)) ease-in-out infinite; }\n.ld-017 span:nth-child(3) { bottom: 2px; left: 15px; animation: ld017-p3 calc(2.4s / var(--speed, 1)) ease-in-out infinite; }\n.ld-017 span:nth-child(4) { top: 15px; left: 2px; background: var(--accent-2); animation: ld017-p4 calc(2.4s / var(--speed, 1)) ease-in-out infinite; }\n@keyframes ld017-spin {\n  0%, 20% { transform: rotate(0deg); }\n  50%, 70% { transform: rotate(90deg); }\n  100% { transform: rotate(180deg); }\n}\n@keyframes ld017-p1 { 0%, 100% { transform: rotate(45deg) translate(0, 0); } 50% { transform: rotate(45deg) translate(-4px, -4px); } }\n@keyframes ld017-p2 { 0%, 100% { transform: rotate(45deg) translate(0, 0); } 50% { transform: rotate(45deg) translate(4px, -4px); } }\n@keyframes ld017-p3 { 0%, 100% { transform: rotate(45deg) translate(0, 0); } 50% { transform: rotate(45deg) translate(4px, 4px); } }\n@keyframes ld017-p4 { 0%, 100% { transform: rotate(45deg) translate(0, 0); } 50% { transform: rotate(45deg) translate(-4px, 4px); } }",
  "ld-018": ".ld-018 {\n  width: 50px;\n  height: 50px;\n}\n.ld-018 span {\n  position: absolute;\n  inset: 0;\n  animation: ld018-shift calc(2.2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-018 span:nth-child(1) {\n  background: var(--accent);\n  clip-path: polygon(0 0, 100% 0, 50% 50%);\n  --dx: 0px; --dy: -7px;\n}\n.ld-018 span:nth-child(2) {\n  background: var(--accent-2);\n  clip-path: polygon(100% 0, 100% 100%, 50% 50%);\n  --dx: 7px; --dy: 0px;\n  animation-delay: calc(0.2s / var(--speed, 1));\n}\n.ld-018 span:nth-child(3) {\n  background: var(--accent);\n  opacity: 0.78;\n  clip-path: polygon(0 100%, 100% 100%, 50% 50%);\n  --dx: 0px; --dy: 7px;\n  animation-delay: calc(0.4s / var(--speed, 1));\n}\n.ld-018 span:nth-child(4) {\n  background: var(--accent-2);\n  opacity: 0.78;\n  clip-path: polygon(0 0, 0 100%, 50% 50%);\n  --dx: -7px; --dy: 0px;\n  animation-delay: calc(0.6s / var(--speed, 1));\n}\n@keyframes ld018-shift {\n  0%, 100% { transform: translate(0, 0); }\n  50% { transform: translate(var(--dx), var(--dy)); }\n}",
  "ld-019": ".ld-019 {\n  width: 56px;\n  height: 56px;\n  display: grid;\n  place-items: center;\n}\n.ld-019 span {\n  position: absolute;\n  border: 2.5px solid var(--accent);\n  border-radius: 5px;\n  animation: ld019-turn calc(2.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-019 span:nth-child(1) { width: 52px; height: 52px; animation-delay: 0s; }\n.ld-019 span:nth-child(2) { width: 38px; height: 38px; border-color: var(--accent-2); animation-delay: calc(0.18s / var(--speed, 1)); }\n.ld-019 span:nth-child(3) { width: 24px; height: 24px; animation-delay: calc(0.36s / var(--speed, 1)); }\n.ld-019 span:nth-child(4) { width: 10px; height: 10px; background: var(--accent-2); border-color: var(--accent-2); animation-delay: calc(0.54s / var(--speed, 1)); }\n@keyframes ld019-turn {\n  0%, 100% { transform: rotate(0deg); }\n  50% { transform: rotate(180deg); }\n}",
  "ld-020": ".ld-020 {\n  width: 56px;\n  height: 56px;\n  animation: ld020-spin calc(6s / var(--speed, 1)) linear infinite;\n}\n.ld-020 span {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 14px;\n  height: 24px;\n  margin: -24px 0 0 -7px;\n  border-radius: 50% 50% 50% 50% / 70% 70% 30% 30%;\n  border: 2px solid var(--accent);\n  background: var(--accent-soft);\n  transform-origin: 50% 100%;\n  animation: ld020-bloom calc(2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-020 span:nth-child(1) { --r: 0deg; }\n.ld-020 span:nth-child(2) { --r: 45deg; border-color: var(--accent-2); }\n.ld-020 span:nth-child(3) { --r: 90deg; }\n.ld-020 span:nth-child(4) { --r: 135deg; border-color: var(--accent-2); }\n.ld-020 span:nth-child(5) { --r: 180deg; }\n.ld-020 span:nth-child(6) { --r: 225deg; border-color: var(--accent-2); }\n.ld-020 span:nth-child(7) { --r: 270deg; }\n.ld-020 span:nth-child(8) { --r: 315deg; border-color: var(--accent-2); }\n@keyframes ld020-spin { to { transform: rotate(360deg); } }\n@keyframes ld020-bloom {\n  0%, 100% { transform: rotate(var(--r)) scale(0.65); opacity: 0.55; }\n  50% { transform: rotate(var(--r)) scale(1.05) translateY(-3px); opacity: 1; }\n}",
  "ld-021": ".ld-021 {\n  width: 58px;\n  height: 58px;\n  display: grid;\n  place-items: center;\n}\n.ld-021 span {\n  position: absolute;\n  clip-path: polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%);\n  animation: ld021-spin calc(3s / var(--speed, 1)) linear infinite;\n}\n.ld-021 span:nth-child(1) { width: 56px; height: 56px; background: var(--accent); opacity: 0.28; }\n.ld-021 span:nth-child(2) { width: 40px; height: 40px; background: var(--accent-2); opacity: 0.55; animation-direction: reverse; animation-duration: calc(2.2s / var(--speed, 1)); }\n.ld-021 span:nth-child(3) { width: 22px; height: 22px; background: var(--accent); animation-duration: calc(1.5s / var(--speed, 1)); }\n@keyframes ld021-spin {\n  0% { transform: rotate(0deg) scale(1); }\n  50% { transform: rotate(180deg) scale(0.86); }\n  100% { transform: rotate(360deg) scale(1); }\n}",
  "ld-022": ".ld-022 {\n  width: 52px;\n  height: 52px;\n  animation: ld022-spin calc(1.8s / var(--speed, 1)) cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;\n}\n.ld-022 span {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  top: 2px;\n  left: 26px;\n  transform-origin: 0 24px;\n  clip-path: polygon(0 100%, 0 0, 100% 45%);\n  background: var(--accent);\n}\n.ld-022 span:nth-child(2) { transform: rotate(90deg); background: var(--accent-2); }\n.ld-022 span:nth-child(3) { transform: rotate(180deg); opacity: 0.8; }\n.ld-022 span:nth-child(4) { transform: rotate(270deg); background: var(--accent-2); opacity: 0.8; }\n@keyframes ld022-spin { to { transform: rotate(360deg); } }",
  "ld-023": ".ld-023 {\n  width: 64px;\n  height: 64px;\n  display: grid;\n  place-items: center;\n}\n.ld-023 .sun {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: var(--accent);\n  box-shadow: 0 0 12px var(--accent);\n}\n.ld-023 .orbit {\n  position: absolute;\n  border-radius: 50%;\n  border: 1.5px solid var(--loader-track);\n  animation: ld023-orbit linear infinite;\n}\n.ld-023 .orbit::after {\n  content: \"\";\n  position: absolute;\n  top: -3.5px;\n  left: 50%;\n  width: 7px;\n  height: 7px;\n  margin-left: -3.5px;\n  border-radius: 50%;\n  background: var(--accent);\n}\n.ld-023 .o1 { width: 28px; height: 28px; animation-duration: calc(1.4s / var(--speed, 1)); }\n.ld-023 .o2 { width: 44px; height: 44px; animation-duration: calc(2.4s / var(--speed, 1)); }\n.ld-023 .o2::after { background: var(--accent-2); }\n.ld-023 .o3 { width: 60px; height: 60px; animation-duration: calc(3.8s / var(--speed, 1)); }\n@keyframes ld023-orbit { to { transform: rotate(360deg); } }",
  "ld-024": ".ld-024 {\n  width: 56px;\n  height: 56px;\n  animation: ld024-spin calc(1.6s / var(--speed, 1)) linear infinite;\n}\n.ld-024 span {\n  position: absolute;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  top: 50%;\n  margin-top: -8px;\n}\n.ld-024 span:first-child {\n  left: 4px;\n  background: var(--accent);\n  box-shadow: 0 0 14px var(--accent);\n  animation: ld024-pulse calc(1.6s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-024 span:last-child {\n  right: 4px;\n  background: var(--accent-2);\n  box-shadow: 0 0 14px var(--accent-2);\n  animation: ld024-pulse calc(1.6s / var(--speed, 1)) ease-in-out infinite reverse;\n}\n@keyframes ld024-spin { to { transform: rotate(360deg); } }\n@keyframes ld024-pulse {\n  0%, 100% { transform: scale(1); }\n  50% { transform: scale(0.7); }\n}",
  "ld-025": ".ld-025 {\n  width: 62px;\n  height: 62px;\n  display: grid;\n  place-items: center;\n}\n.ld-025 .core {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--accent);\n  box-shadow: 0 0 10px var(--accent);\n}\n.ld-025 .ring {\n  position: absolute;\n  width: 58px;\n  height: 22px;\n  border-radius: 50%;\n  border: 2px solid var(--accent-soft);\n}\n.ld-025 .ring::after {\n  content: \"\";\n  position: absolute;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--accent-2);\n  top: -4px;\n  left: 50%;\n  animation: ld025-e calc(1.8s / var(--speed, 1)) linear infinite;\n  transform-origin: 0 15px;\n}\n.ld-025 .r1 { transform: rotate(0deg); }\n.ld-025 .r2 { transform: rotate(60deg); }\n.ld-025 .r2::after { background: var(--accent); animation-delay: calc(-0.6s / var(--speed, 1)); }\n.ld-025 .r3 { transform: rotate(120deg); }\n.ld-025 .r3::after { animation-delay: calc(-1.2s / var(--speed, 1)); }\n@keyframes ld025-e {\n  0% { transform: translate(-26px, 9px); }\n  25% { transform: translate(0px, -1px); }\n  50% { transform: translate(26px, 9px); }\n  75% { transform: translate(0px, 21px); }\n  100% { transform: translate(-26px, 9px); }\n}",
  "ld-026": ".ld-026 {\n  width: 54px;\n  height: 54px;\n  border-radius: 50%;\n  background: radial-gradient(circle, var(--accent), var(--accent-2));\n  box-shadow: 0 0 18px var(--accent-soft);\n  overflow: hidden;\n}\n.ld-026::after {\n  content: \"\";\n  position: absolute;\n  inset: 3px;\n  border-radius: 50%;\n  background: var(--loader-surface);\n  animation: ld026-eclipse calc(2.6s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld026-eclipse {\n  0% { transform: translate(-54px, 0); }\n  45%, 55% { transform: translate(0, 0); }\n  100% { transform: translate(54px, 0); }\n}",
  "ld-027": ".ld-027 {\n  width: 62px;\n  height: 62px;\n  display: grid;\n  place-items: center;\n}\n.ld-027 span {\n  position: absolute;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  border: 2px solid var(--accent);\n  animation: ld027-pulse calc(1.8s / var(--speed, 1)) ease-out infinite;\n}\n.ld-027 span:nth-child(2) {\n  border-color: var(--accent-2);\n  animation-delay: calc(0.6s / var(--speed, 1));\n}\n.ld-027 span:nth-child(3) {\n  animation-delay: calc(1.2s / var(--speed, 1));\n}\n.ld-027::before {\n  content: \"\";\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--loader-ink);\n  box-shadow: 0 0 12px var(--accent);\n}\n@keyframes ld027-pulse {\n  0% { transform: rotateX(68deg) scale(0.15); opacity: 1; }\n  100% { transform: rotateX(68deg) scale(1.15); opacity: 0; }\n}",
  "ld-028": ".ld-028 {\n  width: 58px;\n  height: 58px;\n  border-radius: 50%;\n  background: conic-gradient(from 0deg, transparent 10%, var(--accent) 45%, var(--accent-2) 78%, transparent 100%);\n  animation: ld028-swirl calc(1.2s / var(--speed, 1)) linear infinite;\n  display: grid;\n  place-items: center;\n}\n.ld-028::after {\n  content: \"\";\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: var(--loader-surface);\n  box-shadow: 0 0 10px rgba(0, 0, 0, 0.45);\n}\n@keyframes ld028-swirl { to { transform: rotate(360deg); } }",
  "ld-029": ".ld-029 {\n  width: 66px;\n  height: 48px;\n  display: grid;\n  place-items: center;\n}\n.ld-029 .planet {\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 30% 30%, var(--accent-2), var(--accent));\n  z-index: 2;\n}\n.ld-029 .belt {\n  position: absolute;\n  width: 62px;\n  height: 18px;\n  border-radius: 50%;\n  border: 3px solid var(--accent);\n  border-top-color: transparent;\n  transform: rotate(-22deg);\n  z-index: 3;\n  animation: ld029-wobble calc(2.4s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-029 .belt::before {\n  content: \"\";\n  position: absolute;\n  inset: -3px;\n  border-radius: 50%;\n  border: 3px dashed var(--accent-2);\n  opacity: 0.55;\n  animation: ld029-ring calc(2s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld029-wobble {\n  0%, 100% { transform: rotate(-24deg) scaleY(1); }\n  50% { transform: rotate(-14deg) scaleY(1.12); }\n}\n@keyframes ld029-ring { to { transform: rotate(360deg); } }",
  "ld-030": ".ld-030 {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: conic-gradient(transparent 20%, var(--accent-soft) 65%, var(--accent) 95%, #ffffff 100%);\n  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px));\n  mask: radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px));\n  animation: ld030-comet calc(1.1s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld030-comet { to { transform: rotate(360deg); } }",
  "ld-031": ".ld-031 {\n  width: 58px;\n  height: 58px;\n  perspective: 220px;\n}\n.ld-031 span {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  border: 2.5px solid transparent;\n}\n.ld-031 span:nth-child(1) {\n  border-top-color: var(--accent);\n  border-bottom-color: var(--accent);\n  animation: ld031-x calc(1.6s / var(--speed, 1)) linear infinite;\n}\n.ld-031 span:nth-child(2) {\n  inset: 6px;\n  border-left-color: var(--accent-2);\n  border-right-color: var(--accent-2);\n  animation: ld031-y calc(1.9s / var(--speed, 1)) linear infinite;\n}\n.ld-031 span:nth-child(3) {\n  inset: 12px;\n  border-top-color: var(--loader-ink);\n  animation: ld031-z calc(1.3s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld031-x { to { transform: rotateX(360deg) rotateZ(180deg); } }\n@keyframes ld031-y { to { transform: rotateY(360deg) rotateZ(-180deg); } }\n@keyframes ld031-z { to { transform: rotateZ(360deg); } }",
  "ld-032": ".ld-032 {\n  width: 60px;\n  height: 60px;\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n  border-radius: 50%;\n}\n.ld-032 span {\n  position: absolute;\n  width: 58px;\n  height: 58px;\n  border-radius: 50%;\n  border: 2px dashed var(--accent);\n  animation: ld032-warp calc(1.6s / var(--speed, 1)) ease-in infinite;\n}\n.ld-032 span:nth-child(2) { border-color: var(--accent-2); animation-delay: calc(0.4s / var(--speed, 1)); }\n.ld-032 span:nth-child(3) { animation-delay: calc(0.8s / var(--speed, 1)); }\n.ld-032 span:nth-child(4) { border-color: var(--accent-2); animation-delay: calc(1.2s / var(--speed, 1)); }\n@keyframes ld032-warp {\n  0% { transform: scale(0.08) rotate(0deg); opacity: 0; }\n  30% { opacity: 1; }\n  100% { transform: scale(1.25) rotate(60deg); opacity: 0; }\n}",
  "ld-033": ".ld-033 {\n  width: 52px;\n  height: 52px;\n  animation: ld033-rot calc(1.9s / var(--speed, 1)) linear infinite;\n}\n.ld-033 svg {\n  width: 100%;\n  height: 100%;\n}\n.ld-033 circle {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 4.5;\n  stroke-linecap: round;\n  stroke-dasharray: 1, 150;\n  stroke-dashoffset: 0;\n  animation: ld033-dash calc(1.4s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld033-rot { to { transform: rotate(360deg); } }\n@keyframes ld033-dash {\n  0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; }\n  50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }\n  100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; }\n}",
  "ld-034": ".ld-034 {\n  width: 48px;\n  height: 48px;\n}\n.ld-034 span {\n  position: absolute;\n  top: 0;\n  left: 50%;\n  width: 4px;\n  height: 13px;\n  margin-left: -2px;\n  border-radius: 4px;\n  background: var(--loader-ink);\n  transform-origin: 50% 24px;\n  opacity: 0.15;\n  animation: ld034-fade calc(1.2s / var(--speed, 1)) linear infinite;\n}\n.ld-034 span:nth-child(1) { transform: rotate(0deg); animation-delay: calc(-1.1s / var(--speed, 1)); }\n.ld-034 span:nth-child(2) { transform: rotate(30deg); animation-delay: calc(-1.0s / var(--speed, 1)); }\n.ld-034 span:nth-child(3) { transform: rotate(60deg); animation-delay: calc(-0.9s / var(--speed, 1)); }\n.ld-034 span:nth-child(4) { transform: rotate(90deg); animation-delay: calc(-0.8s / var(--speed, 1)); }\n.ld-034 span:nth-child(5) { transform: rotate(120deg); animation-delay: calc(-0.7s / var(--speed, 1)); }\n.ld-034 span:nth-child(6) { transform: rotate(150deg); animation-delay: calc(-0.6s / var(--speed, 1)); }\n.ld-034 span:nth-child(7) { transform: rotate(180deg); animation-delay: calc(-0.5s / var(--speed, 1)); }\n.ld-034 span:nth-child(8) { transform: rotate(210deg); animation-delay: calc(-0.4s / var(--speed, 1)); }\n.ld-034 span:nth-child(9) { transform: rotate(240deg); animation-delay: calc(-0.3s / var(--speed, 1)); }\n.ld-034 span:nth-child(10) { transform: rotate(270deg); animation-delay: calc(-0.2s / var(--speed, 1)); }\n.ld-034 span:nth-child(11) { transform: rotate(300deg); animation-delay: calc(-0.1s / var(--speed, 1)); }\n.ld-034 span:nth-child(12) { transform: rotate(330deg); animation-delay: 0s; }\n@keyframes ld034-fade {\n  0% { opacity: 1; background: var(--accent); }\n  100% { opacity: 0.14; background: var(--loader-ink); }\n}",
  "ld-035": ".ld-035 {\n  width: 52px;\n  height: 52px;\n}\n.ld-035 span {\n  position: absolute;\n  inset: 0;\n  animation: ld035-chase calc(2s / var(--speed, 1)) cubic-bezier(0.5, 0.1, 0.5, 0.9) infinite;\n}\n.ld-035 span::after {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 50%;\n  width: 7px;\n  height: 7px;\n  margin-left: -3.5px;\n  border-radius: 50%;\n  background: var(--accent);\n}\n.ld-035 span:nth-child(2) { animation-delay: calc(0.12s / var(--speed, 1)); }\n.ld-035 span:nth-child(3) { animation-delay: calc(0.24s / var(--speed, 1)); }\n.ld-035 span:nth-child(4) { animation-delay: calc(0.36s / var(--speed, 1)); }\n.ld-035 span:nth-child(5) { animation-delay: calc(0.48s / var(--speed, 1)); }\n.ld-035 span:nth-child(6) { animation-delay: calc(0.60s / var(--speed, 1)); }\n@keyframes ld035-chase {\n  0% { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}",
  "ld-036": ".ld-036 {\n  width: 54px;\n  height: 54px;\n  border-radius: 50%;\n  border: 3.5px solid transparent;\n  border-top-color: var(--accent);\n  border-bottom-color: var(--accent);\n  animation: ld036-cw calc(1.3s / var(--speed, 1)) linear infinite;\n}\n.ld-036::after {\n  content: \"\";\n  position: absolute;\n  inset: 7px;\n  border-radius: 50%;\n  border: 3.5px solid transparent;\n  border-left-color: var(--accent-2);\n  border-right-color: var(--accent-2);\n  animation: ld036-ccw calc(0.95s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld036-cw { to { transform: rotate(360deg); } }\n@keyframes ld036-ccw { to { transform: rotate(-360deg); } }",
  "ld-037": ".ld-037 {\n  width: 72px;\n  height: 16px;\n  border-radius: 99px;\n  background: var(--loader-track);\n  overflow: hidden;\n  padding: 2px;\n}\n.ld-037 span {\n  display: block;\n  height: 12px;\n  width: 12px;\n  border-radius: 99px;\n  background: linear-gradient(90deg, var(--accent), var(--accent-2));\n  animation: ld037-pill calc(1.5s / var(--speed, 1)) cubic-bezier(0.65, 0, 0.35, 1) infinite;\n}\n@keyframes ld037-pill {\n  0%, 100% { width: 14px; transform: translateX(0); }\n  35% { width: 42px; transform: translateX(14px); }\n  50% { width: 14px; transform: translateX(54px); }\n  85% { width: 42px; transform: translateX(14px); }\n}",
  "ld-038": ".ld-038 {\n  width: 56px;\n  height: 56px;\n  display: grid;\n  place-items: center;\n}\n.ld-038 span {\n  position: absolute;\n  border-radius: 50%;\n  background: var(--accent);\n}\n.ld-038 span:first-child {\n  width: 52px;\n  height: 52px;\n  opacity: 0.22;\n  animation: ld038-outer calc(2.4s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-038 span:last-child {\n  width: 24px;\n  height: 24px;\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n  animation: ld038-inner calc(2.4s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld038-outer {\n  0%, 100% { transform: scale(0.65); opacity: 0.35; }\n  50% { transform: scale(1.1); opacity: 0.12; }\n}\n@keyframes ld038-inner {\n  0%, 100% { transform: scale(0.85); }\n  50% { transform: scale(1.18); }\n}",
  "ld-039": ".ld-039 {\n  width: 54px;\n  height: 54px;\n  border-radius: 50%;\n  border: 1.5px solid var(--loader-track);\n}\n.ld-039::after {\n  content: \"\";\n  position: absolute;\n  inset: -1.5px;\n  border-radius: 50%;\n  border: 1.5px solid transparent;\n  border-top-color: var(--accent);\n  animation: ld039-sweep calc(0.95s / var(--speed, 1)) cubic-bezier(0.55, 0.15, 0.45, 0.85) infinite;\n}\n@keyframes ld039-sweep { to { transform: rotate(360deg); } }",
  "ld-040": ".ld-040 {\n  width: 52px;\n  height: 52px;\n  display: grid;\n  place-items: center;\n}\n.ld-040 .iris {\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  border: 2.5px solid var(--accent);\n  animation: ld040-iris calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-040 span {\n  position: absolute;\n  width: 12px;\n  height: 12px;\n  border: 2.5px solid var(--loader-ink);\n  animation: ld040-corner calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-040 span:nth-child(2) { top: 0; left: 0; border-right: none; border-bottom: none; --dx: 5px; --dy: 5px; }\n.ld-040 span:nth-child(3) { top: 0; right: 0; border-left: none; border-bottom: none; --dx: -5px; --dy: 5px; }\n.ld-040 span:nth-child(4) { bottom: 0; right: 0; border-left: none; border-top: none; --dx: -5px; --dy: -5px; }\n.ld-040 span:nth-child(5) { bottom: 0; left: 0; border-right: none; border-top: none; --dx: 5px; --dy: -5px; }\n@keyframes ld040-iris {\n  0%, 100% { transform: scale(1); border-color: var(--accent); }\n  50% { transform: scale(0.65); border-color: var(--accent-2); }\n}\n@keyframes ld040-corner {\n  0%, 100% { transform: translate(0, 0); }\n  50% { transform: translate(var(--dx), var(--dy)); }\n}",
  "ld-041": ".ld-041 {\n  width: 68px;\n  height: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.ld-041 span {\n  width: 11px;\n  height: 11px;\n  border-radius: 50%;\n  background: var(--accent);\n  animation: ld041-hop calc(1.2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-041 span:nth-child(2) { background: var(--accent-2); animation-delay: calc(0.15s / var(--speed, 1)); }\n.ld-041 span:nth-child(3) { animation-delay: calc(0.3s / var(--speed, 1)); }\n.ld-041 span:nth-child(4) { background: var(--accent-2); animation-delay: calc(0.45s / var(--speed, 1)); }\n@keyframes ld041-hop {\n  0%, 100% { transform: translateY(0) scale(0.85); opacity: 0.45; }\n  50% { transform: translateY(-9px) scale(1.15); opacity: 1; }\n}",
  "ld-042": ".ld-042 {\n  width: 54px;\n  height: 54px;\n  animation: ld042-spin calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-042 span {\n  position: absolute;\n  inset: 4px;\n  border-radius: 50%;\n  border: 4px solid transparent;\n}\n.ld-042 span:first-child {\n  border-top-color: var(--accent);\n  animation: ld042-top calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-042 span:last-child {\n  border-bottom-color: var(--accent-2);\n  animation: ld042-bot calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld042-spin { to { transform: rotate(360deg); } }\n@keyframes ld042-top { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }\n@keyframes ld042-bot { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(5px); } }",
  "ld-043": ".ld-043 {\n  width: 44px;\n  height: 44px;\n  display: grid;\n  place-items: center;\n  animation: ld043-snap calc(1.8s / var(--speed, 1)) cubic-bezier(0.75, 0, 0.25, 1) infinite;\n}\n.ld-043::before,\n.ld-043::after {\n  content: \"\";\n  position: absolute;\n  border-radius: 4px;\n  background: var(--accent);\n}\n.ld-043::before { width: 40px; height: 11px; }\n.ld-043::after { width: 11px; height: 40px; background: var(--accent-2); }\n@keyframes ld043-snap {\n  0%, 15% { transform: rotate(0deg) scale(1); }\n  50%, 65% { transform: rotate(90deg) scale(0.82); }\n  100% { transform: rotate(180deg) scale(1); }\n}",
  "ld-044": ".ld-044 {\n  width: 72px;\n  height: 48px;\n  border-top: 3px solid var(--loader-ink);\n  display: flex;\n  justify-content: center;\n  gap: 1px;\n}\n.ld-044 span {\n  position: relative;\n  width: 11px;\n  height: 40px;\n  transform-origin: top center;\n}\n.ld-044 span::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 50%;\n  width: 1.5px;\n  height: 28px;\n  background: var(--loader-track);\n}\n.ld-044 span::after {\n  content: \"\";\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 11px;\n  height: 11px;\n  border-radius: 50%;\n  background: var(--accent);\n}\n.ld-044 span:first-child {\n  animation: ld044-left calc(1.3s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-044 span:last-child {\n  animation: ld044-right calc(1.3s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-044 span:last-child::after { background: var(--accent-2); }\n@keyframes ld044-left {\n  0%, 50%, 100% { transform: rotate(0deg); }\n  25% { transform: rotate(34deg); }\n}\n@keyframes ld044-right {\n  0%, 50%, 100% { transform: rotate(0deg); }\n  75% { transform: rotate(-34deg); }\n}",
  "ld-045": ".ld-045 {\n  width: 60px;\n  height: 54px;\n  border-top: 3px solid var(--loader-track);\n  display: flex;\n  justify-content: center;\n}\n.ld-045 .arm {\n  width: 3px;\n  height: 42px;\n  background: var(--loader-ink);\n  transform-origin: top center;\n  animation: ld045-swing calc(1.6s / var(--speed, 1)) ease-in-out infinite alternate;\n}\n.ld-045 .arm::after {\n  content: \"\";\n  position: absolute;\n  bottom: -7px;\n  left: -7px;\n  width: 17px;\n  height: 17px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n  box-shadow: 0 0 12px var(--accent-soft);\n}\n@keyframes ld045-swing {\n  from { transform: rotate(-42deg); }\n  to { transform: rotate(42deg); }\n}",
  "ld-046": ".ld-046 {\n  width: 48px;\n  height: 58px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: flex-end;\n}\n.ld-046 .ball {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 30% 30%, #ffffff 0%, var(--accent) 45%, var(--accent-2) 100%);\n  animation: ld046-bounce calc(0.95s / var(--speed, 1)) cubic-bezier(0.35, 0, 0.65, 1) infinite;\n}\n.ld-046 .shadow {\n  width: 26px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--loader-track);\n  margin-top: 4px;\n  animation: ld046-shadow calc(0.95s / var(--speed, 1)) cubic-bezier(0.35, 0, 0.65, 1) infinite;\n}\n@keyframes ld046-bounce {\n  0%, 100% { transform: translateY(0) scale(1.18, 0.82); }\n  50% { transform: translateY(-30px) scale(0.92, 1.08); }\n}\n@keyframes ld046-shadow {\n  0%, 100% { transform: scaleX(1.15); opacity: 0.9; }\n  50% { transform: scaleX(0.5); opacity: 0.3; }\n}",
  "ld-047": ".ld-047 {\n  width: 74px;\n  height: 44px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n}\n.ld-047 span {\n  width: 8px;\n  height: 34px;\n  border-radius: 3px;\n  background: var(--accent);\n  transform-origin: bottom right;\n  animation: ld047-fall calc(1.9s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-047 span:nth-child(2) { animation-delay: calc(0.16s / var(--speed, 1)); background: var(--accent-2); }\n.ld-047 span:nth-child(3) { animation-delay: calc(0.32s / var(--speed, 1)); }\n.ld-047 span:nth-child(4) { animation-delay: calc(0.48s / var(--speed, 1)); background: var(--accent-2); }\n.ld-047 span:nth-child(5) { animation-delay: calc(0.64s / var(--speed, 1)); }\n@keyframes ld047-fall {\n  0%, 15% { transform: rotate(0deg); opacity: 1; }\n  45%, 70% { transform: rotate(62deg); opacity: 0.7; }\n  90%, 100% { transform: rotate(0deg); opacity: 1; }\n}",
  "ld-048": ".ld-048 {\n  width: 44px;\n  height: 54px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: flex-end;\n  animation: ld048-coil calc(1.2s / var(--speed, 1)) cubic-bezier(0.5, 0, 0.5, 1) infinite;\n}\n.ld-048 span {\n  width: 34px;\n  height: 9px;\n  border: 3px solid var(--accent);\n  border-radius: 50%;\n  margin-top: -4px;\n}\n.ld-048 span:nth-child(even) { border-color: var(--accent-2); }\n@keyframes ld048-coil {\n  0%, 100% { transform: scaleY(0.52); transform-origin: bottom; }\n  50% { transform: scaleY(1.18); transform-origin: bottom; }\n}",
  "ld-049": ".ld-049 {\n  width: 72px;\n  height: 44px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: flex-end;\n}\n.ld-049 .plank {\n  width: 68px;\n  height: 5px;\n  border-radius: 99px;\n  background: var(--loader-ink);\n  position: relative;\n  animation: ld049-tilt calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-049 .plank::after {\n  content: \"\";\n  position: absolute;\n  top: -13px;\n  left: 4px;\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: var(--accent);\n  animation: ld049-roll calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-049 .pivot {\n  width: 0;\n  height: 0;\n  border-left: 10px solid transparent;\n  border-right: 10px solid transparent;\n  border-bottom: 14px solid var(--accent-2);\n  margin-top: 2px;\n}\n@keyframes ld049-tilt {\n  0%, 100% { transform: rotate(-16deg); }\n  50% { transform: rotate(16deg); }\n}\n@keyframes ld049-roll {\n  0%, 100% { transform: translateX(0); }\n  50% { transform: translateX(48px); }\n}",
  "ld-050": ".ld-050 {\n  width: 66px;\n  height: 46px;\n}\n.ld-050 .gear {\n  position: absolute;\n  border-radius: 50%;\n  border: 6px dashed var(--accent);\n  display: grid;\n  place-items: center;\n}\n.ld-050 .gear::after {\n  content: \"\";\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  border: 3px solid var(--accent);\n  background: var(--loader-surface);\n}\n.ld-050 .g1 {\n  width: 38px;\n  height: 38px;\n  top: 2px;\n  left: 2px;\n  animation: ld050-cw calc(2.4s / var(--speed, 1)) linear infinite;\n}\n.ld-050 .g2 {\n  width: 28px;\n  height: 28px;\n  bottom: 2px;\n  right: 4px;\n  border-color: var(--accent-2);\n  animation: ld050-ccw calc(1.8s / var(--speed, 1)) linear infinite;\n}\n.ld-050 .g2::after { width: 8px; height: 8px; border-color: var(--accent-2); }\n@keyframes ld050-cw { to { transform: rotate(360deg); } }\n@keyframes ld050-ccw { to { transform: rotate(-360deg); } }",
  "ld-051": ".ld-051 {\n  width: 60px;\n  height: 52px;\n  display: flex;\n  gap: 8px;\n  align-items: flex-end;\n  justify-content: center;\n}\n.ld-051 .cyl {\n  width: 14px;\n  height: 48px;\n  border: 2px solid var(--loader-track);\n  border-radius: 5px;\n  position: relative;\n  overflow: hidden;\n}\n.ld-051 .cyl::after {\n  content: \"\";\n  position: absolute;\n  left: 1px;\n  right: 1px;\n  top: 2px;\n  height: 16px;\n  border-radius: 3px;\n  background: var(--accent);\n  animation: ld051-pump calc(1.1s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-051 .cyl:nth-child(2)::after { background: var(--accent-2); animation-delay: calc(0.25s / var(--speed, 1)); }\n.ld-051 .cyl:nth-child(3)::after { animation-delay: calc(0.5s / var(--speed, 1)); }\n@keyframes ld051-pump {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(24px); }\n}",
  "ld-052": ".ld-052 {\n  width: 48px;\n  height: 54px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n.ld-052 .body {\n  width: 34px;\n  height: 44px;\n  background: var(--loader-track);\n  clip-path: polygon(28% 0, 72% 0, 100% 100%, 0 100%);\n}\n.ld-052 .wand {\n  position: absolute;\n  bottom: 8px;\n  width: 3px;\n  height: 44px;\n  border-radius: 99px;\n  background: var(--accent);\n  transform-origin: bottom center;\n  animation: ld052-tick calc(1.1s / var(--speed, 1)) cubic-bezier(0.45, 0, 0.55, 1) infinite alternate;\n}\n.ld-052 .wand::after {\n  content: \"\";\n  position: absolute;\n  top: 8px;\n  left: -4px;\n  width: 11px;\n  height: 8px;\n  border-radius: 2px;\n  background: var(--accent-2);\n}\n@keyframes ld052-tick {\n  from { transform: rotate(-34deg); }\n  to { transform: rotate(34deg); }\n}",
  "ld-053": ".ld-053 {\n  width: 78px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n}\n.ld-053 .pac {\n  width: 32px;\n  height: 32px;\n  position: relative;\n  z-index: 2;\n}\n.ld-053 .pac::before,\n.ld-053 .pac::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  background: var(--accent);\n}\n.ld-053 .pac::before {\n  clip-path: polygon(0 0, 100% 0, 100% 50%, 50% 50%, 0 50%);\n  animation: ld053-top calc(0.55s / var(--speed, 1)) linear infinite alternate;\n}\n.ld-053 .pac::after {\n  clip-path: polygon(0 50%, 50% 50%, 100% 50%, 100% 100%, 0 100%);\n  animation: ld053-bot calc(0.55s / var(--speed, 1)) linear infinite alternate;\n}\n.ld-053 .dots {\n  position: absolute;\n  left: 24px;\n  right: 0;\n  height: 8px;\n  overflow: hidden;\n}\n.ld-053 .dots::before {\n  content: \"\";\n  position: absolute;\n  top: 1px;\n  left: 0;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--accent-2);\n  box-shadow: 16px 0 0 var(--accent-2), 32px 0 0 var(--accent-2), 48px 0 0 var(--accent-2);\n  animation: ld053-eat calc(0.55s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld053-top { from { transform: rotate(0deg); } to { transform: rotate(-34deg); } }\n@keyframes ld053-bot { from { transform: rotate(0deg); } to { transform: rotate(34deg); } }\n@keyframes ld053-eat { from { transform: translateX(16px); } to { transform: translateX(0); } }",
  "ld-054": ".ld-054 {\n  width: 64px;\n  height: 44px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n}\n.ld-054 span {\n  width: 6px;\n  height: 100%;\n  border-radius: 4px;\n  background: linear-gradient(180deg, var(--accent-2), var(--accent));\n  transform-origin: bottom;\n  animation: ld054-eq calc(1.1s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-054 span:nth-child(1) { animation-delay: calc(-0.9s / var(--speed, 1)); }\n.ld-054 span:nth-child(2) { animation-delay: calc(-0.6s / var(--speed, 1)); }\n.ld-054 span:nth-child(3) { animation-delay: calc(-0.3s / var(--speed, 1)); }\n.ld-054 span:nth-child(4) { animation-delay: 0s; }\n.ld-054 span:nth-child(5) { animation-delay: calc(-0.45s / var(--speed, 1)); }\n.ld-054 span:nth-child(6) { animation-delay: calc(-0.75s / var(--speed, 1)); }\n.ld-054 span:nth-child(7) { animation-delay: calc(-0.2s / var(--speed, 1)); }\n@keyframes ld054-eq {\n  0%, 100% { transform: scaleY(0.2); }\n  50% { transform: scaleY(1); }\n}",
  "ld-055": ".ld-055 {\n  width: 78px;\n  height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.ld-055 span {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--accent);\n  animation: ld055-sine calc(1.3s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-055 span:nth-child(2) { animation-delay: calc(-1.14s / var(--speed, 1)); }\n.ld-055 span:nth-child(3) { animation-delay: calc(-0.98s / var(--speed, 1)); background: var(--accent-2); }\n.ld-055 span:nth-child(4) { animation-delay: calc(-0.82s / var(--speed, 1)); background: var(--accent-2); }\n.ld-055 span:nth-child(5) { animation-delay: calc(-0.66s / var(--speed, 1)); }\n.ld-055 span:nth-child(6) { animation-delay: calc(-0.50s / var(--speed, 1)); }\n.ld-055 span:nth-child(7) { animation-delay: calc(-0.34s / var(--speed, 1)); background: var(--accent-2); }\n.ld-055 span:nth-child(8) { animation-delay: calc(-0.18s / var(--speed, 1)); background: var(--accent-2); }\n@keyframes ld055-sine {\n  0%, 100% { transform: translateY(-13px); }\n  50% { transform: translateY(13px); }\n}",
  "ld-056": ".ld-056 {\n  width: 84px;\n  height: 44px;\n}\n.ld-056 svg {\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n}\n.ld-056 .bg {\n  fill: none;\n  stroke: var(--loader-track);\n  stroke-width: 2.5;\n}\n.ld-056 .pulse {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 3;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  stroke-dasharray: 48 160;\n  animation: ld056-ecg calc(1.6s / var(--speed, 1)) linear infinite;\n  filter: drop-shadow(0 0 4px var(--accent));\n}\n@keyframes ld056-ecg {\n  from { stroke-dashoffset: 208; }\n  to { stroke-dashoffset: 0; }\n}",
  "ld-057": ".ld-057 {\n  width: 58px;\n  height: 58px;\n  border-radius: 50%;\n  border: 2px solid var(--accent);\n  overflow: hidden;\n  background: radial-gradient(circle, transparent 42%, var(--loader-track) 43%, transparent 45%), var(--accent-soft);\n}\n.ld-057::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background: conic-gradient(from 0deg, var(--accent) 0deg, transparent 78deg);\n  animation: ld057-radar calc(1.8s / var(--speed, 1)) linear infinite;\n}\n.ld-057::after {\n  content: \"\";\n  position: absolute;\n  top: 14px;\n  right: 16px;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 0 8px var(--accent);\n  animation: ld057-blip calc(1.8s / var(--speed, 1)) ease-out infinite;\n}\n@keyframes ld057-radar { to { transform: rotate(360deg); } }\n@keyframes ld057-blip {\n  0%, 15% { opacity: 1; transform: scale(1.2); }\n  60%, 100% { opacity: 0; transform: scale(0.4); }\n}",
  "ld-058": ".ld-058 {\n  width: 60px;\n  height: 60px;\n  display: grid;\n  place-items: center;\n}\n.ld-058::before {\n  content: \"\";\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: var(--accent);\n  z-index: 2;\n}\n.ld-058 span {\n  position: absolute;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: var(--accent);\n  animation: ld058-sonar calc(2s / var(--speed, 1)) cubic-bezier(0.15, 0.7, 0.35, 1) infinite;\n}\n.ld-058 span:last-child {\n  background: var(--accent-2);\n  animation-delay: calc(1s / var(--speed, 1));\n}\n@keyframes ld058-sonar {\n  0% { transform: scale(0.8); opacity: 0.7; }\n  100% { transform: scale(3.6); opacity: 0; }\n}",
  "ld-059": ".ld-059 {\n  width: 76px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n}\n.ld-059 span {\n  width: 5px;\n  height: 36px;\n  border-radius: 99px;\n  background: var(--accent);\n  animation: ld059-spec calc(1.2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-059 span:nth-child(1), .ld-059 span:nth-child(9) { animation-delay: calc(0.4s / var(--speed, 1)); }\n.ld-059 span:nth-child(2), .ld-059 span:nth-child(8) { animation-delay: calc(0.3s / var(--speed, 1)); background: var(--accent-2); }\n.ld-059 span:nth-child(3), .ld-059 span:nth-child(7) { animation-delay: calc(0.2s / var(--speed, 1)); }\n.ld-059 span:nth-child(4), .ld-059 span:nth-child(6) { animation-delay: calc(0.1s / var(--speed, 1)); background: var(--accent-2); }\n.ld-059 span:nth-child(5) { animation-delay: 0s; }\n@keyframes ld059-spec {\n  0%, 100% { transform: scaleY(0.18); opacity: 0.45; }\n  50% { transform: scaleY(1); opacity: 1; }\n}",
  "ld-060": ".ld-060 {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: repeating-radial-gradient(circle, var(--loader-surface) 0 3px, var(--loader-track) 3px 5px);\n  border: 2px solid var(--loader-ink);\n  display: grid;\n  place-items: center;\n  animation: ld060-spin calc(1.8s / var(--speed, 1)) linear infinite;\n}\n.ld-060 .label {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: conic-gradient(var(--accent) 0 180deg, var(--accent-2) 180deg 360deg);\n  display: grid;\n  place-items: center;\n}\n.ld-060 .label::after {\n  content: \"\";\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: var(--loader-surface);\n}\n@keyframes ld060-spin { to { transform: rotate(360deg); } }",
  "ld-061": ".ld-061 {\n  width: 72px;\n  height: 44px;\n  border: 2.5px solid var(--loader-ink);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: space-around;\n  padding: 0 6px;\n  background: var(--accent-soft);\n}\n.ld-061 .reel {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  border: 3px dashed var(--accent);\n  animation: ld061-reel calc(1.6s / var(--speed, 1)) linear infinite;\n}\n.ld-061 .reel:last-child { border-color: var(--accent-2); }\n@keyframes ld061-reel { to { transform: rotate(360deg); } }",
  "ld-062": ".ld-062 {\n  width: 78px;\n  height: 44px;\n  border: 2px solid var(--loader-track);\n  border-radius: 8px;\n  padding: 4px;\n  overflow: hidden;\n  background: var(--accent-soft);\n}\n.ld-062 svg {\n  width: 100%;\n  height: 100%;\n}\n.ld-062 path {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 2.5;\n  stroke-linecap: round;\n  stroke-dasharray: 28 18;\n  animation: ld062-wave calc(1.1s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld062-wave {\n  from { stroke-dashoffset: 0; }\n  to { stroke-dashoffset: -46; }\n}",
  "ld-063": ".ld-063 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ld-063 .dot,\n.ld-063 .dash {\n  height: 10px;\n  border-radius: 99px;\n  background: var(--accent);\n  box-shadow: 0 0 12px var(--accent);\n  animation: ld063-morse calc(1.8s / var(--speed, 1)) steps(1, end) infinite;\n}\n.ld-063 .dot { width: 10px; }\n.ld-063 .dash { width: 26px; background: var(--accent-2); box-shadow: 0 0 12px var(--accent-2); }\n.ld-063 span:nth-child(2) { animation-delay: calc(0.25s / var(--speed, 1)); }\n.ld-063 span:nth-child(3) { animation-delay: calc(0.55s / var(--speed, 1)); }\n@keyframes ld063-morse {\n  0%, 35% { opacity: 1; transform: scale(1.08); }\n  36%, 100% { opacity: 0.2; transform: scale(0.92); }\n}",
  "ld-064": ".ld-064 {\n  width: 68px;\n  height: 36px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n.ld-064 span {\n  height: 7px;\n  border-radius: 2px;\n  background: var(--accent);\n  box-shadow: -3px 0 0 #06b6d4, 3px 0 0 #f43f5e;\n  animation: ld064-glitch calc(1.1s / var(--speed, 1)) steps(2, end) infinite;\n}\n.ld-064 span:nth-child(2) { animation-delay: calc(0.2s / var(--speed, 1)); width: 82%; }\n.ld-064 span:nth-child(3) { animation-delay: calc(0.4s / var(--speed, 1)); width: 92%; }\n@keyframes ld064-glitch {\n  0%, 100% { transform: translateX(0); }\n  25% { transform: translateX(-5px) skewX(12deg); }\n  50% { transform: translateX(6px) skewX(-10deg); }\n  75% { transform: translateX(-2px); }\n}",
  "ld-065": ".ld-065 {\n  width: 78px;\n  height: 44px;\n  border: 2px solid var(--accent);\n  border-radius: 7px;\n  background: rgba(2, 6, 23, 0.72);\n  color: var(--accent);\n  font-family: \"JetBrains Mono\", monospace;\n  font-size: 16px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  padding: 0 10px;\n  gap: 5px;\n}\n.ld-065 .caret {\n  width: 9px;\n  height: 16px;\n  background: var(--accent);\n  animation: ld065-blink calc(0.9s / var(--speed, 1)) steps(1, end) infinite;\n}\n@keyframes ld065-blink {\n  0%, 49% { opacity: 1; }\n  50%, 100% { opacity: 0; }\n}",
  "ld-066": ".ld-066 {\n  width: 66px;\n  height: 52px;\n  display: flex;\n  justify-content: space-between;\n  overflow: hidden;\n  font-family: \"JetBrains Mono\", monospace;\n  font-size: 10px;\n  line-height: 11px;\n  color: var(--accent);\n  font-weight: 700;\n}\n.ld-066 span {\n  display: block;\n  width: 10px;\n  text-align: center;\n  word-break: break-all;\n  animation: ld066-rain calc(1.5s / var(--speed, 1)) linear infinite;\n}\n.ld-066 span:nth-child(2) { color: var(--accent-2); animation-delay: calc(-0.4s / var(--speed, 1)); }\n.ld-066 span:nth-child(3) { animation-delay: calc(-0.9s / var(--speed, 1)); }\n.ld-066 span:nth-child(4) { color: var(--accent-2); animation-delay: calc(-0.2s / var(--speed, 1)); }\n.ld-066 span:nth-child(5) { animation-delay: calc(-0.7s / var(--speed, 1)); }\n@keyframes ld066-rain {\n  0% { transform: translateY(-48px); opacity: 0.2; }\n  50% { opacity: 1; }\n  100% { transform: translateY(48px); opacity: 0.1; }\n}",
  "ld-067": ".ld-067 {\n  width: 58px;\n  height: 58px;\n  display: grid;\n  place-items: center;\n}\n.ld-067 .chip {\n  width: 22px;\n  height: 22px;\n  border: 2px solid var(--accent);\n  border-radius: 4px;\n  background: var(--accent-soft);\n  z-index: 2;\n  animation: ld067-glow calc(1.5s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-067 span {\n  position: absolute;\n  background: var(--loader-track);\n  overflow: hidden;\n}\n.ld-067 span::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background: var(--accent-2);\n  animation: ld067-trace calc(1.5s / var(--speed, 1)) linear infinite;\n}\n.ld-067 .h { width: 58px; height: 2px; }\n.ld-067 .v { width: 2px; height: 58px; }\n.ld-067 .v::after { animation-name: ld067-trace-v; animation-delay: calc(0.4s / var(--speed, 1)); }\n@keyframes ld067-glow {\n  0%, 100% { box-shadow: 0 0 0 var(--accent); }\n  50% { box-shadow: 0 0 14px var(--accent); }\n}\n@keyframes ld067-trace {\n  0% { transform: translateX(-100%); }\n  100% { transform: translateX(100%); }\n}\n@keyframes ld067-trace-v {\n  0% { transform: translateY(-100%); }\n  100% { transform: translateY(100%); }\n}",
  "ld-068": ".ld-068 {\n  width: 64px;\n  height: 52px;\n  border: 2px solid var(--loader-track);\n  border-radius: 6px;\n  overflow: hidden;\n  background: repeating-linear-gradient(0deg, transparent 0 7px, var(--loader-track) 7px 8px);\n}\n.ld-068::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background: var(--accent);\n  box-shadow: 0 0 12px 2px var(--accent);\n  animation: ld068-scan calc(1.6s / var(--speed, 1)) ease-in-out infinite alternate;\n}\n@keyframes ld068-scan {\n  from { top: 2px; }\n  to { top: 44px; }\n}",
  "ld-069": ".ld-069 {\n  width: 54px;\n  height: 54px;\n  border-radius: 50%;\n  border: 3px solid var(--accent);\n  box-shadow: 0 0 14px var(--accent), inset 0 0 10px var(--accent);\n  animation: ld069-flicker calc(1.8s / var(--speed, 1)) linear infinite;\n}\n.ld-069::after {\n  content: \"\";\n  position: absolute;\n  inset: 9px;\n  border-radius: 50%;\n  border: 2px solid var(--accent-2);\n  box-shadow: 0 0 10px var(--accent-2);\n}\n@keyframes ld069-flicker {\n  0%, 18%, 22%, 62%, 66%, 100% { opacity: 1; }\n  20%, 64% { opacity: 0.28; }\n  80% { opacity: 0.72; }\n}",
  "ld-070": ".ld-070 {\n  width: 60px;\n  height: 54px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n.ld-070 .base {\n  width: 46px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--accent);\n  box-shadow: 0 0 14px var(--accent);\n}\n.ld-070 span {\n  position: absolute;\n  bottom: 6px;\n  width: 42px;\n  height: 12px;\n  border-radius: 50%;\n  border: 2px solid var(--accent-2);\n  animation: ld070-holo calc(1.8s / var(--speed, 1)) ease-out infinite;\n}\n.ld-070 span:nth-of-type(2) { animation-delay: calc(0.6s / var(--speed, 1)); }\n.ld-070 span:nth-of-type(3) { animation-delay: calc(1.2s / var(--speed, 1)); }\n@keyframes ld070-holo {\n  0% { transform: translateY(0) scale(0.7); opacity: 0.95; }\n  100% { transform: translateY(-38px) scale(1.15); opacity: 0; }\n}",
  "ld-071": ".ld-071 {\n  width: 46px;\n  height: 46px;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 5px;\n}\n.ld-071 span {\n  border-radius: 3px;\n  background: var(--loader-track);\n  animation: ld071-led calc(1.35s / var(--speed, 1)) linear infinite;\n}\n.ld-071 span:nth-child(1) { animation-delay: calc(0.00s / var(--speed, 1)); }\n.ld-071 span:nth-child(2) { animation-delay: calc(0.15s / var(--speed, 1)); }\n.ld-071 span:nth-child(3) { animation-delay: calc(0.30s / var(--speed, 1)); }\n.ld-071 span:nth-child(6) { animation-delay: calc(0.45s / var(--speed, 1)); }\n.ld-071 span:nth-child(9) { animation-delay: calc(0.60s / var(--speed, 1)); }\n.ld-071 span:nth-child(8) { animation-delay: calc(0.75s / var(--speed, 1)); }\n.ld-071 span:nth-child(7) { animation-delay: calc(0.90s / var(--speed, 1)); }\n.ld-071 span:nth-child(4) { animation-delay: calc(1.05s / var(--speed, 1)); }\n.ld-071 span:nth-child(5) { animation-delay: calc(1.20s / var(--speed, 1)); }\n@keyframes ld071-led {\n  0%, 30% { background: var(--accent); box-shadow: 0 0 8px var(--accent); }\n  50%, 100% { background: var(--loader-track); box-shadow: none; }\n}",
  "ld-072": ".ld-072 {\n  width: 56px;\n  height: 56px;\n  display: grid;\n  place-items: center;\n}\n.ld-072 .shield {\n  width: 28px;\n  height: 32px;\n  background: linear-gradient(180deg, var(--accent), var(--accent-2));\n  clip-path: polygon(50% 0, 100% 20%, 88% 76%, 50% 100%, 12% 76%, 0 20%);\n  animation: ld072-pulse calc(1.6s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-072 .arc {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  border: 2.5px dashed var(--accent);\n  animation: ld072-rot calc(2.8s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld072-rot { to { transform: rotate(360deg); } }\n@keyframes ld072-pulse {\n  0%, 100% { transform: scale(0.9); opacity: 0.8; }\n  50% { transform: scale(1.05); opacity: 1; }\n}",
  "ld-073": ".ld-073 {\n  width: 68px;\n  height: 48px;\n  border-radius: 6px;\n  border: 1.5px solid var(--loader-track);\n  overflow: hidden;\n  background-image:\n    linear-gradient(var(--loader-track) 1px, transparent 1px),\n    linear-gradient(90deg, var(--loader-track) 1px, transparent 1px);\n  background-size: 12px 12px;\n}\n.ld-073::after {\n  content: \"\";\n  position: absolute;\n  inset: -20px;\n  background: linear-gradient(120deg, transparent 35%, var(--accent) 50%, transparent 65%);\n  opacity: 0.65;\n  animation: ld073-sweep calc(1.8s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld073-sweep {\n  from { transform: translateX(-70px); }\n  to { transform: translateX(70px); }\n}",
  "ld-074": ".ld-074 {\n  width: 86px;\n  padding: 8px;\n  border-radius: 10px;\n  border: 1px solid var(--loader-track);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.ld-074 span {\n  display: block;\n  border-radius: 4px;\n  background: linear-gradient(90deg, var(--loader-track) 25%, var(--accent-soft) 50%, var(--loader-track) 75%);\n  background-size: 200% 100%;\n  animation: ld074-shimmer calc(1.5s / var(--speed, 1)) linear infinite;\n}\n.ld-074 .thumb { height: 22px; }\n.ld-074 .line1 { height: 7px; width: 85%; }\n.ld-074 .line2 { height: 7px; width: 58%; }\n@keyframes ld074-shimmer {\n  from { background-position: 200% 0; }\n  to { background-position: -200% 0; }\n}",
  "ld-075": ".ld-075 {\n  width: 92px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.ld-075 .avatar {\n  width: 34px;\n  height: 34px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  background: linear-gradient(90deg, var(--loader-track) 25%, var(--accent-soft) 50%, var(--loader-track) 75%);\n  background-size: 200% 100%;\n  animation: ld075-shim calc(1.5s / var(--speed, 1)) linear infinite;\n}\n.ld-075 .meta {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n.ld-075 .meta span {\n  height: 8px;\n  border-radius: 4px;\n  background: linear-gradient(90deg, var(--loader-track) 25%, var(--accent-soft) 50%, var(--loader-track) 75%);\n  background-size: 200% 100%;\n  animation: ld075-shim calc(1.5s / var(--speed, 1)) linear infinite;\n}\n.ld-075 .meta span:last-child { width: 65%; }\n@keyframes ld075-shim {\n  from { background-position: 200% 0; }\n  to { background-position: -200% 0; }\n}",
  "ld-076": ".ld-076 {\n  width: 88px;\n  height: 16px;\n  border-radius: 99px;\n  overflow: hidden;\n  border: 1.5px solid var(--loader-track);\n  background: repeating-linear-gradient(\n    -45deg,\n    var(--accent) 0 10px,\n    var(--accent-2) 10px 20px\n  );\n  background-size: 28px 28px;\n  animation: ld076-stripe calc(0.8s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld076-stripe {\n  from { background-position: 0 0; }\n  to { background-position: 28px 0; }\n}",
  "ld-077": ".ld-077 {\n  width: 72px;\n  height: 30px;\n  border: 2.5px solid var(--loader-ink);\n  border-radius: 6px;\n  padding: 3px;\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 3px;\n}\n.ld-077::after {\n  content: \"\";\n  position: absolute;\n  right: -7px;\n  top: 7px;\n  width: 5px;\n  height: 12px;\n  border-radius: 0 2px 2px 0;\n  background: var(--loader-ink);\n}\n.ld-077 span {\n  border-radius: 2px;\n  background: var(--accent);\n  opacity: 0.15;\n  animation: ld077-charge calc(2s / var(--speed, 1)) linear infinite;\n}\n.ld-077 span:nth-child(2) { animation-delay: calc(0.3s / var(--speed, 1)); }\n.ld-077 span:nth-child(3) { animation-delay: calc(0.6s / var(--speed, 1)); }\n.ld-077 span:nth-child(4) { animation-delay: calc(0.9s / var(--speed, 1)); background: var(--accent-2); }\n.ld-077 span:nth-child(5) { animation-delay: calc(1.2s / var(--speed, 1)); background: var(--accent-2); }\n@keyframes ld077-charge {\n  0%, 15% { opacity: 0.15; }\n  30%, 80% { opacity: 1; }\n  100% { opacity: 0.15; }\n}",
  "ld-078": ".ld-078 {\n  width: 88px;\n  height: 22px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.ld-078::before {\n  content: \"\";\n  position: absolute;\n  left: 6px;\n  right: 6px;\n  height: 2px;\n  background: var(--loader-track);\n}\n.ld-078 span {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: var(--loader-surface);\n  border: 2.5px solid var(--loader-track);\n  z-index: 2;\n  animation: ld078-step calc(2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-078 span:nth-child(2) { animation-delay: calc(0.4s / var(--speed, 1)); }\n.ld-078 span:nth-child(3) { animation-delay: calc(0.8s / var(--speed, 1)); }\n.ld-078 span:nth-child(4) { animation-delay: calc(1.2s / var(--speed, 1)); }\n@keyframes ld078-step {\n  0%, 100% { border-color: var(--loader-track); background: var(--loader-surface); transform: scale(1); }\n  25%, 55% { border-color: var(--accent); background: var(--accent); transform: scale(1.25); }\n}",
  "ld-079": ".ld-079 {\n  width: 68px;\n  height: 38px;\n  overflow: hidden;\n  display: flex;\n  justify-content: center;\n  align-items: flex-end;\n}\n.ld-079 .arc {\n  position: absolute;\n  top: 4px;\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  border: 5px solid var(--loader-track);\n  border-top-color: var(--accent);\n  border-right-color: var(--accent-2);\n  transform: rotate(-45deg);\n}\n.ld-079 .needle {\n  width: 3px;\n  height: 26px;\n  border-radius: 99px;\n  background: var(--loader-ink);\n  transform-origin: bottom center;\n  animation: ld079-rev calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-079::after {\n  content: \"\";\n  position: absolute;\n  bottom: -4px;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--accent);\n}\n@keyframes ld079-rev {\n  0%, 100% { transform: rotate(-68deg); }\n  55% { transform: rotate(62deg); }\n  72% { transform: rotate(34deg); }\n  85% { transform: rotate(68deg); }\n}",
  "ld-080": ".ld-080 {\n  width: 88px;\n  height: 8px;\n  border-radius: 99px;\n  background: var(--loader-track);\n  overflow: hidden;\n}\n.ld-080 span {\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  border-radius: 99px;\n  background: var(--accent);\n}\n.ld-080 span:first-child {\n  animation: ld080-p1 calc(1.8s / var(--speed, 1)) cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;\n}\n.ld-080 span:last-child {\n  background: var(--accent-2);\n  animation: ld080-p2 calc(1.8s / var(--speed, 1)) cubic-bezier(0.165, 0.84, 0.44, 1) calc(0.9s / var(--speed, 1)) infinite;\n}\n@keyframes ld080-p1 {\n  0% { left: -35%; right: 100%; }\n  60% { left: 100%; right: -90%; }\n  100% { left: 100%; right: -90%; }\n}\n@keyframes ld080-p2 {\n  0% { left: -200%; right: 100%; }\n  60% { left: 107%; right: -8%; }\n  100% { left: 107%; right: -8%; }\n}",
  "ld-081": ".ld-081 {\n  width: 88px;\n  height: 10px;\n  border-radius: 99px;\n  background: var(--loader-track);\n  overflow: hidden;\n}\n.ld-081 .buf {\n  position: absolute;\n  inset: 0 auto 0 0;\n  background: var(--accent-soft);\n  animation: ld081-buf calc(2.4s / var(--speed, 1)) ease-out infinite;\n}\n.ld-081 .play {\n  position: absolute;\n  inset: 0 auto 0 0;\n  border-radius: 99px;\n  background: linear-gradient(90deg, var(--accent), var(--accent-2));\n  animation: ld081-play calc(2.4s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld081-buf {\n  0% { width: 15%; }\n  75%, 100% { width: 100%; }\n}\n@keyframes ld081-play {\n  0% { width: 0%; }\n  85%, 100% { width: 92%; }\n}",
  "ld-082": ".ld-082 {\n  width: 56px;\n  height: 56px;\n}\n.ld-082 svg {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.ld-082 .track {\n  fill: none;\n  stroke: var(--loader-track);\n  stroke-width: 5;\n}\n.ld-082 .meter {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 5;\n  stroke-linecap: round;\n  stroke-dasharray: 138;\n  stroke-dashoffset: 138;\n  animation: ld082-fill calc(2.2s / var(--speed, 1)) cubic-bezier(0.4, 0, 0.2, 1) infinite;\n}\n@keyframes ld082-fill {\n  0% { stroke-dashoffset: 138; }\n  75% { stroke-dashoffset: 8; }\n  100% { stroke-dashoffset: 138; }\n}",
  "ld-083": ".ld-083 {\n  width: 88px;\n  height: 18px;\n  border-radius: 99px;\n  border: 2px solid var(--loader-track);\n  padding: 2px;\n  overflow: hidden;\n}\n.ld-083 .plasma {\n  height: 100%;\n  border-radius: 99px;\n  background: linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent));\n  background-size: 200% 100%;\n  box-shadow: 0 0 12px var(--accent);\n  animation:\n    ld083-grow calc(2.2s / var(--speed, 1)) ease-in-out infinite,\n    ld083-flow calc(1.1s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld083-grow {\n  0%, 100% { width: 16%; }\n  50% { width: 100%; }\n}\n@keyframes ld083-flow {\n  from { background-position: 0% 50%; }\n  to { background-position: 200% 50%; }\n}",
  "ld-084": ".ld-084 {\n  display: flex;\n  gap: 2px;\n  font-family: \"JetBrains Mono\", monospace;\n  font-weight: 800;\n  font-size: 16px;\n  letter-spacing: 0.04em;\n  color: var(--loader-ink);\n}\n.ld-084 span {\n  display: inline-block;\n  animation: ld084-jump calc(1.3s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-084 span:nth-child(2) { animation-delay: calc(0.08s / var(--speed, 1)); }\n.ld-084 span:nth-child(3) { animation-delay: calc(0.16s / var(--speed, 1)); color: var(--accent); }\n.ld-084 span:nth-child(4) { animation-delay: calc(0.24s / var(--speed, 1)); color: var(--accent); }\n.ld-084 span:nth-child(5) { animation-delay: calc(0.32s / var(--speed, 1)); color: var(--accent-2); }\n.ld-084 span:nth-child(6) { animation-delay: calc(0.40s / var(--speed, 1)); color: var(--accent-2); }\n.ld-084 span:nth-child(7) { animation-delay: calc(0.48s / var(--speed, 1)); }\n@keyframes ld084-jump {\n  0%, 100% { transform: translateY(0); }\n  35% { transform: translateY(-10px); }\n}",
  "ld-085": ".ld-085 {\n  font-family: \"JetBrains Mono\", monospace;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--loader-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  border-right: 2.5px solid var(--accent);\n  width: 0;\n  animation:\n    ld085-type calc(2.4s / var(--speed, 1)) steps(10, end) infinite,\n    ld085-caret calc(0.6s / var(--speed, 1)) step-end infinite;\n}\n@keyframes ld085-type {\n  0%, 10% { width: 0; }\n  65%, 90% { width: 10ch; }\n  100% { width: 0; }\n}\n@keyframes ld085-caret {\n  50% { border-color: transparent; }\n}",
  "ld-086": ".ld-086 {\n  display: flex;\n  gap: 5px;\n  perspective: 240px;\n}\n.ld-086 span {\n  width: 20px;\n  height: 26px;\n  border-radius: 5px;\n  background: linear-gradient(180deg, var(--accent), var(--accent-2));\n  color: #ffffff;\n  font-family: \"JetBrains Mono\", monospace;\n  font-size: 13px;\n  font-weight: 800;\n  display: grid;\n  place-items: center;\n  animation: ld086-flip calc(1.8s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-086 span:nth-child(2) { animation-delay: calc(0.18s / var(--speed, 1)); }\n.ld-086 span:nth-child(3) { animation-delay: calc(0.36s / var(--speed, 1)); }\n.ld-086 span:nth-child(4) { animation-delay: calc(0.54s / var(--speed, 1)); }\n@keyframes ld086-flip {\n  0%, 30% { transform: rotateX(0deg); }\n  55% { transform: rotateX(180deg); }\n  80%, 100% { transform: rotateX(360deg); }\n}",
  "ld-087": ".ld-087 {\n  display: flex;\n  gap: 2px;\n  font-weight: 800;\n  font-size: 16px;\n  letter-spacing: 0.08em;\n  color: var(--accent);\n}\n.ld-087 span {\n  display: inline-block;\n  animation: ld087-wave calc(1.6s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-087 span:nth-child(2) { animation-delay: calc(-1.4s / var(--speed, 1)); }\n.ld-087 span:nth-child(3) { animation-delay: calc(-1.2s / var(--speed, 1)); color: var(--accent-2); }\n.ld-087 span:nth-child(4) { animation-delay: calc(-1.0s / var(--speed, 1)); color: var(--accent-2); }\n.ld-087 span:nth-child(5) { animation-delay: calc(-0.8s / var(--speed, 1)); }\n.ld-087 span:nth-child(6) { animation-delay: calc(-0.6s / var(--speed, 1)); }\n.ld-087 span:nth-child(7) { animation-delay: calc(-0.4s / var(--speed, 1)); color: var(--accent-2); }\n@keyframes ld087-wave {\n  0%, 100% { transform: translateY(6px) scale(0.92); opacity: 0.55; }\n  50% { transform: translateY(-6px) scale(1.08); opacity: 1; }\n}",
  "ld-088": ".ld-088 {\n  height: 28px;\n  padding: 0 8px;\n  overflow: hidden;\n  border-bottom: 2px solid var(--accent);\n  display: grid;\n  place-items: center;\n}\n.ld-088 span {\n  font-family: \"JetBrains Mono\", monospace;\n  font-size: 16px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  color: var(--loader-ink);\n  animation: ld088-reveal calc(1.8s / var(--speed, 1)) cubic-bezier(0.7, 0, 0.3, 1) infinite;\n}\n@keyframes ld088-reveal {\n  0% { transform: translateY(120%); opacity: 0; }\n  30%, 70% { transform: translateY(0); opacity: 1; }\n  100% { transform: translateY(-120%); opacity: 0; }\n}",
  "ld-089": ".ld-089 {\n  height: 44px;\n  width: 78px;\n  display: grid;\n  place-items: center;\n  font-family: \"JetBrains Mono\", monospace;\n  font-weight: 800;\n  font-size: 18px;\n  letter-spacing: 0.12em;\n}\n.ld-089 span {\n  position: absolute;\n}\n.ld-089 span:nth-child(1) {\n  color: var(--accent);\n  opacity: 0.35;\n  animation: ld089-up calc(1.6s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-089 span:nth-child(2) {\n  color: var(--loader-ink);\n  z-index: 2;\n}\n.ld-089 span:nth-child(3) {\n  color: var(--accent-2);\n  opacity: 0.35;\n  animation: ld089-down calc(1.6s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld089-up {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-11px); }\n}\n@keyframes ld089-down {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(11px); }\n}",
  "ld-090": ".ld-090 {\n  font-family: \"JetBrains Mono\", monospace;\n  font-size: 20px;\n  font-weight: 900;\n  letter-spacing: 0.14em;\n  color: var(--loader-ink);\n}\n.ld-090::before,\n.ld-090::after {\n  content: attr(data-text);\n  position: absolute;\n  inset: 0;\n}\n.ld-090::before {\n  color: #06b6d4;\n  clip-path: inset(0 0 55% 0);\n  animation: ld090-g1 calc(1.2s / var(--speed, 1)) steps(2, end) infinite;\n}\n.ld-090::after {\n  color: #f43f5e;\n  clip-path: inset(55% 0 0 0);\n  animation: ld090-g2 calc(1.2s / var(--speed, 1)) steps(2, end) infinite;\n}\n@keyframes ld090-g1 {\n  0%, 100% { transform: translate(0, 0); }\n  30% { transform: translate(-3px, -1px); }\n  60% { transform: translate(3px, 1px); }\n}\n@keyframes ld090-g2 {\n  0%, 100% { transform: translate(0, 0); }\n  30% { transform: translate(3px, 1px); }\n  60% { transform: translate(-3px, -1px); }\n}",
  "ld-091": ".ld-091 {\n  width: 66px;\n  height: 66px;\n  border-radius: 50%;\n  border: 2px solid var(--loader-track);\n  display: grid;\n  place-items: center;\n  font-family: \"JetBrains Mono\", monospace;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  color: var(--loader-ink);\n}\n.ld-091::before {\n  content: \"\";\n  position: absolute;\n  inset: -4px;\n  border-radius: 50%;\n  animation: ld091-rot calc(1.6s / var(--speed, 1)) linear infinite;\n}\n.ld-091::after {\n  content: \"\";\n  position: absolute;\n  top: -5px;\n  left: 50%;\n  width: 9px;\n  height: 9px;\n  margin-left: -4.5px;\n  border-radius: 50%;\n  background: var(--accent);\n  box-shadow: 0 0 10px var(--accent);\n  transform-origin: 4.5px 38px;\n  animation: ld091-rot calc(1.6s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld091-rot { to { transform: rotate(360deg); } }",
  "ld-092": ".ld-092 {\n  display: flex;\n  gap: 4px;\n  font-family: \"JetBrains Mono\", monospace;\n  font-size: 17px;\n  font-weight: 800;\n  color: var(--loader-ink);\n}\n.ld-092 span {\n  animation: ld092-blur calc(2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-092 span:nth-child(2) { animation-delay: calc(0.18s / var(--speed, 1)); }\n.ld-092 span:nth-child(3) { animation-delay: calc(0.36s / var(--speed, 1)); color: var(--accent); }\n.ld-092 span:nth-child(4) { animation-delay: calc(0.54s / var(--speed, 1)); }\n.ld-092 span:nth-child(5) { animation-delay: calc(0.72s / var(--speed, 1)); }\n@keyframes ld092-blur {\n  0%, 100% { filter: blur(4px); opacity: 0.35; }\n  45%, 60% { filter: blur(0px); opacity: 1; }\n}",
  "ld-093": ".ld-093 {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  padding: 5px 10px;\n  border-radius: 8px;\n  border: 2px solid var(--accent);\n  background: var(--accent-soft);\n  font-family: \"JetBrains Mono\", monospace;\n  font-weight: 800;\n  font-size: 16px;\n  color: var(--loader-ink);\n}\n.ld-093 .drum {\n  height: 22px;\n  line-height: 22px;\n  overflow: hidden;\n}\n.ld-093 .drum span {\n  display: block;\n  animation: ld093-roll calc(2.4s / var(--speed, 1)) steps(5, end) infinite;\n}\n.ld-093 .drum.fast span {\n  color: var(--accent);\n  animation-duration: calc(0.9s / var(--speed, 1));\n}\n@keyframes ld093-roll {\n  from { transform: translateY(0); }\n  to { transform: translateY(-110px); }\n}",
  "ld-094": ".ld-094 {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  border: 2px dashed var(--loader-track);\n  animation: ld094-loop calc(2.2s / var(--speed, 1)) linear infinite;\n}\n.ld-094 .plane {\n  position: absolute;\n  top: -8px;\n  left: 50%;\n  width: 18px;\n  height: 16px;\n  margin-left: -9px;\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n  clip-path: polygon(0 20%, 100% 50%, 0 80%, 24% 50%);\n}\n@keyframes ld094-loop { to { transform: rotate(360deg); } }",
  "ld-095": ".ld-095 {\n  width: 48px;\n  height: 62px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.ld-095 .ship {\n  width: 18px;\n  height: 32px;\n  background: linear-gradient(180deg, var(--loader-ink), var(--accent));\n  border-radius: 50% 50% 4px 4px / 65% 65% 15% 15%;\n  position: relative;\n  animation: ld095-hover calc(0.7s / var(--speed, 1)) ease-in-out infinite alternate;\n}\n.ld-095 .ship::before {\n  content: \"\";\n  position: absolute;\n  top: 10px;\n  left: 50%;\n  width: 6px;\n  height: 6px;\n  margin-left: -3px;\n  border-radius: 50%;\n  background: var(--loader-surface);\n}\n.ld-095 .flame {\n  width: 10px;\n  height: 18px;\n  margin-top: -2px;\n  border-radius: 0 0 50% 50%;\n  background: linear-gradient(180deg, var(--accent-2), #f59e0b, transparent);\n  animation: ld095-flame calc(0.32s / var(--speed, 1)) ease-in-out infinite alternate;\n}\n@keyframes ld095-hover {\n  from { transform: translateY(-2px); }\n  to { transform: translateY(2px); }\n}\n@keyframes ld095-flame {\n  from { transform: scaleY(0.75) scaleX(0.9); opacity: 0.8; }\n  to { transform: scaleY(1.25) scaleX(1.1); opacity: 1; }\n}",
  "ld-096": ".ld-096 {\n  width: 54px;\n  height: 54px;\n  border-radius: 50%;\n  border: 3px solid var(--loader-ink);\n  background: var(--accent-soft);\n}\n.ld-096 .min,\n.ld-096 .hr {\n  position: absolute;\n  left: 50%;\n  bottom: 50%;\n  width: 3px;\n  margin-left: -1.5px;\n  border-radius: 99px;\n  transform-origin: bottom center;\n}\n.ld-096 .min {\n  height: 18px;\n  background: var(--accent);\n  animation: ld096-hand calc(1.4s / var(--speed, 1)) linear infinite;\n}\n.ld-096 .hr {\n  height: 12px;\n  background: var(--loader-ink);\n  animation: ld096-hand calc(8.4s / var(--speed, 1)) linear infinite;\n}\n.ld-096::after {\n  content: \"\";\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 6px;\n  height: 6px;\n  margin: -3px 0 0 -3px;\n  border-radius: 50%;\n  background: var(--accent-2);\n}\n@keyframes ld096-hand { to { transform: rotate(360deg); } }",
  "ld-097": ".ld-097 {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  border: 2.5px solid var(--loader-track);\n  display: grid;\n  place-items: center;\n}\n.ld-097 .needle {\n  width: 12px;\n  height: 40px;\n  position: relative;\n  animation: ld097-seek calc(2.4s / var(--speed, 1)) cubic-bezier(0.65, 0, 0.35, 1) infinite;\n}\n.ld-097 .needle::before,\n.ld-097 .needle::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  width: 12px;\n  height: 20px;\n}\n.ld-097 .needle::before {\n  top: 0;\n  background: var(--accent);\n  clip-path: polygon(50% 0, 100% 100%, 0 100%);\n}\n.ld-097 .needle::after {\n  bottom: 0;\n  background: var(--loader-track);\n  clip-path: polygon(0 0, 100% 0, 50% 100%);\n}\n@keyframes ld097-seek {\n  0% { transform: rotate(0deg); }\n  35% { transform: rotate(215deg); }\n  55% { transform: rotate(170deg); }\n  80% { transform: rotate(385deg); }\n  100% { transform: rotate(360deg); }\n}",
  "ld-098": ".ld-098 {\n  width: 44px;\n  height: 36px;\n  border: 3px solid var(--loader-ink);\n  border-radius: 3px 3px 12px 12px;\n  background: linear-gradient(180deg, transparent 22%, var(--accent) 22%);\n  margin-top: 14px;\n}\n.ld-098::after {\n  content: \"\";\n  position: absolute;\n  right: -12px;\n  top: 4px;\n  width: 10px;\n  height: 16px;\n  border: 3px solid var(--loader-ink);\n  border-left: none;\n  border-radius: 0 8px 8px 0;\n}\n.ld-098 span {\n  position: absolute;\n  top: -18px;\n  width: 3px;\n  height: 14px;\n  border-radius: 99px;\n  background: var(--accent-2);\n  animation: ld098-steam calc(1.5s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-098 span:nth-child(1) { left: 8px; animation-delay: 0s; }\n.ld-098 span:nth-child(2) { left: 17px; animation-delay: calc(0.35s / var(--speed, 1)); }\n.ld-098 span:nth-child(3) { left: 26px; animation-delay: calc(0.7s / var(--speed, 1)); }\n@keyframes ld098-steam {\n  0% { transform: translateY(6px) scaleY(0.6); opacity: 0; }\n  50% { transform: translateY(-2px) scaleY(1); opacity: 0.9; }\n  100% { transform: translateY(-10px) scaleY(0.7); opacity: 0; }\n}",
  "ld-099": ".ld-099 {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  border: 2.5px solid var(--loader-track);\n  animation: ld099-wheel calc(4.5s / var(--speed, 1)) linear infinite;\n}\n.ld-099 span {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 10px;\n  height: 10px;\n  margin: -5px 0 0 -5px;\n  border-radius: 3px;\n  background: var(--accent);\n}\n.ld-099 span:nth-child(1) { transform: rotate(0deg) translateY(-26px); }\n.ld-099 span:nth-child(2) { transform: rotate(60deg) translateY(-26px); background: var(--accent-2); }\n.ld-099 span:nth-child(3) { transform: rotate(120deg) translateY(-26px); }\n.ld-099 span:nth-child(4) { transform: rotate(180deg) translateY(-26px); background: var(--accent-2); }\n.ld-099 span:nth-child(5) { transform: rotate(240deg) translateY(-26px); }\n.ld-099 span:nth-child(6) { transform: rotate(300deg) translateY(-26px); background: var(--accent-2); }\n@keyframes ld099-wheel { to { transform: rotate(360deg); } }",
  "ld-100": ".ld-100 {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  border: 2px solid var(--loader-track);\n  overflow: hidden;\n}\n.ld-100 span {\n  position: absolute;\n  inset: 0;\n  background: conic-gradient(var(--accent) 0 58deg, transparent 58deg);\n  opacity: 0;\n  animation: ld100-slice calc(2.4s / var(--speed, 1)) linear infinite;\n}\n.ld-100 span:nth-child(1) { transform: rotate(0deg); animation-delay: calc(0.0s / var(--speed, 1)); }\n.ld-100 span:nth-child(2) { transform: rotate(60deg); background: conic-gradient(var(--accent-2) 0 58deg, transparent 58deg); animation-delay: calc(0.35s / var(--speed, 1)); }\n.ld-100 span:nth-child(3) { transform: rotate(120deg); animation-delay: calc(0.7s / var(--speed, 1)); }\n.ld-100 span:nth-child(4) { transform: rotate(180deg); background: conic-gradient(var(--accent-2) 0 58deg, transparent 58deg); animation-delay: calc(1.05s / var(--speed, 1)); }\n.ld-100 span:nth-child(5) { transform: rotate(240deg); animation-delay: calc(1.4s / var(--speed, 1)); }\n.ld-100 span:nth-child(6) { transform: rotate(300deg); background: conic-gradient(var(--accent-2) 0 58deg, transparent 58deg); animation-delay: calc(1.75s / var(--speed, 1)); }\n@keyframes ld100-slice {\n  0%, 15% { opacity: 0; }\n  25%, 75% { opacity: 0.92; }\n  90%, 100% { opacity: 0; }\n}",
  "ld-101": ".ld-101 {\n  width: 44px;\n  height: 44px;\n}\n.ld-101 span {\n  position: absolute;\n  width: 18px;\n  height: 18px;\n  border-radius: 4px;\n}\n.ld-101 span:nth-child(1) {\n  background: var(--accent);\n  animation: ld101-a calc(2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-101 span:nth-child(2) {\n  background: var(--accent-2);\n  animation: ld101-b calc(2s / var(--speed, 1)) ease-in-out infinite;\n}\n.ld-101 span:nth-child(3) {\n  background: var(--loader-ink);\n  opacity: 0.7;\n  animation: ld101-c calc(2s / var(--speed, 1)) ease-in-out infinite;\n}\n@keyframes ld101-a {\n  0%, 100% { transform: translate(0, 0); }\n  25% { transform: translate(24px, 0); }\n  50% { transform: translate(24px, 24px); }\n  75% { transform: translate(0, 24px); }\n}\n@keyframes ld101-b {\n  0%, 100% { transform: translate(24px, 0); }\n  25% { transform: translate(24px, 24px); }\n  50% { transform: translate(0, 24px); }\n  75% { transform: translate(0, 0); }\n}\n@keyframes ld101-c {\n  0%, 100% { transform: translate(24px, 24px); }\n  25% { transform: translate(0, 24px); }\n  50% { transform: translate(0, 0); }\n  75% { transform: translate(24px, 0); }\n}",
  "ld-102": ".ld-102 {\n  width: 82px;\n  height: 42px;\n}\n.ld-102 svg {\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n}\n.ld-102 .track {\n  fill: none;\n  stroke: var(--loader-track);\n  stroke-width: 5;\n}\n.ld-102 .ribbon {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 5;\n  stroke-linecap: round;\n  stroke-dasharray: 52 132;\n  animation: ld102-inf calc(1.7s / var(--speed, 1)) linear infinite;\n  filter: drop-shadow(0 0 5px var(--accent));\n}\n@keyframes ld102-inf {\n  from { stroke-dashoffset: 0; }\n  to { stroke-dashoffset: -184; }\n}",
  "ld-103": ".ld-103 {\n  width: 46px;\n  height: 56px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: flex-end;\n}\n.ld-103 .cube {\n  width: 26px;\n  height: 26px;\n  border-radius: 5px;\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n  animation: ld103-hop calc(0.85s / var(--speed, 1)) linear infinite;\n}\n.ld-103 .ground {\n  width: 28px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--loader-track);\n  margin-top: 6px;\n  animation: ld103-shadow calc(0.85s / var(--speed, 1)) linear infinite;\n}\n@keyframes ld103-hop {\n  0% { transform: translateY(0) rotate(0deg); border-radius: 5px; }\n  25% { transform: translateY(-18px) rotate(22.5deg); }\n  50% { transform: translateY(0) scale(1.12, 0.85) rotate(45deg); border-bottom-right-radius: 14px; }\n  75% { transform: translateY(-18px) rotate(67.5deg); }\n  100% { transform: translateY(0) rotate(90deg); border-radius: 5px; }\n}\n@keyframes ld103-shadow {\n  0%, 50%, 100% { transform: scaleX(1.15); opacity: 0.8; }\n  25%, 75% { transform: scaleX(0.6); opacity: 0.3; }\n}",
  "ld-104": ".ld-104 {\n  width: 56px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  perspective: 180px;\n}\n.ld-104 .wing {\n  width: 24px;\n  height: 36px;\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n}\n.ld-104 .left {\n  border-radius: 14px 3px 3px 18px;\n  transform-origin: right center;\n  animation: ld104-l calc(0.95s / var(--speed, 1)) ease-in-out infinite alternate;\n}\n.ld-104 .right {\n  border-radius: 3px 14px 18px 3px;\n  transform-origin: left center;\n  animation: ld104-r calc(0.95s / var(--speed, 1)) ease-in-out infinite alternate;\n}\n@keyframes ld104-l {\n  from { transform: rotateY(58deg); }\n  to { transform: rotateY(-12deg); }\n}\n@keyframes ld104-r {\n  from { transform: rotateY(-58deg); }\n  to { transform: rotateY(12deg); }\n}"
};
