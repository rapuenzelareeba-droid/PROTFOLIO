"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 backdrop-blur-lg border-b border-[var(--border)]" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold font-display">
          <span className="gradient-text">A.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-sm uppercase tracking-wider text-[var(--muted)] hover:text-[var(--fg)] transition-colors">About</Link>
          <Link href="#skills" className="text-sm uppercase tracking-wider text-[var(--muted)] hover:text-[var(--fg)] transition-colors">Skills</Link>
          <Link href="#projects" className="text-sm uppercase tracking-wider text-[var(--muted)] hover:text-[var(--fg)] transition-colors">Projects</Link>
          <Link href="#certificates" className="text-sm uppercase tracking-wider text-[var(--muted)] hover:text-[var(--fg)] transition-colors">Certificates</Link>
          
          <button onClick={toggleTheme} className="w-14 h-7 rounded-full bg-[var(--border)] relative transition-all">
            <div className={`w-5 h-5 rounded-full bg-[var(--fg)] absolute top-1 transition-all ${theme === 'light' ? 'left-8 bg-[var(--accent)]' : 'left-1'}`}></div>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden flex flex-col gap-1.5 z-50" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`w-6 h-0.5 bg-[var(--fg)] transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-[var(--fg)] transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-[var(--fg)] transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[var(--bg)] z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 ${menuOpen ? 'right-0' : 'right-full'}`}>
        <Link href="#about" onClick={() => setMenuOpen(false)} className="text-2xl font-bold text-[var(--fg)]">About</Link>
        <Link href="#skills" onClick={() => setMenuOpen(false)} className="text-2xl font-bold text-[var(--fg)]">Skills</Link>
        <Link href="#projects" onClick={() => setMenuOpen(false)} className="text-2xl font-bold text-[var(--fg)]">Projects</Link>
        <Link href="#certificates" onClick={() => setMenuOpen(false)} className="text-2xl font-bold text-[var(--fg)]">Certificates</Link>
        <Link href="#contact" onClick={() => setMenuOpen(false)} className="text-2xl font-bold text-[var(--fg)]">Contact</Link>
      </div>
    </nav>
  );
}