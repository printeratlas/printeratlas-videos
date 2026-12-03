import React, {createContext, useContext} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {Ref, ShortTimeline, T} from './types';

export type Clock = {
  /** segundos locais da cena para um T */
  loc: (t: T) => number;
  /** segundos absolutos da timeline */
  abs: (r: Ref) => number;
  timeline: ShortTimeline;
};

const Ctx = createContext<Clock | null>(null);

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');

export const makeClock = (timeline: ShortTimeline, sceneStartAbs: number): Clock => {
  const abs = (r: Ref) => {
    const c = timeline.clips.find((x) => x.id === r.c);
    if (!c) throw new Error(`clip desconhecido: ${r.c}`);
    if (r.w) {
      // palavra exata (sem acento/pontuação); com * no fim, vale como prefixo
      const pre = r.w.endsWith('*');
      const key = norm(r.w);
      const hits = timeline.words.filter((x) => x.clip === r.c && (pre ? norm(x.word).startsWith(key) : norm(x.word) === key));
      const hit = hits[(r.n ?? 1) - 1];
      if (!hit) throw new Error(`palavra "${r.w}" (#${r.n ?? 1}) não encontrada no trecho ${r.c}`);
      return hit.start + r.t;
    }
    return c.start + (r.t - c.in);
  };
  return {
    abs,
    timeline,
    loc: (t) => (typeof t === 'number' ? t : abs(t) - sceneStartAbs),
  };
};

export const ClockProvider: React.FC<{value: Clock; children: React.ReactNode}> = ({value, children}) => (
  <Ctx.Provider value={value}>{children}</Ctx.Provider>
);

export const useClock = (): Clock => {
  const c = useContext(Ctx);
  if (!c) throw new Error('ClockProvider ausente');
  return c;
};

/** Tempo local da cena em segundos. */
export const useLocalTime = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {frame, fps, t: frame / fps};
};
