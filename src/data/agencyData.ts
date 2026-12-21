import landingSunriseVideo from '../media/landing-sunrise.mp4';
import satyugaOpenWorldVideo from '../media/satyuga-open-world.mp4';
import satyugaDemonDuelVideo from '../media/satyuga-demon-duel.mp4';
import satyugaOpenWorldPoster from '../media/satyuga-open-world-poster.webp';
import satyugaDemonDuelPoster from '../media/satyuga-demon-duel-poster.webp';

export type CareerDepartment = 'All' | 'Engineering' | 'Art & World' | 'Design';
export type AncientIconKey = 'temple' | 'bow' | 'lotus' | 'conch' | 'scroll' | 'chakra';

export interface PostGateShowcaseVideo {
  id: string;
  src: string;
  poster: string;
  ariaLabel: string;
  objectPosition: string;
}

export interface ManifestoWord {
  text: string;
  accent?: boolean;
}

export interface ProductionComingSoonItem {
  id: string;
  label: string;
  title: string;
  status: string;
}

export interface ArtStylePillar {
  title: string;
  summary: string;
}

export interface ArtStyleArtwork {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  aspectRatio: '4/3' | '3/4' | '9/16';
}

export interface StudioProofMetric {
  value: string;
  label: string;
}

export interface RealmLandmark {
  id: string;
  title: string;
  devanagari: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface OpenRole {
  id: string;
  title: string;
  department: Exclude<CareerDepartment, 'All'>;
  location: string;
  employmentType: string;
  summary: string;
}

export const LANDING_CLIP_CONFIG = {
  src: landingSunriseVideo,
  poster: '/frames/landing_poster.webp',
  durationSeconds: 10,
  width: 640,
  height: 360,
  dismissThresholdPx: 8,
  transitionDurationMs: 240,
  sequenceStartProgress: 0.03,
  sequenceEndProgress: 0.84,
  gateRevealStart: 0.78,
  gateRevealFull: 0.95,
} as const;

export const POST_GATE_VIDEOS: readonly PostGateShowcaseVideo[] = [
  {
    id: 'open-world-temple-run',
    src: satyugaOpenWorldVideo,
    poster: satyugaOpenWorldPoster,
    ariaLabel: 'Ancient warrior running toward a sunlit Indian temple sanctum',
    objectPosition: '46% 42%',
  },
  {
    id: 'demon-sword-duel',
    src: satyugaDemonDuelVideo,
    poster: satyugaDemonDuelPoster,
    ariaLabel:
      'Warrior wielding a radiant golden sword in battle against a horned demon',
    objectPosition: '50% 42%',
  },
] as const;

export const VIDEO_SEQUENCE_CONFIG = {
  totalFrames: 240,
  fps: 24,
  durationSeconds: 10,
  frameWidth: 640,
  frameHeight: 360,
  getFrameUrl(index: number): string {
    const oneBased = Math.max(1, Math.min(240, Math.round(index) + 1));
    return `/frames/frame_${String(oneBased).padStart(4, '0')}.webp?v=3`;
  },
} as const;

export const SATYUGA_HERO_IMAGE =
  '/src/assets/images/satyuga_forest_temple_1797502131460.jpg';

export const STUDIO_FORGE_IMAGE =
  '/src/assets/images/kalp_craft_sanctum_1797057228894.jpg';

export const MANIFESTO_WORDS: readonly ManifestoWord[] = [
  { text: 'एतद्देशप्रसूतस्य' },
  { text: 'सकाशादग्रजन्मनः' },
  { text: '।' },
  { text: 'स्वं' },
  { text: 'स्वं' },
  { text: 'चरित्रं', accent: true },
  { text: 'शिक्षेरन्' },
  { text: 'पृथिव्यां', accent: true },
  { text: 'सर्वमानवाः', accent: true },
  { text: '॥' },
] as const;

export const MANIFESTO_MEANING_LABEL = '-Meaning-';

export const MANIFESTO_MEANING_WORDS: readonly ManifestoWord[] = [
  { text: 'From' },
  { text: 'the' },
  { text: 'foremost', accent: true },
  { text: 'people' },
  { text: 'born' },
  { text: 'in' },
  { text: 'this' },
  { text: 'land,' },
  { text: 'let' },
  { text: 'all' },
  { text: 'humans' },
  { text: 'on' },
  { text: 'Earth', accent: true },
  { text: 'learn' },
  { text: 'their' },
  { text: 'own' },
  { text: 'conduct', accent: true },
  { text: 'and', accent: true },
  { text: 'character.', accent: true },
] as const;

export const PRODUCTION_NOTICE_MESSAGE =
  'Coming soon: The game and art style is in production as of now';

export const COMING_SOON_SECTIONS: readonly ProductionComingSoonItem[] = [
  {
    id: 'gameplay',
    label: '01 · Gameplay',
    title: 'Gameplay',
    status: PRODUCTION_NOTICE_MESSAGE,
  },
  {
    id: 'arsenal',
    label: '02 · Straight out of Satyuga',
    title: 'Straight out of Satyuga',
    status: PRODUCTION_NOTICE_MESSAGE,
  },
] as const;

export const BHARAT_ART_STYLE = {
  kicker: 'Visual Direction · Swarg',
  titlePrefix: 'A New Art Style',
  titleAccent: 'for Bharat.',
  leadParagraph:
    'Bharat’s civilizational epics were never meant to wear borrowed European armor or generic fantasy palettes. For Satyuga, we are forging an original visual language born straight from ancient historical documents, palm-leaf manuscripts, carved stone records, and the vivid imagery preserved in the Vedas and Puranas.',
  bodyParagraph:
    'Across Vedic hymns of solar chariots, blazing divine astras, and cosmic dawn—and through Puranic descriptions of towering temple citadels, subterranean stepwells, sacred groves, and formidable Asura strongholds—these ancient texts paint a world of breathtaking scale, color, and majesty. We are translating those exact proportions, mineral pigments, and sacred silhouettes into a bold, cinematic Indian art direction made to feel alive in every frame.',
  pillars: [
    {
      title: 'Rooted in the Vedas & Puranas',
      summary:
        'Celestial astras, radiant deva-inspired geometry, and mythic silhouettes drawn straight from classical descriptions rather than modern clichés.',
    },
    {
      title: 'Informed by Historical Documents',
      summary:
        'Sculptural temple architecture, Shilpa proportions, and ancient armaments researched from surviving texts, reliefs, and archival chronicles.',
    },
    {
      title: 'Unmistakably Indian Palette',
      summary:
        'Warm dawn sandstone, temple brass, sacred vermilion, deep indigo twilight, and monsoon-wet basalt rendered for next-gen worlds.',
    },
  ] as readonly ArtStylePillar[],
  artworks: [
    {
      id: 'cosmic-earth-bearer',
      index: '01',
      title: 'Vishwaroopa & The Cosmic Order',
      subtitle: 'Vedic & Puranic Cosmology · Impasto Artwork',
      src: '/assets/aistudio/Cosmic_Earth-Bearing_Deity_849313b3.png',
      alt: 'Impasto painting of a four-armed cosmic deity cradling Earth with archer and flute-player silhouettes behind',
      aspectRatio: '4/3',
    },
    {
      id: 'lotus-throne-deity',
      index: '02',
      title: 'Trimurti & Sacred Scripture',
      subtitle: 'Lotus Throne · Mineral Pigment & Gold Leaf Tone',
      src: '/assets/aistudio/Three-Headed_Deity_on_Lotus_Throne_3d29bded.png',
      alt: 'Painterly three-headed four-armed deity rising from a crimson lotus holding ancient scripture before a solar halo',
      aspectRatio: '3/4',
    },
    {
      id: 'upward-strike-warrior',
      index: '03',
      title: 'Kinetic Valor & Brushwork',
      subtitle: 'Combat Silhouettes · Sweeping Ochre & Indigo Strokes',
      src: '/assets/aistudio/Upward_Strike_Warrior_fae240a7.png',
      alt: 'Dynamic upward sword strike painted in bold ochre, crimson, green, and blue strokes on textured parchment',
      aspectRatio: '9/16',
    },
  ] as readonly ArtStyleArtwork[],
  concludingHeadline: 'The final art style is still being developed.',
  concludingDetail:
    'Concept studies, material explorations, and historical visual prototypes are actively evolving inside the studio as Satyuga takes shape.',
} as const;

export const STUDIO_PROOF_METRICS: readonly StudioProofMetric[] = [
  {
    value: 'SATYUGA',
    label: 'Mythic action-RPG in active production',
  },
  {
    value: '100%',
    label: 'Original Indian IP crafted in-house',
  },
  {
    value: 'UE5',
    label: 'Next-gen lighting, combat & world scale',
  },
  {
    value: 'PC · PS5',
    label: 'Target platforms for world premiere',
  },
] as const;

export const REALM_LANDMARKS: readonly RealmLandmark[] = [
  {
    id: 'surya-citadel',
    title: 'Surya Citadel',
    devanagari: 'सूर्य गढ़',
    caption:
      'Cliffside sandstone ramparts and carved temple spires catching the first dawn light.',
    image: '/src/assets/images/kalp_realm_citadel_1797057226218.jpg',
    imageAlt: 'Ancient Indian cliffside sandstone fortress glowing at sunrise',
  },
  {
    id: 'dandaka-sanctum',
    title: 'Dandaka Valley',
    devanagari: 'दण्डक वन',
    caption:
      'Deep forest gorges, roaring cascades, and thousand-year stone arches wrapped in banyan roots.',
    image: '/src/assets/images/satyuga_forest_temple_1797502131460.jpg',
    imageAlt: 'Mossy ancient stone temple shikhara deep in a sunlit Indian valley',
  },
  {
    id: 'amrit-baori',
    title: 'Amrit Baori',
    devanagari: 'अमृत बावली',
    caption:
      'Geometric subterranean stepwells lit by brass diya flames descending to sacred waters.',
    image: '/src/assets/images/kalp_realm_stepwell_1797057227117.jpg',
    imageAlt: 'Carved ancient stepwell illuminated by glowing brass diya lamps',
  },
  {
    id: 'megh-durg',
    title: 'Megh Durg',
    devanagari: 'मेघ दुर्ग',
    caption:
      'Storm-lashed battlements where monsoon lightning mirrors across wet basalt flagstones.',
    image: '/src/assets/images/satyuga_monsoon_citadel_1797502131243.jpg',
    imageAlt: 'Ancient sandstone fortress bridge in a heavy twilight monsoon storm',
  },
  {
    id: 'astra-akhada',
    title: 'Astra Akhada',
    devanagari: 'अस्त्र अखाड़ा',
    caption:
      'Torch-lit royal courtyard arenas carved with elephant pillars for mythic stance duels.',
    image: '/src/assets/images/kalp_realm_arena_1797057226348.jpg',
    imageAlt: 'Royal Indian courtyard battleground with sculpted elephant pillars and fire braziers',
  },
] as const;

export const OPEN_ROLES: readonly OpenRole[] = [
  {
    id: 'senior-gameplay-programmer',
    title: 'Senior Gameplay Programmer (Unreal / C++)',
    department: 'Engineering',
    location: 'India · Hybrid',
    employmentType: 'Full-Time',
    summary:
      'Architect melee stances, celestial archery feel, camera framing, and responsive combat state machines for Satyuga.',
  },
  {
    id: 'environment-artist',
    title: '3D Environment & Temple Architect',
    department: 'Art & World',
    location: 'India · Hybrid',
    employmentType: 'Full-Time',
    summary:
      'Sculpt modular ancient sandstone temples, stepwells, dense monsoon foliage, and realistic UE5 materials.',
  },
  {
    id: 'combat-designer',
    title: 'Combat & Boss Encounter Designer',
    department: 'Design',
    location: 'India · On-Site',
    employmentType: 'Full-Time',
    summary:
      'Design unforgettable Asura boss phases, enemy telegraphing, and weapon rhythm from whitebox to final polish.',
  },
  {
    id: 'sound-composer',
    title: 'Audio Designer & Composer',
    department: 'Art & World',
    location: 'Remote · India',
    employmentType: 'Full-Time / Contract',
    summary:
      'Compose adaptive temple soundscapes and battle percussion rooted in classical Indian instruments.',
  },
] as const;

export const PLAYER_PLATFORMS = [
  'PC / Steam',
  'PlayStation 5',
  'Xbox Series X|S',
  'Steam Deck',
] as const;
