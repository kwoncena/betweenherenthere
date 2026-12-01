/**
 * COPY — all of the words on the website live here.
 *
 * Edit freely. Text from the official Parsons thesis page
 * (https://parsons.edu/dt-2026/between-here-and-there/) is used word for word
 * and lives in `statement` below; the chapters quote from it.
 * Anything marked `// TODO(cara)` is still a draft (see docs/CONTENT-TODO.md).
 */

/** The official thesis statement, paragraph by paragraph (Parsons DT 2026). */
export const statement = {
  title: 'Between Here and There',
  subtitle:
    'An audio-reactive installation exploring the unstable space between self-image, perception, projection, and reflection',
  paragraphs: [
    'Using LED, fisheye mirror, soundscape, and spatial reflection, the work places the viewer between two visual systems: one that projects an image outward, and one that returns an image back through distortion.',
    'Between Here and There is about how a slight shift in position can change what becomes visible.',
    'In the installation, “here” is the viewer’s physical position in the room, while “there” exists inside the mirror: a reflected version of the space that changes depending on where the viewer stands. The projected form may remain constant, but the reflection never fully settles. As the viewer moves, the relationship between the body, the projection, and the mirror shifts, creating a new image each time.',
    'The work gives the viewer agency through movement. Nothing has to be touched or controlled directly. Instead, the experience changes through small adjustments: stepping closer, moving to the side, standing still, or looking again. What appears stable from one angle becomes distorted from another. What feels centered in one moment can disappear or bend in the next.',
    'Rather than presenting a single fixed image, Between Here and There creates a space where perception is always in motion. “Here” stays grounded in the viewer’s body and location, but “there” is unstable, reflected, and dependent on perspective. The installation asks viewers to notice how much of what they see is shaped not only by the object itself, but by where they are standing in relation to it.',
    'This shift in perspective becomes the central condition of the work. The viewer does not change the object itself. They change the conditions of seeing it. The hologram fan, fisheye mirror, LED light, sound, and audio-reactive visuals work together to create a perceptual environment where the image is never fully singular. It appears directly, returns through reflection, bends through the mirror, and changes again through the viewer’s movement.',
  ],
  question: 'How much of what we understand is shaped by where we stand?',
  coda:
    'The installation is not built around a fixed answer or a complete image. It is built around a relationship. The hologram appears as a floating form made from speed, light, rotation, and illusion. The mirror reflects that form, but also distorts it. The viewer stands between the two, moving through a space where seeing becomes active. Every position creates a different version of the work.',
  faculty: 'Richard The, Jesse Harding',
  categories: ['Art', 'Creative Tech'],
};
const P = statement.paragraphs;

export const meta = {
  title: 'Between Here and There',
  artist: 'Cara Kwon',
  city: 'New York',
  year: '2026',
  program: 'Parsons School of Design — BFA Design & Technology',
  programShort: 'Parsons / Design & Technology',
  medium: 'An audio-reactive installation',
  materials: 'Light · Sound · Reflection',
  exhibition: 'Parsons Design & Technology Thesis Show',
  exhibitionDates: 'May 15 – 16, 2026',
  exhibitionVenue: '6 E 16th St, New York, NY',
  parsonsUrl: 'https://parsons.edu/dt-2026/between-here-and-there/',
  // TODO(cara): add your portfolio + contact links
  portfolioUrl: '',
  instagramUrl: '',
  email: '',
};

export const manifesto = {
  kicker: 'Between Here and There / Design Manifesto',
  line1: 'Not a website about an installation.',
  line2: 'An installation in the form of a website.',
  pairs: [
    'Scrolling becomes rotation.',
    'Movement becomes sound.',
    'Position becomes perspective.',
    'Stillness becomes discovery.',
  ],
};

export const threshold = {
  prompt: 'The installation responds to sound. This website responds to you.',
  withSound: 'Enter with sound',
  inSilence: 'Enter in silence',
  hint: 'Headphones recommended',
};

export const emergence = {
  kicker: 'Side A / Track 01 — Emergence',
  titleA: 'Between Here',
  titleB: 'and There.',
  intro: P[0],
  question: statement.question,
  description: P[1],
  scroll: 'Scroll to move through the experience',
};

export const propagation = {
  kicker: 'Side A / Track 02 — Propagation',
  title: 'Movement becomes sound.',
  body:
    'In the installation, the visuals respond to sound. Here, the sound responds to you. Scroll slowly and the record plays as it was composed. Scroll quickly and it fractures: the track scratches forward, rewinds, blurs. Stop, and everything settles back into place.',
  instructions: [
    ['Scroll slowly', 'Smooth rotation, clear sound'],
    ['Scroll quickly', 'Fragmented image, scratched audio'],
    ['Scroll back', 'The record rewinds'],
    ['Stay still', 'Sound and image return to rest'],
  ] as [string, string][],
  silentNote: 'You entered in silence. Turn sound on (bottom right) to hear the record respond.',
  sequenceTitle: 'Eight frames, one rotation.',
  sequenceBody:
    'These photographs were taken seconds apart. Each one catches a slightly different instant of the spinning image. Scroll to play them back.',
};

export const reflection = {
  kicker: 'Side A / Track 03 — Reflection',
  title: 'The same image, another perspective.',
  lead: 'In the room, the image on the wall stays where it is. Its reflection belongs to whoever is looking. Below, the cursor stands in for your body: you are the dot on the floor, the wall is at the top.',
  instruction: 'Move left or right to walk across the room. Move up to step closer to the wall. Only the mirror changes.',
  instructionTouch: 'Drag to walk across the room. Up is closer to the wall. Only the mirror changes.',
  hereLabel: 'Here — the image on the wall',
  thereLabel: 'There — the image in the mirror',
  observerLabel: 'You',
  body: [P[2], P[3]],
  poem: '“Here” stays grounded in the viewer’s body and location, but “there” is unstable, reflected, and dependent on perspective.',
  hereCaption: 'Here. Up close, the image fills everything you can see.',
  betweenCaption: 'Between. Step back, and the image and its reflection share the view.',
};

export const refraction = {
  kicker: 'Side B / Track 04 — Refraction',
  title: 'The space in between.',
  question: statement.question,
  statementExcerpt: P[4],
  intro:
    'Before the installation existed, it was a collection of observations: halos around light, ripples in water, liquid metal, rooms made of light. The mood board below is the original research artifact. Each marked area points to something it taught the work.',
  figure: 'Fig. 001 — Visual constellations',
  figureMeta: 'Light / Frequency / Reflection / Material / Space',
  directionTitle: 'Project direction',
  directionBody:
    'Projection, mirror, motion, light, reflection. Iridescent, watery, celestial, crystalline. Immersive, dreamy, futuristic.',
  // TODO(cara): add your written research and research questions
  questions: [
    'Can an image exist without a surface?',
    'Does a reflection belong to the object, the mirror, or the person looking?',
    'What changes when an artwork responds to sound instead of touch?',
  ],
};

/** Hotspots on the mood board collage. x/y are percentages of the image. */
export const constellation = [
  { id: 'optical', label: 'Optical phenomena & refraction', x: 44, y: 59,
    note: 'Rainbow fringes appear when light splits. The fan produces its own version where LED colours blur together at the edges of the image.' },
  { id: 'frequency', label: 'Sound, frequency & repetition', x: 45, y: 27,
    note: 'Ripples make vibration visible. The concentric rings of the segmented disc borrow directly from this.' },
  { id: 'material', label: 'Reflective & translucent materials', x: 27, y: 83,
    note: 'Liquid chrome bends whatever it reflects, the same way the convex mirror bends the room.' },
  { id: 'liminal', label: 'Liminal environments', x: 75, y: 51,
    note: 'Ice, clouds and impossible architecture: places that feel like neither here nor there.' },
  { id: 'spatial', label: 'Spatial & immersive experiences', x: 50, y: 42,
    note: 'Figures standing inside light. Scale and the presence of a body make an image into an environment.' },
  { id: 'perception', label: 'Perception & embodiment', x: 52, y: 57,
    note: 'A moon and its reflection on water: one source, two images, and the viewer standing between them.' },
];

export const materialization = {
  kicker: 'Side B / Track 05 — Materialization',
  title: 'From immaterial to material.',
  intro: P[5],
  introProcess:
    'The illusion depends on very ordinary things: four LED blades, a motor, a cable, a mirror, a strip of masking tape on the wall. The development photographs are left unpolished on purpose. They show how digital experiments met physical constraints.',
  toggleTitle: 'Apparatus / Study 001',
  toggleOff: 'Inactive — four LED blades, a motor and a cable.',
  toggleOn: 'Active — light, movement and optical illusion.',
  // TODO(cara): confirm the technical pipeline and hardware details
  system: [
    { n: '01', name: 'Sound', tool: 'Ableton Live', text: 'Original "botanica" sound studies are composed and arranged.' },
    { n: '02', name: 'Image', tool: 'TouchDesigner', text: 'Audio-reactive visuals are generated and rendered as circular loops.' },
    { n: '03', name: 'Apparatus', tool: 'LED hologram fan', text: 'Spinning LED blades redraw the image many times a second. Persistence of vision does the rest.' },
    { n: '04', name: 'Reflection', tool: 'Fisheye mirror', text: 'Mounted across the corner, the convex fisheye mirror returns a smaller, curved version of the image.' },
    { n: '05', name: 'Observer', tool: 'Visitor', text: 'Position decides which image is visible: the projection, the reflection, or both.' },
  ],
  timeline: [
    { phase: 'Phase 01', title: 'Visual experiments', text: 'Circular loops are built in TouchDesigner: rings, soft forms, kaleidoscopic stars.' },
    { phase: 'Phase 02', title: 'Hardware', text: 'The hologram fan is mounted and tested. In daylight the image almost disappears.' },
    { phase: 'Phase 03', title: 'Spatial testing', text: 'Tape on the floor and wall marks viewing distances and the mirror’s centre point.' },
    { phase: 'Phase 04', title: 'Calibration', text: 'Darkness, angle and distance are adjusted until both image and reflection read clearly.' },
    { phase: 'Phase 05', title: 'Exhibition', text: 'The installation is shown at the Parsons Design & Technology Thesis Show.' },
  ],
  tools: {
    installation: ['TouchDesigner', 'Ableton Live', 'LED hologram fan', 'Fisheye mirror', 'Soundscape'],
    website: ['React', 'TypeScript', 'Web Audio API', 'WebGL', 'Canvas'],
  },
};

export const dissolution = {
  kicker: 'Side B / Track 06 — End of record',
  title: 'What remains?',
  body: 'A moment for reflection, beyond the physical installation.',
  closing: statement.coda,
  publication: 'Explore the publication',
  archive: 'View exhibition archive',
  restart: 'Return to the beginning',
  brochureTitle: 'An object in rotation.',
  brochureBody:
    'The printed brochure for the installation is circular and turns in the hand. Drag the disc to rotate it.',
  brochurePassages: [
    { label: 'Emergence', text: 'Light appears where there was nothing.' },
    { label: 'Propagation', text: 'Movement becomes sound.' },
    { label: 'Reflection', text: 'The same image, another perspective.' },
    { label: 'Refraction', text: 'The space in between.' },
    { label: 'Materialization', text: 'From immaterial to material.' },
    { label: 'Dissolution', text: 'What remains?' },
  ],
};

export const credits = {
  // TODO(cara): add advisors, collaborators, thanks
  lines: [
    ['Concept, installation, sound & visuals', 'Cara Kwon'],
    ['Website design & development', 'Cara Kwon'],
    ['Thesis faculty', statement.faculty],
    ['Program', 'Parsons School of Design, BFA Design & Technology'],
  ] as [string, string][],
  thanks: '',
  bio:
    'Cara Kwon is a designer and creative technologist based in New York, working between light, sound and interaction.',
};
