/**
 * COPY — all of the words on the website live here.
 *
 * Edit freely. Anything marked `// TODO(cara)` is a draft written from the
 * brainstorm document and should be checked against the official Parsons
 * thesis page: https://parsons.edu/dt-2026/between-here-and-there/
 * (see docs/CONTENT-TODO.md for the full checklist).
 */

export const meta = {
  title: 'Between Here and There',
  artist: 'Cara Kwon',
  city: 'New York',
  year: '2026',
  program: 'Parsons School of Design — BFA Design & Technology',
  programShort: 'Parsons / Design & Technology',
  medium: 'An audiovisual installation',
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
  // TODO(cara): replace with the first paragraph of your official thesis statement
  intro:
    'A spinning hologram fan draws an image out of light. Across the corner, a convex mirror catches it again, smaller, curved and slightly out of reach. Between the two, the visitor decides what they are looking at.',
  question: 'How much of what we understand is shaped by where we stand?',
  // TODO(cara): confirm
  description:
    'An installation examining the relationship between self-image, perception, projection and reflection.',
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
  instruction: 'Move to explore the relationship between image and reflection.',
  instructionTouch: 'Drag across the image to change your position.',
  // TODO(cara): adjust to your voice
  body: [
    'The convex mirror is not a copy machine. It bends the room, shrinks the image and pulls the viewer into the same frame as the artwork. What you see in it depends entirely on where you are standing.',
    'The hologram exists only while the fan spins and only from the front. The reflection exists only from certain angles. No two visitors see quite the same thing.',
  ],
  poem: 'I am here. The image is there. The mirror holds us both.',
  portraitCaption: 'The observer becomes part of the image.',
};

export const refraction = {
  kicker: 'Side B / Track 04 — Refraction',
  title: 'The space in between.',
  question: 'How much of what we understand is shaped by where we stand?',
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
  intro:
    'The illusion depends on very ordinary things: four LED blades, a motor, a cable, a mirror, a strip of masking tape on the wall. The development photographs are left unpolished on purpose. They show how digital experiments met physical constraints.',
  toggleTitle: 'Apparatus / Study 001',
  toggleOff: 'Inactive — four LED blades, a motor and a cable.',
  toggleOn: 'Active — light, movement and optical illusion.',
  // TODO(cara): confirm the technical pipeline and hardware details
  system: [
    { n: '01', name: 'Sound', tool: 'Ableton Live', text: 'Original "botanica" sound studies are composed and arranged.' },
    { n: '02', name: 'Image', tool: 'TouchDesigner', text: 'Audio-reactive visuals are generated and rendered as circular loops.' },
    { n: '03', name: 'Apparatus', tool: 'LED hologram fan', text: 'Spinning LED blades redraw the image many times a second. Persistence of vision does the rest.' },
    { n: '04', name: 'Reflection', tool: 'Convex mirror', text: 'Mounted across the corner, the mirror returns a smaller, curved version of the image.' },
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
    installation: ['TouchDesigner', 'Ableton Live', 'LED hologram fan', 'Convex mirror'],
    website: ['React', 'TypeScript', 'Web Audio API', 'WebGL', 'Canvas'],
  },
};

export const dissolution = {
  kicker: 'Side B / Track 06 — End of record',
  title: 'What remains?',
  body: 'A moment for reflection, beyond the physical installation.',
  // TODO(cara): your closing reflection
  closing:
    'The fan stops. The mirror goes dark. What stays is the memory of having stood somewhere specific and seen something no one else saw from quite the same place.',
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
    ['Program', 'Parsons School of Design, BFA Design & Technology'],
  ] as [string, string][],
  thanks: '',
  bio:
    'Cara Kwon is a designer and creative technologist based in New York, working between light, sound and interaction.',
};
