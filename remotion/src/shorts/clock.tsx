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

export const makeClock = (timeline: ShortTimeline, sceneStartAbs: number): Clock => {
  const abs = (r: Ref) => {
    const c = timeline.clips.find((x) => x.id === r.c);
    if (!c) throw new Error(`clip desconhecido: ${r.c}`);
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
