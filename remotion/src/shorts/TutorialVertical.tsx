import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import {ClockProvider, makeClock} from './clock';
import {VCaption, Wipe} from './vui';
import {elgin} from './defs/elgin';
import {elginI8} from './defs/elgin-i8';
import {elginL42ProFull} from './defs/elgin-l42-pro-full';
import {epson} from './defs/epson';
import {usbNaoReconheceShort} from './defs/usb-nao-reconhece';
import type {ShortDef} from './def';
import type {ShortTimeline} from './types';

const {fontFamily} = loadFont('normal', {weights: ['500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext']});

export const SHORTS: Record<string, ShortDef> = {
  'elgin-i9': elgin,
  'elgin-i8': elginI8,
  'elgin-l42-pro-full': elginL42ProFull,
  'epson-tm-t20': epson,
  'usb-nao-reconhece': usbNaoReconheceShort,
};

export const TutorialVertical: React.FC<{shortId: string; timeline: ShortTimeline}> = ({shortId, timeline}) => {
  const def = SHORTS[shortId];
  if (!def) throw new Error(`Short desconhecido: ${shortId}`);
  const tl = timeline;
  const fps = tl.fps;
  const probe = makeClock(tl, 0);
  const starts = def.scenes.map((s) => Math.round(probe.abs(s.from) * fps));
  return (
    <AbsoluteFill style={{background: '#0F172A', fontFamily, overflow: 'hidden'}}>
      <Audio src={staticFile(tl.audioFile)} />
      {def.scenes.map((s, i) => {
        const from = starts[i];
        const end = i + 1 < starts.length ? starts[i + 1] : tl.frames;
        return (
          <Sequence key={s.id} from={from} durationInFrames={Math.max(1, end - from)}>
            <ClockProvider value={makeClock(tl, from / fps)}>{s.el}</ClockProvider>
          </Sequence>
        );
      })}
      {starts.slice(1).map((st, i) => (
        <Sequence key={`w${i}`} from={Math.max(0, st - 6)} durationInFrames={14}>
          <Wipe />
        </Sequence>
      ))}
      <VCaption words={tl.words} />
    </AbsoluteFill>
  );
};
