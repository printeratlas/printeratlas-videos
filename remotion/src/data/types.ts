export type WordTiming = {
  word: string;
  start: number;
  end: number;
  seg?: string;
};

export type Segment = {
  file: string;
  start: number;
  speech: number;
  pad: number;
  end: number;
};

export type HookWord = {
  text: string;
  start: number;
  size?: number;
  color?: 'white' | 'yellow';
};

export type HookScene = {
  type: 'hook';
  id: string;
  words: HookWord[];
  subtitle: string;
  subtitleAt: number;
  chips: string[];
  chipsAt: number;
};

export type ArtPlacement = {x: number; y: number; w?: number; delay?: number};

export type BulletsScene = {
  type: 'bullets';
  id: string;
  step: number;
  title: string;
  items: {at: number; text: string}[];
  warning?: {at: number; text: string};
  art?: ArtPlacement;
};

export type HighlightBoxSpec = {
  /** Caixa no sistema de coordenadas da imagem de origem (pixels). */
  box: [number, number, number, number];
  appearAt: number;
  /** Se a imagem destacada foi gerada com upscale (ex.: 3× de 497×360). */
  sourceScale?: number;
  sourceSize?: {w: number; h: number};
};

export type ScreenshotClickScene = {
  type: 'screenshot-click';
  id: string;
  step: number;
  title: string;
  src: string;
  frameTitle: string;
  window: {x: number; y: number; w: number; h: number};
  imageSize: {w: number; h: number};
  highlight: HighlightBoxSpec;
  zoom?: {from: number; to: number; start: number; end: number};
  clickAt: number;
  cursorFrom: [number, number];
  cursorVisibleFrom: number;
  callout?: {text: string; x?: number; y?: number; delay: number};
};

export type ZipScene = {
  type: 'zip';
  id: string;
  step: number;
  title: string;
  items: {at: number; text: string}[];
  fileCard: {at: number; kicker: string; fileName: string; meta: string};
  warning: {at: number; text: string};
};

export type AdminScene = {
  type: 'admin';
  id: string;
  step: number;
  title: string;
  menu: {
    showUntil: number;
    cardLabel: string;
    items: string[];
    activePrefix: string;
    activeAt: number;
    showAt: number;
    clickRightAt: number;
    clickAdminAt: number;
    cursorRightFrom: [number, number];
    cursorRightTo: [number, number];
    cursorAdminFrom: [number, number];
    cursorAdminTo: [number, number];
    cursorAdminVisibleFrom: number;
  };
  license: {
    showAt: number;
    src: string;
    frameTitle: string;
    window: {x: number; y: number; w: number; h: number};
    imageSize: {w: number; h: number};
    sourceScale: number;
    highlights: {box: [number, number, number, number]; appearAt: number; showFrom?: number}[];
    callout: {text: string; delay: number};
    clickAceitoAt: number;
    clickSeguinteAt: number;
    swapCursorAt: number;
  };
};

export type InstallPhaseTipo = {
  id: 'tipo';
  until: number;
  title: string;
  src: string;
  frameTitle: string;
  window: {x: number; y: number; w: number; h: number};
  imageSize: {w: number; h: number};
  sourceScale: number;
  highlight: {box: [number, number, number, number]; appearAt: number};
  callout: {text: string; delay: number};
  clickAt: number;
  cursorFrom: [number, number];
  cursorVisibleFrom: number;
};

export type InstallPhaseUsb = {
  id: 'usb';
  until: number;
  title: string;
  photo: string;
  photoCaption: string;
  lines: {text: string; size: number; color: 'navy' | 'blueDark' | 'muted'}[];
};

export type InstallPhasePorta = {
  id: 'porta';
  title: string;
  src: string;
  frameTitle: string;
  window: {x: number; y: number; w: number; h: number};
  imageSize: {w: number; h: number};
  sourceScale: number;
  highlight: {box: [number, number, number, number]; appearAt: number};
  callout: {text: string; delay: number};
  clickAt: number;
  cursorFrom: [number, number];
  cursorVisibleFrom: number;
};

export type InstallScene = {
  type: 'install';
  id: string;
  step: number;
  phases: [InstallPhaseTipo, InstallPhaseUsb, InstallPhasePorta];
};

export type TestScene = {
  type: 'test';
  id: string;
  step: number;
  pathTitle: string;
  paperAt: number;
  paperTitle: string;
  cards: {at: number; text: string}[];
  footer: string;
  paper: {headline: string; sub: string; note: string};
  art: ArtPlacement;
};

export type ProblemsScene = {
  type: 'problems';
  id: string;
  step: number;
  title: string;
  blankAt: number;
  blankTitle: string;
  items: {at: number; color: 'green' | 'blue' | 'navy'; text: string}[];
  blank: {title: string; sub: string};
};

export type EndCardScene = {
  type: 'end';
  id: string;
  kicker: string;
  domain: string;
  path: string;
  button: string;
  buttonAt: number;
  footer: string;
};

export type Scene =
  | HookScene
  | BulletsScene
  | ScreenshotClickScene
  | ZipScene
  | AdminScene
  | InstallScene
  | TestScene
  | ProblemsScene
  | EndCardScene;

export type VideoMeta = {
  id: string;
  model: string;
  osLabel: string;
  pageUrl: string;
  pagePath: string;
  illustrationCaption: string;
  audioFile: string;
  compositionId: string;
  portraitCompositionId: string;
  fps: number;
  stepsTotal: number;
  scenes: Scene[];
  sfx?: {clicks?: number[]};
};

export type Timeline = {
  duration: number;
  fps: number;
  frames: number;
  segments: Segment[];
  captions: Record<string, string>;
  words: WordTiming[];
};

export type VideoData = VideoMeta & Timeline;
