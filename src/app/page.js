import fs from 'fs';
import path from 'path';
import Navbar from '@/components/Navbar';
import CanvasScrollSequence from '@/components/CanvasScrollSequence';
import PostLandingSections from '@/components/PostLandingSections';

export default async function Home() {
  // Read frames directory from server
  const directoryPath = path.join(process.cwd(), 'public', 'ezgif-split');
  
  let files = [];
  try {
     files = fs.readdirSync(directoryPath);
  } catch (error) {
     console.error("Error reading frames directory. Make sure the folder is at /public/ezgif-split/", error);
  }

  // Sort them alphabetically, zero-padding ensures proper sequence (frame_000 ... frame_103)
  const images = files.filter(f => f.endsWith('.webp')).sort();

  return (
    <main style={{ width: '100vw' }}>
      <Navbar />
      
      {/* 
        This is the cinematic scroll sequence. It contains:
        1. A 400vh bounding box for scroll-tracking.
        2. A sticky canvas to render the scroll video.
        3. A sticky overlay for framer-motion text elements. 
      */}
      <CanvasScrollSequence images={images} />
      
      {/* Post-scroll content down below */}
      <div style={{ position: 'relative', zIndex: 20, background: '#050505' }}>
        <PostLandingSections />
      </div>

    </main>
  );
}
