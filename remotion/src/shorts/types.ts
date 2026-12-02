export type Word = {word: string; start: number; end: number; clip?: string};

export type ClipInfo = {
  id: string;
  voice: string;
  in: number;
  out: number;
  start: number;
  end: number;
};

export type ShortTimeline = {
  id: string;
  duration: number;
  fps: number;
  frames: number;
  clips: ClipInfo[];
  words: Word[];
  clicks: number[];
  whooshes: number[];
  audioFile: string;
};

/** Instante dentro de um trecho de voz: `c` = id do trecho, `t` = segundo no MP3 de origem. */
export type Ref = {c: string; t: number};
/** Número = segundos locais da cena; Ref = instante da voz (convertido para a cena). */
export type T = number | Ref;

export const R = (c: string, t: number): Ref => ({c, t});
