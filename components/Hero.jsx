"use client";

import { useEffect, useRef } from 'react';
import { profile } from '@/data/profile';
import TypingRoles from '@/components/TypingRoles';

export default function Hero() {
  const frameRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const overlay = overlayRef.current;
    if (!frame || !overlay) return;

    const handleMouseMove = (event) => {
      const rect = frame.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      frame.style.transform = `translate3d(${x * 12}px, ${y * 12}px, 0)`;
      overlay.style.transform = `translate3d(${x * 18}px, ${y * 18}px, 0)`;
    };

    const handleMouseLeave = () => {
      frame.style.transform = 'translate3d(0, 0, 0)';
      overlay.style.transform = 'translate3d(0, 0, 0)';
    };

    frame.addEventListener('mousemove', handleMouseMove);
    frame.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      frame.removeEventListener('mousemove', handleMouseMove);
      frame.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden px-4 pt-32 sm:pt-36">
      <div className="absolute left-1/2 top-28 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/25 blur-3xl light:bg-blue-500/20" />
      <div className="hero-bg-image" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
        <div className="animate-slideUp">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 light:text-blue-700 light:bg-blue-50 light:border-blue-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-glow" />
            Available for full-stack projects
          </div>

          <h1 className="hero-title">
            Hi, I am <span>{profile.name}</span>
          </h1>
          <p className="mt-5 text-xl font-semibold text-cyan-100 light:text-blue-800 sm:text-2xl">
            <TypingRoles roles={profile.subtitle.split('•').map((r) => r.trim())} />
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 light:text-slate-600 sm:text-lg">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="primary-btn">View Projects</a>
            <a href={`mailto:${profile.email}`} className="secondary-btn">Contact Me</a>
            <a href={profile.github} target="_blank" className="secondary-btn" rel="noreferrer">GitHub</a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['First Class', 'BSc Software Engineering'],
              ['2023+', 'Project Experience'],
              ['10+', 'Portfolio Projects'],
              ['Full Stack', 'Web / Mobile / UI']
            ].map(([big, small]) => (
              <div key={big} className="stat-card">
                <strong>{big}</strong>
                <span>{small}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] animate-float">
          <div className="profile-stage" ref={frameRef}>
            <div className="profile-bg" aria-hidden="true" />
            <div className="profile-orbit orbit-one" />
            <div className="profile-orbit orbit-two" />
            <div className="profile-image-wrap">
              <img className="profile-image" src={profile.profileImage} alt={`${profile.name} profile`} />
              <div className="binary-overlay" ref={overlayRef} aria-hidden="true">
                {['01010111 01100101', '01001100 01100011', '01001111 01100100', '01000101 01101110', '01001001 01100111', '01001000 01110100'].map((line, index) => (
                  <span key={index}>{line}</span>
                ))}
              </div>
            </div>
            <div className="floating-code-card top-card">
              <span>Next.js</span>
              <code>{'<Portfolio />'}</code>
            </div>
            <div className="floating-code-card bottom-card">
              <span>UI/UX</span>
              <code>Prototype + Design</code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
