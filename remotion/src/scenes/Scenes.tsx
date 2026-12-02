import React from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {colorToken, colors, toFrame} from '../theme';
import type {Scene} from '../data/types';
import {
  Callout,
  CaptionedArt,
  Cursor,
  FadeInRow,
  HighlightBox,
  SceneBg,
  ScreenFrame,
  StepBadge,
  TopBar,
  useEnter,
} from '../components/ui';

const localTime = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {frame, fps, t: frame / fps};
};

const containBox = (
  win: {w: number; h: number},
  image: {w: number; h: number},
  box: [number, number, number, number],
  sourceScale = 1,
) => {
  const s = Math.min(win.w / image.w, win.h / image.h);
  const imgX = (win.w - image.w * s) / 2;
  const imgY = (win.h - image.h * s) / 2;
  const [x0, y0, x1, y1] = box;
  return {
    s,
    imgX,
    imgY,
    x: imgX + x0 * sourceScale * s,
    y: imgY + y0 * sourceScale * s,
    w: (x1 - x0) * sourceScale * s,
    h: (y1 - y0) * sourceScale * s,
    originX: imgX + ((x0 + x1) / 2) * sourceScale * s,
    originY: imgY + ((y0 + y1) / 2) * sourceScale * s,
  };
};

const HookScene: React.FC<{scene: Extract<Scene, {type: 'hook'}>}> = ({scene}) => {
  const {frame, fps} = localTime();
  const logo = useEnter(0);
  const springs = scene.words.map((w) =>
    spring({
      frame: Math.max(0, frame - toFrame(w.start)),
      fps,
      config: {damping: w.color === 'yellow' && w.text !== 'i9' && w.text !== 'Elgin' ? 13 : 14, stiffness: w.text === 'i9' || w.color === 'yellow' && w.start > 0.5 ? 200 : 160},
    }),
  );
  // Keep the published Elgin feel: i9 uses stiffer spring; "não/imprime" damping 13 / stiffness 170 in original.
  const rest = spring({frame: Math.max(0, frame - toFrame(scene.subtitleAt)), fps, config: {damping: 16, stiffness: 120}});
  const chips = spring({frame: Math.max(0, frame - toFrame(scene.chipsAt)), fps, config: {damping: 16, stiffness: 140}});

  const Word = ({
    text,
    p,
    size = 108,
    color = colors.white,
  }: {
    text: string;
    p: number;
    size?: number;
    color?: string;
  }) => (
    <span
      style={{
        display: 'inline-block',
        fontSize: size,
        fontWeight: 800,
        color,
        letterSpacing: -1.5,
        transform: `translateY(${(1 - p) * 40}px) scale(${0.7 + 0.3 * p})`,
        opacity: p,
        marginRight: 22,
      }}
    >
      {text}
    </span>
  );

  const firstLine = scene.words.filter((w) => !['não', 'imprime?'].includes(w.text));
  const secondLine = scene.words.filter((w) => ['não', 'imprime?'].includes(w.text));
  const pOf = (w: (typeof scene.words)[0]) => springs[scene.words.indexOf(w)] ?? 0;

  return (
    <SceneBg navy>
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: 360,
          background: 'rgba(11,116,222,0.35)',
          left: -180,
          top: -200,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 64,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          opacity: logo,
        }}
      >
        <Img src={staticFile('images/printeratlas-icon.png')} style={{width: 48, height: 48, borderRadius: 12}} />
        <span style={{color: colors.white, fontSize: 26, fontWeight: 700}}>PrinterAtlas</span>
      </div>
      <div style={{position: 'absolute', left: 80, top: 240, right: 80}}>
        <div style={{lineHeight: 1.05}}>
          {firstLine.map((w) => (
            <Word key={w.text} text={w.text} p={pOf(w)} color={w.color === 'yellow' ? colors.yellow : colors.white} size={w.size ?? 108} />
          ))}
        </div>
        <div style={{lineHeight: 1.05, marginTop: 8}}>
          {secondLine.map((w) => (
            <Word key={w.text} text={w.text} p={pOf(w)} color={w.color === 'yellow' ? colors.yellow : colors.white} size={w.size ?? 108} />
          ))}
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 36,
            color: 'rgba(255,255,255,0.82)',
            fontWeight: 500,
            opacity: rest,
            transform: `translateY(${(1 - rest) * 20}px)`,
          }}
        >
          {scene.subtitle}
        </div>
        <div style={{marginTop: 36, display: 'flex', gap: 16, opacity: chips, transform: `translateY(${(1 - chips) * 16}px)`}}>
          {scene.chips.map((c) => (
            <div
              key={c}
              style={{
                background: colors.blue,
                color: colors.white,
                padding: '12px 22px',
                borderRadius: 28,
                fontWeight: 700,
                fontSize: 24,
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </SceneBg>
  );
};

const BulletsView: React.FC<{scene: Extract<Scene, {type: 'bullets'}>}> = ({scene}) => {
  const pWarn = useEnter(toFrame(scene.warning?.at ?? 99), {stiffness: 140});
  return (
    <SceneBg>
      <TopBar />
      <div style={{position: 'absolute', left: 72, top: 120, right: 72}}>
        <StepBadge step={scene.step} title={scene.title} />
        <div style={{marginTop: 28}}>
          {scene.items.map((it, i) => (
            <FadeInRow
              key={i}
              delay={toFrame(it.at)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                marginBottom: 22,
                fontSize: 34,
                fontWeight: 600,
                color: colors.text,
              }}
            >
              <span style={{width: 16, height: 16, borderRadius: 8, background: colors.blue, flexShrink: 0}} />
              {it.text}
            </FadeInRow>
          ))}
        </div>
        {scene.warning && (
          <div
            style={{
              marginTop: 20,
              background: colors.amberBg,
              border: `4px solid ${colors.amber}`,
              borderRadius: 20,
              padding: '22px 28px',
              maxWidth: 1040,
              opacity: pWarn,
              transform: `translateY(${(1 - pWarn) * 24}px) scale(${0.96 + 0.04 * pWarn})`,
            }}
          >
            <div style={{fontSize: 34, fontWeight: 800, color: colors.amber, lineHeight: 1.3}}>
              {scene.warning.text}
            </div>
          </div>
        )}
      </div>
      {scene.art && (
        <CaptionedArt x={scene.art.x} y={scene.art.y} w={scene.art.w} delay={toFrame(scene.art.delay ?? 0.3)} />
      )}
    </SceneBg>
  );
};

const ScreenshotClick: React.FC<{scene: Extract<Scene, {type: 'screenshot-click'}>}> = ({scene}) => {
  const {frame} = localTime();
  const clickAt = toFrame(scene.clickAt);
  const zoom = scene.zoom
    ? interpolate(frame, [toFrame(scene.zoom.start), toFrame(scene.zoom.end)], [scene.zoom.from, scene.zoom.to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;
  const win = {w: scene.window.w, h: scene.window.h};
  const laid = containBox(win, scene.imageSize, scene.highlight.box, scene.highlight.sourceScale ?? 1);
  const cursorTo: [number, number] = [scene.window.x + laid.originX, scene.window.y + 42 + laid.originY];
  return (
    <SceneBg>
      <TopBar />
      <div style={{position: 'absolute', left: 72, top: 110, right: 72, zIndex: 2}}>
        <StepBadge step={scene.step} title={scene.title} />
      </div>
      <ScreenFrame
        src={scene.src}
        title={scene.frameTitle}
        width={scene.window.w}
        height={scene.window.h}
        x={scene.window.x}
        y={scene.window.y}
        zoom={zoom}
        originX={laid.originX}
        originY={laid.originY}
        delay={6}
      >
        <div style={{position: 'absolute', left: laid.x, top: laid.y, width: laid.w, height: laid.h}}>
          <HighlightBox x={0} y={0} w={laid.w} h={laid.h} appearAt={toFrame(scene.highlight.appearAt)} />
        </div>
      </ScreenFrame>
      {scene.callout && (
        <Callout
          text={scene.callout.text}
          x={scene.callout.x ?? scene.window.x + 24}
          y={scene.callout.y ?? scene.window.y + 56}
          delay={toFrame(scene.callout.delay)}
        />
      )}
      <Cursor from={scene.cursorFrom} to={cursorTo} clickAt={clickAt} visibleFrom={toFrame(scene.cursorVisibleFrom)} />
    </SceneBg>
  );
};

const ZipView: React.FC<{scene: Extract<Scene, {type: 'zip'}>}> = ({scene}) => {
  const {frame} = localTime();
  const file = useEnter(toFrame(scene.fileCard.at), {stiffness: 150});
  const warn = useEnter(toFrame(scene.warning.at));
  const unpack = interpolate(frame, [toFrame(0.4), toFrame(2.6)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <SceneBg>
      <TopBar />
      <div style={{position: 'absolute', left: 72, top: 120, right: 72}}>
        <StepBadge step={scene.step} title={scene.title} />
        <div style={{marginTop: 36, display: 'flex', gap: 40}}>
          <div style={{flex: 1}}>
            {scene.items.map((it, i) => (
              <FadeInRow
                key={i}
                delay={toFrame(it.at)}
                style={{
                  fontSize: 32,
                  fontWeight: 600,
                  color: colors.text,
                  marginBottom: 18,
                  display: 'flex',
                  gap: 14,
                }}
              >
                <span style={{width: 14, height: 14, borderRadius: 7, background: colors.blue, marginTop: 12, flexShrink: 0}} />
                {it.text}
              </FadeInRow>
            ))}
            <div
              style={{
                marginTop: 28,
                background: colors.white,
                border: `4px solid ${colors.blue}`,
                borderRadius: 20,
                padding: 32,
                opacity: file,
                transform: `scale(${0.9 + 0.1 * file})`,
                boxShadow: '0 16px 40px rgba(15,23,42,0.12)',
              }}
            >
              <div style={{fontSize: 20, fontWeight: 700, color: colors.blueDark, marginBottom: 10}}>
                {scene.fileCard.kicker}
              </div>
              <div style={{fontSize: 36, fontWeight: 800, color: colors.navy, wordBreak: 'break-word'}}>
                {scene.fileCard.fileName}
              </div>
              <div style={{marginTop: 12, fontSize: 22, color: colors.muted}}>{scene.fileCard.meta}</div>
            </div>
            <div style={{marginTop: 22, fontSize: 28, fontWeight: 700, color: colors.amber, opacity: warn}}>
              {scene.warning.text}
            </div>
          </div>
          <div style={{width: 420, paddingTop: 20}}>
            <div
              style={{
                width: 280,
                height: 200,
                margin: '0 auto',
                background: 'linear-gradient(#f3b340, #d89010)',
                borderRadius: 16,
                transform: `translateY(${(1 - unpack) * 30}px) rotate(${(1 - unpack) * -8}deg)`,
                opacity: 0.2 + 0.8 * (1 - unpack * 0.4),
                boxShadow: '0 16px 30px rgba(0,0,0,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: colors.navy,
                fontWeight: 800,
                fontSize: 42,
              }}
            >
              ZIP
            </div>
            <div
              style={{
                marginTop: 24,
                opacity: unpack,
                transform: `translateY(${(1 - unpack) * 20}px)`,
                textAlign: 'center',
                fontSize: 24,
                fontWeight: 700,
                color: colors.navy,
              }}
            >
              Extraído  ·  pasta local
            </div>
          </div>
        </div>
      </div>
    </SceneBg>
  );
};

const AdminView: React.FC<{scene: Extract<Scene, {type: 'admin'}>}> = ({scene}) => {
  const {t} = localTime();
  const {menu, license} = scene;
  const showLicense = t >= license.showAt;
  const menuP = useEnter(toFrame(menu.showAt), {stiffness: 180, damping: 14});
  const schemeCard = useEnter(4);
  const win = license.window;
  const laid = (box: [number, number, number, number]) =>
    containBox({w: win.w, h: win.h}, license.imageSize, box, license.sourceScale);
  const aceito = laid(license.highlights[0].box);
  const seg = laid(license.highlights[1]?.box ?? license.highlights[0].box);
  return (
    <SceneBg>
      <TopBar />
      <div style={{position: 'absolute', left: 72, top: 110, zIndex: 2}}>
        <StepBadge step={scene.step} title={scene.title} />
      </div>
      {!showLicense && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 160,
              top: 320,
              width: 720,
              background: colors.white,
              borderRadius: 16,
              boxShadow: '0 20px 50px rgba(15,23,42,0.18)',
              overflow: 'hidden',
              opacity: schemeCard,
            }}
          >
            <div style={{background: colors.navy, color: colors.white, padding: '12px 18px', fontWeight: 700}}>
              {menu.cardLabel}
            </div>
            {menu.items.map((item) => {
              const active = item.startsWith(menu.activePrefix) && t >= menu.activeAt;
              return (
                <div
                  key={item}
                  style={{
                    padding: '16px 22px',
                    fontSize: 28,
                    fontWeight: active ? 800 : 600,
                    color: active ? colors.white : colors.text,
                    background: active ? colors.blue : colors.white,
                    opacity: menuP,
                  }}
                >
                  {item}
                </div>
              );
            })}
          </div>
          <Cursor from={menu.cursorRightFrom} to={menu.cursorRightTo} clickAt={toFrame(menu.clickRightAt)} visibleFrom={4} />
          {t >= menu.cursorAdminVisibleFrom && t < license.showAt && (
            <Cursor
              from={menu.cursorAdminFrom}
              to={menu.cursorAdminTo}
              clickAt={toFrame(menu.clickAdminAt)}
              visibleFrom={toFrame(menu.cursorAdminVisibleFrom)}
            />
          )}
        </>
      )}
      {showLicense && (
        <>
          <ScreenFrame
            src={license.src}
            title={license.frameTitle}
            width={win.w}
            height={win.h}
            x={win.x}
            y={win.y}
            delay={0}
          >
            <HighlightBox x={aceito.x} y={aceito.y} w={aceito.w} h={aceito.h} appearAt={toFrame(license.highlights[0].appearAt)} />
            {license.highlights[1] && t >= (license.highlights[1].showFrom ?? 0) && (
              <HighlightBox
                x={seg.x}
                y={seg.y}
                w={seg.w}
                h={seg.h}
                appearAt={toFrame(license.highlights[1].appearAt)}
              />
            )}
          </ScreenFrame>
          <Callout text={license.callout.text} x={win.x + 20} y={win.y + 56} delay={toFrame(license.callout.delay)} />
          {t < license.swapCursorAt ? (
            <Cursor
              from={[700, 800]}
              to={[win.x + aceito.originX, win.y + 42 + aceito.originY]}
              clickAt={toFrame(license.clickAceitoAt)}
              visibleFrom={toFrame(license.showAt + 0.05)}
            />
          ) : (
            <Cursor
              from={[win.x + aceito.originX, win.y + 42 + aceito.originY]}
              to={[win.x + seg.originX, win.y + 42 + seg.originY]}
              clickAt={toFrame(license.clickSeguinteAt)}
              visibleFrom={toFrame(license.swapCursorAt)}
            />
          )}
        </>
      )}
    </SceneBg>
  );
};

const InstallView: React.FC<{scene: Extract<Scene, {type: 'install'}>}> = ({scene}) => {
  const {t} = localTime();
  const [tipo, usb, porta] = scene.phases;
  const phase: 'tipo' | 'usb' | 'porta' = t < tipo.until ? 'tipo' : t < usb.until ? 'usb' : 'porta';
  const current =
    phase === 'tipo' ? tipo : phase === 'usb' ? usb : porta;
  const title = current.title;

  const frameOf = (src: typeof tipo | typeof porta) => {
    const win = src.window;
    const laid = containBox({w: win.w, h: win.h}, src.imageSize, src.highlight.box, src.sourceScale);
    return {win, laid};
  };

  return (
    <SceneBg>
      <TopBar />
      <div style={{position: 'absolute', left: 72, top: 100, zIndex: 2, maxWidth: 1600}}>
        <StepBadge step={scene.step} title={title} />
      </div>
      {phase === 'tipo' && (
        <>
          {(() => {
            const {win, laid} = frameOf(tipo);
            return (
              <>
                <ScreenFrame src={tipo.src} title={tipo.frameTitle} width={win.w} height={win.h} x={win.x} y={win.y}>
                  <HighlightBox x={laid.x} y={laid.y} w={laid.w} h={laid.h} appearAt={toFrame(tipo.highlight.appearAt)} />
                </ScreenFrame>
                <Callout text={tipo.callout.text} x={win.x + 20} y={win.y + 56} delay={toFrame(tipo.callout.delay)} />
                <Cursor
                  from={tipo.cursorFrom}
                  to={[win.x + laid.originX, win.y + 42 + laid.originY]}
                  clickAt={toFrame(tipo.clickAt)}
                  visibleFrom={toFrame(tipo.cursorVisibleFrom)}
                />
              </>
            );
          })()}
        </>
      )}
      {phase === 'usb' && (
        <>
          <div style={{position: 'absolute', left: 100, top: 240}}>
            <Img
              src={staticFile(usb.photo)}
              style={{width: 820, borderRadius: 20, boxShadow: '0 20px 40px rgba(15,23,42,0.2)'}}
            />
            <div style={{marginTop: 10, fontSize: 18, color: colors.muted}}>{usb.photoCaption}</div>
          </div>
          <div style={{position: 'absolute', left: 1000, top: 300, right: 80}}>
            {usb.lines.map((line, i) => (
              <div
                key={i}
                style={{
                  marginTop: i === 0 ? 0 : i === 1 ? 20 : 8,
                  fontSize: line.size,
                  fontWeight: i === 2 ? 400 : i === 0 ? 800 : 700,
                  color: colorToken(line.color),
                  lineHeight: i === 0 ? 1.2 : undefined,
                }}
              >
                {line.text}
              </div>
            ))}
          </div>
        </>
      )}
      {phase === 'porta' && (
        <>
          {(() => {
            const {win, laid} = frameOf(porta);
            return (
              <>
                <ScreenFrame src={porta.src} title={porta.frameTitle} width={win.w} height={win.h} x={win.x} y={win.y}>
                  <HighlightBox x={laid.x} y={laid.y} w={laid.w} h={laid.h} appearAt={toFrame(porta.highlight.appearAt)} />
                </ScreenFrame>
                <Callout text={porta.callout.text} x={win.x + 20} y={win.y + 56} delay={toFrame(porta.callout.delay)} />
                <Cursor
                  from={porta.cursorFrom}
                  to={[win.x + laid.originX, win.y + 42 + laid.originY]}
                  clickAt={toFrame(porta.clickAt)}
                  visibleFrom={toFrame(porta.cursorVisibleFrom)}
                />
              </>
            );
          })()}
        </>
      )}
    </SceneBg>
  );
};

const TestView: React.FC<{scene: Extract<Scene, {type: 'test'}>}> = ({scene}) => {
  const {t} = localTime();
  const showPaper = t >= scene.paperAt;
  return (
    <SceneBg>
      <TopBar />
      <div style={{position: 'absolute', left: 72, top: 120, right: 72}}>
        <StepBadge step={scene.step} title={showPaper ? scene.paperTitle : scene.pathTitle} />
      </div>
      {!showPaper && (
        <div style={{position: 'absolute', left: 80, top: 280, width: 920}}>
          {scene.cards.map((c, i) => {
            const last = i === scene.cards.length - 1;
            return (
              <FadeInRow
                key={c.text}
                delay={toFrame(c.at)}
                style={{
                  marginBottom: 16,
                  background: last ? colors.blue : colors.white,
                  color: last ? colors.white : colors.navy,
                  border: last ? 'none' : `3px solid ${colors.line}`,
                  borderRadius: 16,
                  padding: '18px 24px',
                  fontSize: 32,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  boxShadow: last ? '0 12px 28px rgba(11,116,222,0.3)' : 'none',
                }}
              >
                <span
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    background: last ? 'rgba(255,255,255,0.2)' : colors.blue,
                    color: colors.white,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                  }}
                >
                  {i + 1}
                </span>
                {c.text}
              </FadeInRow>
            );
          })}
          <div style={{marginTop: 12, fontSize: 18, color: colors.muted}}>{scene.footer}</div>
        </div>
      )}
      {showPaper && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 80,
              top: 280,
              width: 900,
              background: colors.white,
              border: `4px solid ${colors.blue}`,
              borderRadius: 24,
              padding: 40,
            }}
          >
            <div style={{fontSize: 96, fontWeight: 800, color: colors.blueDark}}>{scene.paper.headline}</div>
            <div style={{fontSize: 32, fontWeight: 700, color: colors.navy, marginTop: 8}}>{scene.paper.sub}</div>
            <div style={{fontSize: 28, color: colors.text, marginTop: 16}}>{scene.paper.note}</div>
          </div>
          <CaptionedArt x={scene.art.x} y={scene.art.y} w={scene.art.w} delay={toFrame(scene.art.delay ?? 0.13)} />
        </>
      )}
    </SceneBg>
  );
};

const ProblemsView: React.FC<{scene: Extract<Scene, {type: 'problems'}>}> = ({scene}) => {
  const {t} = localTime();
  const blank = t >= scene.blankAt;
  return (
    <SceneBg>
      <TopBar />
      <div style={{position: 'absolute', left: 72, top: 120, right: 72}}>
        <StepBadge step={scene.step} title={blank ? scene.blankTitle : scene.title} />
      </div>
      {!blank && (
        <div style={{position: 'absolute', left: 80, top: 280, right: 80}}>
          {scene.items.map((it) => (
            <FadeInRow
              key={it.text}
              delay={toFrame(it.at)}
              style={{
                marginBottom: 20,
                background: colors.white,
                borderLeft: `10px solid ${colorToken(it.color)}`,
                borderRadius: 16,
                padding: '22px 28px',
                fontSize: 34,
                fontWeight: 700,
                color: colors.navy,
                boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
              }}
            >
              {it.text}
            </FadeInRow>
          ))}
        </div>
      )}
      {blank && (
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 300,
            right: 80,
            background: colors.amberBg,
            border: `4px solid ${colors.amber}`,
            borderRadius: 24,
            padding: 48,
          }}
        >
          <div style={{fontSize: 48, fontWeight: 800, color: colors.amber, lineHeight: 1.25}}>{scene.blank.title}</div>
          <div style={{marginTop: 20, fontSize: 30, color: colors.amber}}>{scene.blank.sub}</div>
        </div>
      )}
    </SceneBg>
  );
};

const EndView: React.FC<{scene: Extract<Scene, {type: 'end'}>}> = ({scene}) => {
  const p = useEnter(2, {stiffness: 130, damping: 14});
  const btn = useEnter(toFrame(scene.buttonAt), {stiffness: 160, damping: 12});
  const frame = useCurrentFrame();
  const pulse = 1 + 0.03 * Math.sin(frame / 6);
  return (
    <SceneBg navy>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          opacity: p,
          transform: `translateY(${(1 - p) * 30}px)`,
        }}
      >
        <Img src={staticFile('images/printeratlas-icon.png')} style={{width: 88, height: 88, borderRadius: 20}} />
        <div style={{marginTop: 18, fontSize: 52, fontWeight: 800, color: colors.white}}>PrinterAtlas</div>
        <div style={{marginTop: 8, fontSize: 32, color: 'rgba(255,255,255,0.8)'}}>{scene.kicker}</div>
        <div
          style={{
            marginTop: 36,
            background: colors.white,
            borderRadius: 22,
            padding: '28px 48px',
            minWidth: 860,
            textAlign: 'center',
          }}
        >
          <div style={{fontSize: 42, fontWeight: 800, color: colors.navy}}>{scene.domain}</div>
          <div style={{marginTop: 8, fontSize: 26, fontWeight: 600, color: colors.blueDark}}>{scene.path}</div>
        </div>
        <div
          style={{
            marginTop: 40,
            background: colors.blue,
            color: colors.white,
            fontSize: 34,
            fontWeight: 800,
            padding: '16px 44px',
            borderRadius: 40,
            transform: `scale(${btn * pulse})`,
            opacity: btn,
            boxShadow: '0 12px 30px rgba(11,116,222,0.45)',
          }}
        >
          {scene.button}
        </div>
        <div style={{marginTop: 18, fontSize: 22, color: 'rgba(255,255,255,0.7)'}}>{scene.footer}</div>
      </div>
    </SceneBg>
  );
};

export const SceneRenderer: React.FC<{scene: Scene}> = ({scene}) => {
  switch (scene.type) {
    case 'hook':
      return <HookScene scene={scene} />;
    case 'bullets':
      return <BulletsView scene={scene} />;
    case 'screenshot-click':
      return <ScreenshotClick scene={scene} />;
    case 'zip':
      return <ZipView scene={scene} />;
    case 'admin':
      return <AdminView scene={scene} />;
    case 'install':
      return <InstallView scene={scene} />;
    case 'test':
      return <TestView scene={scene} />;
    case 'problems':
      return <ProblemsView scene={scene} />;
    case 'end':
      return <EndView scene={scene} />;
    default:
      return null;
  }
};
