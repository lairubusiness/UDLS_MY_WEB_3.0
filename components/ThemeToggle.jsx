'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const isLight = document.documentElement.classList.contains('light');
    setLight(isLight);
  }, []);

  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle('light', next);
    localStorage.setItem('udls-theme', next ? 'light' : 'dark');
  };

  return (
    <button className="theme-toggle" onClick={toggle} aria-label="Toggle dark and light mode">
      <span>{light ? '☀️' : '🌙'}</span>
      <span className="hidden sm:inline">{light ? 'Light' : 'Dark'}</span>
    </button>
  );
}
