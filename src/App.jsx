import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="font-oswald">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <main className="md:pl-[270px]">
        <Home />
        <About />
        <Portfolio />
        <Contact />
        <footer className="bg-black border-t border-white/10 py-6 text-center text-[color:var(--bg-black-100)]/40 text-sm">
          © {new Date().getFullYear()} Mustakeem Malik. Crafted with React + Vite + TailwindCSS.
        </footer>
      </main>
    </div>
  );
}
