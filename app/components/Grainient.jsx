"use client";

import { useEffect, useMemo, useRef } from "react";
import "./Grainient.css";

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export default function Grainient({
  color1 = "#3e3c3e",
  color2 = "#5e5c66",
  color3 = "#2d2d2f",
  timeSpeed = 0.25,
  colorBalance = 0,
  warpStrength = 1,
  warpFrequency = 5,
  warpSpeed = 2,
  warpAmplitude = 50,
  blendAngle = 0,
  blendSoftness = 0.05,
  rotationAmount = 500,
  noiseScale = 2,
  grainAmount = 0.1,
  grainScale = 2,
  grainAnimated = false,
  contrast = 1.5,
  gamma = 1,
  saturation = 1,
  centerX = 0,
  centerY = 0,
  zoom = 0.9,
  className = "",
  style = {}
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const noiseCanvasRef = useRef(null);

  const gradientColors = useMemo(() => [color1, color2, color3], [
    color1,
    color2,
    color3
  ]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    const noiseCanvas = document.createElement("canvas");
    noiseCanvasRef.current = noiseCanvas;
    const nctx = noiseCanvas.getContext("2d");
    if (!nctx) return;

    const drawNoise = (w, h) => {
      // grainScale increases grain density (smaller step).
      const step = clamp(Math.floor(20 / (grainScale || 1)), 2, 40);
      const nw = Math.max(1, Math.ceil(w / step));
      const nh = Math.max(1, Math.ceil(h / step));

      noiseCanvas.width = nw;
      noiseCanvas.height = nh;

      const imageData = nctx.createImageData(nw, nh);
      const data = imageData.data;

      for (let i = 0; i < nw * nh; i++) {
        const v = Math.floor(Math.random() * 256);
        const idx = i * 4;
        data[idx + 0] = v;
        data[idx + 1] = v;
        data[idx + 2] = v;
        data[idx + 3] = 255;
      }

      nctx.putImageData(imageData, 0, 0);
    };

    const render = (tMs) => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Animated time value
      const t = (tMs / 1000) * timeSpeed;

      // Gradient (rotates slightly with rotationAmount)
      const cx = w * (0.5 + centerX * 0.1);
      const cy = h * (0.5 + centerY * 0.1);
      const angle = (blendAngle * Math.PI) / 180 + (rotationAmount / 1000) * t * 0.25;
      const hw = (w / 2) * zoom;
      const hh = (h / 2) * zoom;

      const x0 = cx - Math.cos(angle) * hw;
      const y0 = cy - Math.sin(angle) * hh;
      const x1 = cx + Math.cos(angle) * hw;
      const y1 = cy + Math.sin(angle) * hh;

      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      const mid = clamp(0.5 + colorBalance * 0.1, 0.05, 0.95);
      g.addColorStop(0, gradientColors[0]);
      g.addColorStop(mid, gradientColors[1]);
      g.addColorStop(1, gradientColors[2]);

      ctx.save();
      ctx.filter = `contrast(${contrast}) saturate(${saturation})`;
      ctx.fillStyle = g;
      // Fill a bit larger so zoom doesn't show edges.
      ctx.fillRect(-w * 0.2, -h * 0.2, w * 1.4, h * 1.4);
      ctx.restore();

      // Grain + warp layer
      if (!grainAnimated) {
        // If grain isn't animated, generate once (first frame) and keep pattern.
        if (!noiseCanvasRef.current._generated) {
          drawNoise(w, h);
          noiseCanvasRef.current._generated = true;
        }
      } else {
        drawNoise(w, h);
      }

      const grainAlpha = clamp(grainAmount, 0, 1);
      if (grainAlpha > 0.0001) {
        ctx.save();
        ctx.globalCompositeOperation = "overlay";
        ctx.globalAlpha = grainAlpha;

        // Tile-based warp to keep it cheaper than per-pixel displacement.
        const tile = clamp(
          Math.floor(Math.min(w, h) / Math.max(3, warpFrequency * 2)),
          24,
          80
        );

        const amp = warpAmplitude * warpStrength;
        const speed = warpSpeed * timeSpeed * noiseScale;

        for (let y = 0; y < h; y += tile) {
          for (let x = 0; x < w; x += tile) {
            const nx = x / w;
            const ny = y / h;
            const offX =
              Math.sin((nx * warpFrequency + t * speed) * Math.PI * 2) * (amp * 0.08);
            const offY =
              Math.cos((ny * warpFrequency + t * speed) * Math.PI * 2) * (amp * 0.06);

            // Map tile coords into noiseCanvas coords
            const noiseW = noiseCanvas.width || 1;
            const noiseH = noiseCanvas.height || 1;
            const scaleX = w / noiseW;
            const scaleY = h / noiseH;

            const sx = Math.floor(x / scaleX);
            const sy = Math.floor(y / scaleY);
            const sw = Math.max(1, Math.ceil(tile / scaleX));
            const sh = Math.max(1, Math.ceil(tile / scaleY));

            const dw = tile + Math.abs(offX);
            const dh = tile + Math.abs(offY);

            ctx.drawImage(
              noiseCanvas,
              sx,
              sy,
              sw,
              sh,
              x + offX,
              y + offY,
              dw,
              dh
            );
          }
        }

        // A final subtle softness pass (helps reduce hard edges)
        if (blendSoftness > 0) {
          ctx.globalAlpha = grainAlpha * blendSoftness;
          ctx.filter = "blur(0.6px)";
          ctx.fillStyle = "rgba(255,255,255,0.02)";
          ctx.fillRect(0, 0, w, h);
        }

        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(render);
    };

    // Kick off
    rafRef.current = requestAnimationFrame(render);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [
    gradientColors,
    timeSpeed,
    colorBalance,
    warpStrength,
    warpFrequency,
    warpSpeed,
    warpAmplitude,
    blendAngle,
    blendSoftness,
    rotationAmount,
    noiseScale,
    grainAmount,
    grainScale,
    grainAnimated,
    contrast,
    gamma,
    saturation,
    centerX,
    centerY,
    zoom,
    className,
    style
  ]);

  return (
    <div
      ref={containerRef}
      className={`grainient-container ${className}`.trim()}
      style={style}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%"
        }}
      />
    </div>
  );
}

