'use client';

import { useEffect, useState } from 'react';

/**
 * Full-screen intro loader.
 * Shows the binary-code face image spinning + zooming like a "binary vortex"
 * over the site's landing-page background, then dissolves to reveal the page
 * after a few seconds. Locks scroll while visible.
 */
export default function Loader() {
  const [phase, setPhase] = useState('show'); // 'show' -> 'leaving' -> 'gone'

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const leave = setTimeout(() => setPhase('leaving'), 2600);
    const gone = setTimeout(() => {
      setPhase('gone');
      document.body.style.overflow = '';
    }, 3500);
    return () => {
      clearTimeout(leave);
      clearTimeout(gone);
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div className={`loader-root ${phase === 'leaving' ? 'loader-leaving' : ''}`} aria-hidden="true">
      {/* landing-page background tones */}
      <div className="loader-bg" />

      {/* spinning binary vortex */}
      <div className="loader-vortex">
        <span className="loader-ring loader-ring-a" />
        <span className="loader-ring loader-ring-b" />
        <img
          src="/computer_code_face_editable_binary_vector.png"
          alt="Loading"
          className="loader-img"
        />
      </div>

      <div className="loader-caption">
        <span className="loader-bits">010011</span>
        <p>INITIALIZING</p>
      </div>
    </div>
  );
}
