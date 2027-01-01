"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { BUSINESS_INFO } from "@/data/business";
import { buildSpectrumScene } from "@/components/hero/spectrumScene";

interface HeroScene3DProps {
  onReady?: () => void;
  onError?: () => void;
  reducedMotion?: boolean;
}

const REST = { az: -0.12, el: 0.3, zoom: 1 };

export default function HeroScene3D({ onReady, onError, reducedMotion = false }: HeroScene3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onReady, onError });

  useEffect(() => {
    callbacks.current = { onReady, onError };
  });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      callbacks.current.onError?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.NeutralToneMapping;
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(30, 4 / 3, 0.1, 100);
    const target = new THREE.Vector3(-0.1, 1.6, 0);
    const view = { ...REST };
    let pointer: { x: number; y: number } | null = null;
    let visible = true;
    let built = false;
    let disposed = false;
    let frame = 0;

    const draw = () => {
      const d = 13.4 * view.zoom * Math.max(1, 1.3 / camera.aspect);
      camera.position.set(
        target.x + d * Math.sin(view.az) * Math.cos(view.el),
        target.y + d * Math.sin(view.el),
        target.z + d * Math.cos(view.az) * Math.cos(view.el)
      );
      camera.lookAt(target);
      renderer.render(scene, camera);
    };

    // Ease towards the cursor while hovering; drift gently otherwise.
    const tick = (time: number) => {
      frame = 0;
      if (!built || !visible) return;
      const goal = pointer
        ? { az: REST.az - pointer.x * 0.38, el: REST.el + pointer.y * 0.16, zoom: 0.93 }
        : { ...REST, az: REST.az + (reducedMotion ? 0 : Math.sin(time / 2600) * 0.16) };
      view.az += (goal.az - view.az) * 0.08;
      view.el += (goal.el - view.el) * 0.08;
      view.zoom += (goal.zoom - view.zoom) * 0.08;
      draw();
      const settled =
        Math.abs(goal.az - view.az) + Math.abs(goal.el - view.el) + Math.abs(goal.zoom - view.zoom) <
        0.001;
      if (!settled || (!pointer && !reducedMotion)) wake();
    };
    const wake = () => {
      if (!frame && !disposed) frame = requestAnimationFrame(tick);
    };

    const move = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      const clamp = (n: number) => Math.max(-1, Math.min(1, n));
      pointer = {
        x: clamp(((event.clientX - box.left) / box.width) * 2 - 1),
        y: clamp(((event.clientY - box.top) / box.height) * 2 - 1),
      };
      wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);

    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (built) draw();
    });
    resize.observe(host);

    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    onScreen.observe(host);

    const lost = (event: Event) => {
      event.preventDefault();
      callbacks.current.onError?.();
    };
    canvas.addEventListener("webglcontextlost", lost);

    const family =
      getComputedStyle(document.documentElement).getPropertyValue("--font-jakarta").trim() ||
      "system-ui, sans-serif";

    // Lettering is painted into textures, so the font has to be loaded first.
    document.fonts
      .load(`800 40px ${family}`)
      .catch(() => [])
      .then(() => {
        if (disposed) return;
        buildSpectrumScene(scene, {
          family,
          concept: BUSINESS_INFO.concept,
          phone: BUSINESS_INFO.contact.phone,
        });
        built = true;
        draw();
        callbacks.current.onReady?.();
        wake();
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("webglcontextlost", lost);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const material = object.material as THREE.MeshStandardMaterial;
        material.map?.dispose();
        material.dispose();
      });
      env.dispose();
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [reducedMotion]);

  return <div ref={hostRef} className="h-full w-full touch-pan-y" />;
}
