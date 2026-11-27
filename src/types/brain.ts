export type BrainCategory =
  | 'cerebrum'
  | 'lobe'
  | 'limbic'
  | 'brainstem'
  | 'cerebellum'
  | 'basal_ganglia'
  | 'cranial_nerves'
  | 'ventricles';

export type CameraPreset = 'default' | 'lateral' | 'medial' | 'superior' | 'inferior' | 'anterior' | 'posterior';

export type HemisphereMode = 'both' | 'left' | 'right';

export interface BrainStructure {
  id: string;
  title: string;
  subtitle?: string;
  category: BrainCategory;
  meshId?: string;
  isCortical?: boolean;
  alphaMapLeft?: string;
  alphaMapRight?: string;
  center: [number, number, number];
  cameraPosition?: [number, number, number];
  zoomDistance: number;
  description: string;
  primaryFunctions: string[];
  location: string;
  relatedStructures: string[];
  cognitiveProcesses: string[];
  clinicalRelevance?: string;
}

export interface ViewPresetItem {
  id: CameraPreset;
  label: string;
}

