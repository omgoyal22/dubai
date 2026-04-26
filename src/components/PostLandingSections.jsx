import AboutCards from './AboutCards';
import VenturesCards from './VenturesCards';

export default function PostLandingSections() {
  return (
    <div style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto', color: '#fff' }}>
       
       {/* ABOUT */}
       <section style={{ padding: '8rem 0', display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
          {/* Left Hand Side: Text */}
          <div style={{ flex: '1 1 400px' }}>
            <h2 style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }} className="glow-text text-gradient">
              The Aesthetic.
            </h2>
            <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>
              I am a creator operating at the intersection of fashion and fintech. I build premium, data-driven experiences wrapped in luxury aesthetics. No fluff, just absolute precision.
            </p>
            <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--text-dim)' }}>
              Whether it's crafting an elegant brand identity, or architecting robust financial logic, my approach remains the same: <br/><strong style={{ color: '#fff', fontSize: '1.5rem', display: 'block', marginTop: '1rem' }} className="orange-gradient">Uncompromising excellence.</strong>
            </p>
          </div>

          {/* Right Hand Side: Rotating Cards */}
          <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
             <AboutCards />
          </div>
       </section>

       {/* MY VENTURES */}
       <section style={{ padding: '8rem 0', overflow: 'hidden' }}>
          <h2 style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center' }} className="glow-text text-gradient">My Ventures</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-dim)', fontSize: '1.25rem', marginBottom: '2rem' }}>Hover over any card to explore.</p>
          <VenturesCards />
       </section>

       {/* WORK */}
       <section style={{ padding: '6rem 0' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '4rem' }}>Selected Work</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
             <div style={{ padding: '4rem', background: 'linear-gradient(135deg, #0A0A0C, #131317)', borderRadius: '20px', border: '1px solid rgba(255,107,0,0.1)' }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Project Alpha</h3>
                <p style={{ color: 'var(--text-dim)' }}>Redefining consumer fintech interfaces through minimal, impactful design.</p>
             </div>
             <div style={{ padding: '4rem', background: 'linear-gradient(135deg, #0A0A0C, #131317)', borderRadius: '20px', border: '1px solid rgba(255,107,0,0.1)' }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Vault Aesthetics</h3>
                <p style={{ color: 'var(--text-dim)' }}>A wealth management dashboard built like a fashion editorial.</p>
             </div>
          </div>
       </section>
       
       {/* VISION & CONTACT */}
       <section style={{ padding: '10rem 0', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '2rem' }} className="glow-text text-gradient">The Future is Curated.</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-dim)', marginBottom: '4rem' }}>
             Let's build the next iconic experience together.
          </p>
          <button style={{ padding: '1.25rem 3rem', background: 'linear-gradient(to right, #ff6b00, #ffba54)', color: '#000', border: 'none', borderRadius: '50px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 0 30px rgba(255, 107, 0, 0.4)' }}>
              Let's Talk
          </button>
       </section>

    </div>
  )
}
