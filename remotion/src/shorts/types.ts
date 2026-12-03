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

/**
 * Instante dentro de um trecho de voz: `c` = id do trecho, `t` = segundo no MP3 de origem.
 * Com `w`, o instante é o início da n-ésima ocorrência da palavra `w` no trecho (legenda; `w*` = prefixo),
 * mais `t` segundos de ajuste — assim as cenas seguem a fala mesmo se a voz for regravada.
 */
export type Ref = {c: string; t: number; w?: string; n?: number};
/** Número = segundos locais da cena; Ref = instante da voz (convertido para a cena). */
export type T = number | Ref;

export const R = (c: string, t: number): Ref => ({c, t});
/** Início da n-ésima ocorrência da palavra `w` (sem acento/pontuação; `w*` = prefixo) no trecho `c`, mais `d` segundos. */
export const RW = (c: string, w: string, n = 1, d = 0): Ref => ({c, t: d, w, n});
