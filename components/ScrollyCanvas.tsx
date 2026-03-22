"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll } from "framer-motion";

const FRAME_COUNT = 40;
const currentFrame = (index: number) =>
  `/sequence/ezgif-frame-${(index + 1).toString().padStart(3, "0")}.png`;

export function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll();

  // Preload images into memory to prevent flickering during scroll
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        // Could track loading state if needed here
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Update canvas on scroll
  useEffect(() => {
    if (images.length === 0) return;

    const render = (progress: number) => {
      // Map progress (0 to 1) to frame index
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(progress * FRAME_COUNT))
      );

      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext("2d");
      if (!context) return;

      const img = images[frameIndex];
      if (!img || !img.complete || img.naturalHeight === 0) return;

      // Object-fit: cover logic for Canvas to look good on Mobile and Desktop
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShift_x,
        centerShift_y,
        img.width * ratio,
        img.height * ratio
      );
    };

    render(0); // Initial draw

    // Framer motion's subscription to scroll changes
    const unsubscribe = scrollYProgress.on("change", (latest: number) => {
      render(latest);
    });

    return () => unsubscribe();
  }, [images, scrollYProgress]);

  // Handle Resize correctly
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        
        // Redraw immediately after resize
        if (images.length > 0) {
          const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.max(0, Math.floor(scrollYProgress.get() * FRAME_COUNT))
          );
          const img = images[frameIndex];
          if (img && img.complete && img.naturalHeight > 0) {
            const canvas = canvasRef.current;
            const context = canvas.getContext("2d");
            if (context) {
              const hRatio = canvas.width / img.width;
              const vRatio = canvas.height / img.height;
              const ratio = Math.max(hRatio, vRatio);
              const centerShift_x = (canvas.width - img.width * ratio) / 2;
              const centerShift_y = (canvas.height - img.height * ratio) / 2;
              
              context.clearRect(0, 0, canvas.width, canvas.height);
              context.drawImage(
                img,
                0,
                0,
                img.width,
                img.height,
                centerShift_x,
                centerShift_y,
                img.width * ratio,
                img.height * ratio
              );
            }
          }
        }
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // set initial canvas size

    return () => window.removeEventListener("resize", handleResize);
  }, [images, scrollYProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
