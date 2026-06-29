'use client';

import { useState } from 'react';
import { profile } from '@/data/profile';
import ThemeToggle from './ThemeToggle';

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact']
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-3">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl border border-white/10 bg-slate-950/60 px-4 py-3 shadow-2xl backdrop-blur-xl light:bg-white/80 light:border-slate-200/80">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-700 font-black text-white shadow-glow">UD</span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-bold text-white light:text-slate-950">{profile.name}</span>
            <span className="text-xs text-cyan-200 light:text-blue-700">Full Stack Developer</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} className="nav-link" href={href}>{label}</a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button className="mobile-menu-button lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Open menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-3 max-w-7xl rounded-3xl border border-white/10 bg-slate-950/90 p-3 shadow-2xl backdrop-blur-xl light:bg-white/95 light:border-slate-200 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {links.map(([label, href]) => (
              <a key={href} className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10 light:text-slate-800 light:hover:bg-slate-100" href={href} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
