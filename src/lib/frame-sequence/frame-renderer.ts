import type { DecodedFrame } from "./types";

/**
 * High-performance HTML5 Canvas renderer matching CSS `object-fit: cover; object-position: center`.
 * Dirty-checks frame index, frame reference, and canvas dimensions to eliminate redundant redraws.
 */
export class CanvasFrameRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly maxDpr: number;

  private cssWidth = 0;
  private cssHeight = 0;
  private backingWidth = 0;
  private backingHeight = 0;
  private lastDrawnIndex = -1;
  private lastDrawnFrame: DecodedFrame | null = null;
  private sizeDirty = true;

  public redrawCount = 0;

  constructor(canvas: HTMLCanvasElement, maxDpr = 2) {
    this.canvas = canvas;
    this.maxDpr = maxDpr;
    this.ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });
    this.resize();
  }

  resize(): boolean {
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width || window.innerWidth));
    const height = Math.max(1, Math.round(rect.height || window.innerHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    const targetW = Math.max(1, Math.round(width * dpr));
    const targetH = Math.max(1, Math.round(height * dpr));

    if (targetW === this.backingWidth && targetH === this.backingHeight) {
      return false;
    }

    this.cssWidth = width;
    this.cssHeight = height;
    this.backingWidth = targetW;
    this.backingHeight = targetH;
    this.canvas.width = targetW;
    this.canvas.height = targetH;
    this.sizeDirty = true;
    return true;
  }

  draw(frameIndex: number, frame: DecodedFrame): boolean {
    if (!this.ctx) return false;

    if (!this.sizeDirty && this.lastDrawnIndex === frameIndex && this.lastDrawnFrame === frame) {
      return false;
    }

    const srcW = frame instanceof HTMLImageElement ? frame.naturalWidth : frame.width;
    const srcH = frame instanceof HTMLImageElement ? frame.naturalHeight : frame.height;
    if (!srcW || !srcH || !this.backingWidth || !this.backingHeight) return false;

    // Exact CSS object-fit: cover; object-position: center math
    const canvasAspect = this.backingWidth / this.backingHeight;
    const imageAspect = srcW / srcH;

    let sx = 0;
    let sy = 0;
    let sw = srcW;
    let sh = srcH;

    if (imageAspect > canvasAspect) {
      // Source is wider than canvas -> crop left/right equally
      sw = srcH * canvasAspect;
      sx = (srcW - sw) * 0.5;
    } else {
      // Source is taller than canvas -> crop top/bottom equally
      sh = srcW / canvasAspect;
      sy = (srcH - sh) * 0.5;
    }

    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = "medium";
    this.ctx.drawImage(
      frame,
      sx,
      sy,
      sw,
      sh,
      0,
      0,
      this.backingWidth,
      this.backingHeight
    );

    this.lastDrawnIndex = frameIndex;
    this.lastDrawnFrame = frame;
    this.sizeDirty = false;
    this.redrawCount++;
    return true;
  }

  get lastIndex(): number {
    return this.lastDrawnIndex;
  }

  get viewportSize(): { width: number; height: number } {
    return { width: this.cssWidth, height: this.cssHeight };
  }
}
