import React, { useState } from 'react';

const contactInfo = [
  {
    icon: 'fa fa-phone',
    label: 'Phone',
    value: '+91 6395663212',
    href: 'tel:+916395663212',
  },
  {
    icon: 'fa fa-map-marker-alt',
    label: 'Location',
    value: 'Rudrapur, Uttarakhand, India',
    href: '#',
  },
  {
    icon: 'fa fa-envelope',
    label: 'Email',
    value: '00786malikmustakeem@gmail.com',
    href: 'mailto:00786malikmustakeem@gmail.com',
  },
  {
    icon: 'fab fa-github',
    label: 'GitHub',
    value: 'github.com/Mustakeem2004',
    href: 'https://github.com/Mustakeem2004',
  },
];

export default function Contact() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch('https://formspree.io/f/xeojwnnb', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="min-h-screen bg-black py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-12">
          <h3 className="text-4xl font-bold text-[color:var(--bg-black-100)] relative inline-block pb-3">
            Contact Me
            <span className="absolute bottom-0 left-0 block h-1 w-12 bg-skin"></span>
            <span className="absolute bottom-1.5 left-0 block h-1 w-8 bg-skin"></span>
          </h3>
          <h2 className="text-2xl font-semibold text-[color:var(--bg-black-100)] mt-6">
            Have Any Question?
          </h2>
          <p className="text-[color:var(--bg-black-100)]/60 mt-1 tracking-widest text-sm">
            I'M AT YOUR SERVICE
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info Cards */}
          <div className="flex flex-col gap-5 lg:w-1/3">
            {contactInfo.map(({ icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-5 p-5 rounded-2xl border border-white/10 hover:border-skin transition-colors duration-300 group"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full border border-skin text-skin text-xl group-hover:bg-skin group-hover:text-[color:var(--bg-black-900)] transition-all duration-300 flex-shrink-0">
                  <i className={icon}></i>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--bg-black-100)]/50 uppercase tracking-widest">{label}</p>
                  <p className="text-sm text-[color:var(--bg-black-100)] mt-0.5">{value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Contact Form */}
          <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-8">
            <h5 className="text-skin text-xs tracking-widest uppercase mb-1">Send Me An Email</h5>
            <p className="text-[color:var(--bg-black-100)]/50 text-xs tracking-widest mb-6">
              I'M VERY RESPONSIVE TO MESSAGES
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[color:var(--bg-black-100)] placeholder-[color:var(--bg-black-100)]/40 focus:outline-none focus:border-skin transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Your Email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[color:var(--bg-black-100)] placeholder-[color:var(--bg-black-100)]/40 focus:outline-none focus:border-skin transition-colors"
                />
              </div>
              <input
                type="text"
                name="subject"
                required
                placeholder="Subject"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[color:var(--bg-black-100)] placeholder-[color:var(--bg-black-100)]/40 focus:outline-none focus:border-skin transition-colors"
              />
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Your Message"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[color:var(--bg-black-100)] placeholder-[color:var(--bg-black-100)]/40 focus:outline-none focus:border-skin transition-colors resize-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-skin text-[color:var(--bg-black-900)] font-bold tracking-wide hover:scale-[1.02] active:scale-100 transition-transform duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
              {status === 'success' && (
                <p className="text-green-400 text-sm text-center mt-2">
                  ✓ Message sent successfully! I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-red-400 text-sm text-center mt-2">
                  Something went wrong. Please email me directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
