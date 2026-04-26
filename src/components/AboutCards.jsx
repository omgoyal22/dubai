"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function AboutCards() {
  const containerRef = useRef(null);
  
  // Track scroll exactly to spin the cylinder
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Spin 1 full revolution (-360deg) as you scroll past the component
  const rotateY = useTransform(scrollYProgress, [0, 1], [45, -315]); 

  const cards = [
    { id: 1, angle: 0, img: '/about/about1.jpg' },
    { id: 2, angle: 90, img: '/about/about2.jpg' },
    { id: 3, angle: 180, img: '/about/abou3.jpg' },
    { id: 4, angle: 270, img: '/about/about4.jpg' },
  ];

  return (
    <div ref={containerRef} style={{ width: '100%', height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: '1400px' }}>
      
      {/* The rotating vertical axis */}
      <motion.div 
        style={{ 
          position: 'relative', 
          width: '280px', 
          height: '380px', 
          transformStyle: 'preserve-3d', 
          rotateY: rotateY,
          // Tilt it down slightly so the user perceives depth
          rotateX: -10 
        }}
      >
        
        {cards.map((card) => (
          <div 
            key={card.id}
            style={{
               position: 'absolute',
               inset: 0,
               transformStyle: 'preserve-3d',
               transform: `rotateY(${card.angle}deg)`,
            }}
          >
             <motion.div
               style={{
                 width: '100%',
                 height: '100%',
                 borderRadius: '24px',
                 backgroundImage: `url(${card.img})`,
                 backgroundSize: 'cover',
                 backgroundPosition: 'center',
                 boxShadow: '0 25px 50px -12px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,0.1)',
                 // Push outward (Radius reduced to close gaps)
                 z: 180, 
               }}
               // The hover now scales safely because depth is isolated!
               whileHover={{ scale: 1.05, y: -20 }}
               transition={{ duration: 0.3 }}
             />
          </div>
        ))}

      </motion.div>
    </div>
  );
}
