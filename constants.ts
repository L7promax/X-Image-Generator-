// constants.ts
export const IMAGE_MODEL_NAME: string = 'imagen-3.0-generate-002';
export const APP_NAME: string = 'X';

// New Aspect Ratio definitions
export type AspectRatioValue = '16:9' | '9:16' | '1:1';

export interface AspectRatioOption {
  label: string;
  value: AspectRatioValue;
}

export const DEFAULT_ASPECT_RATIO: AspectRatioValue = '16:9';

export const ASPECT_RATIOS: AspectRatioOption[] = [
  { label: 'Landscape (16:9)', value: '16:9' },
  { label: 'Portrait (9:16)', value: '9:16' },
  { label: 'Square (1:1)', value: '1:1' },
];