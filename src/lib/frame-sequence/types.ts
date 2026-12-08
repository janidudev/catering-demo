export type SequenceVariantKey = "desktop" | "tablet" | "mobile";

export interface SequenceVariantInfo {
  name: SequenceVariantKey;
  width: number;
  height: number;
  quality: number;
  frameCount: number;
  basePath: string;
  filenamePattern: string;
  totalBytes: number;
  totalMB: number;
  avgBytes: number;
  avgKB: number;
  minKB: number;
  maxKB: number;
}

export interface HeroSequenceManifest {
  version: number;
  generatedAt: string;
  frameCount: number;
  fps: number;
  duration: number;
  posters: {
    desktop: string;
    mobile: string;
  };
  variants: Record<SequenceVariantKey, SequenceVariantInfo>;
}

export type DecodedFrame = ImageBitmap | HTMLImageElement;

export interface FrameSequenceTelemetry {
  variant: SequenceVariantKey | "static-poster";
  width: number;
  height: number;
  totalFrames: number;
  currentFrame: number;
  renderedFrame: number;
  cachedFrames: number;
  maxCachedFrames: number;
  estimatedBitmapMB: number;
  requestsStarted: number;
  requestsCompleted: number;
  requestsAborted: number;
  redrawCount: number;
  decodeErrors: number;
  ready: boolean;
}
