"use client";
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function VenturesCards() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Added high-quality Unsplash placeholders that match each venture theme perfectly.
  // For 'RSC Tours', I've used a beautiful mountain hiking photo to represent the image you shared!
  // You can freely replace the 'img' URLs with local paths (like '/tours.jpg') later if you save your image to the /public folder.
  const ventures = [
    { title: "RSC Tours", img: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80", desc: "Curating luxury travel and bespoke global experiences that redefine exploration. Tailored itineraries for the elite who seek meaning beyond the destination." },
    { title: "RSC Jewels", img: "https://images.unsplash.com/photo-1515562141207-7a8ef25ce7ce?auto=format&fit=crop&w=600&q=80", desc: "Crafting timeless elegance with meticulously designed, high-end luxury jewelry pieces. Every gemstone is a statement of uncompromising quality." },
    { title: "RSC Projects", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80", desc: "Architecting the future through precision-driven infrastructure and real estate developments. We build the foundations of tomorrow." },
    { title: "RSC Capitals", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80", desc: "Strategic wealth management and venture investments for long-term financial scaling. Engineering portfolios built to outlast market cycles." },
    { title: "RSC Imports", img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80", desc: "Bridging global markets with premium, curated international trade networks ensuring the highest grade commodities." },
    { title: "RSC Cares", img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80", desc: "Philanthropic initiatives focused on sustainable impact and community empowerment worldwide." },
    { title: "RSC Immigration Consultants", img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80", desc: "Seamless global mobility and elite immigration advisory services. Navigating borders with unprecedented ease." },
  ];

  // Refined tighter, more organized layout that exactly mirrors the "My Journey" visual flow
  const transforms = [
    { rotateZ: -8, xOffset: -320, yOffset: 40 },  
    { rotateZ: -4, xOffset: -160, yOffset: 20 },  
    { rotateZ: -1, xOffset:    0, yOffset: 0 },   
    { rotateZ:  3, xOffset:  160, yOffset: 60 },  
    { rotateZ:  6, xOffset:  320, yOffset: -10 }, 
  ];

  return (
    <div style={{ position: 'relative', height: '650px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '3rem', perspective: '1000px' }}>
      {ventures.slice(0, 5).map((venture, idx) => {
        
        const { rotateZ, xOffset, yOffset } = transforms[idx];

        const isHovered = hoveredIndex === idx;

        return (
          <motion.div
            key={idx}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            initial={{ rotateZ: rotateZ, x: xOffset, y: yOffset }}
            animate={{
              rotateZ: isHovered ? 0 : rotateZ,
              x: isHovered ? xOffset : xOffset,
              y: isHovered ? -50 : yOffset, // Lift strongly on hover
              scale: isHovered ? 1.05 : 1,
              zIndex: isHovered ? 50 : idx, // Native overlapping
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              position: 'absolute',
              width: '320px',
              height: '420px',
              transformOrigin: 'bottom center',
              backgroundColor: '#111113',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.05)',
              boxShadow: isHovered 
                 ? '0 30px 60px rgba(0,0,0,0.8), 0 0 40px rgba(255,107,0,0.1)' 
                 : '-15px 15px 30px rgba(0,0,0,0.6)', // Shadow cast onto lower cards
              cursor: 'pointer',
              color: '#d1d1d1',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
              overflow: 'hidden'
            }}
          >
             {/* Top Half: Photo */}
             <div style={{ width: '100%', height: '180px', backgroundImage: `url(${venture.img})`, backgroundSize: 'cover', backgroundPosition: 'center', flexShrink: 0 }}>
             </div>

             {/* Bottom Half: Text & Button */}
             <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '1.5rem' }}>
                 <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>
                   {venture.title}
                 </h3>
                 
                 <div style={{ flex: 1, overflow: 'hidden' }}>
                     <p style={{ lineHeight: '1.5', fontSize: '0.95rem', color: 'rgba(255,255,255,0.6)' }}>
                       {venture.desc}
                     </p>
                 </div>
                 
                 <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', width: '100%', fontSize: '0.9rem', color: '#ff6b00', fontWeight: 'bold' }}>
                     Explore Venture →
                 </div>
             </div>
          </motion.div>
        );
      })}
    </div>
  );
}
