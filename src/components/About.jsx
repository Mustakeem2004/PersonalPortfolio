import React from 'react';

const skills = [
  { name: 'C++', width: '70%' },
  { name: 'HTML', width: '95%' },
  { name: 'CSS', width: '88%' },
  { name: 'JavaScript', width: '85%' },
  { name: 'React', width: '80%' },
  { name: 'Node.js', width: '75%' },
  { name: 'Express', width: '72%' },
  { name: 'MongoDB', width: '70%' },
  { name: 'Git', width: '82%' },
];

const education = [
  {
    period: '2023 – Present',
    title: 'Bachelor of Technology (Computer Science & Engineering)',
    desc: 'Lovely Professional University, Punjab | CGPA: 7.88 — Pursuing B.Tech with focus on full stack web development, data structures, and modern technologies.',
  },
  {
    period: '2021 – 2022',
    title: 'Intermediate (Class 12)',
    desc: 'R.A.N Public School, Uttar Pradesh | 90.2% — Completed higher secondary education with a strong foundation in mathematics and analytical thinking.',
  },
  {
    period: '2019 – 2020',
    title: 'Matriculation (Class 10)',
    desc: 'R.A.N Public School, Uttar Pradesh | 88.2% — Built a strong academic base with an early interest in science and problem-solving.',
  },
];

function TimelineItem({ period, title, desc, isLast }) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-skin mt-1 flex-shrink-0"></div>
        {!isLast && <div className="w-0.5 flex-1 bg-skin/40 mt-1"></div>}
      </div>
      <div className="pb-8">
        <p className="text-sm text-skin mb-1">
          <i className="fa-solid fa-calendar mr-2"></i>{period}
        </p>
        <h3 className="text-base font-semibold text-[color:var(--text-black-900)] mb-1 dark:text-[color:var(--bg-black-100)]">{title}</h3>
        <p className="text-sm text-[color:var(--text-black-700)]">{desc}</p>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="min-h-screen bg-black py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <h3 className="text-4xl font-bold text-[color:var(--bg-black-100)] relative inline-block pb-3">
            About Me
            <span className="absolute bottom-0 left-0 block h-1 w-12 bg-skin"></span>
            <span className="absolute bottom-1.5 left-0 block h-1 w-8 bg-skin"></span>
          </h3>
          <h2 className="text-2xl font-semibold text-[color:var(--bg-black-100)] mt-8">
            I'm Mustakeem Malik &mdash;{' '}
            <span className="text-skin">Building Scalable Web Apps</span>
          </h2>
          <p className="text-lg text-[color:var(--bg-black-100)] opacity-85 mt-4 max-w-2xl leading-relaxed">
            A passionate Full Stack Web Developer specializing in the MERN stack. I enjoy solving
            real-world problems through code, building modern responsive applications, and
            continuously improving my development skills. Open to freelance work and collaborations.
          </p>
        </div>

        {/* Info + Skills */}
        <div className="flex flex-wrap gap-10 mb-14">
          {/* Personal Info */}
          <div className="flex-1 min-w-[280px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
              {[
                ['Birthday', '1 Jan 2004'],
                ['Age', '21'],
                ['Degree', 'B.Tech (CS)'],
                ['Email', '00786malikmustakeem@gmail.com'],
                ['City', 'Rudrapur, Uttarakhand'],
                ['Phone', '+91 6395663212'],
                ['Freelance', 'Available'],
              ].map(([key, val]) => (
                <div key={key} className="py-2 border-b border-[color:var(--text-black-900)]/20">
                  <span className="text-skin font-semibold mr-2">{key}:</span>
                  <span className="text-[color:var(--bg-black-100)] text-sm">{val}</span>
                </div>
              ))}
            </div>

            {/* Download CV */}
            <a
              href="/MustakeemResumeApproved.pdf"
              download="MustakeemMalik_CV.pdf"
              className="inline-flex items-center justify-center mt-8 px-8 py-2.5 rounded-full bg-skin text-[color:var(--bg-black-900)] font-bold tracking-wide hover:scale-105 transition-transform duration-300 gap-2"
            >
              <i className="fa fa-download"></i> Download CV
            </a>
          </div>

          {/* Skills */}
          <div className="flex-1 min-w-[280px]">
            <h4 className="text-xl font-semibold text-[color:var(--bg-black-100)] mb-5">
              Programming Languages / Frameworks
            </h4>
            <div className="space-y-4">
              {skills.map(({ name, width }) => (
                <div key={name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-[color:var(--bg-black-100)] text-sm font-medium">{name}</span>
                    <span className="text-skin text-sm">{width}</span>
                  </div>
                  <div className="h-1.5 w-full bg-[color:var(--text-black-900)]/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-skin rounded-full skill-bar-fill"
                      style={{ width }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <div>
          <h3 className="text-2xl font-bold text-[color:var(--bg-black-100)] mb-8 relative inline-block pb-3">
            Education
            <span className="absolute bottom-0 left-0 block h-1 w-12 bg-skin"></span>
          </h3>
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            {education.map((item, i) => (
              <TimelineItem key={i} {...item} isLast={i === education.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
