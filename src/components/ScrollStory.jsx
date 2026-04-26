"use client";
import { motion, useTransform } from 'framer-motion';

export default function ScrollStory({ scrollYProgress }) {
  // 🔹 0–15% → HERO INTRO
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.2], [1, 1, 0, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // 🔹 15–40% → IDENTITY BUILD
  const identityOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0]);
  const identityY = useTransform(scrollYProgress, [0.15, 0.2], [50, 0]);

  // 🔹 40–65% → FASHION + LUXURY
  const fashionOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const fashionY = useTransform(scrollYProgress, [0.4, 0.45], [50, 0]);

  // 🔹 65–85% → FINTECH + MINDSET
  const fintechOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const fintechY = useTransform(scrollYProgress, [0.65, 0.7], [50, 0]);

  // 🔹 85–100% → FINAL FRAME + CTA
  const finalOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const finalY = useTransform(scrollYProgress, [0.85, 0.9], [50, 0]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      
      {/* 0-15% Hero */}
      <motion.div 
        style={{ opacity: heroOpacity, y: heroY, position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
      >
        <h1 style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center' }} className="glow-text text-gradient">
          Not just a brand. <br/> A statement.
        </h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--text-dim)' }}>
          Where fashion meets fintech.
        </p>
      </motion.div>

      {/* 15-40% Identity Build */}
      <motion.div 
        style={{ opacity: identityOpacity, y: identityY, position: 'absolute', top: '50%', left: '10%', transform: 'translateY(-50%)' }}
      >
        <h2 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }} className="orange-gradient">Built different.</h2>
        <div style={{ fontSize: '1.25rem', color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p>I design presence, not just products.</p>
          <p>Style. Strategy. Substance.</p>
        </div>
      </motion.div>

      {/* 40-65% Fashion + Luxury */}
      <motion.div 
        style={{ opacity: fashionOpacity, y: fashionY, position: 'absolute', top: '50%', right: '10%', transform: 'translateY(-50%)', textAlign: 'right' }}
      >
        <h2 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }} className="orange-gradient">Fashion is power.</h2>
        <div style={{ fontSize: '1.25rem', color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p>Luxury is precision.</p>
          <p>Every detail speaks.</p>
        </div>
      </motion.div>

      {/* 65-85% Fintech + Mindset */}
      <motion.div 
        style={{ opacity: fintechOpacity, y: fintechY, position: 'absolute', top: '50%', left: '10%', transform: 'translateY(-50%)' }}
      >
        <h2 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }} className="text-gradient hover:glow-orange">Engineered for the future.</h2>
        <div style={{ fontSize: '1.25rem', color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p>Fintech mindset.</p>
          <p>Data-driven thinking meets design.</p>
        </div>
      </motion.div>

      {/* 85-100% Final Frame + CTA */}
      <motion.div 
        style={{ opacity: finalOpacity, y: finalY, position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
      >
        <h1 style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '1rem' }} className="glow-text text-gradient">This is just the beginning.</h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--text-dim)', marginBottom: '2rem' }}>Let’s build something iconic.</p>
        <div style={{ display: 'flex', gap: '1rem' }}>
           <button style={{ padding: '1rem 2rem', background: 'linear-gradient(to right, #ff6b00, #ffba54)', color: '#000', border: 'none', borderRadius: '30px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 0 20px rgba(255, 107, 0, 0.4)' }}>
               Work With Me
           </button>
           <button style={{ padding: '1rem 2rem', background: 'transparent', color: '#fff', border: '1px solid #ff6b00', borderRadius: '30px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer' }}>
               Explore My World
           </button>
        </div>
      </motion.div>

    </div>
  );
}
