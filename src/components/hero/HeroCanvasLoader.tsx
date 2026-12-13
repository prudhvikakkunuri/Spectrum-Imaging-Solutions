"use client";

import React from "react";
import dynamic from "next/dynamic";

const HeroScene3D = dynamic(() => import("@/components/hero/HeroScene3D"), {
  ssr: false,
  loading: () => null,
});

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode; onError?: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError?: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function HeroCanvasLoader({
  onReady,
  onError,
  reducedMotion,
}: {
  onReady?: () => void;
  onError?: () => void;
  reducedMotion?: boolean;
}) {
  return (
    <SceneErrorBoundary onError={onError}>
      <HeroScene3D
        onReady={onReady}
        onError={onError}
        reducedMotion={reducedMotion}
      />
    </SceneErrorBoundary>
  );
}
