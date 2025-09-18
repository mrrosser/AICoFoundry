"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { MarchingCubes } from 'three/examples/jsm/objects/MarchingCubes.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import styles from './hyperspeed-hero.module.css';
import { ChatSection } from './chat-section';
import { cn } from '@/lib/utils';

export function HyperspeedHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(renderer)).texture;

    const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.set(0, 0.2, 7);

    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const rim = new THREE.DirectionalLight(0xffffff, 0.9);
    rim.position.set(-2, 3, 5);
    scene.add(rim);

    const bubbleMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.05,
      roughness: 0.02,
      transmission: 1.0,
      thickness: 0.35,
      ior: 1.33,
      iridescence: 1.0,
      iridescenceIOR: 1.3,
      iridescenceThicknessRange: [120, 420],
      transparent: true
    });

    const resolution = 42;
    const bubbles = new MarchingCubes(resolution, bubbleMaterial, true, true);
    bubbles.position.set(0, 0, 0);
    bubbles.scale.set(4, 4, 4);
    bubbles.isolation = 70;
    scene.add(bubbles);

    const bubbleNeons = new THREE.Group();
    scene.add(bubbleNeons);
    for (let i = 0; i < 4; i++) {
      const pl = new THREE.PointLight(0xffffff, 2.6, 8, 2);
      pl.position.set(Math.sin(i) * 1.2, Math.cos(i * 1.2) * 0.8, (i % 2 ? 1 : -1) * 0.9);
      bubbleNeons.add(pl);
    }

    function metallic() {
      return new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.04 });
    }

    function makeConveyor(length = 1.8, width = 0.18, height = 0.06) {
      const grp = new THREE.Group();
      const beltGeo = new THREE.BoxGeometry(length, height, width);
      const belt = new THREE.Mesh(beltGeo, metallic());
      belt.position.y = 0;
      grp.add(belt);

      const cylGeo = new THREE.CylinderGeometry(width * 0.5, width * 0.5, 0.08, 24);
      for (let i = 0; i < 6; i++) {
        const r = new THREE.Mesh(cylGeo, metallic());
        r.rotation.z = Math.PI / 2;
        r.position.set(-length / 2 + (i * (length / 5)), -0.01, 0);
        grp.add(r);
      }

      const partGeo = new THREE.BoxGeometry(0.08, 0.06, 0.08);
      const parts: THREE.Mesh[] = [];
      for (let i = 0; i < 8; i++) {
        const p = new THREE.Mesh(partGeo, metallic());
        (p.userData as any).offset = i / 8;
        grp.add(p);
        parts.push(p);
      }
      (grp.userData as any).parts = parts;
      (grp.userData as any).length = length;
      return grp;
    }

    function makeArm() {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.08, 24), metallic());
      base.position.y = 0.04;
      g.add(base);

      const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 20), metallic());
      seg1.position.y = 0.25; seg1.rotation.z = Math.PI / 8;
      g.add(seg1);

      const joint = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), metallic());
      joint.position.set(0.2, 0.41, 0);
      g.add(joint);

      const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.32, 20), metallic());
      seg2.position.set(0.36, 0.55, 0); seg2.rotation.z = -Math.PI / 6;
      g.add(seg2);

      const tool = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.09, 24), metallic());
      tool.position.set(0.5, 0.67, 0);
      tool.rotation.z = Math.PI / 2;
      g.add(tool);

      g.userData = { seg1, seg2, tool };
      return g;
    }

    function makeAssemblyRig() {
      const rig = new THREE.Group();
      const belt = makeConveyor();
      rig.add(belt);

      const armL = makeArm(); armL.position.set(-0.6, 0.02, 0.18); rig.add(armL);
      const armR = makeArm(); armR.position.set(0.5, 0.02, -0.18); rig.add(armR);

      const extruder = new THREE.Mesh(new THREE.TorusKnotGeometry(0.09, 0.02, 64, 8), metallic());
      extruder.position.set(0, 0.18, 0.28);
      rig.add(extruder);

      rig.scale.set(0.9, 0.9, 0.9);
      rig.userData = { belt, armL, armR };
      return rig;
    }

    const rigs = new THREE.Group();
    scene.add(rigs);
    const rigPositions = [
      new THREE.Vector3(-1.1, 0.9, 0.0),
      new THREE.Vector3(1.1, 0.9, 0.0),
      new THREE.Vector3(-1.1, -0.9, 0.0),
      new THREE.Vector3(1.1, -0.9, 0.0)
    ];
    rigPositions.forEach(p => {
      const r = makeAssemblyRig();
      r.position.copy(p);
      rigs.add(r);
    });

    const onResize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize, { passive: true });
    onResize();

    const clock = new THREE.Clock();
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    function updateBubbles(t: number) {
      const subtract = 12;
      const strength = 0.8;
      bubbles.reset();

      const centers = [
        new THREE.Vector3(
          0.5 + 0.25 * Math.sin(t * 0.7), 
          0.6 + 0.22 * Math.cos(t * 0.9), 
          0.5 + 0.15 * Math.sin(t * 0.5)
        ),
        new THREE.Vector3(
          0.3 + 0.25 * Math.cos(t * 0.6), 
          0.3 + 0.22 * Math.sin(t * 0.8), 
          0.6 + 0.15 * Math.cos(t * 0.4)
        ),
        new THREE.Vector3(
          0.7 + 0.24 * Math.sin(t * 0.75), 
          0.3 + 0.21 * Math.cos(t * 0.65), 
          0.4 + 0.15 * Math.sin(t * 0.55)
        ),
        new THREE.Vector3(
          0.5 + 0.22 * Math.cos(t * 0.5), 
          0.4 + 0.20 * Math.sin(t * 0.7), 
          0.3 + 0.18 * Math.cos(t * 0.45)
        ),
      ];
      centers.forEach(c => bubbles.addBall(c, strength, subtract));
    }

    function animateRigs(t: number) {
      rigs.children.forEach((rig, i) => {
        const phase = t + i * 0.8;
        const { belt, armL, armR } = rig.userData;
        
        belt.userData.parts.forEach((p: THREE.Mesh) => {
          const L = belt.userData.length;
          const u = (phase * 0.15 + (p.userData as any).offset) % 1;
          p.position.set(-L / 2 + u * L, 0.08, (i % 2 ? 0.05 : -0.05));
          p.rotation.y = phase * 0.8 + (p.userData as any).offset * 6.28;
          const s = 0.8 + 0.2 * Math.sin(phase * 2 + (p.userData as any).offset * 10);
          p.scale.setScalar(s);
        });

        armL.userData.seg1.rotation.z = Math.sin(phase * 1.2) * 0.35;
        armL.userData.seg2.rotation.z = -Math.cos(phase * 1.1) * 0.3;
        armL.userData.tool.rotation.y = phase * 2.0;

        armR.userData.seg1.rotation.z = -Math.cos(phase * 1.1) * 0.35;
        armR.userData.seg2.rotation.z = Math.sin(phase * 1.2) * 0.3;
        armR.userData.tool.rotation.y = -phase * 2.0;
      });

      bubbleNeons.children.forEach((light, idx) => {
        const hue = ((t * 8 + idx * 90) % 360) / 360;
        const col = new THREE.Color().setHSL(hue, 0.9, 0.55);
        (light as THREE.PointLight).color.copy(col);
      });
    }

    function animateCamera(t: number) {
      const serpX = Math.sin(t * 0.3) * 1.2;
      const serpY = Math.sin(t * 0.17) * 0.6;
      const dz = 7 + Math.sin(t * 0.12) * 0.35;
      camera.position.set(serpX, serpY, dz);
      camera.lookAt(0, 0, 0);

      camera.fov = 50 + Math.sin(t * 0.2) * 2.0;
      camera.updateProjectionMatrix();
    }
    
    let animationFrameId: number;
    function tick() {
      const t = clock.getElapsedTime() * (reduced ? 0.25 : 1.0);

      updateBubbles(t);
      animateRigs(t);
      animateCamera(t);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
    };
  }, []);

  return (
    <section id="hyperspeed-hero" className={styles.hero}>
      <div className={styles.gradientBg} aria-hidden="true"></div>
      <canvas ref={canvasRef} id="bubbles-canvas" aria-hidden="true"></canvas>
      <div className={cn(styles.heroContent, "flex flex-col h-full")}>
        <ChatSection />
      </div>
    </section>
  );
}
