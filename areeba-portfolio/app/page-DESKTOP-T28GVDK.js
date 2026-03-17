"use client";
import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

//--- DATA ---
const projects = [
  { title: 'E-Commerce Store', desc: 'Responsive e-commerce page with filtering and cart.', tags: ['HTML', 'CSS', 'JS'], link: 'https://rapuenzelareeba-droid.github.io/Design-a-Simple-E-commerce-Page/', img: 'https://z-cdn-media.chatglm.cn/files/9ac2484a-02f5-4913-9c40-0b1f04131f42.png' },
  { title: 'Animated Login Form', desc: 'Modern animated login form with transitions.', tags: ['HTML', 'CSS'], link: 'https://rapuenzelareeba-droid.github.io/Animated-Login-Form/', img: 'https://z-cdn-media.chatglm.cn/files/b944bc18-0f0d-472b-a9a2-d59469f71eb3.png' },
  { title: 'Calculator App', desc: 'Sleek calculator with beautiful theme.', tags: ['HTML', 'CSS', 'JS'], link: 'https://rapuenzelareeba-droid.github.io/Calculator-A/', img: 'https://z-cdn-media.chatglm.cn/files/17de29d3-0981-49af-8cea-155232d3ec2c.png' },
  { title: 'Web Application', desc: 'Full-stack app deployed on Netlify.', tags: ['React', 'API'], link: 'https://fabulous-cat-d387bd.netlify.app/', img: 'https://z-cdn-media.chatglm.cn/files/85bcacfc-ca15-424e-9cd9-1d231d54c309.png' },
  { title: 'API Web App', desc: 'Full-stack app on Vercel.', tags: ['Next.js', 'API'], link: 'https://apiweb-xi.vercel.app/', img: 'https://z-cdn-media.chatglm.cn/files/5254b45f-5c9b-4ce0-ba09-73a84dc5a562.png' },
  { title: 'Health App', desc: 'Health tracking UI design.', tags: ['Figma', 'UI'], link: 'https://www.figma.com/design/6XDx7lC6QLY8hIvDWiQZiz/Areeba', img: 'https://z-cdn-media.chatglm.cn/files/0c47b4ed-1bc0-4754-b758-a1ba9fd17ecb.png' },
];

const certificates = [
  { title: 'Frontend Dev', issuer: 'Apexcify', date: 'Nov 2025', cat: 'intern', img: 'https://z-cdn-media.chatglm.cn/files/4a8a0b0a-94f4-49e5-824b-9657e649a611.png' },
  { title: 'Frontend Dev', issuer: 'CodeAlpha', date: 'Oct 2025', cat: 'intern', img: 'https://z-cdn-media.chatglm.cn/files/838f6327-a68e-4f87-9266-5cfd7ace7890.png' },
  { title: 'Web Dev', issuer: 'CodeAlpha', date: 'Oct 2025', cat: 'intern', img: 'https://z-cdn-media.chatglm.cn/files/615df1f3-2bdb-4e7d-b299-c350901f97e2.png' },
  { title: 'HTML Essentials', issuer: 'Cisco', date: 'Dec 2025', cat: 'cisco', img: 'https://z-cdn-media.chatglm.cn/files/4723e1a3-89b7-4f72-bfab-a9bd88bdf9e2.png' },
  { title: 'CSS Essentials', issuer: 'Cisco', date: 'Dec 2025', cat: 'cisco', img: 'https://z-cdn-media.chatglm.cn/files/c8b2ed7b-c22b-4d6b-93c6-02cf0d58e6b2.png' },
  { title: 'JS Essentials', issuer: 'Cisco', date: 'Dec 2025', cat: 'cisco', img: 'https://z-cdn-media.chatglm.cn/files/0fb78a79-d8e9-4bc6-983c-57d0ec41a01a.png' },
];

const skills = [
  { name: 'HTML5', level: 95 }, { name: 'CSS3', level: 90 }, { name: 'JavaScript', level: 85 },
  { name: 'React.js', level: 80 }, { name: 'Next.js', level: 75 }, { name: 'TypeScript', level: 70 },
  { name: 'Node.js', level: 70 }, { name: 'Tailwind', level: 90 }, { name: 'Figma', level: 85 },
];

//--- COMPONENTS ---

// 1. Animated Counter
function Counter({ end, duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  
  useEffect(() => {
    const el = ref.current;
    let start = 0;
    const animate = () => {
      const inc = end / (duration * 60);
      if (start < end) {
        start += inc;
        setCount(Math.floor(start));
        requestAnimationFrame(animate);
      } else setCount(end);
    };
    
    // Trigger on scroll
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) animate();
    }, { threshold: 0.5 });
    
    if (el) observer.observe(el);
    return () => { if(el) observer.unobserve(el); };
  }, [end, duration]);

  return <span ref={ref}>{count}+</span>;
}

// 2. Navbar
function Navbar({ theme, toggle }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4 backdrop-blur-lg border-b border-[var(--border)]" style={{background: 'var(--bg)'}}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="text-2xl font-bold"><span className="gradient-text">A.</span></a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm uppercase text-[var(--muted)] hover:text-[var(--fg)]">About</a>
          <a href="#projects" className="text-sm uppercase text-[var(--muted)] hover:text-[var(--fg)]">Projects</a>
          <a href="#certificates" className="text-sm uppercase text-[var(--muted)] hover:text-[var(--fg)]">Certs</a>
          <button onClick={toggle} className="w-12 h-6 rounded-full bg-[var(--border)] relative">
            <div className={`w-5 h-5 rounded-full absolute top-0.5 transition-all ${theme === 'light' ? 'left-6 bg-[var(--accent)]' : 'left-0.5'}`}></div>
          </button>
        </div>
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>☰</button>
      </div>
      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[var(--bg)] z-40 flex flex-col items-center justify-center gap-8 ${open ? 'block' : 'hidden'}`}>
        <a href="#about" onClick={()=>setOpen(false)} className="text-2xl">About</a>
        <a href="#projects" onClick={()=>setOpen(false)} className="text-2xl">Projects</a>
        <a href="#contact" onClick={()=>setOpen(false)} className="text-2xl">Contact</a>
      </div>
    </nav>
  );
}

// 3. Hero
function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 relative">
      <div className="absolute inset-0 bg-dots opacity-10"></div>
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="reveal">
          <p className="text-[var(--muted)] uppercase tracking-widest mb-4">Full Stack Developer</p>
          <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-none mb-6">
            <span className="block text-[var(--fg)]">Areeba</span>
            <span className="block gradient-text">Furqan</span>
          </h1>
          <p className="text-[var(--muted)] text-lg max-w-md mb-8">Crafting digital experiences with modern technologies.</p>
          <a href="#projects" className="inline-block px-8 py-4 border-2 border-[var(--accent)] text-[var(--accent)] font-semibold hover:bg-[var(--accent)] hover:text-[var(--bg)] transition-all">View Projects</a>
        </div>
        <div className="hidden lg:flex justify-center">
          <div className="w-80 h-80 rounded-full border border-[var(--border)] flex items-center justify-center floating">
            <div className="w-60 h-60 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--warm)] flex items-center justify-center">
              <span className="text-6xl font-bold text-[var(--bg)]">AF</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 4. About (With Counter Animation)
function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        <div className="reveal">
          <h2 className="font-display text-4xl font-bold mb-8">Turning Ideas Into <span className="gradient-text">Reality</span></h2>
          <p className="text-[var(--muted)] text-lg leading-relaxed mb-8">
            I'm a passionate Full Stack Developer with 4 internships. Currently pursuing Web & App Development from SMIT. I specialize in building modern web applications.
          </p>
        </div>
        <div className="reveal grid grid-cols-3 gap-8 text-center">
          <div className="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)]">
            <p className="font-display text-4xl font-bold text-[var(--accent)]"><Counter end={4} /></p>
            <p className="text-[var(--muted)] mt-2 text-sm">Internships</p>
          </div>
          <div className="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)]">
            <p className="font-display text-4xl font-bold text-[var(--warm)]"><Counter end={15} /></p>
            <p className="text-[var(--muted)] mt-2 text-sm">Technologies</p>
          </div>
          <div className="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)]">
            <p className="font-display text-4xl font-bold text-[var(--accent)]"><Counter end={8} /></p>
            <p className="text-[var(--muted)] mt-2 text-sm">Certificates</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// 5. Skills
function Skills() {
  return (
    <section id="skills" className="py-32 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl font-bold text-center mb-16">Skills & <span className="gradient-text">Technologies</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((s, i) => (
            <div key={i} className="reveal p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--accent)] transition-all">
              <div className="flex justify-between mb-2">
                <span className="font-semibold">{s.name}</span>
                <span className="text-[var(--muted)] text-sm">{s.level}%</span>
              </div>
              <div className="w-full h-1 bg-[var(--border)] rounded-full">
                <div className="h-full rounded-full gradient-text" style={{width: `${s.level}%`, background: 'linear-gradient(90deg, var(--accent), var(--warm))'}}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 6. Projects (With Images)
function Projects() {
  const [flipped, setFlipped] = useState(null);
  
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl font-bold text-center mb-16">Live <span className="gradient-text">Projects</span></h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="flip-card-container reveal" onClick={() => setFlipped(flipped === i ? null : i)}>
              <div className={`flip-card ${flipped === i ? 'flipped' : ''}`}>
                <div className="flip-card-front">
                  <span className="absolute top-4 right-4 bg-[var(--accent)] text-[var(--bg)] px-3 py-1 rounded-full text-xs font-bold z-10">Live</span>
                  {/* IMAGE ADDED */}
                  <img src={p.img} alt={p.title} className="w-full h-[60%] object-cover" />
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold mb-2">{p.title}</h3>
                    <div className="flex gap-2 flex-wrap">
                      {p.tags.map(t => <span key={t} className="text-xs px-2 py-1 border border-[var(--accent)]/30 text-[var(--accent)] rounded-full">{t}</span>)}
                    </div>
                  </div>
                </div>
                <div className="flip-card-back flex flex-col items-center justify-center p-8 text-center">
                  <h3 className="font-display text-2xl font-bold mb-4">{p.title}</h3>
                  <p className="text-[var(--muted)] mb-6">{p.desc}</p>
                  <a href={p.link} target="_blank" className="px-6 py-2 border-2 border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)] transition-all">View</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 7. Certificates (With Images)
function Certificates() {
  return (
    <section id="certificates" className="py-32 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl font-bold text-center mb-16">Certificates & <span className="gradient-text">Credentials</span></h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((c, i) => (
            <div key={i} className="reveal rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] transition-all group">
              {/* IMAGE ADDED */}
              <div className="relative h-48 overflow-hidden">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${c.cat === 'cisco' ? 'bg-blue-600 text-white' : 'bg-[var(--accent)] text-[var(--bg)]'}`}>
                  {c.cat === 'cisco' ? 'Cisco' : 'Verified'}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold">{c.title}</h3>
                <p className="text-[var(--accent)] text-sm">{c.issuer}</p>
                <p className="text-[var(--muted)] text-xs mt-2">{c.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 8. Contact
function Contact() {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display text-4xl font-bold mb-8">Let's Work <span className="gradient-text">Together</span></h2>
        <p className="text-[var(--muted)] mb-12">Feel free to reach out for collaborations or just a friendly hello.</p>
        
        <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
          <a href="mailto:rapuenzelareeba@gmail.com" className="flex items-center gap-3 text-[var(--fg)] hover:text-[var(--accent)]">
            <span className="w-12 h-12 rounded-full border border-[var(--border)] flex items-center justify-center">✉️</span>
            <span>rapuenzelareeba@gmail.com</span>
          </a>
          <a href="https://linkedin.com/in/areeba-furqan-74254b25a" target="_blank" className="flex items-center gap-3 text-[var(--fg)] hover:text-[var(--accent)]">
            <span className="w-12 h-12 rounded-full border border-[var(--border)] flex items-center justify-center">in</span>
            <span>LinkedIn Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
}

//--- MAIN PAGE ---
export default function Home() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    // GSAP Reveal Animation
    gsap.utils.toArray('.reveal').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('light');
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <main className="relative">
      <Navbar theme={theme} toggle={toggleTheme} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Contact />
      
      <footer className="py-8 border-t border-[var(--border)] text-center text-[var(--muted)] text-sm">
        2024 Areeba Furqan. All rights reserved.
      </footer>
    </main>
  );
}