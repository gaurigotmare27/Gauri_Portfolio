"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uReduced;
  varying vec2 vUv;

  float ribbon(vec2 uv, float freq, float phase, float width, float yOffset) {
    float wave = sin(uv.x * freq + phase) * 0.145 + cos(uv.x * (freq * 0.62) - phase * 0.72) * 0.085;
    float d = abs(uv.y - yOffset - wave);
    return smoothstep(width, 0.0, d);
  }

  void main() {
    vec2 uv = vUv;
    float t = uReduced > 0.5 ? 0.0 : uTime * 0.36;
    vec2 m = uMouse * 0.09;
    vec2 cursorUv = vec2(0.5 + uMouse.x * 0.45, 0.5 + uMouse.y * 0.45);

    // Keep the center calm so serif typography stays high-contrast over #040814 / #070d22
    vec2 centered = uv - vec2(0.5, 0.52);
    float centerCalm = smoothstep(0.14, 0.66, length(centered * vec2(1.0, 1.25)));

    // Smooth vertical fade at bottom so Hero dissolves seamlessly into AboutSection
    float bottomFade = smoothstep(0.0, 0.24, uv.y);

    // Sweeping silk waves aligned to site palette (#1c307a, #22d3ee, #7c5cff, #e84393, #d4af37)
    vec2 diagA = vec2(uv.x * 0.85 + uv.y * 0.55, uv.y * 0.9 - uv.x * 0.42) + m;
    float r1 = ribbon(diagA, 3.1, t * 1.12, 0.24, 0.28);
    float r2 = ribbon(diagA, 4.3, -t * 0.88 + 1.4, 0.17, 0.76);

    vec2 diagB = vec2(uv.x * 0.9 - uv.y * 0.35, uv.y * 0.85 + uv.x * 0.35) - m * 0.8;
    float r3 = ribbon(diagB, 2.8, t * 0.92 + 2.2, 0.27, 0.86);
    float r4 = ribbon(diagB, 3.6, -t * 0.76 + 0.5, 0.21, 0.18);

    // Cursor-reactive iridescent refraction ripple
    float cursorDist = length((uv - cursorUv) * vec2(1.4, 1.0));
    float cursorAura = exp(-cursorDist * 4.2) * (0.65 + 0.35 * sin(cursorDist * 18.0 - t * 3.0));

    // Edge atmospheric blooms matching tokens.css
    float leftIndigo = exp(-length((uv - vec2(0.02, 0.48) - m * 0.5) * vec2(2.1, 1.4)) * 2.35);
    float topRightIndigo = exp(-length((uv - vec2(0.96, 0.82) + m * 0.5) * vec2(2.0, 1.5)) * 2.25);
    float bottomRightMagenta = exp(-length((uv - vec2(0.92, 0.18) - m * 0.4) * vec2(1.9, 2.1)) * 2.55);
    float bottomLeftWarm = exp(-length((uv - vec2(0.05, 0.18) + m * 0.4) * vec2(2.4, 2.5)) * 2.85);

    vec3 deepIndigo = vec3(0.110, 0.188, 0.478);   // #1c307a
    vec3 electricCyan = vec3(0.133, 0.827, 0.933); // #22d3ee
    vec3 subtleViolet = vec3(0.486, 0.361, 1.000); // #7c5cff
    vec3 vibrantMagenta = vec3(0.910, 0.263, 0.576); // #e84393
    vec3 coralGold = vec3(0.831, 0.686, 0.216);    // #d4af37

    vec3 glow = vec3(0.0);
    glow += deepIndigo * (r1 * 0.65 + leftIndigo * 0.74 + topRightIndigo * 0.68);
    glow += electricCyan * (r2 * 0.24 + leftIndigo * 0.18 + topRightIndigo * 0.20 + cursorAura * 0.22);
    glow += subtleViolet * (r3 * 0.36 + topRightIndigo * 0.24 + bottomRightMagenta * 0.26 + cursorAura * 0.18);
    glow += vibrantMagenta * (bottomRightMagenta * 0.40 + r4 * 0.16);
    glow += coralGold * (bottomLeftWarm * 0.24);

    float intensity = clamp(
      (r1 * 0.36 + r2 * 0.20 + r3 * 0.26 + r4 * 0.14 +
       leftIndigo * 0.45 + topRightIndigo * 0.42 +
       bottomRightMagenta * 0.38 + bottomLeftWarm * 0.24 +
       cursorAura * 0.22),
      0.0,
      0.82
    );

    float alpha = intensity * (0.40 + 0.60 * centerCalm) * bottomFade;
    gl_FragColor = vec4(glow * (0.58 + 0.42 * centerCalm) * bottomFade, alpha);
  }
`;

export function IridescentRibbonShaderPlane({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uReduced: { value: reducedMotion ? 1 : 0 },
    }),
    [reducedMotion]
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    matRef.current.uniforms.uReduced.value = reducedMotion ? 1 : 0;
    matRef.current.uniforms.uMouse.value.lerp(state.pointer, 0.05);
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
