"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Soft 3D petals, flowers and leaves drifting slowly behind content.
 * Pure Three.js, transparent background, pauses off-screen, static under reduced motion.
 */
export function FlowerField({ density = 1, className }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: the CSS gradient behind stays
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 16);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xf3d6e4, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(-4, 6, 8);
    scene.add(key);

    // Petal: a teardrop shape, slightly cupped by bending vertices.
    const petalShape = new THREE.Shape();
    petalShape.moveTo(0, 0);
    petalShape.bezierCurveTo(0.55, 0.35, 0.62, 1.15, 0, 1.6);
    petalShape.bezierCurveTo(-0.62, 1.15, -0.55, 0.35, 0, 0);
    const petalGeo = new THREE.ShapeGeometry(petalShape, 18);
    const pos = petalGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, x * x * 0.55 + Math.sin((y / 1.6) * Math.PI) * 0.12);
    }
    petalGeo.computeVertexNormals();

    // Leaf: longer, pointed, with a crease along the midrib.
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.bezierCurveTo(0.7, 0.5, 0.6, 1.9, 0, 2.6);
    leafShape.bezierCurveTo(-0.6, 1.9, -0.7, 0.5, 0, 0);
    const leafGeo = new THREE.ShapeGeometry(leafShape, 20);
    const lpos = leafGeo.attributes.position;
    for (let i = 0; i < lpos.count; i++) {
      const x = lpos.getX(i), y = lpos.getY(i);
      lpos.setZ(i, Math.abs(x) * 0.45 + Math.sin((y / 2.6) * Math.PI) * 0.25);
    }
    leafGeo.computeVertexNormals();

    const petalColors = [0xf7a8c9, 0xfbc8dc, 0xe75a9c, 0xfde2ee, 0xf48fba];
    const petalMats = petalColors.map(
      (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.55, sheen: 1, sheenColor: new THREE.Color(0xffffff), side: THREE.DoubleSide, transparent: true, opacity: 0.92 }),
    );
    const leafMats = [0x9cc5a6, 0x7fae8d, 0xc2dcc8].map(
      (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }),
    );
    const centerMat = new THREE.MeshStandardMaterial({ color: 0xf6d27a, roughness: 0.8 });
    const centerGeo = new THREE.SphereGeometry(0.28, 16, 12);

    type Item = { obj: THREE.Object3D; base: THREE.Vector3; spin: THREE.Vector3; phase: number; speed: number };
    const items: Item[] = [];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function makeFlower(petals: number, mat: THREE.Material) {
      const g = new THREE.Group();
      for (let i = 0; i < petals; i++) {
        const p = new THREE.Mesh(petalGeo, mat);
        p.rotation.z = (i / petals) * Math.PI * 2;
        p.rotation.x = -0.35;
        g.add(p);
      }
      g.add(new THREE.Mesh(centerGeo, centerMat));
      return g;
    }

    const small = window.innerWidth < 700;
    const flowers = Math.round((small ? 5 : 9) * density);
    const leaves = Math.round((small ? 5 : 9) * density);
    const loose = Math.round((small ? 6 : 12) * density);

    const place = (obj: THREE.Object3D, scale: number) => {
      // keep the middle band lighter so text stays readable
      let x = rand(-13, 13);
      if (Math.abs(x) < 4) x += Math.sign(x || 1) * 5;
      const base = new THREE.Vector3(x, rand(-7, 7), rand(-6, 2));
      obj.position.copy(base);
      obj.scale.setScalar(scale);
      obj.rotation.set(rand(0, Math.PI), rand(0, Math.PI), rand(0, Math.PI));
      scene.add(obj);
      items.push({ obj, base, spin: new THREE.Vector3(rand(-0.25, 0.25), rand(-0.3, 0.3), rand(-0.2, 0.2)), phase: rand(0, 10), speed: rand(0.25, 0.6) });
    };

    for (let i = 0; i < flowers; i++) place(makeFlower(5 + (i % 2), petalMats[i % petalMats.length]), rand(0.55, 1.05));
    for (let i = 0; i < leaves; i++) place(new THREE.Mesh(leafGeo, leafMats[i % leafMats.length]), rand(0.45, 0.85));
    for (let i = 0; i < loose; i++) place(new THREE.Mesh(petalGeo, petalMats[i % petalMats.length]), rand(0.35, 0.6));

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 700 ? 22 : 16;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const clock = new THREE.Clock();
    let raf = 0;
    const frame = () => {
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.03;
      pointer.y += (pointer.ty - pointer.y) * 0.03;
      for (const it of items) {
        it.obj.position.x = it.base.x + Math.sin(t * it.speed * 0.6 + it.phase) * 0.6;
        it.obj.position.y = it.base.y + Math.sin(t * it.speed + it.phase) * 0.45;
        it.obj.rotation.x += it.spin.x * 0.01;
        it.obj.rotation.y += it.spin.y * 0.01;
        it.obj.rotation.z += it.spin.z * 0.01;
      }
      scene.rotation.y = pointer.x * 0.08;
      scene.rotation.x = pointer.y * 0.05;
      renderer.render(scene, camera);
    };
    const loop = () => {
      raf = requestAnimationFrame(loop);
      frame();
    };

    let visibilityObserver: IntersectionObserver | undefined;
    if (reduced) {
      frame();
    } else {
      visibilityObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !raf) {
          clock.start();
          loop();
        } else if (!entry.isIntersecting && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      });
      visibilityObserver.observe(canvas);
    }

    return () => {
      cancelAnimationFrame(raf);
      visibilityObserver?.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      petalGeo.dispose();
      leafGeo.dispose();
      centerGeo.dispose();
      [...petalMats, ...leafMats, centerMat].forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={className ?? "pointer-events-none absolute inset-0 h-full w-full"} />;
}
