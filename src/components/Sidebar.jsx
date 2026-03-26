import React, { useState, useEffect, useRef } from 'react';

const navLinks = [
  { href: '#home', icon: 'fa fa-home', label: 'Home' },
  { href: '#about', icon: 'fa fa-user', label: 'About' },
  { href: '#portfolio', icon: 'fa fa-briefcase', label: 'Portfolio' },
  { href: '#contact', icon: 'fa fa-comments', label: 'Contact' },
];

const themes = [
  { cls: 'text-[#1854b4]', color: '#1854b4' },
  { cls: 'text-[#f021b2]', color: '#f021b2' },
  { cls: 'text-[#ec1839]', color: '#ec1839' },
  { cls: 'text-[#fa5b0f]', color: '#fa5b0f' },
  { cls: 'text-[#37b182]', color: '#37b182' },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const [showColors, setShowColors] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Scroll-spy
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4, rootMargin: '0px 0px -40% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close color picker on scroll
  useEffect(() => {
    const handler = () => setShowColors(false);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const setTheme = (color) => {
    document.documentElement.style.setProperty('--skin-color', color);
    setShowColors(false);
  };

  return (
    <>
      {/* Hamburger toggler */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-3 z-50 flex flex-col items-center justify-center w-10 h-8 border border-[color:var(--text-black-50)] rounded bg-[color:var(--bg-black-100)] md:hidden"
        aria-label="Toggle menu"
      >
        <span className="block h-0.5 w-5 bg-skin mb-1"></span>
        <span className="block h-0.5 w-5 bg-skin mb-1"></span>
        <span className="block h-0.5 w-5 bg-skin"></span>
      </button>

      {/* Gear + Color picker */}
      <div className="fixed top-8 right-5 z-50">
        <button
          onClick={() => setShowColors(!showColors)}
          className="text-[color:var(--bg-black-900)] text-2xl"
          aria-label="Theme switcher"
        >
          <i className="fas fa-cog fa-spin"></i>
        </button>
        {showColors && (
          <div className="absolute top-10 right-0 bg-black border-2 border-skin rounded-2xl p-3 flex gap-2 items-center">
            <p className="text-xs text-white mr-1 whitespace-nowrap">Theme</p>
            {themes.map((t) => (
              <button
                key={t.color}
                onClick={() => setTheme(t.color)}
                className={`text-xl ${t.cls} hover:scale-110 transition-transform`}
                aria-label={`Set theme ${t.color}`}
              >
                <i className="fa-solid fa-circle"></i>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-[270px] bg-[color:var(--bg-black-100)] border-r border-[color:var(--text-black-50)] z-40 flex flex-col items-center justify-center px-8 transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        {/* Logo */}
        <div className="absolute top-12 text-3xl font-bold tracking-widest">
          <a
            href="#home"
            className="text-[color:var(--text-black-900)] relative px-5 py-4"
            style={{
              '--tw-before': 'border-bottom border-left',
            }}
          >
            <span className="font-clicker text-4xl" style={{ fontFamily: '"Clicker Script", cursive' }}>Malik</span>
            {/* Corner decorators */}
            <span className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-skin"></span>
            <span className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-skin"></span>
          </a>
        </div>

        {/* Nav */}
        <nav className="mt-12 w-full">
          <ul className="space-y-5">
            {navLinks.map(({ href, icon, label }) => {
              const sectionId = href.slice(1);
              const isActive = activeSection === sectionId;
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className={`nav-link flex items-center gap-4 text-base font-semibold border-b border-[color:var(--text-black-50)] py-1.5 px-4 transition-colors duration-200
                      ${isActive ? 'active text-skin' : 'text-[color:var(--text-black-900)] hover:text-skin'}`}
                  >
                    <i className={icon}></i>
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
