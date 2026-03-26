import React from 'react';

const projects = [
  {
    title: 'LearnSphere – LMS Platform',
    description: 'Scalable full-stack Learning Management System with role-based access (Admin, Instructor, Student), 25+ RESTful APIs, real-time discussions via Socket.io, and secure media uploads via Cloudinary.',
    tech: ['React', 'Redux Toolkit', 'TailwindCSS', 'Node.js', 'Express', 'MongoDB', 'JWT', 'OAuth', 'Socket.io', 'Cloudinary'],
    github: 'https://github.com/Mustakeem2004/CourseManagementSystem01',
    live: 'https://edunexus01.onrender.com/',
    color: 'from-[#ec1839]/20 to-transparent',
  },
  {
    title: 'Staykro – Hotel Booking App',
    description: 'Full-stack hotel booking platform with JWT-based authentication and Google OAuth. Supports User, Admin, and SuperAdmin roles with dedicated dashboards and secure reservation management.',
    tech: ['React', 'Context API', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Passport', 'OAuth', 'bcrypt'],
    github: 'https://github.com/Mustakeem2004/staykro',
    live: 'https://staykro.vercel.app/',
    color: 'from-[#1854b4]/20 to-transparent',
  },
  {
    title: 'Portfolio Website',
    description: 'This very portfolio — built with React, Vite, and TailwindCSS. Features a dynamic theme switcher, smooth scroll-spy navigation, and a working contact form.',
    tech: ['React', 'Vite', 'TailwindCSS'],
    github: 'https://github.com/Mustakeem2004',
    live: '#',
    color: 'from-[#37b182]/20 to-transparent',
  },
  {
    title: 'Task Manager App',
    description: 'A productivity app with drag-and-drop task boards, due dates, and real-time updates powered by React and Firebase.',
    tech: ['React', 'Firebase', 'DnD'],
    github: 'https://github.com/Mustakeem2004',
    live: '#',
    color: 'from-[#fa5b0f]/20 to-transparent',
  },
  {
    title: 'Blog Platform',
    description: 'A full-stack blog platform with markdown support, user authentication, comments, and an admin dashboard.',
    tech: ['Node.js', 'Express', 'MongoDB', 'EJS'],
    github: 'https://github.com/Mustakeem2004',
    live: '#',
    color: 'from-[#f021b2]/20 to-transparent',
  },
  {
    title: 'Weather Dashboard',
    description: 'A responsive weather app that fetches real-time data from OpenWeatherMap API with location search and 5-day forecast.',
    tech: ['JavaScript', 'REST API', 'CSS'],
    github: 'https://github.com/Mustakeem2004',
    live: '#',
    color: 'from-[#ec1839]/20 to-transparent',
  },
];

function ProjectCard({ title, description, tech, github, live, color }) {
  return (
    <div className={`relative flex flex-col bg-gradient-to-br ${color} border border-white/10 rounded-2xl overflow-hidden p-6 hover:scale-[1.03] hover:border-skin transition-all duration-300 group`}>
      {/* Top accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-skin scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

      <h3 className="text-xl font-bold text-[color:var(--bg-black-100)] mb-3">{title}</h3>
      <p className="text-sm text-[color:var(--bg-black-100)]/70 leading-relaxed flex-1 mb-5">{description}</p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {tech.map((t) => (
          <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-skin/15 text-skin border border-skin/30">
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4">
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-[color:var(--bg-black-100)]/70 hover:text-skin transition-colors"
        >
          <i className="fab fa-github text-lg"></i> GitHub
        </a>
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-[color:var(--bg-black-100)]/70 hover:text-skin transition-colors"
        >
          <i className="fas fa-external-link-alt text-sm"></i> Live
        </a>
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="min-h-screen bg-black py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-12">
          <h3 className="text-4xl font-bold text-[color:var(--bg-black-100)] relative inline-block pb-3">
            Portfolio
            <span className="absolute bottom-0 left-0 block h-1 w-12 bg-skin"></span>
            <span className="absolute bottom-1.5 left-0 block h-1 w-8 bg-skin"></span>
          </h3>
          <h4 className="text-xl font-light text-[color:var(--bg-black-100)]/70 mt-6">
            A selection of projects I've built &mdash; full stack, frontend & beyond.
          </h4>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/Mustakeem2004"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 rounded-full border-2 border-skin text-skin font-semibold hover:bg-skin hover:text-[color:var(--bg-black-900)] transition-all duration-300"
          >
            <i className="fab fa-github text-xl"></i> View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
