"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, RotateCw } from "lucide-react";

export interface Car3DViewerProps {
  src: string;
  alt?: string;
  poster?: string;
  className?: string;
}

export default function Car3DViewer({
  src,
  alt = "Interactive 3D vehicle model",
  poster,
  className = "",
}: Car3DViewerProps) {
  const viewerRef = useRef<HTMLElement | null>(null);
  const [viewerReady, setViewerReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // Dynamically import @google/model-viewer on the client to avoid SSR window errors
  useEffect(() => {
    let active = true;

    import("@google/model-viewer")
      .then(() => {
        if (active) {
          setViewerReady(true);
        }
      })
      .catch(() => {
        if (active) {
          setHasError(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Reset loading state if src or retryCount changes
  useEffect(() => {
    setProgress(0);
    setIsModelLoaded(false);
    setHasError(false);
  }, [src, retryCount]);

  // Listen to <model-viewer> progress, load, and error custom events
  useEffect(() => {
    const el = viewerRef.current;
    if (!viewerReady || !el) return;

    const handleProgress = (event: Event) => {
      const customEvent = event as CustomEvent<{ totalProgress?: number }>;
      const ratio = customEvent.detail?.totalProgress ?? 0;
      setProgress(Math.min(100, Math.max(0, Math.round(ratio * 100))));
    };

    const handleLoad = () => {
      setProgress(100);
      setIsModelLoaded(true);
    };

    const handleError = () => {
      setHasError(true);
    };

    el.addEventListener("progress", handleProgress);
    el.addEventListener("load", handleLoad);
    el.addEventListener("error", handleError);

    // Handle case where model is already cached/loaded before listeners attach
    if ((el as HTMLElement & { loaded?: boolean }).loaded) {
      handleLoad();
    }

    return () => {
      el.removeEventListener("progress", handleProgress);
      el.removeEventListener("load", handleLoad);
      el.removeEventListener("error", handleError);
    };
  }, [viewerReady, src]);

  return (
    <div
      className={`relative w-full aspect-[16/10] bg-[#18181B] border border-[#9CA3AF]/20 rounded-2xl overflow-hidden select-none ${className}`}
    >
      {/* #DC2626 Accent Loading Bar */}
      {(!viewerReady || (!isModelLoaded && !hasError)) && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
          <div className="h-1 w-full bg-[#0B0D10]/80">
            <div
              className="h-full bg-[#DC2626] transition-all duration-200 ease-out"
              style={{
                width: `${viewerReady ? Math.max(12, progress) : 10}%`,
              }}
            />
          </div>
          <div className="flex items-center justify-center gap-2 py-2.5 text-xs font-medium text-[#9CA3AF] bg-[#0B0D10]/70 backdrop-blur-sm border-b border-[#9CA3AF]/15">
            <RotateCw className="w-3.5 h-3.5 text-[#DC2626] animate-spin" />
            <span>
              {viewerReady
                ? `Loading 3D Showroom Model (${progress}%)`
                : "Initializing 3D Viewer..."}
            </span>
          </div>
        </div>
      )}

      {/* Error fallback if GLB is missing or fails to load */}
      {hasError ? (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-6 text-center bg-[#18181B]">
          <Box className="w-8 h-8 text-[#DC2626]" />
          <p className="text-sm font-semibold text-white">
            Unable to Load 3D Model
          </p>
          <p className="text-xs text-[#9CA3AF] max-w-md">
            Could not fetch <code className="text-white">{src}</code>. Check
            that the dev server is running and try again.
          </p>
          <button
            type="button"
            onClick={() => setRetryCount((c) => c + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#DC2626]/90 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Retry 3D View</span>
          </button>
        </div>
      ) : (
        viewerReady && (
          <model-viewer
            key={`${src}-${retryCount}`}
            ref={viewerRef}
            src={src}
            alt={alt}
            poster={poster}
            loading="eager"
            reveal="auto"
            camera-controls
            auto-rotate
            environment-image="neutral"
            shadow-intensity="1.2"
            touch-action="pan-y"
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#18181B",
            }}
          >
            {/* Hide default model-viewer progress bar in favor of Prime Road #DC2626 bar */}
            <div slot="progress-bar" />
          </model-viewer>
        )
      )}

      {/* Subtle 3D Controls Badge */}
      {!hasError && (
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B0D10]/80 backdrop-blur-md border border-[#9CA3AF]/20 text-xs font-medium text-white shadow-sm">
          <Box className="w-3.5 h-3.5 text-[#DC2626]" />
          <span>3D View • Drag to Orbit</span>
        </div>
      )}
    </div>
  );
}
