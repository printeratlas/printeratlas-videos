import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {colors} from '../theme';
import {useLocalTime} from '../shorts/clock';
import type {Word} from '../shorts/types';
import {springAt} from '../shorts/vui';

/** Peças do vídeo longo horizontal (1920×1080) guiado por timeline de voz (mesmo relógio dos Shorts). */
export const HW = 1920;
export const HH = 1080;
export const STAGE_TOP = 230;
export const STAGE_BOTTOM = 880;
export const LEFT_X = 90;
export const LEFT_W = 660;
export const RIGHT_X = 800;
export const RIGHT_W = 1030;

export const HBg: React.FC<{navy?: boolean; children?: React.ReactNode}> = ({navy, children}) => {
  const {frame} = useLocalTime();
  const drift = Math.sin(frame / 70) * 16;
  return (
    <AbsoluteFill style={{background: navy ? colors.navy : colors.bg}}>
      {!navy && <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${colors.bgHero}, ${colors.bg} 45%)`}} />}
      <div style={{position: 'absolute', width: 900, height: 900, borderRadius: 450, background: navy ? 'rgba(11,116,222,0.32)' : 'rgba(11,116,222,0.06)', left: -320, top: 520 + drift}} />
      <div style={{position: 'absolute', width: 640, height: 640, borderRadius: 320, background: navy ? 'rgba(255,210,70,0.10)' : 'rgba(11,116,222,0.05)', right: -220, top: -180 - drift}} />
      {children}
    </AbsoluteFill>
  );
};

/** Texto do cabeçalho de cada cena (cada vídeo longo define o seu via `topLabel` no def). */
export const HTopLabel = React.createContext('Impressora USB não reconhecida · Windows 10 e 11');

export const HTop: React.FC<{chapter?: number; total?: number; dark?: boolean}> = ({chapter, total = 9, dark}) => {
  const {frame, fps} = useLocalTime();
  const p = springAt(frame, fps, 0);
  const label = React.useContext(HTopLabel);
  return (
    <div style={{position: 'absolute', top: 40, left: LEFT_X, right: 90, height: 60, display: 'flex', alignItems: 'center', opacity: p}}>
      <Img src={staticFile('images/printeratlas-icon.png')} style={{width: 52, height: 52, borderRadius: 13}} />
      <div style={{marginLeft: 14, fontSize: 32, fontWeight: 800, color: dark ? colors.white : colors.navy}}>PrinterAtlas</div>
      <div style={{marginLeft: 22, fontSize: 24, fontWeight: 700, color: dark ? 'rgba(255,255,255,0.7)' : colors.muted}}>{label}</div>
      {chapter ? (
        <div style={{marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center'}}>
          {Array.from({length: total}).map((_, i) => (
            <div
              key={i}
              style={{
                width: i + 1 === chapter ? 54 : 26,
                height: 14,
                borderRadius: 7,
                background: i + 1 <= chapter ? colors.blue : colors.line,
                boxShadow: i + 1 === chapter ? '0 0 0 4px rgba(11,116,222,0.2)' : undefined,
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
};

export const HTitle: React.FC<{n: number; total?: number; title: string}> = ({n, total = 9, title}) => {
  const {frame, fps} = useLocalTime();
  const p = springAt(frame, fps, 0.06);
  return (
    <div style={{position: 'absolute', top: 122, left: LEFT_X, right: 90, display: 'flex', alignItems: 'center', gap: 24, opacity: p, transform: `translateX(${(1 - p) * -60}px)`}}>
      <div style={{width: 84, height: 84, borderRadius: 42, background: colors.blue, color: colors.white, fontSize: 46, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 28px rgba(11,116,222,0.38)', flexShrink: 0}}>
        {n}
      </div>
      <div>
        <div style={{fontSize: 22, fontWeight: 800, color: colors.blueDark, letterSpacing: 2}}>
          PARTE {n} DE {total}
        </div>
        <div style={{fontSize: 52, fontWeight: 800, color: colors.navy, lineHeight: 1.05, letterSpacing: -0.5}}>{title}</div>
      </div>
    </div>
  );
};

export const HScene: React.FC<{n: number; title: string; total?: number; children?: React.ReactNode}> = ({n, title, total = 9, children}) => (
  <HBg>
    <HTop chapter={n} total={total} />
    <HTitle n={n} total={total} title={title} />
    {children}
  </HBg>
);

/* ----------------------------------------------------------------- legenda */
type Page = {from: number; to: number};
const buildPages = (words: Word[]): Page[] => {
  const pages: Page[] = [];
  let from = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const n = i - from + 1;
    const nextOtherClip = i + 1 < words.length && words[i + 1].clip !== w.clip;
    const sentence = /[.?!:]$/.test(w.word);
    const comma = /,$/.test(w.word) && n >= 5;
    const chars = words.slice(from, i + 1).reduce((a, x) => a + x.word.length + 1, 0);
    const tooLong = i + 1 < words.length && chars + words[i + 1].word.length > 58;
    if (sentence || comma || tooLong || nextOtherClip || i === words.length - 1) {
      pages.push({from, to: i});
      from = i + 1;
    }
  }
  return pages;
};

export const HCaption: React.FC<{words: Word[]}> = ({words}) => {
  const {t} = useLocalTime();
  const pages = React.useMemo(() => buildPages(words), [words]);
  if (!words.length) return null;
  let idx = -1;
  for (let i = 0; i < words.length; i++) if (words[i].start <= t + 0.02) idx = i;
  if (idx < 0) return null;
  const page = pages.find((p) => idx >= p.from && idx <= p.to) ?? pages[0];
  // some quando a fala do trecho acabou há mais de 1,2 s
  const last = words[page.to];
  if (t > last.end + 1.2) return null;
  const cue = words.slice(page.from, page.to + 1);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, display: 'flex', justifyContent: 'center', zIndex: 60, pointerEvents: 'none'}}>
      <div
        style={{
          background: 'rgba(15,23,42,0.92)',
          borderRadius: 22,
          padding: '14px 30px 16px',
          maxWidth: 1600,
          fontSize: 44,
          fontWeight: 700,
          lineHeight: 1.2,
          color: colors.white,
          textAlign: 'center',
          whiteSpace: 'pre-wrap',
          boxShadow: '0 14px 36px rgba(15,23,42,0.35)',
        }}
      >
        {cue.map((w, i) => {
          const active = page.from + i === idx;
          return (
            <span key={`${page.from + i}-${w.start}`}>
              {i > 0 ? ' ' : null}
              <span style={{color: active ? colors.yellow : colors.white, fontWeight: active ? 800 : 700, whiteSpace: 'nowrap'}}>{w.word}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};
