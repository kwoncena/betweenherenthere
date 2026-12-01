/**
 * MEDIA CATALOGUE — every photograph, video and sound used on the site.
 *
 * Think of this file as the wall labels for the exhibition:
 * one entry per object, with its original filename and a short note.
 *
 * To add a photo:
 *   1. Run `scripts/optimize-media.sh path/to/IMG_XXXX.jpeg` (makes the web-sized copies)
 *   2. Add an entry to `photos` below.
 * It will automatically appear in the Archive.
 */

const BASE = import.meta.env.BASE_URL;
export const media = (path: string) => `${BASE}media/${path}`;

export type ArchiveCategory = 'apparatus' | 'image' | 'reflection' | 'observer' | 'process';

export interface Photo {
  id: string;
  /** Original camera filename, shown as technical metadata. */
  file: string;
  src: string;
  srcSmall: string;
  alt: string;
  caption: string;
  category: ArchiveCategory;
  orientation: 'landscape' | 'portrait';
}

const photo = (
  n: string,
  file: string,
  category: ArchiveCategory,
  alt: string,
  caption: string,
  orientation: Photo['orientation'] = 'landscape',
): Photo => ({
  id: n,
  file,
  src: media(`photos/${n}.jpg`),
  srcSmall: media(`photos/${n}-sm.jpg`),
  alt,
  caption,
  category,
  orientation,
});

export const photos = {
  // ── The image: strongest illuminated photographs ─────────────────────
  burst: photo('img_4697', 'IMG_4697.JPG', 'image',
    'A glowing white and blue burst of light hovers on a dark wall, with a smaller copy of it inside a round convex mirror.',
    'The image and its reflection. The fan becomes invisible once it spins.'),
  blades: photo('img_4695', 'IMG_4695.JPG', 'image',
    'Bright, fractured blue-white light shaped like spinning blades, with iridescent edges, reflected in a convex mirror.',
    'Iridescent fringes appear where the LEDs blur into one another.'),
  rose: photo('img_4707', 'IMG_4707.jpeg', 'image',
    'A circular glowing image of a spiral, rose-like form in violet and white, reflected in a mirror on the adjacent wall.',
    'A spiral form, repeated at a smaller scale in the mirror.'),
  orbs: photo('img_4705', 'IMG_4705.jpeg', 'image',
    'A floating circle of white arcs and orbs on a deep blue wall, with its reflection in a convex mirror.',
    'Light appearing in darkness.'),
  organic: photo('img_4703', 'IMG_4703.jpeg', 'image',
    'A circular projection of organic, liquid shapes in blue and white, reflected in a mirror.',
    'Organic forms rendered by a machine.'),
  cobalt: photo('img_4709', 'IMG_4709.jpeg', 'image',
    'A close view of saturated cobalt light with white flowing forms and a mirror on the right showing a small reflection.',
    'Close to the apparatus, the image dissolves into lines of light.'),
  loops: photo('img_4692', 'IMG_4692.jpeg', 'image',
    'A segmented disc of pale blue light with two violet loops drawn across it, reflected in a mirror.',
    'Two loops, traced by the persistence of vision.'),
  loopsSide: photo('img_4689', 'IMG_4689.jpeg', 'image',
    'A disc of light with bright violet curved strokes, seen from the side alongside its reflection.',
    'Seen from the side, the image flattens into an ellipse.'),
  clouds: photo('img_4715', 'IMG_4715.jpeg', 'image',
    'A disc of pale light with cloud-like shapes, glowing in a dark corner beside a framed convex mirror.',
    'Cloud forms in a dark corner.'),
  blueRoom: photo('untitled-design-3', 'Untitled design (3).jpg', 'image',
    'A bright white glowing disc on a blue wall facing a convex mirror that holds a small white reflection.',
    'Overexposed: the image becomes pure light.'),

  // ── Variations: segmented discs, stars, particles ────────────────────
  disc: photo('img_4667', 'IMG_4667.jpeg', 'image',
    'A record-like striped disc of light with a pixelated centre and a blue figure, reflected in a mirror to the right.',
    'The segmented disc: concentric rings, like grooves on a record.'),
  discGlow: photo('img_4668', 'IMG_4668.jpeg', 'image',
    'A striped disc of light with a violet arc sweeping across it, reflected in a dark mirror.',
    'A violet arc passes through the rotation.'),
  star: photo('img_4679', 'IMG_4679.jpeg', 'image',
    'A bright star-shaped form with rainbow fringes floats in darkness, with a small reflection on the right.',
    'Star-shaped optical imagery with iridescent fringes.'),
  stars: photo('img_4675', 'IMG_4675.jpeg', 'image',
    'Several blue-white star shapes overlap inside a circle of light in a dark room, with a small reflection.',
    'Stars overlapping inside the circle.'),
  cross: photo('img_4700', 'IMG_4700.JPG', 'image',
    'Four bright blades of light form a cross in the dark, mirrored on the right.',
    'A point becomes a line; the line begins to rotate.'),
  particles: photo('img_4681', 'IMG_4681.jpeg', 'image',
    'Small glowing blue and teal particles scattered across darkness, with a faint warm edge of a mirror.',
    'Particles of light, scattered.'),
  particlesFaint: photo('img_4684', 'IMG_4684.jpeg', 'image',
    'Tiny points of blue light barely visible in a dark room.',
    'Almost nothing remains.'),
  twoLights: photo('img_4666', 'IMG_4666.jpeg', 'image',
    'Darkness with two points of blue light: one brighter on the left, its dimmer reflection to the right.',
    'Two points of light: one here, one there.'),
  fragments: photo('img_4686', 'IMG_4686.jpeg', 'image',
    'Faint fragments of blue light in near darkness.',
    'Fragments at the edge of visibility.'),

  // ── Observer ─────────────────────────────────────────────────────────
  portraitGlasses: photo('img_4698', 'IMG_4698.JPG', 'observer',
    'Close-up of Cara lit in blue, the glow of the image reflected in her glasses, her own reflection just visible in the mirror behind her.',
    'Here. The observer, lit by the image.'),
  portraitMirror: photo('img_4699', 'IMG_4699.JPG', 'observer',
    'Cara in profile beside the convex mirror, which holds a second, smaller version of her looking the other way.',
    'Between. One body here, its reflection there, in the same moment.'),
  selfInMirror: photo('img_4726', 'IMG_4726.jpeg', 'reflection',
    'A convex mirror reflects the unlit fan and Cara standing in the corner, photographing.',
    'There. The mirror holds the whole room, and the person looking.'),

  // ── Apparatus ────────────────────────────────────────────────────────
  fanOff: photo('img_4722', 'IMG_4722.jpeg', 'apparatus',
    'The hologram fan switched off: four black LED blades in an X shape on a grey wall, reflected in a round convex mirror.',
    'Switched off: four LED blades, a motor, a cable.'),
  fanOffTall: photo('img_4718', 'IMG_4718.jpeg', 'apparatus',
    'Vertical view of the unlit X-shaped hologram fan with its cable hanging down, beside a convex mirror reflecting it.',
    'The apparatus at rest.', 'portrait'),
  fanFront: photo('img_4730', 'IMG_4730.jpeg', 'apparatus',
    'Front view of the unlit hologram fan in a dim room, with the edge of the mirror at right.',
    'Frontal view of the apparatus.'),
  fanDetail: photo('img_4746', 'IMG_4746.jpeg', 'apparatus',
    'Close view of the fan as a plus sign, with a thin strip of LEDs visible along each blade.',
    'Each blade carries a single strip of LEDs.', 'portrait'),
  fanSpinning: photo('img_4664', 'IMG_4664.jpeg', 'apparatus',
    'The fan spinning in daylight: its hub is visible and a faint blue figure floats beside it, also visible in the mirror.',
    'Early test in daylight: the image is barely there.'),
  fanSpinning2: photo('img_4665', 'IMG_4665.jpeg', 'apparatus',
    'The spinning fan in daylight with a faint blue shape, reflected in the convex mirror.',
    'Ambient light competes with the image.'),
  fanDark: photo('img_4711', 'IMG_4711.jpeg', 'apparatus',
    'A near-black room: the fan is invisible and only a thin warm line glows on the edge of the mirror.',
    'Before activation, only the mirror catches a trace of light.'),

  // ── Process ──────────────────────────────────────────────────────────
  setup: photo('img_4740', 'IMG_4740.jpeg', 'process',
    'The full setup: fan on the wall, cable running to a power box on the floor, masking tape measuring lines on the carpet, and a rolling wall panel.',
    'Spatial testing: tape on the floor marks viewing distances.', 'portrait'),
  tape: photo('img_4733', 'IMG_4733.jpeg', 'process',
    'The unlit fan on the left; on the opposite wall, masking tape forms a T marking where the mirror will hang.',
    'Marking the mirror position across the corner.'),
  tapeDetail: photo('img_4736', 'IMG_4736.jpeg', 'process',
    'Close-up of masking tape in a T shape with a small wall hook above it.',
    'A hook, a strip of tape: the mirror’s future centre.'),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
export const allPhotos: Photo[] = Object.values(photos);

/** Near-identical sequential photographs, used as scroll-driven frame animations. */
export const sequences = {
  disc: {
    label: 'IMG_4667 – IMG_4674',
    frames: Array.from({ length: 8 }, (_, i) => media(`sequences/disc/frame-${String(i + 1).padStart(2, '0')}.jpg`)),
    alt: 'Eight consecutive photographs of the spinning disc and its reflection, shifting slightly from frame to frame.',
  },
  star: {
    label: 'IMG_4675 – IMG_4679',
    frames: Array.from({ length: 5 }, (_, i) => media(`sequences/star/frame-${String(i + 1).padStart(2, '0')}.jpg`)),
    alt: 'Five consecutive photographs of star-shaped light forms changing position.',
  },
};

export const videos = {
  tdDark: { src: media('video/td-loops-dark.mp4'), poster: media('video/td-loops-dark-poster.jpg'),
    label: 'TouchDesigner loop — blue rings', note: 'Circular loop rendered for the hologram fan.' },
  tdStar: { src: media('video/td-star-kaleidoscope.mp4'), poster: media('video/td-star-kaleidoscope-poster.jpg'),
    label: 'TouchDesigner loop — kaleidoscope', note: 'Star-shaped study, reflected four ways.' },
  tdStudy: { src: media('video/td-loops-study.mp4'), poster: media('video/td-loops-study-poster.jpg'),
    label: 'Visual study — rings on grey', note: 'An earlier version on a grey field.' },
  tdForms: { src: media('video/td-forms-study.mp4'), poster: media('video/td-forms-study-poster.jpg'),
    label: 'Visual study — soft forms', note: 'Early experiment with soft shapes.' },
  installation: { src: media('video/installation-mvi-4693.mp4'), poster: media('video/installation-mvi-4693-poster.jpg'),
    label: 'MVI_4693 — installation footage', note: 'The fan running, with its reflection.' },
};

export const research = {
  collage: media('research/moodboard-collage.jpg'),
  directionBoard: media('research/project-direction-board.jpg'),
  tdStar: media('research/td-study-star.jpg'),
  tdLoops: media('research/td-study-loops.jpg'),
};

/**
 * AUDIO — Cara's "botanica" studies made in Ableton Live.
 * Each chapter is assigned one track; the AudioEngine crossfades between them.
 */
export const tracks = {
  emergence: { src: media('audio/botanica-1.mp3'), title: 'botanica I' },
  propagation: { src: media('audio/botanica-2.mp3'), title: 'botanica II' },
  reflection: { src: media('audio/recording-1006.mp3'), title: '1006' },
  dissolution: { src: media('audio/botanica-4.mp3'), title: 'botanica IV' },
};

/**
 * RECORDINGS — every sound by Cara, listed in the Archive's sound player.
 * (The chapter soundtrack above uses some of these; this list is for listening.)
 */
export const recordings = [
  { src: media('audio/botanica-1.mp3'), title: 'botanica I', note: 'Ableton study' },
  { src: media('audio/botanica-2.mp3'), title: 'botanica II', note: 'Ableton study' },
  { src: media('audio/botanica-4.mp3'), title: 'botanica IV', note: 'Ableton study' },
  { src: media('audio/recording-1006.mp3'), title: '1006', note: 'Recording' },
  { src: media('audio/alpha-and-omega.mp3'), title: 'Alpha & Omega', note: 'Recording' },
  { src: media('audio/my-life-is-in-your-hands.mp3'), title: 'My Life Is In Your Hands', note: 'Recording' },
  { src: media('audio/shout-to-the-lord.mp3'), title: 'Shout to the Lord', note: 'Recording' },
  { src: media('audio/o-come-all-ye-faithful.mp3'), title: 'O Come All Ye Faithful', note: 'Recording' },
  { src: media('audio/touch-the-sky.mp3'), title: 'Touch the Sky', note: 'Recording' },
  { src: media('audio/great-is-thy-faithfulness.mp3'), title: 'Great Is Thy Faithfulness', note: 'Recording' },
  { src: media('audio/because-he-lives.mp3'), title: 'Because He Lives', note: 'Recording' },
  { src: media('audio/tis-so-sweet-to-trust-in-jesus.mp3'), title: '’Tis So Sweet to Trust in Jesus', note: 'Recording' },
];
export type TrackKey = keyof typeof tracks;
