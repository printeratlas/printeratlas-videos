import React from 'react';
import {Composition} from 'remotion';
import {Tutorial} from './Composition';
import type {VideoData} from './data/types';
import {FPS} from './theme';
import {TutorialVertical} from './shorts/TutorialVertical';
import type {ShortTimeline} from './shorts/types';
import {TutorialHorizontal} from './longs/TutorialHorizontal';

/**
 * Duas composições, ambas guiadas por props (o script scripts/render.mjs monta as props
 * a partir de videos/<slug>/):
 *  - Tutorial          16:9, vídeo longo (props.data = video.json + timeline.json)
 *  - TutorialVertical  9:16, Short (props.shortId + props.timeline = short.timeline.json)
 *  - TutorialHorizontal 16:9, longo montado em TSX (props.longId + props.timeline = long.timeline.json)
 */
const placeholderData = {frames: 30, fps: FPS} as unknown as VideoData;
const placeholderTimeline = {frames: 30, fps: 30} as unknown as ShortTimeline;

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="Tutorial"
        component={Tutorial}
        durationInFrames={30}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{data: placeholderData}}
        calculateMetadata={({props}) => ({
          durationInFrames: props.data.frames,
          fps: props.data.fps || FPS,
        })}
      />
      <Composition
        id="TutorialVertical"
        component={TutorialVertical}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{shortId: 'elgin-i9', timeline: placeholderTimeline}}
        calculateMetadata={({props}) => ({
          durationInFrames: props.timeline.frames,
          fps: props.timeline.fps,
        })}
      />
      <Composition
        id="TutorialHorizontal"
        component={TutorialHorizontal}
        durationInFrames={30}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{longId: 'usb-nao-reconhece', timeline: placeholderTimeline}}
        calculateMetadata={({props}) => ({
          durationInFrames: props.timeline.frames,
          fps: props.timeline.fps,
        })}
      />
    </>
  );
};
