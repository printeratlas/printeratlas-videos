import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../theme';
import {useClock, useLocalTime} from './clock';
import type {T, Word} from './types';

/** Área segura dos Shorts (1080×1920): topo e rodapé cobertos pela interface, botões à direita. */
export const VW = 1080;
export const VH = 1920;
export const PAD_X = 64;
export const CONTENT_W = 872; // x 64 … 936
export const STAGE_Y = 440; // início do palco
export const STAGE_BOTTOM = 1132;
export const CAPTION_BOTTOM_FROM_BOTTOM = 460; // legenda termina em y = 1460

export const springAt = (
  frame: number,
  fps: number,
  sec: number,
  cfg: {damping?: number; stiffness?: number; mass?: number} = {},
) =>
  spring({
    frame: Math.max(0, frame - Math.round(sec * fps)),
    fps,
    config: {damping: cfg.damping ?? 16, stiffness: cfg.stiffness ?? 140, mass: cfg.mass ?? 0.7},
  });

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);

/* ------------------------------------------------------------------ fundo */

export const VBg: React.FC<{navy?: boolean; children?: React.ReactNode}> = ({navy, children}) => {
  const {frame} = useLocalTime();
  const drift = Math.sin(frame / 55) * 14;
  return (
    <AbsoluteFill style={{background: navy ? colors.navy : colors.bg}}>
      {!navy && (
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${colors.bgHero}, ${colors.bg} 42%)`}} />
      )}
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          borderRadius: 380,
          background: navy ? 'rgba(11,116,222,0.34)' : 'rgba(11,116,222,0.07)',
          left: -260,
          top: 1040 + drift,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 520,
          height: 520,
          borderRadius: 260,
          background: navy ? 'rgba(255,210,70,0.10)' : 'rgba(11,116,222,0.05)',
          right: -200,
          top: 120 - drift,
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- cabeçalho */

export const VTopRow: React.FC<{step?: number; total?: number; dark?: boolean}> = ({step, total = 5, dark}) => {
  const {frame, fps} = useLocalTime();
  const p = springAt(frame, fps, 0);
  return (
    <div
      style={{
        position: 'absolute',
        top: 176,
        left: PAD_X,
        width: CONTENT_W,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        opacity: p,
        transform: `translateY(${(1 - p) * -24}px)`,
        zIndex: 20,
      }}
    >
      <Img src={staticFile('images/printeratlas-icon.png')} style={{width: 52, height: 52, borderRadius: 13}} />
      <div style={{marginLeft: 14, fontSize: 34, fontWeight: 800, color: dark ? colors.white : colors.navy}}>PrinterAtlas</div>
      {step ? (
        <div style={{marginLeft: 'auto', display: 'flex', gap: 10}}>
          {Array.from({length: total}).map((_, i) => {
            const done = i + 1 <= step;
            const cur = i + 1 === step;
            return (
              <div
                key={i}
                style={{
                  width: cur ? 52 : 26,
                  height: 14,
                  borderRadius: 7,
                  background: done ? colors.blue : colors.line,
                  boxShadow: cur ? '0 0 0 4px rgba(11,116,222,0.2)' : undefined,
                }}
              />
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

export const VStep: React.FC<{step: number; total?: number; title: string}> = ({step, total = 5, title}) => {
  const {frame, fps} = useLocalTime();
  const p = springAt(frame, fps, 0.06);
  return (
    <div
      style={{
        position: 'absolute',
        top: 262,
        left: PAD_X,
        width: CONTENT_W,
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        opacity: p,
        transform: `translateX(${(1 - p) * -60}px)`,
        zIndex: 10,
      }}
    >
      <div
        style={{
          width: 96,
          height: 96,
          borderRadius: 48,
          flexShrink: 0,
          background: colors.blue,
          color: colors.white,
          fontSize: 50,
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 12px 28px rgba(11,116,222,0.38)',
        }}
      >
        {step}
      </div>
      <div style={{minWidth: 0}}>
        <div style={{fontSize: 26, fontWeight: 800, color: colors.blueDark, letterSpacing: 2}}>
          PASSO {step} DE {total}
        </div>
        <div style={{fontSize: 54, fontWeight: 800, color: colors.navy, lineHeight: 1.08, letterSpacing: -0.5}}>{title}</div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ legenda */

type Page = {from: number; to: number};

const buildPages = (words: Word[]): Page[] => {
  const pages: Page[] = [];
  let from = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const n = i - from + 1;
    const nextOtherClip = i + 1 < words.length && words[i + 1].clip !== w.clip;
    const sentence = /[.?!:]$/.test(w.word);
    const comma = /,$/.test(w.word) && n >= 3;
    const chars = words.slice(from, i + 1).reduce((a, x) => a + x.word.length + 1, 0);
    const tooLong = i + 1 < words.length && chars + words[i + 1].word.length > 30;
    if (sentence || comma || n >= 6 || tooLong || nextOtherClip || i === words.length - 1) {
      pages.push({from, to: i});
      from = i + 1;
    }
  }
  return pages;
};

export const VCaption: React.FC<{words: Word[]}> = ({words}) => {
  const {t} = useLocalTime();
  const pages = React.useMemo(() => buildPages(words), [words]);
  if (words.length === 0) return null;
  let idx = -1;
  for (let i = 0; i < words.length; i++) if (words[i].start <= t + 0.02) idx = i;
  if (idx < 0) return null;
  const page = pages.find((p) => idx >= p.from && idx <= p.to) ?? pages[0];
  const cue = words.slice(page.from, page.to + 1);
  return (
    <div
      style={{
        position: 'absolute',
        left: PAD_X,
        width: CONTENT_W,
        bottom: CAPTION_BOTTOM_FROM_BOTTOM,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 60,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: 'rgba(15,23,42,0.93)',
          borderRadius: 30,
          padding: '20px 34px 24px',
          boxShadow: '0 16px 40px rgba(15,23,42,0.4)',
          fontSize: 62,
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: -0.4,
          color: colors.white,
          textAlign: 'center',
          whiteSpace: 'pre-wrap',
          textWrap: 'balance' as const,
          maxWidth: CONTENT_W,
        }}
      >
        {cue.map((w, i) => {
          const active = page.from + i === idx;
          // Espaço real entre as palavras (nunca margin/scale: cola vizinhos e pontuação).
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

/* -------------------------------------------------------------- transições */

/** Painel azul que varre a tela por cima do corte entre cenas (slide rápido). */
export const Wipe: React.FC<{dir?: 1 | -1}> = ({dir = 1}) => {
  const frame = useCurrentFrame();
  // 0..6 entra, 6..14 sai
  const x = interpolate(frame, [0, 6, 14], [100, 0, -100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{zIndex: 50, pointerEvents: 'none', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${x * dir}%) skewX(${-8 * dir}deg)`,
          background: `linear-gradient(100deg, ${colors.blue} 0%, ${colors.blueDark} 100%)`,
          boxShadow: '0 0 80px rgba(11,116,222,0.55)',
        }}
      />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------- cursor */

export type CursorPt = {t: number; x: number; y: number; click?: boolean};

const cursorState = (pts: CursorPt[], t: number) => {
  if (pts.length === 0) return null;
  if (t < pts[0].t) return {x: pts[0].x, y: pts[0].y, ring: 0, press: 0, visible: false};
  let x = pts[pts.length - 1].x;
  let y = pts[pts.length - 1].y;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (t >= a.t && t < b.t) {
      const hold = Math.min(0.2, (b.t - a.t) * 0.3);
      const p = easeOut(clamp01((t - (a.t + hold)) / Math.max(0.05, b.t - a.t - hold)));
      x = a.x + (b.x - a.x) * p;
      y = a.y + (b.y - a.y) * p;
      break;
    }
  }
  let ring = 0;
  let press = 0;
  for (const p of pts) {
    if (p.click && t >= p.t && t < p.t + 0.45) {
      ring = (t - p.t) / 0.45;
      press = t - p.t < 0.14 ? 1 - (t - p.t) / 0.14 : 0;
    }
  }
  return {x, y, ring, press, visible: true};
};

/** Cursor com clique. Pontos em coordenadas de tela do contêiner; `project` converte (imagem → tela). */
export const VCursor: React.FC<{
  pts: {t: T; x: number; y: number; click?: boolean}[];
  project?: (x: number, y: number, tSec: number) => [number, number];
  size?: number;
}> = ({pts, project, size = 1}) => {
  const clock = useClock();
  const {t} = useLocalTime();
  const resolved: CursorPt[] = pts.map((p) => ({...p, t: clock.loc(p.t)}));
  const st = cursorState(resolved, t);
  if (!st || !st.visible) return null;
  const [px, py] = project ? project(st.x, st.y, t) : [st.x, st.y];
  const ringSize = 30 + 110 * st.ring;
  return (
    <div style={{position: 'absolute', left: px, top: py, zIndex: 30, pointerEvents: 'none'}}>
      {st.ring > 0 && (
        <div
          style={{
            position: 'absolute',
            left: -ringSize / 2,
            top: -ringSize / 2,
            width: ringSize,
            height: ringSize,
            borderRadius: 999,
            border: `6px solid rgba(11,116,222,${1 - st.ring})`,
          }}
        />
      )}
      <svg
        width={64 * size}
        height={76 * size}
        viewBox="0 0 54 64"
        style={{
          position: 'absolute',
          left: -3 * size,
          top: -3 * size,
          transform: `scale(${1 - 0.16 * st.press})`,
          transformOrigin: '3px 3px',
          filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.38))',
        }}
      >
        <path d="M3 3 L3 48 L16 36 L26 61 L35 57 L25 33 L44 33 Z" fill="#fff" stroke={colors.navy} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------- janela real */

type Cam = {t: T; cx: number; cy: number; z: number};
type Hl = {box: [number, number, number, number]; t: T; label?: string};

export const VScreen: React.FC<{
  src: string;
  iw: number;
  ih: number;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  /** keyframes de câmera em coordenadas da imagem; z é relativo ao "cover" */
  cam: Cam[];
  highlights?: Hl[];
  /** escala entre as coordenadas das caixas/cursor e o arquivo (ex.: 3 para telas ampliadas 3×) */
  boxScale?: number;
  clicks?: {t: T; x: number; y: number}[];
  cursorStart?: [number, number];
  cursorFromT?: T;
  callouts?: {text: string; from: T; to?: T}[];
  enterAt?: number;
  tint?: boolean;
}> = ({
  src,
  iw,
  ih,
  x,
  y,
  w,
  h,
  title,
  cam,
  highlights = [],
  boxScale = 1,
  clicks = [],
  cursorStart,
  cursorFromT,
  callouts = [],
  enterAt = 0.05,
}) => {
  const clock = useClock();
  const {frame, fps, t} = useLocalTime();
  const enter = springAt(frame, fps, enterAt, {stiffness: 120, damping: 16});
  const BAR = 52;
  const base = Math.max(w / iw, h / ih);

  const camAt = (tt: number) => {
    const ks = cam.map((k) => ({...k, tt: clock.loc(k.t)})).sort((a, b) => a.tt - b.tt);
    if (tt <= ks[0].tt) return ks[0];
    for (let i = 0; i < ks.length - 1; i++) {
      const a = ks[i];
      const b = ks[i + 1];
      if (tt >= a.tt && tt <= b.tt) {
        const p = easeInOut(clamp01((tt - a.tt) / Math.max(0.001, b.tt - a.tt)));
        return {cx: a.cx + (b.cx - a.cx) * p, cy: a.cy + (b.cy - a.cy) * p, z: a.z + (b.z - a.z) * p};
      }
    }
    return ks[ks.length - 1];
  };
  const view = (tt: number) => {
    const c = camAt(tt);
    const S = base * c.z;
    const tx = Math.min(0, Math.max(w - iw * S, w / 2 - c.cx * S));
    const ty = Math.min(0, Math.max(h - ih * S, h / 2 - c.cy * S));
    return {S, tx, ty};
  };
  const v = view(t);
  const project = (px: number, py: number, tt: number): [number, number] => {
    const vv = view(tt);
    return [vv.tx + px * vv.S, vv.ty + py * vv.S + BAR];
  };

  const cStart = cursorStart ?? [iw * 0.85, ih * 0.9];
  const cursorPts: CursorPt[] = clicks.length
    ? [
        {t: cursorFromT !== undefined ? clock.loc(cursorFromT) : clock.loc(clicks[0].t) - 1.0, x: cStart[0], y: cStart[1]},
        ...clicks.map((c) => ({t: clock.loc(c.t), x: c.x, y: c.y, click: true})),
      ]
    : [];

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h + BAR,
        borderRadius: 26,
        overflow: 'hidden',
        background: colors.white,
        boxShadow: '0 30px 70px rgba(15,23,42,0.28)',
        opacity: enter,
        transform: `translateY(${(1 - enter) * 70}px) scale(${0.94 + 0.06 * enter})`,
        zIndex: 5,
      }}
    >
      <div
        style={{
          height: BAR,
          background: colors.navy,
          color: colors.white,
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          gap: 10,
          fontSize: 23,
          fontWeight: 700,
        }}
      >
        <span style={{width: 14, height: 14, borderRadius: 7, background: '#ff5f57'}} />
        <span style={{width: 14, height: 14, borderRadius: 7, background: '#febc2e'}} />
        <span style={{width: 14, height: 14, borderRadius: 7, background: '#28c840'}} />
        <span style={{marginLeft: 12, opacity: 0.9, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{title}</span>
      </div>
      <div style={{position: 'absolute', left: 0, top: BAR, width: w, height: h, overflow: 'hidden', background: '#e8edf3'}}>
        <Img
          src={staticFile(src)}
          style={{
            position: 'absolute',
            left: v.tx,
            top: v.ty,
            width: iw * v.S,
            height: ih * v.S,
            maxWidth: 'none',
          }}
        />
      </div>
      {/* destaques em coordenadas de tela (borda de largura constante) */}
      {highlights.map((hl, i) => {
        const p = springAt(frame, fps, clock.loc(hl.t), {damping: 12, stiffness: 170, mass: 0.5});
        const [x0, y0, x1, y1] = hl.box;
        const sx = v.tx + x0 * boxScale * v.S;
        const sy = v.ty + y0 * boxScale * v.S + BAR;
        const sw = (x1 - x0) * boxScale * v.S;
        const sh = (y1 - y0) * boxScale * v.S;
        const pulse = 1 + 0.025 * Math.sin((t * Math.PI * 3.2));
        const pad = 12;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: sx - pad - (sw * (pulse - 1)) / 2,
              top: sy - pad - (sh * (pulse - 1)) / 2,
              width: (sw + pad * 2) * pulse,
              height: (sh + pad * 2) * pulse,
              border: `7px solid ${colors.blue}`,
              borderRadius: 18,
              boxShadow: `0 0 0 ${14 * p}px rgba(11,116,222,${0.25 * p}), 0 0 36px rgba(11,116,222,${0.45 * p})`,
              opacity: p,
              zIndex: 6,
              pointerEvents: 'none',
            }}
          />
        );
      })}
      {callouts.map((c, i) => {
        const from = clock.loc(c.from);
        const to = c.to !== undefined ? clock.loc(c.to) : Infinity;
        if (t < from || t > to) return null;
        const p = springAt(frame, fps, from, {stiffness: 190, damping: 14});
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 22,
              top: BAR + 20,
              background: colors.blue,
              color: colors.white,
              fontSize: 36,
              fontWeight: 800,
              padding: '12px 24px',
              borderRadius: 16,
              transform: `scale(${0.6 + 0.4 * p})`,
              transformOrigin: 'left top',
              opacity: p,
              boxShadow: '0 10px 24px rgba(15,23,42,0.3)',
              zIndex: 9,
              whiteSpace: 'nowrap',
            }}
          >
            {c.text}
          </div>
        );
      })}
      {cursorPts.length > 0 && (
        <VCursorLocal pts={cursorPts} project={project} />
      )}
    </div>
  );
};

/** Cursor dentro do VScreen: pontos já em segundos locais. */
const VCursorLocal: React.FC<{pts: CursorPt[]; project: (x: number, y: number, t: number) => [number, number]}> = ({
  pts,
  project,
}) => {
  const {t} = useLocalTime();
  const st = cursorState(pts, t);
  if (!st || !st.visible) return null;
  const [px, py] = project(st.x, st.y, t);
  const ringSize = 30 + 120 * st.ring;
  return (
    <div style={{position: 'absolute', left: px, top: py, zIndex: 30, pointerEvents: 'none'}}>
      {st.ring > 0 && (
        <div
          style={{
            position: 'absolute',
            left: -ringSize / 2,
            top: -ringSize / 2,
            width: ringSize,
            height: ringSize,
            borderRadius: 999,
            border: `7px solid rgba(11,116,222,${1 - st.ring})`,
          }}
        />
      )}
      <svg
        width={70}
        height={84}
        viewBox="0 0 54 64"
        style={{
          position: 'absolute',
          left: -3,
          top: -3,
          transform: `scale(${1 - 0.16 * st.press})`,
          transformOrigin: '3px 3px',
          filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.38))',
        }}
      >
        <path d="M3 3 L3 48 L16 36 L26 61 L35 57 L25 33 L44 33 Z" fill="#fff" stroke={colors.navy} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/* -------------------------------------------------------------- utilidades */

export const Pop: React.FC<{
  at: T;
  children: React.ReactNode;
  style?: React.CSSProperties;
  from?: 'up' | 'left' | 'right' | 'scale';
}> = ({at, children, style, from = 'up'}) => {
  const clock = useClock();
  const {frame, fps} = useLocalTime();
  const p = springAt(frame, fps, clock.loc(at), {stiffness: 150, damping: 15});
  const tr =
    from === 'up'
      ? `translateY(${(1 - p) * 50}px)`
      : from === 'left'
        ? `translateX(${(1 - p) * -70}px)`
        : from === 'right'
          ? `translateX(${(1 - p) * 70}px)`
          : `scale(${0.6 + 0.4 * p})`;
  return <div style={{opacity: p, transform: tr, ...style}}>{children}</div>;
};

export const CheckIcon: React.FC<{ok: boolean; size?: number}> = ({ok, size = 56}) => (
  <svg width={size} height={size} viewBox="0 0 56 56">
    <circle cx="28" cy="28" r="26" fill={ok ? colors.green : '#C2410C'} />
    {ok ? (
      <path d="M15 29 L24 38 L41 19" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M18 18 L38 38 M38 18 L18 38" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    )}
  </svg>
);
