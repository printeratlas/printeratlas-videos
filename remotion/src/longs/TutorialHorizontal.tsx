import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import {ClockProvider, makeClock} from '../shorts/clock';
import {Wipe} from '../shorts/vui';
import type {ShortDef} from '../shorts/def';
import type {ShortTimeline} from '../shorts/types';
import {HCaption, HTopLabel} from './hui';
import {usbNaoReconheceLongo} from './defs/usb-nao-reconhece';
import {elginI8Longo} from './defs/elgin-i8';

const {fontFamily} = loadFont('normal', {weights: ['400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext']});

/** Vídeos longos 16:9 montados cena a cena em TSX (mesmo formato de def e timeline dos Shorts). */
export const LONGS: Record<string, ShortDef & {wipes?: string[]; topLabel?: string}> = {
  'usb-nao-reconhece': usbNaoReconheceLongo,
  'elgin-i8': elginI8Longo,
};

export const TutorialHorizontal: React.FC<{longId: string; timeline: ShortTimeline}> = ({longId, timeline}) => {
  const def = LONGS[longId];
  if (!def) throw new Error(`Vídeo longo desconhecido: ${longId}`);
  const tl = timeline;
  const fps = tl.fps;
  const probe = makeClock(tl, 0);
  const starts = def.scenes.map((s) => Math.round(probe.abs(s.from) * fps));
  const wipeIds = new Set(def.wipes ?? def.scenes.map((s) => s.id));
  return (
    <AbsoluteFill style={{background: '#0F172A', fontFamily, overflow: 'hidden'}}>
      <Audio src={staticFile(tl.audioFile)} />
      {def.scenes.map((s, i) => {
        const from = starts[i];
        const end = i + 1 < starts.length ? starts[i + 1] : tl.frames;
        return (
          <Sequence key={s.id} from={from} durationInFrames={Math.max(1, end - from)}>
            <ClockProvider value={makeClock(tl, from / fps)}>{def.topLabel ? <HTopLabel.Provider value={def.topLabel}>{s.el}</HTopLabel.Provider> : s.el}</ClockProvider>
          </Sequence>
        );
      })}
      {def.scenes.slice(1).map((s, i) =>
        wipeIds.has(s.id) ? (
          <Sequence key={`w${i}`} from={Math.max(0, starts[i + 1] - 6)} durationInFrames={14}>
            <Wipe />
          </Sequence>
        ) : null,
      )}
      <HCaption words={tl.words} />
    </AbsoluteFill>
  );
};
