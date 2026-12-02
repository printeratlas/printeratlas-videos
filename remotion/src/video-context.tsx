import React, {createContext, useContext} from 'react';
import type {VideoData} from './data/types';

const VideoContext = createContext<VideoData | null>(null);

export const VideoProvider: React.FC<{value: VideoData; children: React.ReactNode}> = ({
  value,
  children,
}) => <VideoContext.Provider value={value}>{children}</VideoContext.Provider>;

export const useVideo = (): VideoData => {
  const v = useContext(VideoContext);
  if (!v) throw new Error('useVideo fora do VideoProvider');
  return v;
};
