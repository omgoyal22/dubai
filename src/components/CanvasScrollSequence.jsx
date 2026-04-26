"use client";
import { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';

import ScrollStory from './ScrollStory';

export default function CanvasScrollSequence({ images }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [loadedImages, setLoadedImages] = useState([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Preload frames
  useEffect(() => {
    const loaded = new Array(images.length).fill(null);
    let mounted = true;

    // Load first batch for immediate display
    for (let i = 0; i < Math.min(30, images.length); i++) {
        const img = new Image();
        img.src = `/ezgif-split/${images[i]}`;
        img.onload = () => {
           if (!mounted) return;
           loaded[i] = img;
           // Trigger a re-render if it's the very first frame to show it immediately
           if (i === 0) setLoadedImages([...loaded]);
        };
    }
    
    // Lazy load the rest in background
    const loadRest = async () => {
        for (let i = 30; i < images.length; i++) {
            if (!mounted) return;
            await new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                    loaded[i] = img;
                    resolve();
                };
                img.onerror = resolve; 
                img.src = `/ezgif-split/${images[i]}`;
            });
        }
        if (mounted) setLoadedImages([...loaded]);
    };
    
    loadRest();

    return () => { mounted = false; };
  }, [images]);

  // Handle draw loop
  useEffect(() => {
      const render = () => {
         const progress = scrollYProgress.get();
         const frameIndex = Math.min(Math.max(0, Math.floor(progress * images.length)), images.length - 1);
         const img = loadedImages[frameIndex];
         
         const canvas = canvasRef.current;
         if (!canvas || !img || !img.complete) return;
         
         const ctx = canvas.getContext('2d');
         
         // 15% zoom-in effect during scroll (Premium feel requested by user)
         const extraScale = progress * 0.15; 
         const scale = 1 + extraScale;
         
         const canvasRatio = canvas.width / canvas.height;
         const imgRatio = img.width / img.height;
         
         let drawWidth, drawHeight;
         // Simulate object-fit: cover
         if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
         } else {
            drawHeight = canvas.height;
            drawWidth = canvas.height * imgRatio;
         }
         
         drawWidth *= scale;
         drawHeight *= scale;
         
         const offsetX = (canvas.width - drawWidth) / 2;
         const offsetY = (canvas.height - drawHeight) / 2;
         
         ctx.clearRect(0, 0, canvas.width, canvas.height);
         ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      };

      const handleResize = () => {
          if (canvasRef.current) {
             const dpr = window.devicePixelRatio || 1;
             canvasRef.current.width = window.innerWidth * dpr;
             canvasRef.current.height = window.innerHeight * dpr;
             render();
          }
      };

      handleResize();
      window.addEventListener('resize', handleResize);
      const unsubscribe = scrollYProgress.on("change", render);
      
      // Force initial render loop to catch when images finally populate
      let animationFrameId;
      const initialLoop = () => {
         render();
         animationFrameId = requestAnimationFrame(initialLoop);
      };
      initialLoop();
      
      return () => {
          window.removeEventListener('resize', handleResize);
          unsubscribe();
          cancelAnimationFrame(animationFrameId);
      };
  }, [loadedImages, scrollYProgress, images.length]);

  return (
    <>
      <div ref={containerRef} style={{ height: '400vh', width: '100%', position: 'relative' }} />
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', overflow: 'hidden', zIndex: 0 }}>
          <canvas 
             ref={canvasRef} 
             style={{ width: '100%', height: '100%', display: 'block' }}
          />
          <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
             <ScrollStory scrollYProgress={scrollYProgress} />
          </div>
      </div>
    </>
  )
}
