"use client";
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.5rem 3rem',
        background: 'transparent',
      }}
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <img src="/about/logo.png" alt="RSC DXB Logo" style={{ height: '70px', objectFit: 'contain' }} />
      </div>

      <ul style={{ flex: 2, display: 'flex', justifyContent: 'center', gap: '2.5rem', fontSize: '0.95rem', color: 'var(--text-dim)' }}>
        <li style={{ cursor: 'pointer' }} className="hover:text-white transition-colors">Overview</li>
        <li style={{ cursor: 'pointer' }} className="hover:text-white transition-colors">About</li>
        <li style={{ cursor: 'pointer' }} className="hover:text-white transition-colors">Work</li>
        <li style={{ cursor: 'pointer' }} className="hover:text-white transition-colors">Vision</li>
        <li style={{ cursor: 'pointer' }} className="hover:text-white transition-colors">Contact</li>
      </ul>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
        <button style={{
          padding: '0.6rem 1.25rem',
          background: 'rgba(255, 255, 255, 0.05)',
          color: '#fff',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '50px',
          fontSize: '0.9rem',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={(e) => {
           e.target.style.background = 'var(--text-main)';
           e.target.style.color = '#000';
        }}
        onMouseLeave={(e) => {
           e.target.style.background = 'rgba(255, 255, 255, 0.05)';
           e.target.style.color = '#fff';
        }}
        >
          Work With Me
        </button>
      </div>
    </motion.nav>
  );
}
