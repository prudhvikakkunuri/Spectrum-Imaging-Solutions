"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, useGLTF } from "@react-three/drei";

interface HeroScene3DProps {
  onReady?: () => void;
  onError?: () => void;
  reducedMotion?: boolean;
}

interface FloatSpec {
  name: string;
  ampY: number;
  speed: number;
  phase: number;
  rotAmpX: number;
  rotAmpZ: number;
}

const FLOAT_SPECS: FloatSpec[] = [
  { name: "box_group", ampY: 0.055, speed: 0.85, phase: 0.0, rotAmpX: 0.015, rotAmpZ: 0.012 },
  { name: "catalogue_group", ampY: 0.065, speed: 0.95, phase: 1.2, rotAmpX: 0.02, rotAmpZ: 0.018 },
  { name: "magazine_group", ampY: 0.05, speed: 0.78, phase: 2.3, rotAmpX: 0.014, rotAmpZ: 0.014 },
  { name: "brochure_group", ampY: 0.075, speed: 1.1, phase: 3.1, rotAmpX: 0.022, rotAmpZ: 0.02 },
  { name: "leaflet_cyan", ampY: 0.08, speed: 1.15, phase: 0.7, rotAmpX: 0.026, rotAmpZ: 0.024 },
  { name: "leaflet_green", ampY: 0.075, speed: 1.05, phase: 1.9, rotAmpX: 0.024, rotAmpZ: 0.022 },
  { name: "card_white", ampY: 0.085, speed: 1.25, phase: 4.1, rotAmpX: 0.03, rotAmpZ: 0.028 },
  { name: "card_black", ampY: 0.085, speed: 1.2, phase: 5.0, rotAmpX: 0.028, rotAmpZ: 0.026 },
];

function SpectrumClusterModel({
  onReady,
  reducedMotion,
}: {
  onReady?: () => void;
  reducedMotion: boolean;
}) {
  const { scene } = useGLTF("/assets/hero/spectrum-hero-scene.glb");
  const rigRef = useRef<THREE.Group>(null);
  const baseOffsetsRef = useRef<
    Record<string, { baseY: number; baseRotX: number; baseRotZ: number }>
  >({});

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    const flippedGeometries = new Map<THREE.BufferGeometry, THREE.BufferGeometry>();

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (mesh.geometry) {
          let flipped = flippedGeometries.get(mesh.geometry);
          if (!flipped) {
            flipped = mesh.geometry.clone();
            const uv = flipped.attributes.uv;
            if (uv) {
              for (let i = 0; i < uv.count; i++) {
                uv.setY(i, 1 - uv.getY(i));
              }
              uv.needsUpdate = true;
            }
            flippedGeometries.set(mesh.geometry, flipped);
          }
          mesh.geometry = flipped;
        }
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useFrame((state) => {
    if (reducedMotion || !rigRef.current) return;

    const t = state.clock.getElapsedTime();

    // Gentle independent floating & micro-rotation for each printed product
    for (const spec of FLOAT_SPECS) {
      const target = rigRef.current.getObjectByName(spec.name);
      if (!target) continue;

      if (!baseOffsetsRef.current[spec.name]) {
        baseOffsetsRef.current[spec.name] = {
          baseY: target.position.y,
          baseRotX: target.rotation.x,
          baseRotZ: target.rotation.z,
        };
      }

      const base = baseOffsetsRef.current[spec.name];
      target.position.setY(base.baseY + Math.sin(t * spec.speed + spec.phase) * spec.ampY);
      target.rotation.set(
        base.baseRotX + Math.sin(t * spec.speed * 0.8 + spec.phase) * spec.rotAmpX,
        target.rotation.y,
        base.baseRotZ + Math.cos(t * spec.speed * 0.7 + spec.phase) * spec.rotAmpZ
      );
    }

    // Subtle clamped pointer parallax for desktop depth
    const targetRotY = THREE.MathUtils.clamp(state.pointer.x * 0.22, -0.25, 0.25);
    const targetRotX = THREE.MathUtils.clamp(-state.pointer.y * 0.14, -0.18, 0.18);
    rigRef.current.rotation.set(
      THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, 0.045),
      THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, 0.045),
      rigRef.current.rotation.z
    );
  });

  return (
    <group ref={rigRef} position={[0, -0.14, 0]} scale={0.82}>
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload("/assets/hero/spectrum-hero-scene.glb");

export default function HeroScene3D({
  onReady,
  onError,
  reducedMotion = false,
}: HeroScene3DProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0.1, 1.25, 6.2], fov: 36, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onError?.();
        });
      }}
      className="h-full w-full touch-pan-y"
    >
      <color attach="background" args={["#ffffff"]} />

      {/* Museum-grade soft studio lighting */}
      <ambientLight intensity={0.75} color="#fffcf7" />
      <directionalLight
        position={[4.5, 7, 5.5]}
        intensity={1.65}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        color="#ffffff"
      />
      <directionalLight position={[-5, 3, -3]} intensity={0.55} color="#f4f2ed" />
      <directionalLight position={[0, -2, 4]} intensity={0.3} color="#ffffff" />

      {/* Self-contained procedural softbox environment (no external HDRI CDN dependency) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[0, 5, 2]}
          scale={[8, 4, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[-5, 2, 3]}
          scale={[4, 5, 1]}
          rotation={[0, Math.PI / 3, 0]}
          color="#f7f5f0"
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          position={[5, 2, 2]}
          scale={[4, 5, 1]}
          rotation={[0, -Math.PI / 3, 0]}
          color="#ffffff"
        />
      </Environment>

      <React.Suspense fallback={null}>
        <SpectrumClusterModel onReady={onReady} reducedMotion={reducedMotion} />
      </React.Suspense>

      <ContactShadows
        position={[0, -1.75, 0]}
        opacity={0.3}
        scale={9}
        blur={2.6}
        far={4.2}
        color="#171717"
      />
    </Canvas>
  );
}
