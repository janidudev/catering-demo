import { BoundedFrameCache } from "./frame-cache";

export interface FrameLoaderOptions {
  basePath: string;
  frameCount: number;
  cache: BoundedFrameCache;
  maxConcurrency: number;
  aheadWindow: number;
  behindWindow: number;
  version?: number;
  onFrameDecoded: (index: number) => void;
}

export function formatFrameUrl(basePath: string, zeroBasedIndex: number, version?: number): string {
  const num = String(zeroBasedIndex + 1).padStart(6, "0");
  return version ? `${basePath}/frame_${num}.webp?v=${version}` : `${basePath}/frame_${num}.webp`;
}

const SUPPORTS_IMAGE_BITMAP = typeof window !== "undefined" && typeof window.createImageBitmap === "function";

async function decodeImageFallback(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = async () => {
      try {
        if (typeof img.decode === "function") {
          await img.decode();
        }
      } catch {
        // Already loaded via onload
      }
      resolve(img);
    };
    img.onerror = () => reject(new Error(`Failed to decode ${url}`));
    img.src = url;
  });
}

/**
 * Progressive 4-stage directional frame loader:
 * - Stage A: Frame 0 immediate priority
 * - Stage B: Initial lookahead buffer
 * - Stage C: Directional streaming around scroll focus with concurrency cap & stale abort
 * - Stage D: Bounded LRU cache with ImageBitmap.close() eviction
 */
export class ProgressiveFrameLoader {
  private readonly basePath: string;
  private readonly frameCount: number;
  private readonly cache: BoundedFrameCache;
  private readonly maxConcurrency: number;
  private readonly aheadWindow: number;
  private readonly behindWindow: number;
  private readonly version?: number;
  private readonly onFrameDecoded: (index: number) => void;

  private readonly inFlight = new Map<number, AbortController>();
  private readonly blobCache = new Map<number, Blob>();
  private queue: number[] = [];
  private focusIndex = 0;
  private direction: 1 | -1 = 1;
  private destroyed = false;

  public requestsStarted = 0;
  public requestsCompleted = 0;
  public requestsAborted = 0;
  public decodeErrors = 0;

  constructor(options: FrameLoaderOptions) {
    this.basePath = options.basePath;
    this.frameCount = options.frameCount;
    this.cache = options.cache;
    this.maxConcurrency = options.maxConcurrency;
    this.aheadWindow = options.aheadWindow;
    this.behindWindow = options.behindWindow;
    this.version = options.version;
    this.onFrameDecoded = options.onFrameDecoded;
  }

  /**
   * Updates the active scroll focus and reprioritizes the fetch queue:
   * 1. Exact target & directional lookahead/reverse window (decodes straight to ImageBitmap cache)
   * 2. Evenly spaced keyframes across 0..frameCount-1 (zero blank gaps on fast jumps)
   * 3. Remaining frames into compressed WebP blobCache (~4-6 MB total RAM) for instant repeat/reverse scrubs
   */
  prioritize(targetIndex: number, direction: 1 | -1): void {
    if (this.destroyed) return;
    this.focusIndex = Math.max(0, Math.min(this.frameCount - 1, targetIndex));
    this.direction = direction;

    const activeWindow = Math.max(this.aheadWindow, this.behindWindow) + 4;
    const abortRadius = Math.max(this.aheadWindow + 12, 24);
    for (const [idx, controller] of this.inFlight.entries()) {
      if (idx !== 0 && idx % 4 !== 0 && Math.abs(idx - this.focusIndex) > abortRadius) {
        controller.abort();
        this.inFlight.delete(idx);
        this.requestsAborted++;
      }
    }

    const desired: number[] = [];
    const seen = new Set<number>();

    const pushActiveIfNeeded = (idx: number) => {
      if (idx < 0 || idx >= this.frameCount || seen.has(idx)) return;
      seen.add(idx);
      if (!this.cache.has(idx) && !this.inFlight.has(idx)) {
        desired.push(idx);
      }
    };

    const pushBlobIfNeeded = (idx: number) => {
      if (idx < 0 || idx >= this.frameCount || seen.has(idx)) return;
      seen.add(idx);
      const isNearFocus = Math.abs(idx - this.focusIndex) <= activeWindow;
      const alreadyFetched = this.cache.has(idx) || (this.blobCache.has(idx) && !isNearFocus && this.cache.size >= this.cache.capacity);
      if (!alreadyFetched && !this.cache.has(idx) && !this.inFlight.has(idx)) {
        desired.push(idx);
      }
    };

    // Tier 1: Active focus & directional scroll buffer
    pushActiveIfNeeded(this.focusIndex);
    const maxStep = Math.max(this.aheadWindow, this.behindWindow);
    for (let step = 1; step <= maxStep; step++) {
      if (step <= this.aheadWindow) {
        pushActiveIfNeeded(this.focusIndex + step * this.direction);
      }
      if (step <= this.behindWindow) {
        pushActiveIfNeeded(this.focusIndex - step * this.direction);
      }
    }

    // Tier 2: Uniform keyframe scaffold so even immediate fast first-scrolls stay smooth
    for (let k = 0; k < this.frameCount; k += 4) {
      pushBlobIfNeeded(k);
    }

    // Tier 3: Prewarm all remaining compressed WebP blobs in background
    if (SUPPORTS_IMAGE_BITMAP) {
      for (let k = 0; k < this.frameCount; k++) {
        pushBlobIfNeeded(k);
      }
    }

    this.queue = desired;
    this.pump();
  }

  private pump(): void {
    if (this.destroyed) return;
    while (this.inFlight.size < this.maxConcurrency && this.queue.length > 0) {
      const nextIndex = this.queue.shift();
      if (nextIndex === undefined) break;
      if (this.cache.has(nextIndex) || this.inFlight.has(nextIndex)) continue;
      void this.loadFrame(nextIndex);
    }
  }

  private async loadFrame(index: number): Promise<void> {
    const controller = new AbortController();
    this.inFlight.set(index, controller);
    this.requestsStarted++;

    const url = formatFrameUrl(this.basePath, index, this.version);
    try {
      if (SUPPORTS_IMAGE_BITMAP) {
        let blob = this.blobCache.get(index);
        if (!blob) {
          const res = await fetch(url, {
            signal: controller.signal,
            cache: "force-cache",
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          blob = await res.blob();
          if (this.destroyed || controller.signal.aborted) return;
          this.blobCache.set(index, blob);
        }

        const activeWindow = Math.max(this.aheadWindow, this.behindWindow) + 4;
        const shouldDecodeBitmap =
          Math.abs(index - this.focusIndex) <= activeWindow ||
          this.cache.size < this.cache.capacity;

        if (!shouldDecodeBitmap) {
          this.requestsCompleted++;
          return;
        }

        const decoded = await window.createImageBitmap(blob);
        if (this.destroyed || controller.signal.aborted) {
          decoded.close();
          return;
        }

        this.cache.set(index, decoded);
        this.requestsCompleted++;
        this.onFrameDecoded(index);
      } else {
        const decoded = await decodeImageFallback(url);
        if (this.destroyed || controller.signal.aborted) return;
        this.cache.set(index, decoded);
        this.requestsCompleted++;
        this.onFrameDecoded(index);
      }
    } catch (err) {
      if ((err as { name?: string })?.name !== "AbortError") {
        this.decodeErrors++;
      }
    } finally {
      this.inFlight.delete(index);
      if (!this.destroyed) {
        this.pump();
      }
    }
  }

  destroy(): void {
    this.destroyed = true;
    this.queue = [];
    for (const controller of this.inFlight.values()) {
      controller.abort();
    }
    this.inFlight.clear();
    this.blobCache.clear();
  }
}
