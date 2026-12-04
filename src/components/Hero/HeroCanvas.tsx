"use client";

import { Component, Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { IridescentSculpture } from "./IridescentSculpture";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SculptureFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative h-72 w-72 sm:h-96 sm:w-96">
        <div
          className="absolute inset-0 rounded-full opacity-80 blur-xl"
          style={{
            background:
              "conic-gradient(from 120deg, #22d3ee, #7c5cff, #e84393, #ff8c42, #22d3ee)",
          }}
        />
        <div
          className="absolute inset-4 rounded-full border border-[#d4af37]/40"
          style={{
            background:
              "radial-gradient(circle at 32% 28%, rgba(242,245,255,0.45), rgba(11,27,74,0.92) 60%, #040814 100%)",
          }}
        />
      </div>
    </div>
  );
}

export function HeroCanvas() {
  const reducedMotion = useReducedMotionSafe();

  return (
    <div className="relative h-full w-full">
      <WebGLErrorBoundary fallback={<SculptureFallback />}>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <Suspense fallback={null}>
            {/* Studio Iridescent Multi-Color Lighting */}
            <ambientLight intensity={0.45} color="#a9b8eb" />
            <directionalLight position={[4, 5, 4]} intensity={2.2} color="#22d3ee" />
            <directionalLight position={[-5, -2, 3]} intensity={1.8} color="#e84393" />
            <pointLight position={[2, -4, 3]} intensity={1.6} color="#ff8c42" />
            <pointLight position={[-3, 4, -2]} intensity={1.5} color="#7c5cff" />
            <pointLight position={[0, 2, 5]} intensity={1.1} color="#f2f5ff" />

            {/* Procedural Studio Reflections (zero external network fetches) */}
            <Environment resolution={256}>
              <group rotation={[-Math.PI / 3, 0, 0]}>
                <Lightformer
                  form="rect"
                  intensity={3.5}
                  color="#22d3ee"
                  scale={[8, 3, 1]}
                  position={[0, 5, -4]}
                />
                <Lightformer
                  form="circle"
                  intensity={3.2}
                  color="#e84393"
                  scale={5}
                  position={[-6, 1, 2]}
                />
                <Lightformer
                  form="rect"
                  intensity={2.6}
                  color="#ff8c42"
                  scale={[6, 2, 1]}
                  position={[6, -3, 2]}
                />
                <Lightformer
                  form="ring"
                  intensity={2.2}
                  color="#d4af37"
                  scale={4}
                  position={[0, -5, 1]}
                />
                <Lightformer
                  form="rect"
                  intensity={4}
                  color="#f2f5ff"
                  scale={[3, 8, 1]}
                  position={[4, 2, 5]}
                />
              </group>
            </Environment>

            <IridescentSculpture reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
