"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { SECTION_TRANSITION_EVENT } from "@/lib/motionOrchestrator";

export function NeuralFieldCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 16;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Particle field (subtle metallic gold & champagne neural nodes)
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorGold = new THREE.Color("#D4AF37");
    const colorChampagne = new THREE.Color("#E8D5A3");

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const mixed = colorGold.clone().lerp(colorChampagne, Math.random());
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Subtle geometric neural wireframe icosahedron in upper right depth
    const icoGeo = new THREE.IcosahedronGeometry(3.4, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });
    const icosahedron = new THREE.Mesh(icoGeo, icoMat);
    icosahedron.position.set(5.5, 0.4, -4);
    scene.add(icosahedron);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const motionEnergy = { scrollVelocity: 0, lastScrollY: window.scrollY, burst: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 1.4;
      mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 1.1;
    };

    const handleScroll = () => {
      const nextY = window.scrollY;
      const delta = Math.abs(nextY - motionEnergy.lastScrollY);
      motionEnergy.lastScrollY = nextY;
      motionEnergy.scrollVelocity = Math.min(2.8, motionEnergy.scrollVelocity + delta * 0.015);
    };

    const handleSectionBurst = () => {
      motionEnergy.burst = 1.65;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener(SECTION_TRANSITION_EVENT, handleSectionBurst);
    window.addEventListener("resize", handleResize);

    let animationFrameId = 0;
    const startTime = performance.now();
    let lastTime = startTime;
    let spinAccum = 0;

    const renderLoop = (now = performance.now()) => {
      const delta = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      if (!prefersReducedMotion) {
        motionEnergy.scrollVelocity *= 0.92;
        motionEnergy.burst *= 0.93;
        const boost = motionEnergy.scrollVelocity + motionEnergy.burst;

        spinAccum += delta * (1 + boost * 3.8);

        mouse.x += (mouse.targetX - mouse.x) * 0.04;
        mouse.y += (mouse.targetY - mouse.y) * 0.04;

        particles.rotation.y = spinAccum * 0.032 + mouse.x * 0.16;
        particles.rotation.x = Math.sin(elapsed * 0.025) * 0.1 + mouse.y * 0.12;
        particleMat.opacity = Math.min(0.88, 0.42 + boost * 0.22);

        const icoScale = 1 + motionEnergy.burst * 0.22 + motionEnergy.scrollVelocity * 0.05;
        icosahedron.scale.setScalar(icoScale);
        icosahedron.rotation.y = spinAccum * 0.11 + mouse.x * 0.24;
        icosahedron.rotation.x = spinAccum * 0.065 + mouse.y * 0.18;
        icoMat.opacity = Math.min(0.24, 0.06 + boost * 0.07);
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener(SECTION_TRANSITION_EVENT, handleSectionBurst);
      window.removeEventListener("resize", handleResize);
      particleGeo.dispose();
      particleMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
