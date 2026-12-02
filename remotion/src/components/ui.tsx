import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {colors} from '../theme';
import {useVideo} from '../video-context';

export const useEnter = (delay = 0, cfg?: {damping?: number; stiffness?: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {damping: cfg?.damping ?? 16, stiffness: cfg?.stiffness ?? 140, mass: 0.7},
  });
};

export const TopBar: React.FC<{light?: boolean}> = ({light = true}) => {
  const p = useEnter(0);
  const video = useVideo();
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 80,
        background: light ? colors.navy : 'transparent',
        display: 'flex',
        alignItems: 'center',
        padding: '0 40px',
        opacity: p,
        transform: `translateY(${(1 - p) * -20}px)`,
        zIndex: 20,
      }}
    >
      <Img
        src={staticFile('images/printeratlas-icon.png')}
        style={{width: 40, height: 40, borderRadius: 10}}
      />
      <div style={{marginLeft: 12, fontSize: 26, fontWeight: 700, color: colors.white}}>
        PrinterAtlas
      </div>
      <div style={{marginLeft: 'auto', fontSize: 20, color: 'rgba(255,255,255,0.7)'}}>
        {video.osLabel || 'Tutorial  ·  Windows 11 e 10'}
      </div>
    </div>
  );
};

export const StepBadge: React.FC<{step: number; total?: number; title: string}> = ({
  step,
  total,
  title,
}) => {
  const video = useVideo();
  const steps = total ?? video.stepsTotal ?? 7;
  const p = useEnter(2);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        opacity: p,
        transform: `translateX(${(1 - p) * -40}px)`,
        marginBottom: 16,
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 36,
          background: colors.blue,
          color: colors.white,
          fontSize: 32,
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 24px rgba(11,116,222,0.35)',
        }}
      >
        {step}
      </div>
      <div>
        <div style={{fontSize: 18, fontWeight: 700, color: colors.blueDark, letterSpacing: 1.4}}>
          PASSO {step} DE {steps}
        </div>
        <div style={{fontSize: 42, fontWeight: 800, color: colors.navy, lineHeight: 1.1}}>
          {title}
        </div>
      </div>
    </div>
  );
};

export const Callout: React.FC<{
  text: string;
  x: number;
  y: number;
  delay?: number;
  color?: string;
}> = ({text, x, y, delay = 8, color = colors.blue}) => {
  const p = useEnter(delay, {stiffness: 180, damping: 14});
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        background: color,
        color: colors.white,
        fontSize: 24,
        fontWeight: 700,
        padding: '10px 18px',
        borderRadius: 12,
        transform: `scale(${0.6 + 0.4 * p})`,
        opacity: p,
        zIndex: 8,
        boxShadow: '0 8px 20px rgba(15,23,42,0.25)',
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  );
};

export const HighlightBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  appearAt?: number;
}> = ({x, y, w, h, appearAt = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - appearAt),
    fps,
    config: {damping: 12, stiffness: 160, mass: 0.5},
  });
  const pulse = 1 + 0.04 * Math.sin((frame / fps) * Math.PI * 3);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 8,
        top: y - 8,
        width: (w + 16) * pulse,
        height: (h + 16) * pulse,
        border: `5px solid ${colors.blue}`,
        borderRadius: 14,
        boxShadow: `0 0 0 ${10 * p}px rgba(11,116,222,${0.25 * p})`,
        opacity: p,
        pointerEvents: 'none',
        zIndex: 6,
      }}
    />
  );
};

export const Cursor: React.FC<{
  from: [number, number];
  to: [number, number];
  clickAt: number;
  visibleFrom?: number;
}> = ({from, to, clickAt, visibleFrom = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const moveDur = Math.max(8, clickAt - visibleFrom);
  const t = interpolate(frame, [visibleFrom, visibleFrom + moveDur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eased = 1 - (1 - t) ** 2;
  const x = from[0] + (to[0] - from[0]) * eased;
  const y = from[1] + (to[1] - from[1]) * eased;
  const click = frame >= clickAt ? Math.min(1, (frame - clickAt) / 6) : 0;
  const scale = click > 0 && click < 1 ? 0.82 + 0.18 * click : 1;
  const ring = interpolate(frame, [clickAt, clickAt + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (frame < visibleFrom) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 12, pointerEvents: 'none'}}>
      {ring > 0 && (
        <div
          style={{
            position: 'absolute',
            left: -12 - 36 * ring,
            top: -12 - 36 * ring,
            width: 24 + 72 * ring,
            height: 24 + 72 * ring,
            borderRadius: 999,
            border: `4px solid rgba(11,116,222,${1 - ring})`,
          }}
        />
      )}
      <svg width="54" height="64" viewBox="0 0 54 64" style={{transform: `scale(${scale})`, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.35))'}}>
        <path
          d="M3 3 L3 48 L16 36 L26 61 L35 57 L25 33 L44 33 Z"
          fill="#fff"
          stroke={colors.navy}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const ScreenFrame: React.FC<{
  src: string;
  title?: string;
  width: number;
  height: number;
  x: number;
  y: number;
  zoom?: number;
  originX?: number;
  originY?: number;
  children?: React.ReactNode;
  delay?: number;
}> = ({src, title = 'Tela real', width, height, x, y, zoom = 1, originX, originY, children, delay = 4}) => {
  const p = useEnter(delay, {stiffness: 120, damping: 16});
  const ox = originX ?? width / 2;
  const oy = originY ?? height / 2;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height: height + 42,
        borderRadius: 16,
        overflow: 'hidden',
        background: colors.white,
        boxShadow: '0 24px 60px rgba(15,23,42,0.22)',
        transform: `translateY(${(1 - p) * 40}px) scale(${0.92 + 0.08 * p})`,
        opacity: p,
      }}
    >
      <div
        style={{
          height: 42,
          background: colors.navy,
          color: colors.white,
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          gap: 8,
          fontSize: 16,
          fontWeight: 600,
        }}
      >
        <span style={{width: 10, height: 10, borderRadius: 5, background: '#ff5f57'}} />
        <span style={{width: 10, height: 10, borderRadius: 5, background: '#febc2e'}} />
        <span style={{width: 10, height: 10, borderRadius: 5, background: '#28c840'}} />
        <span style={{marginLeft: 10, opacity: 0.85}}>{title}</span>
      </div>
      <div style={{width, height, overflow: 'hidden', position: 'relative', background: '#e8edf3'}}>
        <div
          style={{
            width,
            height,
            position: 'absolute',
            left: 0,
            top: 0,
            transform: `scale(${zoom})`,
            transformOrigin: `${ox}px ${oy}px`,
          }}
        >
          <Img
            src={staticFile(src)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
            }}
          />
          {children}
        </div>
      </div>
    </div>
  );
};

export const CaptionedArt: React.FC<{x: number; y: number; w?: number; delay?: number}> = ({
  x,
  y,
  w = 480,
  delay = 8,
}) => {
  const p = useEnter(delay);
  const video = useVideo();
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        opacity: p,
        transform: `translateY(${(1 - p) * 24}px)`,
      }}
    >
      <Img
        src={staticFile('images/printer-termica-ilustracao-crop.png')}
        style={{width: '100%', filter: 'drop-shadow(0 16px 24px rgba(15,23,42,0.18))'}}
      />
      <div style={{fontSize: 16, color: colors.muted, marginTop: 8, lineHeight: 1.35, maxWidth: w}}>
        {video.illustrationCaption}
      </div>
    </div>
  );
};

export const SceneBg: React.FC<{children?: React.ReactNode; navy?: boolean}> = ({children, navy}) => {
  const p = useEnter(0, {stiffness: 80, damping: 20});
  return (
    <AbsoluteFill
      style={{
        background: navy ? colors.navy : colors.bg,
        opacity: 0.4 + 0.6 * p,
      }}
    >
      {!navy && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(${colors.bgHero}, ${colors.bg} 40%)`,
          }}
        />
      )}
      {children}
    </AbsoluteFill>
  );
};

export const CaptionBar: React.FC<{
  words: {word: string; start: number; end: number}[];
}> = ({words}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  if (words.length === 0) return null;
  let idx = words.findIndex((w) => t >= w.start && t < w.end + 0.05);
  if (idx < 0) {
    idx = words.reduce((acc, w, i) => (w.start <= t ? i : acc), -1);
  }
  if (idx < 0) return null;

  const isBreak = (w: string) => /[.?!:]$/.test(w);
  let start = idx;
  while (start > 0 && !isBreak(words[start - 1].word) && idx - start < 8) start--;
  let end = idx;
  while (end < words.length - 1 && !isBreak(words[end].word) && end - start < 10) end++;
  const cue = words.slice(start, end + 1);

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 36,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 40,
        pointerEvents: 'none',
        padding: '0 160px',
      }}
    >
      <div
        style={{
          background: 'rgba(15,23,42,0.92)',
          color: colors.white,
          borderRadius: 16,
          padding: '14px 28px',
          fontSize: 36,
          fontWeight: 650,
          lineHeight: 1.35,
          textAlign: 'center',
          maxWidth: 1600,
          whiteSpace: 'pre-wrap',
          boxShadow: '0 12px 32px rgba(15,23,42,0.35)',
        }}
      >
        {cue.map((w, i) => {
          const active = start + i === idx;
          // Espaço real (não margin CSS). Sem scale na palavra destacada:
          // scale cola pontuação e vizinhos (erro da v1, corrigido na v1b).
          return (
            <span key={`${start + i}-${w.start}`}>
              {i > 0 ? ' ' : null}
              <span
                style={{
                  color: active ? colors.yellow : colors.white,
                  fontWeight: active ? 800 : 650,
                }}
              >
                {w.word}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const FadeInRow: React.FC<{
  delay: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({delay, children, style}) => {
  const p = useEnter(delay);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateX(${(1 - p) * 28}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
