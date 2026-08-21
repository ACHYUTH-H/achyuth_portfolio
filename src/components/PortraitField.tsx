"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/motion";

const PORTRAIT_SRC = "/portrait.png";
const DENSITY = 150;
const MOTION_INTENSITY = 1;

type Sampled = { pos: number[]; lum: number[] };

/**
 * Converts the portrait photo into a head-and-shoulders dot field: an
 * elliptical bust crop, a histogram stretch so the face isn't crushed
 * into shadow, and per-dot luminance driving both brightness and a
 * small Z relief so rotation reads as depth rather than a flat plane.
 */
async function samplePortrait(src: string, res: number): Promise<Sampled | null> {
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.crossOrigin = "anonymous";
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = src;
    });
    const w = Math.max(24, Math.round(res));
    const h = Math.max(24, Math.round(w * (img.naturalHeight / img.naturalWidth)));
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h).data;
    const pos: number[] = [];
    const lum: number[] = [];
    const ar = w / h;
    const relief = 0.32;

    const L = new Float32Array(w * h);
    const hist: number[] = [];
    for (let i = 0, n = w * h; i < n; i++) {
      const i4 = i * 4;
      const v = (d[i4] * 0.2126 + d[i4 + 1] * 0.7152 + d[i4 + 2] * 0.0722) / 255;
      L[i] = v;
      hist.push(v);
    }
    hist.sort((a, b) => a - b);
    const lo = hist[Math.floor(hist.length * 0.04)];
    const hi = hist[Math.floor(hist.length * 0.985)];
    const span = Math.max(0.08, hi - lo);

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        const i4 = i * 4;
        if (d[i4 + 3] / 255 < 0.3) continue;
        const u = (x / (w - 1) - 0.5) / 0.42;
        const v = (y / (h - 1) - 0.33) / 0.4;
        const r = Math.sqrt(u * u + v * v);
        if (r > 1) continue;
        const edge = Math.min(1, (1 - r) / 0.26);
        if (Math.random() > 0.35 + 0.65 * edge) continue;
        const l = Math.pow(Math.min(1, Math.max(0, (L[i] - lo) / span)), 0.62);
        const jx = (Math.random() - 0.5) * 0.6;
        const jy = (Math.random() - 0.5) * 0.6;
        const nx = ((x + jx) / (w - 1) - 0.5) * 2 * ar * 1.05;
        const ny = -((y + jy) / (h - 1) - 0.33) * 2 * 0.96;
        pos.push(nx, ny, (l - 0.5) * relief);
        lum.push(Math.max(0.06, l * (0.35 + 0.65 * edge)));
      }
    }
    return pos.length > 400 ? { pos, lum } : null;
  } catch (e) {
    console.warn("portrait sampling failed", e);
    return null;
  }
}

function buildFallbackField(density: number) {
  const pos: number[] = [];
  const rnd: number[] = [];
  const cols = Math.max(30, Math.round(density * 0.42));
  const rows = Math.round(cols * 1.32);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const u = x / (cols - 1) - 0.5;
      const v = y / (rows - 1) - 0.5;
      const rr = Math.sqrt((u / 0.5) * (u / 0.5) + (v / 0.5) * (v / 0.5));
      if (rr > 1) continue;
      pos.push(u * 1.2, -v * 1.5, 0);
      rnd.push(0.18 + 0.3 * (1 - rr));
    }
  }
  return { pos, rnd };
}

const VERTEX_SHADER = `
  attribute float aRand;
  uniform float uTime; uniform vec2 uMouse; uniform float uDpr; uniform float uFlat; uniform float uSize;
  varying float vA;
  void main(){
    float wob = 0.012 * sin(uTime * 0.7 + aRand * 6.2831);
    vec3 p = mix(position * (1.0 + wob), position + vec3(0.0, 0.0, wob * 1.6), uFlat);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * mv;
    vec2 ndc = clip.xy / clip.w;
    float d = distance(ndc, uMouse);
    float glow = smoothstep(0.42, 0.0, d);
    vec3 n = normalize(mat3(modelViewMatrix) * position);
    float face = smoothstep(-0.15, 0.85, n.z);
    float sphereA = (0.10 + 0.42 * face) + glow * 0.75 * face;
    float portraitA = 0.06 + 0.94 * aRand + glow * 0.5;
    vA = mix(sphereA, portraitA, uFlat);
    float sphereSize = (1.0 + aRand * 1.1) * (150.0 / -mv.z);
    float portraitSize = uSize * (0.55 + aRand * 0.85 + glow * 0.8);
    gl_PointSize = mix(sphereSize, portraitSize, uFlat) * uDpr;
    gl_Position = clip;
  }
`;

const FRAGMENT_SHADER = `
  varying float vA;
  void main(){
    vec2 c = gl_PointCoord - 0.5;
    float m = smoothstep(0.5, 0.18, length(c));
    if (m <= 0.001) discard;
    gl_FragColor = vec4(0.910, 0.894, 0.863, vA * m);
  }
`;

/**
 * Cursor-reactive, scroll-rotated WebGL dot-field portrait for the hero.
 * Falls back to a procedural dotted sphere if the photo fails to sample.
 */
export default function PortraitField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ nx: 0, ny: 0, hover: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;
    let cleanupExtra: (() => void) | null = null;

    const onMove = (e: PointerEvent) => {
      const p = pointerRef.current;
      p.nx = (e.clientX / window.innerWidth) * 2 - 1;
      p.ny = -((e.clientY / window.innerHeight) * 2 - 1);
      const r = canvas.getBoundingClientRect();
      const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      p.hover = inside && (window.innerWidth < 820 ? true : e.clientX > r.left + r.width * 0.46);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    (async () => {
      const reduced = prefersReducedMotion();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(dpr);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.set(0, 0, 3.15);

      const pos: number[] = [];
      const rnd: number[] = [];
      let isPortrait = 0;
      const sampled = await samplePortrait(PORTRAIT_SRC, Math.max(80, Math.round(DENSITY)));
      if (disposed) return;
      if (sampled) {
        isPortrait = 1;
        pos.push(...sampled.pos);
        rnd.push(...sampled.lum);
      } else {
        const fallback = buildFallbackField(DENSITY);
        pos.push(...fallback.pos);
        rnd.push(...fallback.rnd);
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute("aRand", new THREE.Float32BufferAttribute(rnd, 1));

      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uDpr: { value: dpr },
          uFlat: { value: isPortrait },
          uSize: { value: 1.5 },
        },
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
      });

      const points = new THREE.Points(geo, mat);
      points.rotation.z = -0.24;
      scene.add(points);

      let baseX = 0;
      let baseY = 0;
      let baseScale = 1;
      const resize = () => {
        if (!renderer) return;
        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const narrow = w < 820;
        baseX = narrow ? 0 : isPortrait ? 0.74 : 0.72;
        baseY = narrow ? -0.26 : isPortrait ? 0.14 : -0.12;
        baseScale = narrow ? 0.8 : isPortrait ? 0.9 : 1.3;
        mat.uniforms.uSize.value = Math.max(1.05, Math.min(2.1, h / 480));
        points.position.set(baseX, baseY, 0);
        points.scale.setScalar(baseScale);
        camera.updateProjectionMatrix();
        if (reduced) renderer.render(scene, camera);
      };
      resize();
      window.addEventListener("resize", resize);

      if (reduced) {
        mat.uniforms.uTime.value = 0;
        points.rotation.set(isPortrait ? 0.02 : -0.06, isPortrait ? 0 : 0.6, isPortrait ? -0.02 : -0.24);
        renderer.render(scene, camera);
        cleanupExtra = () => window.removeEventListener("resize", resize);
        return;
      }

      const clock = new THREE.Clock();
      let visible = true;
      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
        },
        { threshold: 0 }
      );
      io.observe(canvas);

      let scrollEased: number | null = null;
      let hoverEased = 0;

      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible || !renderer) return;
        const t = clock.getElapsedTime();
        mat.uniforms.uTime.value = t;
        const m = mat.uniforms.uMouse.value;
        const p = pointerRef.current;
        m.x += (p.nx - m.x) * 0.06;
        m.y += (p.ny - m.y) * 0.06;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const sp = Math.min(1, Math.max(0, window.scrollY / max));
        scrollEased = scrollEased == null ? sp : scrollEased + (sp - scrollEased) * 0.07;
        const hov = p.hover ? 1 : 0;
        hoverEased += (hov - hoverEased) * 0.08;
        if (isPortrait) {
          points.rotation.y = scrollEased * Math.PI * 1.6 * MOTION_INTENSITY + p.nx * 0.3 * hoverEased;
          points.rotation.x = Math.sin(t * 0.25) * 0.04 + p.ny * -0.22 * hoverEased;
          points.rotation.z = -0.02 + scrollEased * 0.12;
          points.position.x = baseX + p.nx * 0.16 * hoverEased;
          points.position.y = baseY + p.ny * 0.14 * hoverEased;
          points.scale.setScalar(baseScale * (1 + hoverEased * 0.045));
        } else {
          points.rotation.y = t * 0.055 + p.nx * 0.22 + scrollEased * Math.PI * 1.2;
          points.rotation.x = -0.06 + p.ny * 0.16;
        }
        renderer.render(scene, camera);
      };
      loop();

      cleanupExtra = () => {
        window.removeEventListener("resize", resize);
        io.disconnect();
        cancelAnimationFrame(raf);
      };
    })();

    return () => {
      disposed = true;
      window.removeEventListener("pointermove", onMove);
      if (cleanupExtra) cleanupExtra();
      if (renderer) renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", zIndex: 0 }}
    />
  );
}
