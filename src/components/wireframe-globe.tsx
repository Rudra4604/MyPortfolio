"use client";

import { useEffect, useRef } from "react";

function WireframeGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number | null = null;
    let isVisible = true;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // Globe configurations
    let radius = Math.min(width, height) * 0.32;
    if (radius > 280) radius = 280;
    if (radius < 150) radius = 150;

    const center = { x: width / 2, y: height / 2 };
    
    // Angles for rotation
    let angleX = 0.25; // Slight tilt
    let angleY = 0;
    let targetAngleX = 0.25;
    let targetAngleY = 0;

    // Pulse nodes on the surface
    interface GlobeNode {
      lat: number;
      lon: number;
      size: number;
      pulse: number;
      speed: number;
    }

    const nodes: GlobeNode[] = [
      { lat: 0.2, lon: 0.5, size: 4, pulse: 0, speed: 0.04 },
      { lat: -0.4, lon: 1.2, size: 5, pulse: 2, speed: 0.03 },
      { lat: 0.6, lon: -0.8, size: 3, pulse: 1, speed: 0.05 },
      { lat: -0.1, lon: -1.5, size: 4.5, pulse: 3, speed: 0.02 },
      { lat: 0.8, lon: 2.1, size: 3.5, pulse: 0, speed: 0.06 },
      { lat: -0.6, lon: -2.8, size: 5, pulse: 1.5, speed: 0.035 },
    ];

    // Tracking mouse movements using viewport coordinates (avoids getBoundingClientRect reflows)
    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible || document.hidden) return;
      const dx = Math.max(-0.5, Math.min(0.5, e.clientX / (window.innerWidth || 1) - 0.5));
      const dy = Math.max(-0.5, Math.min(0.5, e.clientY / (window.innerHeight || 1) - 0.5));

      // Adjust target angles (subtle rotation/tilt)
      targetAngleY = dx * 0.8;
      targetAngleX = 0.25 + dy * 0.5;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Matrix calculations for 3D rotation
    const project = (lat: number, lon: number) => {
      // 3D Sphere coordinates
      const x3d = radius * Math.cos(lat) * Math.sin(lon);
      const y3d = radius * Math.sin(lat);
      const z3d = radius * Math.cos(lat) * Math.cos(lon);

      // Rotate around Y-axis (Y-rotation)
      const rAngleY = angleY;
      const xRotY = x3d * Math.cos(rAngleY) - z3d * Math.sin(rAngleY);
      const zRotY = x3d * Math.sin(rAngleY) + z3d * Math.cos(rAngleY);

      // Rotate around X-axis (X-rotation / tilt)
      const rAngleX = angleX;
      const yRotX = y3d * Math.cos(rAngleX) - zRotY * Math.sin(rAngleX);
      const zRotX = y3d * Math.sin(rAngleX) + zRotY * Math.cos(rAngleX);

      // Simple orthographic projection with visual scale for depth
      const perspectiveScale = 1 + zRotX * 0.0008; 
      
      return {
        x: center.x + xRotY * perspectiveScale,
        y: center.y + yRotX * perspectiveScale,
        z: zRotX, // Depth component
      };
    };

    const drawNode = (pos: { x: number; y: number; z: number }, node: GlobeNode, pulseFactor: number) => {
      const baseOpacity = pos.z > 0
        ? 0.3 + (pos.z / radius) * 0.5
        : 0.3 - (Math.abs(pos.z) / radius) * 0.3;

      if (baseOpacity <= 0.02) return;

      // Outer pulsing ring
      const ringRadius = node.size * (1.2 + Math.abs(pulseFactor) * 1.5);
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, ringRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(197, 168, 128, ${baseOpacity * 0.45})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inner glowing dot
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, node.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(197, 168, 128, ${baseOpacity})`;
      ctx.fill();

      // Tiny dot core
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, node.size * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
    };

    // Render loop
    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate current angles to target angles
      angleY += 0.0018 + (targetAngleY - angleY) * 0.05;
      angleX += (targetAngleX - angleX) * 0.05;

      const latitudeRings = 9;
      const longitudeRings = 12;
      const pointsPerRing = 26;

      // Project nodes once and draw back-hemisphere nodes first
      const projectedNodes = nodes.map((node) => {
        node.pulse = (node.pulse + node.speed) % (Math.PI * 2);
        return {
          node,
          pos: project(node.lat, node.lon),
          pulseFactor: Math.sin(node.pulse),
        };
      });

      for (let k = 0; k < projectedNodes.length; k++) {
        const item = projectedNodes[k];
        if (item.pos.z <= 0) drawNode(item.pos, item.node, item.pulseFactor);
      }

      // Batch wireframe segments into 2 paths (back vs front) to avoid per-segment strokes & allocations
      const drawWireframePass = (frontPass: boolean) => {
        ctx.beginPath();
        ctx.strokeStyle = frontPass ? "rgba(109, 95, 84, 0.22)" : "rgba(109, 95, 84, 0.08)";
        ctx.lineWidth = frontPass ? 0.75 : 0.45;

        // 1. Latitude Rings
        for (let i = 1; i < latitudeRings; i++) {
          const latAngle = (Math.PI * i) / latitudeRings - Math.PI / 2;
          for (let j = 0; j < pointsPerRing; j++) {
            const lon1 = (Math.PI * 2 * j) / pointsPerRing;
            const lon2 = (Math.PI * 2 * (j + 1)) / pointsPerRing;
            const p1 = project(latAngle, lon1);
            const p2 = project(latAngle, lon2);
            const isFront = p1.z + p2.z > 0;
            if (isFront === frontPass) {
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
            }
          }
        }

        // 2. Longitude Rings
        for (let i = 0; i < longitudeRings; i++) {
          const lonAngle = (Math.PI * 2 * i) / longitudeRings;
          for (let j = 0; j < pointsPerRing; j++) {
            const lat1 = (Math.PI * j) / pointsPerRing - Math.PI / 2;
            const lat2 = (Math.PI * (j + 1)) / pointsPerRing - Math.PI / 2;
            const p1 = project(lat1, lonAngle);
            const p2 = project(lat2, lonAngle);
            const isFront = p1.z + p2.z > 0;
            if (isFront === frontPass) {
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
            }
          }
        }

        ctx.stroke();
      };

      drawWireframePass(false);
      drawWireframePass(true);

      // Draw front-hemisphere nodes on top
      for (let k = 0; k < projectedNodes.length; k++) {
        const item = projectedNodes[k];
        if (item.pos.z > 0) drawNode(item.pos, item.node, item.pulseFactor);
      }
    };

    const animate = () => {
      if (!isVisible || document.hidden) {
        animationFrameId = null;
        return;
      }
      renderFrame();
      animationFrameId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderFrame();
        return;
      }
      if (animationFrameId === null && isVisible && !document.hidden) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      radius = Math.min(width, height) * 0.32;
      if (radius > 280) radius = 280;
      if (radius < 150) radius = 150;
      center.x = width / 2;
      center.y = height / 2;
      if (prefersReducedMotion) renderFrame();
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Run animation
    startLoop();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      stopLoop();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-45 z-0"
    />
  );
}

import React, { memo } from "react";
export default memo(WireframeGlobe);
