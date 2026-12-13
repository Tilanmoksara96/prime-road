"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Rotate3d } from "lucide-react";

export interface Car360SpinViewerProps {
  /** Array of 36 ordered exterior frame URLs (e.g., /spins/civic-type-r/01.webp to 36.webp). */
  frames: string[];
  /** Accessible vehicle label for the 360° viewer. */
  alt?: string;
  /** Starting frame index (defaults to 0). */
  initialFrame?: number;
  /** Horizontal drag pixels required to advance one frame (defaults to 10). */
  pixelsPerFrame?: number;
  /** Optional extra container classes. */
  className?: string;
}

function wrapFrameIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export default function Car360SpinViewer({
  frames,
  alt = "360° vehicle exterior view",
  initialFrame = 0,
  pixelsPerFrame = 10,
  className = "",
}: Car360SpinViewerProps) {
  const totalFrames = frames.length;
  const [currentFrame, setCurrentFrame] = useState(() =>
    wrapFrameIndex(initialFrame, totalFrames)
  );
  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(totalFrames === 0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartXRef = useRef<number | null>(null);
  const dragStartFrameRef = useRef<number>(0);

  // Preload all frames on mount (or when frames array changes)
  useEffect(() => {
    if (totalFrames === 0) {
      setLoadedCount(0);
      setIsReady(true);
      return;
    }

    let isMounted = true;
    let completed = 0;

    setLoadedCount(0);
    setIsReady(false);
    setCurrentFrame(wrapFrameIndex(initialFrame, totalFrames));

    frames.forEach((src) => {
      const img = new window.Image();
      const markDone = () => {
        if (!isMounted) return;
        completed += 1;
        setLoadedCount(completed);
        if (completed >= totalFrames) {
          setIsReady(true);
        }
      };

      img.onload = markDone;
      img.onerror = markDone;
      img.src = src;
    });

    return () => {
      isMounted = false;
    };
  }, [frames, totalFrames, initialFrame]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isReady || totalFrames <= 1) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;

      e.currentTarget.setPointerCapture(e.pointerId);
      dragStartXRef.current = e.clientX;
      dragStartFrameRef.current = currentFrame;
      setIsDragging(true);
    },
    [isReady, totalFrames, currentFrame]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging || dragStartXRef.current === null || totalFrames <= 1) {
        return;
      }

      const deltaX = e.clientX - dragStartXRef.current;
      const frameDelta = Math.round(deltaX / Math.max(1, pixelsPerFrame));
      const nextFrame = wrapFrameIndex(
        dragStartFrameRef.current + frameDelta,
        totalFrames
      );

      setCurrentFrame(nextFrame);
    },
    [isDragging, pixelsPerFrame, totalFrames]
  );

  const endDrag = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStartXRef.current = null;
    setIsDragging(false);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (!isReady || totalFrames <= 1) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setCurrentFrame((prev) => wrapFrameIndex(prev + 1, totalFrames));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentFrame((prev) => wrapFrameIndex(prev - 1, totalFrames));
      }
    },
    [isReady, totalFrames]
  );

  const progressPercent =
    totalFrames > 0 ? Math.min(100, Math.round((loadedCount / totalFrames) * 100)) : 100;
  const activeSrc = totalFrames > 0 ? frames[currentFrame] : "";

  return (
    <div
      role="region"
      aria-label={`${alt} interactive 360 degree viewer`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      style={{ touchAction: "pan-y" }}
      className={`relative w-full aspect-[16/10] bg-[#18181B] border border-[#9CA3AF]/20 rounded-2xl overflow-hidden select-none focus:outline-none focus:ring-2 focus:ring-[#DC2626] ${
        isReady && totalFrames > 1
          ? isDragging
            ? "cursor-grabbing"
            : "cursor-grab"
          : "cursor-default"
      } ${className}`}
    >
      {/* Preload Progress Overlay */}
      {!isReady && totalFrames > 0 && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#18181B] px-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
            <Rotate3d className="w-4 h-4 text-[#DC2626] animate-spin" />
            <span>
              Loading 360° View ({loadedCount}/{totalFrames})
            </span>
          </div>
          <div className="w-full max-w-xs h-1.5 rounded-full bg-[#0B0D10] border border-[#9CA3AF]/20 overflow-hidden">
            <div
              className="h-full bg-[#DC2626] transition-all duration-150 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-[11px] font-medium text-[#9CA3AF]">
            {progressPercent}%
          </span>
        </div>
      )}

      {/* Active 360° Frame */}
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={`${alt} — angle ${currentFrame + 1} of ${totalFrames}`}
          draggable={false}
          className="w-full h-full object-cover pointer-events-none select-none"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-sm text-[#9CA3AF]">
          No 360° spin frames available
        </div>
      )}

      {/* Subtle '360° Drag to Rotate' Badge */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B0D10]/80 backdrop-blur-md border border-[#9CA3AF]/20 text-xs font-medium text-white shadow-sm">
        <Rotate3d className="w-3.5 h-3.5 text-[#DC2626]" />
        <span>360° Drag to Rotate</span>
      </div>

      {/* Subtle Frame Telemetry Indicator */}
      {isReady && totalFrames > 0 && (
        <div className="pointer-events-none absolute bottom-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-[#0B0D10]/80 backdrop-blur-md border border-[#9CA3AF]/20 text-[11px] font-semibold text-[#9CA3AF]">
          {String(currentFrame + 1).padStart(2, "0")} /{" "}
          {String(totalFrames).padStart(2, "0")}
        </div>
      )}
    </div>
  );
}
