import type { DecodedFrame } from "./types";

function releaseFrame(frame: DecodedFrame): void {
  if (typeof ImageBitmap !== "undefined" && frame instanceof ImageBitmap) {
    try {
      frame.close();
    } catch {
      // Already closed
    }
  }
}

/**
 * Bounded LRU cache for decoded ImageBitmap / HTMLImageElement frames.
 * Explicitly calls `ImageBitmap.close()` on eviction so decoded GPU/RAM
 * memory stays strictly bounded across desktop and mobile devices.
 */
export class BoundedFrameCache {
  private readonly map = new Map<number, DecodedFrame>();
  private readonly maxEntries: number;
  private readonly pinnedIndex: number;
  private readonly bytesPerFrame: number;

  constructor(maxEntries: number, width: number, height: number, pinnedIndex = 0) {
    this.maxEntries = Math.max(8, maxEntries);
    this.pinnedIndex = pinnedIndex;
    // Uncompressed RGBA32 footprint in memory: width * height * 4 bytes
    this.bytesPerFrame = width * height * 4;
  }

  get size(): number {
    return this.map.size;
  }

  get capacity(): number {
    return this.maxEntries;
  }

  get estimatedMB(): number {
    return +((this.map.size * this.bytesPerFrame) / 1048576).toFixed(2);
  }

  has(index: number): boolean {
    return this.map.has(index);
  }

  get(index: number): DecodedFrame | undefined {
    const existing = this.map.get(index);
    if (!existing) return undefined;
    // Refresh recency for LRU
    this.map.delete(index);
    this.map.set(index, existing);
    return existing;
  }

  set(index: number, frame: DecodedFrame): void {
    const prev = this.map.get(index);
    if (prev && prev !== frame) {
      releaseFrame(prev);
      this.map.delete(index);
    } else if (prev === frame) {
      this.map.delete(index);
    }

    this.map.set(index, frame);
    this.evictIfNeeded();
  }

  /**
   * Returns the exact cached frame if available, otherwise the nearest
   * decoded frame in cache so the canvas never flashes blank.
   */
  getNearest(targetIndex: number): { index: number; frame: DecodedFrame } | null {
    const exact = this.get(targetIndex);
    if (exact) return { index: targetIndex, frame: exact };

    let bestIndex = -1;
    let bestDist = Infinity;
    for (const key of this.map.keys()) {
      const dist = Math.abs(key - targetIndex);
      if (dist < bestDist) {
        bestDist = dist;
        bestIndex = key;
      }
    }

    if (bestIndex === -1) return null;
    const frame = this.map.get(bestIndex);
    return frame ? { index: bestIndex, frame } : null;
  }

  private evictIfNeeded(): void {
    while (this.map.size > this.maxEntries) {
      let victimKey: number | null = null;
      for (const key of this.map.keys()) {
        if (key !== this.pinnedIndex) {
          victimKey = key;
          break;
        }
      }
      if (victimKey === null) break;
      const victim = this.map.get(victimKey);
      this.map.delete(victimKey);
      if (victim) releaseFrame(victim);
    }
  }

  clear(): void {
    for (const frame of this.map.values()) {
      releaseFrame(frame);
    }
    this.map.clear();
  }
}
