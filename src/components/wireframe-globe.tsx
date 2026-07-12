"use client";

import { useEffect, useRef } from "react";

function WireframeGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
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

    // Tracking mouse movements for interactive tilt
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate normalized offset from center (-0.5 to 0.5)
      const dx = (x - width / 2) / width;
      const dy = (y - height / 2) / height;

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

    // Render loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate current angles to target angles
      angleY += 0.0018 + (targetAngleY - angleY) * 0.05;
      angleX += (targetAngleX - angleX) * 0.05;

      const latitudeRings = 9;
      const longitudeRings = 12;
      const pointsPerRing = 50;

      // List of elements to draw (lines and points), sorted by Z-index for 3D depth rendering
      interface DrawItem {
        z: number;
        draw: () => void;
      }
      const drawItems: DrawItem[] = [];

      // 1. Generate Latitude Lines
      for (let i = 1; i < latitudeRings; i++) {
        const latAngle = (Math.PI * i) / latitudeRings - Math.PI / 2;
        
        // Push segments of the ring as individual drawable items
        for (let j = 0; j < pointsPerRing; j++) {
          const lon1 = (Math.PI * 2 * j) / pointsPerRing;
          const lon2 = (Math.PI * 2 * (j + 1)) / pointsPerRing;

          const p1 = project(latAngle, lon1);
          const p2 = project(latAngle, lon2);
          const avgZ = (p1.z + p2.z) / 2;

          drawItems.push({
            z: avgZ,
            draw: () => {
              // Depth-based opacity: front is darker/more visible, back is faint
              const opacity = p1.z > 0
                ? 0.15 + (p1.z / radius) * 0.12
                : 0.15 - (Math.abs(p1.z) / radius) * 0.11;

              if (opacity <= 0.01) return;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(109, 95, 84, ${opacity})`;
              ctx.lineWidth = p1.z > 0 ? 0.75 : 0.45;
              ctx.stroke();
            }
          });
        }
      }

      // 2. Generate Longitude Lines
      for (let i = 0; i < longitudeRings; i++) {
        const lonAngle = (Math.PI * 2 * i) / longitudeRings;

        for (let j = 0; j < pointsPerRing; j++) {
          const lat1 = (Math.PI * j) / pointsPerRing - Math.PI / 2;
          const lat2 = (Math.PI * (j + 1)) / pointsPerRing - Math.PI / 2;

          const p1 = project(lat1, lonAngle);
          const p2 = project(lat2, lonAngle);
          const avgZ = (p1.z + p2.z) / 2;

          drawItems.push({
            z: avgZ,
            draw: () => {
              const opacity = p1.z > 0
                ? 0.14 + (p1.z / radius) * 0.12
                : 0.14 - (Math.abs(p1.z) / radius) * 0.11;

              if (opacity <= 0.01) return;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(109, 95, 84, ${opacity})`;
              ctx.lineWidth = p1.z > 0 ? 0.75 : 0.45;
              ctx.stroke();
            }
          });
        }
      }

      // 3. Generate Pulsing Target Nodes
      nodes.forEach((node) => {
        const pos = project(node.lat, node.lon);
        node.pulse = (node.pulse + node.speed) % (Math.PI * 2);
        const pulseFactor = Math.sin(node.pulse);

        drawItems.push({
          z: pos.z,
          draw: () => {
            // Render only front nodes or fade them if they are behind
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
          }
        });
      });

      // 4. Sort and Draw all items by Z-depth (painter's algorithm)
      drawItems.sort((a, b) => a.z - b.z);
      drawItems.forEach((item) => item.draw());

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      radius = Math.min(width, height) * 0.32;
      if (radius > 280) radius = 280;
      if (radius < 150) radius = 150;
      center.x = width / 2;
      center.y = height / 2;
    };

    window.addEventListener("resize", handleResize);

    // Run animation
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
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
