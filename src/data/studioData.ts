import satyugaForestTemple from '../assets/images/satyuga_forest_temple_1797502131460.jpg';
import kalpRealmCitadel from '../assets/images/kalp_realm_citadel_1797057226218.jpg';
import studioCraftMaterials from '../assets/images/studio_craft_materials_1797837338084.jpg';
import studioCraftPlaytest from '../assets/images/studio_craft_playtest_1797837337098.jpg';
import processResearch from '../assets/images/process_research_1797852657918.jpg';
import processPrototyping from '../assets/images/process_prototyping_1797852658021.jpg';
import processVisuals from '../assets/images/process_visuals_1797852656980.jpg';
import processPlaythroughs from '../assets/images/process_playthroughs_1797852657775.jpg';
import processRefinement from '../assets/images/process_refinement_1797852658114.jpg';

export interface StudioProductEntry {
  id: 'hwc' | 'satyuga';
  index: string;
  title: string;
  subtitle: string;
  genre: string;
  status: string;
  summary: string;
  image: string;
  imageAlt: string;
  actionLabel: string;
  externalSiteLabel?: string;
}

export interface StudioCraftPillar {
  index: string;
  label: string;
  title: string;
  description: string;
  principles: readonly string[];
}

export interface HwcScreenshot {
  id: string;
  index: string;
  title: string;
  contextTag: string;
  caption: string;
  src: string;
  alt: string;
}

export interface HwcDesignPillar {
  index: string;
  title: string;
  description: string;
}

export interface HwcPuzzleCategory {
  index: string;
  name: string;
  description: string;
  examples: string;
}

export interface HwcControlBinding {
  input: string;
  action: string;
  category: 'Movement' | 'Hands' | 'Interaction' | 'System';
}

export interface HwcStageEntry {
  stage: string;
  name: string;
  purpose: string;
  puzzle: string;
  firstClear: string;
}

export interface HwcIntegrityTier {
  range: string;
  condition: string;
  widthPct: string;
  color: string;
  note: string;
}

export const STUDIO_PRODUCTS: readonly StudioProductEntry[] = [
  {
    id: 'hwc',
    index: '01',
    title: 'Handle With Care',
    subtitle: 'Physics-Based Rage Platformer',
    genre: '2.5D Fixed Side-Biased 3D · Brutal',
    status: 'First Game · Coming soon on itch.io',
    summary:
      'Carry an oversized, fragile sheet of glass from the warehouse to its final installation frame. Independent left and right hands, real momentum, physical puzzles, and zero automatic stabilization.',
    image: '/assets/hwc/hwc-warehouse.png',
    imageAlt:
      'Handle With Care delivery worker inside the briefing office beside the Order 0417 glass assignment wall marking',
    actionLabel: 'Explore Title',
  },
  {
    id: 'satyuga',
    index: '02',
    title: 'Satyuga',
    subtitle: 'Mythic Action-RPG',
    genre: 'Action-RPG · Ancient Bharat',
    status: 'Under Development · Official Site',
    summary:
      'Another upcoming release from Swarg Studios, rooted in historical records, the Vedas, and the Puranas. Visit the Satyuga site to see its world and art direction while it is in development.',
    image: kalpRealmCitadel,
    imageAlt:
      'Sunlit sandstone cliffside fortress representing the official Satyuga game world',
    actionLabel: 'Official Site',
    externalSiteLabel: 'SATYUGA OFFICIAL SITE',
  },
] as const;

export const STUDIO_HERO_ASSETS = {
  atelierImage: '/assets/aistudio/Vishnu_Beneath_Shesha_s_Radiant_Halo_f87b8de2.png',
  atelierAlt:
    'Painted artwork of Vishnu beneath Shesha’s radiant golden halo holding a chakra, conch, and lotus above a Sanskrit banner reading Om Namo Bhagavate Vasudevaya',
  materialsImage: studioCraftMaterials,
  materialsAlt:
    'Overhead view of mineral pigment swatches, carved sandstone relief fragment, clear glass sample block, and graphite drafting pencil on archival paper',
  playtestImage: studioCraftPlaytest,
  playtestAlt:
    'Matte charcoal wireless game controller resting on a pale oak desk beside an open stitched notebook of hand-sketched platforming arcs',
  hwcImage: '/assets/hwc/hwc-title.png',
  hwcAlt:
    'Handle With Care title composition featuring the delivery worker and cracked glass logo inside the industrial office',
  satyugaImage: satyugaForestTemple,
  satyugaAlt:
    'Ancient sandstone temple framed by sunlit mist inside Satyuga',
} as const;

export const STUDIO_CRAFT_PILLARS: readonly StudioCraftPillar[] = [
  {
    index: '01',
    label: 'Visual Identity',
    title: 'Original Art Styles Built From Scratch',
    description:
      'We do not borrow a house look and apply it everywhere. Every Swarg Studios title starts with visual research—archival references, real-world materials, lighting studies, and iterative concept exploration—until the game earns its own unmistakable visual language.',
    principles: [
      'Material & architectural reference studies before final modeling',
      'Distinct tone per product—from stylized industrial wear to ancient painted brushwork',
      'Visual clarity prioritized so players always read space and danger accurately',
    ],
  },
  {
    index: '02',
    label: 'Game Systems',
    title: 'Mechanics Grounded in Deep Research',
    description:
      'Great mechanics rarely come from adding more buttons. We study real physical behavior, human ergonomics, posture, inertia, and spatial constraints to design systems that feel honest, demanding, and deeply rewarding to master.',
    principles: [
      'Physics and control feel tuned before layering spectacle',
      'No artificial rescue, auto-correction, or shortcuts that undermine mastery',
      'Every system competes cleanly for attention—movement, timing, and judgment',
    ],
  },
  {
    index: '03',
    label: 'Validation',
    title: 'Shaped by Repeated Playthroughs',
    description:
      'Design documents are only hypotheses. We validate every level, camera angle, control curve, and puzzle through continuous blind playthroughs—watching where first-time players hesitate, fail, learn, and improve across repeated attempts.',
    principles: [
      'Track where players stall, break flow, or misunderstand feedback',
      'Fix readability and collision fairness without diluting difficulty',
      'One milestone validated thoroughly before the next enters production',
    ],
  },
] as const;

export const STUDIO_PIPELINE_STEPS = [
  {
    step: '01',
    name: 'Research',
    detail: 'Historical, material & mechanical foundations',
    focus: 'Start with real references, physical constraints, and bold questions before writing a line of code.',
    image: processResearch,
    imageAlt: 'Archival research desk with architectural sketches, brass calipers, mineral pigments, and handwritten field notes',
  },
  {
    step: '02',
    name: 'System Prototyping',
    detail: 'Core physics, input & camera readability',
    focus: 'Strip away polish and prove that moving, balancing, or fighting feels genuinely electric on its own.',
    image: processPrototyping,
    imageAlt: 'Game controller beside wooden level block models, glass balance rig, and jump arc diagrams on pale oak desk',
  },
  {
    step: '03',
    name: 'Visual Exploration',
    detail: 'Original art direction tailored to the title',
    focus: 'Test lighting, texture, and palette right inside play so the world looks unmistakable even in full motion.',
    image: processVisuals,
    imageAlt: 'Art director easel displaying gouache color studies in deep indigo, ochre, gold, and vermilion beside palette knives',
  },
  {
    step: '04',
    name: 'Blind Playthroughs',
    detail: 'First-time testing on friction & fairness',
    focus: 'Watch real players stumble, laugh, recover, and retry—removing confusion without softening the thrill.',
    image: processPlaythroughs,
    imageAlt: 'Two focused game testers playing with wired controllers beside a warm lamp and open playtest notebook',
  },
  {
    step: '05',
    name: 'Refinement',
    detail: 'Tight feedback, pacing & final craft polish',
    focus: 'Sharpen sound, timing, and instant restarts until every run dares you to hit retry immediately.',
    image: processRefinement,
    imageAlt: 'Precision mechanical tuning dials beside a studio reference monitor and calibrated headphones on walnut stand',
  },
] as const;

export const HWC_SPECS = [
  {
    stat: '11',
    label: 'Handcrafted Stages',
    detail: 'Site office to rooftop installation',
  },
  {
    stat: 'L / R',
    label: 'Independent Hands',
    detail: 'Lift, tilt, brace—no auto-balance',
  },
  {
    stat: '14 kg',
    label: 'One Fragile Pane',
    detail: 'Real mass, sway, and shatter physics',
  },
  {
    stat: 'Brutal',
    label: 'Zero Auto-Rescue',
    detail: 'Every crack is strictly on you',
  },
  {
    stat: 'Pad / KB',
    label: 'Built for Control',
    detail: 'Controller-first & remappable keys',
  },
  {
    stat: 'itch.io',
    label: 'Coming Soon',
    detail: 'Public release on the way',
  },
] as const;

export const HWC_GOOD_SUFFERING = [
  'Obstacles that demand observation, patience, practice, and mastery.',
  'Heavy glass with real mass, inertia, angular momentum, and friction.',
  'Physical puzzles that interrupt rhythm without breaking the premise.',
  'Consistent controls where every failure has an understandable cause.',
] as const;

export const HWC_BAD_SUFFERING = [
  'Random physics, invisible obstacles, or inconsistent collision checks.',
  'Automatic glass stabilization or invisible safety corrections.',
  'Secretly flipped controls, fake input lag, or broken input handling.',
  'Empty padded corridors or repeated obstacles built just for runtime.',
] as const;

export const HWC_DESIGN_PILLARS: readonly HwcDesignPillar[] = [
  {
    index: '01',
    title: 'Mastery Over Convenience',
    description:
      'Players earn control through practice. Glass orientation is never auto-corrected and difficult movements are never flattened into effortless inputs.',
  },
  {
    index: '02',
    title: 'Physics With Consequences',
    description:
      'Momentum, inertia, weight, collision forces, and independent hand attachment points all govern how the pane behaves.',
  },
  {
    index: '03',
    title: 'Deliberate Control Complexity',
    description:
      'Body movement, left and right hand height, orientation, and environmental awareness compete constantly—like operating an awkward physical object.',
  },
  {
    index: '04',
    title: 'Long-Form Difficulty',
    description:
      'Ten interconnected stages mix short technical tests, mid-run physical puzzles, and sustained endurance carries across an entire urban route.',
  },
  {
    index: '05',
    title: 'Brutal But Fair',
    description:
      'Every hazard is readable and consistent. After a break, the player can trace exactly which rushed step or mistimed grip caused it.',
  },
  {
    index: '06',
    title: 'No Artificial Rescue',
    description:
      'No hidden snap-to-frame assists, no forgiving recovery bubbles, and no convenient checkpoints inside brutal mode.',
  },
  {
    index: '07',
    title: 'Failure Is Part of the Experience',
    description:
      'Shattering the glass feels sharp, immediate, and consequential—backed by clear feedback and fast, clean stage restarts.',
  },
  {
    index: '08',
    title: 'Input Reliability',
    description:
      'Difficulty comes strictly from the task itself. Inputs stay responsive, remappable, and free from stuck states across controller and keyboard/mouse.',
  },
] as const;

export const HWC_PUZZLE_CATEGORIES: readonly HwcPuzzleCategory[] = [
  {
    index: 'A',
    name: 'Clearance Puzzles',
    description: 'Create enough physical space for the pane to pass through tight geometry.',
    examples: 'Reposition pallets, rotate through unusual openings, thread structural supports.',
  },
  {
    index: 'B',
    name: 'Mechanical Puzzles',
    description: 'Operate industrial mechanisms while balancing the glass.',
    examples: 'Heavy shutters, manual lift controls, doors held open, pulleys and winches.',
  },
  {
    index: 'C',
    name: 'Spatial Puzzles',
    description: 'Read the true dimensions and orientation of both cargo and environment.',
    examples: 'Variable-height openings, tight corner rotations, offset utility doorways.',
  },
  {
    index: 'D',
    name: 'Timing Puzzles',
    description: 'Learn predictable environmental cycles and commit with composure.',
    examples: 'Moving construction lifts, timed shutters, industrial fan wind cycles.',
  },
  {
    index: 'E',
    name: 'Endurance Puzzles',
    description: 'Hold uncomfortable angles over sustained stretches without rushing.',
    examples: 'Uneven pavement carries, narrow corridors, long angled clearances.',
  },
] as const;

export const HWC_SCREENSHOTS: readonly HwcScreenshot[] = [
  {
    id: 'hwc-shot-title',
    index: '01',
    title: 'Main Menu & Tone',
    contextTag: 'Stage 0 · Site Office Backdrop',
    caption:
      'Stylized industrial realism with a dry, slightly absurd tone: an ordinary delivery worker beside a plain office window and desk, introducing the pane before the first step.',
    src: '/assets/hwc/hwc-title.png',
    alt: 'Handle With Care main menu with worker standing beside office window and cracked glass title lettering',
  },
  {
    id: 'hwc-shot-office',
    index: '02',
    title: 'Briefing Office & Live HUD',
    contextTag: 'Stage 0 · Order 0417 (1300 × 2500 · 14 kg)',
    caption:
      'Minimal gameplay HUD surfaces only physical truth: glass integrity, damage state, independent L/R hand bars, tilt needle, strain warning, and active input prompts.',
    src: '/assets/hwc/hwc-warehouse.png',
    alt: 'Delivery worker walking past Order 0417 decal with Glass Integrity bar, L/R hand gauges, tilt indicator, and objective prompt',
  },
  {
    id: 'hwc-shot-doorway',
    index: '03',
    title: 'Approaching the Warehouse',
    contextTag: 'Transition · Office → Stage 1',
    caption:
      'A fixed side-biased 3D camera keeps the worker, the doorway clearance, and the corridor depth readable ahead—no unpredictable camera rotation.',
    src: '/assets/hwc/hwc-warehouse-2.png',
    alt: 'Worker approaching the office doorway looking out toward the brick corridor leading to the glass rack',
  },
  {
    id: 'hwc-shot-controls',
    index: '04',
    title: 'Independent Hand Overlay',
    contextTag: 'In-Game Controls Reference',
    caption:
      'The core input premise in one line: both hands up lifts the pane; one up and one down tips it. Body movement stays separate from hand posture throughout.',
    src: '/assets/hwc/hwc-controls.png',
    alt: 'Handle With Care in-game controls overlay mapping movement, depth lane, crouch, and independent left and right hands',
  },
  {
    id: 'hwc-shot-pause',
    index: '05',
    title: 'Delivery Suspended',
    contextTag: 'Pause Screen · Esc',
    caption:
      'Restrained UI and calm pacing between attempts: "Take a breath. The glass will wait. It always does." Quick resume and clean state resets keep restarts reliable.',
    src: '/assets/hwc/hwc-pause.png',
    alt: 'Handle With Care pause screen displaying Delivery Suspended, Take a Breath, The glass will wait',
  },
] as const;

export const HWC_KEYBOARD_CONTROLS: readonly HwcControlBinding[] = [
  { input: 'A / D', action: 'Move left / right with weight & inertia', category: 'Movement' },
  { input: 'W / S', action: 'Move within the restricted depth lane', category: 'Movement' },
  { input: 'Shift', action: 'Crouch (alters center of mass & clearance)', category: 'Movement' },
  { input: 'Q / E', action: 'Raise / lower left hand independently', category: 'Hands' },
  { input: 'U / O', action: 'Raise / lower right hand independently', category: 'Hands' },
  { input: 'Space', action: 'Temporarily brace against impact or wind', category: 'Interaction' },
  { input: 'Mouse', action: 'Optional precision grip layer & interaction confirm', category: 'Interaction' },
  { input: 'R / Esc', action: 'Restart stage cleanly / pause run', category: 'System' },
] as const;

export const HWC_CONTROLLER_CONTROLS: readonly HwcControlBinding[] = [
  { input: 'Left Stick', action: 'Move worker horizontally & within depth lane', category: 'Movement' },
  { input: 'L3 Click', action: 'Toggle careful movement mode', category: 'Movement' },
  { input: 'B / Circle', action: 'Crouch', category: 'Movement' },
  { input: 'Right Stick L/R', action: 'Control left & right hand height independently', category: 'Hands' },
  { input: 'LB / LT', action: 'Raise / lower left-hand grip', category: 'Hands' },
  { input: 'RB / RT', action: 'Raise / lower right-hand grip', category: 'Hands' },
  { input: 'R3 Click', action: 'Contextual precision action', category: 'Hands' },
  { input: 'A / Cross', action: 'Brace temporarily', category: 'Interaction' },
  { input: 'Y / Triangle', action: 'Interact / context action', category: 'Interaction' },
  { input: 'X / Square', action: 'Context grip adjustment', category: 'Interaction' },
  { input: 'D-Pad', action: 'Menu navigation & quick selection', category: 'System' },
  { input: 'Start / Options', action: 'Pause', category: 'System' },
] as const;

export const HWC_STAGES: readonly HwcStageEntry[] = [
  {
    stage: '00',
    name: 'The Briefing',
    purpose: 'Short industrial office intro establishing the premise and active device prompts.',
    puzzle: 'Receive transport order & practice initial alignment.',
    firstClear: '5–10 min',
  },
  {
    stage: '01',
    name: 'The Warehouse',
    purpose: 'Establish movement weight, independent hands, and doorway clearance.',
    puzzle: 'Reposition a pallet to create a navigable route.',
    firstClear: '15–25 min',
  },
  {
    stage: '02',
    name: 'The Loading Bay',
    purpose: 'Introduce sloped concrete ramps, dock transitions, and shifting momentum.',
    puzzle: 'Operate a manual shutter while managing the glass.',
    firstClear: '10–20 min',
  },
  {
    stage: '03',
    name: 'The Staircase',
    purpose: 'First major endurance and precision test: narrow flights, railings, tight 90° turns.',
    puzzle: 'Find the correct orientation across a narrow landing.',
    firstClear: '20–35 min',
  },
  {
    stage: '04',
    name: 'The Back Alley',
    purpose: 'Tight urban spaces—bins, wall-mounted AC units, pipes, cables, uneven pavement.',
    puzzle: 'Navigate pipes and shift a movable obstruction.',
    firstClear: '15–25 min',
  },
  {
    stage: '05',
    name: 'The Street',
    purpose: 'Readable environmental activity—curbs, vendors, parked vehicles, pedestrian flow.',
    puzzle: 'Choose a safe alternate route around a blocked crossing.',
    firstClear: '20–30 min',
  },
  {
    stage: '06',
    name: 'Service Passage',
    purpose: 'Extreme clearance under exposed conduits, utility doors, and low ceilings.',
    puzzle: 'Asymmetric tilt sequence to thread narrow openings.',
    firstClear: '15–25 min',
  },
  {
    stage: '07',
    name: 'Construction Site',
    purpose: 'Scaffolding, temporary elevated walkways, and predictable moving machinery.',
    puzzle: 'Operate a mechanical lift or movable platform.',
    firstClear: '25–40 min',
  },
  {
    stage: '08',
    name: 'Unfinished Building',
    purpose: 'Compound challenges combining exposed floors, columns, elevator shafts, and stairs.',
    puzzle: 'Navigate a multi-step sequence of structural openings.',
    firstClear: '20–35 min',
  },
  {
    stage: '09',
    name: 'The Rooftop',
    purpose: 'Final endurance gauntlet across tanks, ducts, ledges, and visible wind cycles.',
    puzzle: 'Time movement around predictable wind and machinery.',
    firstClear: '20–35 min',
  },
  {
    stage: '10',
    name: 'Final Delivery',
    purpose: 'No auto-snap. Manually align, rotate, lower, and stabilize inside the destination frame.',
    puzzle: 'Complete manual installation to earn DELIVERY COMPLETE.',
    firstClear: '15–30 min',
  },
] as const;

export const HWC_INTEGRITY_TIERS: readonly HwcIntegrityTier[] = [
  {
    range: '100–75%',
    condition: 'Minor damage',
    widthPct: '100%',
    color: '#D8D8D4',
    note: 'Light scuffs and early stress response from minor bumps.',
  },
  {
    range: '74–50%',
    condition: 'Visible cracks',
    widthPct: '74%',
    color: '#E8B229',
    note: 'Fracture lines appear clearly; glass creaking becomes stressful.',
  },
  {
    range: '49–25%',
    condition: 'Severe structural damage',
    widthPct: '49%',
    color: '#DF7A32',
    note: 'Compromised sheet—momentum swings demand calm correction.',
  },
  {
    range: '24–1%',
    condition: 'Critical, highly fragile',
    widthPct: '24%',
    color: '#D14B3B',
    note: 'One sharp impact from breakage. Every step must be deliberate.',
  },
  {
    range: '0%',
    condition: 'Shattered',
    widthPct: '4%',
    color: '#992222',
    note: 'Full fragmentation, cause summary, and immediate clean restart.',
  },
] as const;
