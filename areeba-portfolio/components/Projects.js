"use client";
import { useState } from 'react';

const projects = [
  {
    title: 'E-Commerce Store',
    description: 'A fully responsive e-commerce page with modern UI, product filtering, and cart functionality.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://rapuenzelareeba-droid.github.io/Design-a-Simple-E-commerce-Page/',
    image: 'https://z-cdn-media.chatglm.cn/files/9ac2484a-02f5-4913-9c40-0b1f04131f42.png'
  },
  {
    title: 'Animated Login Form',
    description: 'Beautiful animated login form with modern design and smooth transitions.',
    tags: ['HTML', 'CSS', 'Animation'],
    link: 'https://rapuenzelareeba-droid.github.io/Animated-Login-Form/',
    image: 'https://z-cdn-media.chatglm.cn/files/b944bc18-0f0d-472b-a9a2-d59469f71eb3.png'
  },
  {
    title: 'Calculator App',
    description: 'A sleek, functional calculator with clean UI and beautiful theme.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://rapuenzelareeba-droid.github.io/Calculator-A/',
    image: 'https://z-cdn-media.chatglm.cn/files/17de29d3-0981-49af-8cea-155232d3ec2c.png'
  },
  {
    title: 'Web Application',
    description: 'Full-stack web application deployed on Netlify.',
    tags: ['React', 'Node.js', 'API'],
    link: 'https://fabulous-cat-d387bd.netlify.app/',
    image: 'https://z-cdn-media.chatglm.cn/files/85bcacfc-ca15-424e-9cd9-1d231d54c309.png'
  },
  {
    title: 'API Web Application',
    description: 'Full-stack application with API integration on Vercel.',
    tags: ['Next.js', 'API', 'Vercel'],
    link: 'https://apiweb-xi.vercel.app/',
    image: 'https://z-cdn-media.chatglm.cn/files/5254b45f-5c9b-4ce0-ba09-73a84dc5a562.png'
  },
  {
    title: 'Health & Fitness App',
    description: 'Health tracking application with monitoring features.',
    tags: ['React Native', 'Figma'],
    link: 'https://www.figma.com/design/6XDx7lC6QLY8hIvDWiQZiz/Areeba',
    image: 'https://z-cdn-media.chatglm.cn/files/0c47b4ed-1bc0-4754-b758-a1ba9fd17ecb.png'
  }
];

function FlipCard({ project }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-card-container reveal">
      <div className={`flip-card ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
        {/* Front */}
        <div className="flip-card-front">
          <span className="absolute top-4 right-4 bg-[var(--accent)] text-[var(--bg)] px-3 py-1 rounded-full text-xs font-bold z-10">Live</span>
          <img src={project.image} alt={project.title} className="w-full h-[60%] object-cover" />
          <div className="p-6">
            <h3 className="font-display text-xl font-bold text-[var(--fg)] mb-2">{project.title}</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-xs px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30">{tag}</span>
              ))}
            </div>
          </div>
        </div>
        {/* Back */}
        <div className="flip-card-back flex flex-col items-center justify-center p-8 text-center">
          <h3 className="font-display text-2xl font-bold text-[var(--fg)] mb-4">{project.title}</h3>
          <p className="text-[var(--muted)] mb-6">{project.description}</p>
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[var(--accent)] text-[var(--accent)] font-semibold uppercase text-sm hover:bg-[var(--accent)] hover:text-[var(--bg)] transition-all">
            View Project
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-sm uppercase tracking-[0.3em] mb-4 text-[var(--accent)]">Portfolio</p>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl">
            Live <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-[var(--muted)]">Click on cards to flip and see project details.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <FlipCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}