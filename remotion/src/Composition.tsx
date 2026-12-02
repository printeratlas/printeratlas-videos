import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import type {VideoData} from './data/types';
import {VideoProvider} from './video-context';
import {toFrame} from './theme';
import {CaptionBar} from './components/ui';
import {SceneRenderer} from './scenes/Scenes';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin', 'latin-ext'],
});

/** Vídeo longo 16:9. Os dados (cenas + tempos das palavras) vêm de videos/<slug>/ via props. */
export const Tutorial: React.FC<{data: VideoData}> = ({data}) => {
  const starts = data.segments.map((s) => toFrame(s.start));
  const ends = [...starts.slice(1), data.frames];
  return (
    <VideoProvider value={data}>
      <AbsoluteFill style={{background: '#0F172A', fontFamily, overflow: 'hidden'}}>
        <Audio src={staticFile(data.audioFile)} />
        {data.scenes.map((scene, i) => (
          <Sequence
            key={scene.id}
            from={starts[i] ?? 0}
            durationInFrames={Math.max(1, (ends[i] ?? data.frames) - (starts[i] ?? 0))}
          >
            <SceneRenderer scene={scene} />
          </Sequence>
        ))}
        <CaptionBar words={data.words} />
      </AbsoluteFill>
    </VideoProvider>
  );
};
