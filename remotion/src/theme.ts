export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const colors = {
  navy: '#0F172A',
  navySoft: '#17233A',
  blue: '#0B74DE',
  blueDark: '#075CA8',
  bg: '#F6F8FB',
  bgHero: '#EDF5FF',
  white: '#FFFFFF',
  text: '#172033',
  muted: '#526174',
  line: '#D4E0ED',
  green: '#0F7B4C',
  amber: '#92400A',
  amberBg: '#FFF4E6',
  yellow: '#FFD246',
};

export const toFrame = (sec: number) => Math.round(sec * FPS);

export const colorToken = (name: 'navy' | 'blueDark' | 'muted' | 'green' | 'blue' | 'white' | 'yellow') =>
  colors[name];
