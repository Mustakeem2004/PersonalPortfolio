import React, { useState, useEffect } from 'react';

const roles = ['Web Developer', 'Full Stack Developer', 'MERN Stack Dev', 'React Developer'];

export default function Home() {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 60 : 110;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        } else {
          setCharIndex((c) => c + 1);
        }
      } else {
        setDisplayText(current.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((r) => (r + 1) % roles.length);
          setCharIndex(0);
        } else {
          setCharIndex((c) => c - 1);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-black px-6"
    >
      <div className="flex flex-col md:flex-row items-center justify-evenly w-full gap-12 md:gap-0">
        {/* Text */}
        <div className="flex flex-col max-w-lg">
          <h3 className="text-3xl md:text-4xl font-semibold text-[color:var(--bg-black-100)] mb-3">
            Hello, my name is{' '}
            <span className="text-skin">Mustakeem Malik</span>
          </h3>
          <h3 className="text-2xl md:text-3xl font-semibold text-[color:var(--bg-black-100)] mb-6">
            I'm a{' '}
            <span className="text-skin typing-cursor pr-0.5">{displayText}</span>
          </h3>
          <p className="text-lg text-[color:var(--bg-black-100)] opacity-85 leading-relaxed mb-10">
            I'm a passionate Full Stack Web Developer specializing in building modern, responsive,
            and user-friendly web applications. I work with technologies like HTML, CSS, JavaScript,
            React, Node.js, Express, and MongoDB.
          </p>
          <div className="flex gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[color:var(--bg-black-900)] text-skin font-semibold tracking-wide hover:scale-105 transition-transform duration-300"
            >
              Hire Me
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full border-2 border-skin text-skin font-semibold tracking-wide hover:bg-skin hover:text-[color:var(--bg-black-900)] transition-all duration-300"
            >
              My Work
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-[280px] h-[280px] md:w-[320px] md:h-[320px] rounded-full border-4 border-skin opacity-20 animate-ping" style={{ animationDuration: '3s' }}></div>
          <img
            src="/MyPhoto.png"
            alt="Mustakeem Malik"
            className="relative w-[260px] h-[260px] md:w-[300px] md:h-[300px] object-cover rounded-full border-4 border-skin shadow-[0_0_30px_rgba(236,24,57,0.4)]"
          />
        </div>
      </div>
    </section>
  );
}
