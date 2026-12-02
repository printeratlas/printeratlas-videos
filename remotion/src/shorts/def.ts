import type React from 'react';
import type {Ref} from './types';

export type SceneDef = {id: string; from: Ref; el: React.ReactNode};

export type ShortDef = {
  id: string;
  scenes: SceneDef[];
};
