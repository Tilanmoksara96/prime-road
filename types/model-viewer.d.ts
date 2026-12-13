import type React from "react";

export interface ModelViewerAttributes
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  > {
  src?: string;
  alt?: string;
  poster?: string;
  "camera-controls"?: boolean | string;
  "auto-rotate"?: boolean | string;
  "environment-image"?: string;
  "shadow-intensity"?: string | number;
  "touch-action"?: string;
  loading?: "auto" | "lazy" | "eager";
  reveal?: "auto" | "manual";
  ar?: boolean;
  "interaction-prompt"?: "auto" | "none";
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerAttributes;
    }
  }
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerAttributes;
    }
  }
}
