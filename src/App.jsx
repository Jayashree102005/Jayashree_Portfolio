import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp, ArrowUpRight, Award, Briefcase, Check, ChevronLeft, ChevronRight, Copy, Download, Github,
  GraduationCap, Linkedin, Mail, MapPin, Menu, Moon, Sparkles, Sun, X,
} from 'lucide-react';
import AnimatedAvatar from './components/AnimatedAvatar';
import GlitterCursor from './components/GlitterCursor';
import SmoothScroll from './components/SmoothScroll';
import ToolkitShowcase from './components/ToolkitShowcase';
import { certificates, education, experience, profile, projects, techStack } from './data/portfolioData';

const ROLES = ['Web Developer', 'Frontend Developer', 'Full Stack Developer'];
const NAV = [['about', 'About'], ['stack', 'Toolkit'], ['projects', 'Projects'], ['experience', 'Experience'], ['certs', 'Certificates'], ['contact', 'Contact']];

function Typer({ words }) {
  const [i, setI] = useState(0);
  const [t, setT] = useState('');
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i];
    const d = !del && t === w ? 1400 : del ? 40 : 85;
    const id = setTimeout(() => {
      if (!del && t === w) setDel(true);
      else if (del && t === '') { setDel(false); setI((i + 1) % words.length); }
      else setT(del ? w.slice(0, t.length - 1) : w.slice(0, t.length + 1));
    }, d);
    return () => clearTimeout(id);
  }, [t, del, i, words]);
  return <>{t}<span className="caret" /></>;
}

const Mock = ({ id }) => (
  <div className="mock">
    <div className="mbar"><i /><i /><i /></div>
    {id === 'zoven' ? (
      <div className="grid grid-cols-3 gap-2 p-3">
        {[0, 1, 2, 3, 4, 5].map((n) => <div key={n} className="t"><b style={{ width: `${40 + (n * 13) % 50}%` }} /></div>)}
      </div>
    ) : (
      <div className="flex h-[150px] items-end gap-2 p-3">
        {[45, 75, 55, 95, 65, 85, 50].map((h, n) => <div key={n} className="bar" style={{ height: `${h}%`, animationDelay: `${n * 0.18}s` }} />)}
      </div>
    )}
  </div>
);


const EXT = ['png', 'jpg', 'jpeg', 'webp'];
function Shot({ base, alt, children }) {
  const [n, setN] = useState(0);
  if (n >= EXT.length) return children;
  return <img src={`${base}.${EXT[n]}`} alt={alt} loading="lazy" onError={() => setN(n + 1)} className="shot" />;
}

function Tilt({ children }) {
  const r = useRef();
  const mv = (e) => {
    const b = r.current.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    r.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  };
  return <div ref={r} onMouseMove={mv} onMouseLeave={() => { r.current.style.transform = ''; }} style={{ transition: 'transform .25s ease-out' }}>{children}</div>;
}

function Case({ p, flip, onOpen }) {
  const feats = p.highlights ?? p.sections.flatMap((s) => s.items).slice(0, 4).map((f) => f.label);
  const cardStack = p.cardStack ?? p.stack.slice(0, 6);
  const name = p.title.split(' – ')[0];
  return (
    <div className={`case rv ${flip ? 'flip' : ''}`}>
      <span className={`wm ${flip ? 'left-0' : 'right-0'}`} aria-hidden="true">{name}</span>
      <div className="shotcol relative z-10">
        <Tilt>
          <div className="relative">
            <div className="pointer-events-none absolute -top-[3.5rem] right-3 z-20 sm:-top-[5.6rem] sm:right-6">
              <AnimatedAvatar
                animatedSrc="/images/project-anim.webp" staticSrc="/images/project.webp" videoSrc="/videos/project.webm"
                alt="Jayashree chibi avatar sitting on project card" className="h-20 w-20 object-contain sm:h-32 sm:w-32"
              />
            </div>
            <div className="frame">
              <div className="fbar"><i /><i /><i /><em>{name.toLowerCase()}</em></div>
              <Shot base={`/images/projects/${p.id}`} alt={`${name} screenshot`}><Mock id={p.id} /></Shot>
            </div>
          </div>
        </Tilt>
      </div>
      <div className="relative z-10">
        <p className="eyebrow">{p.badge}</p>
        <h3 className="mt-3 text-3xl leading-tight sm:text-4xl lg:text-5xl">{p.title}</h3>
        <p className="mt-4 max-w-lg leading-relaxed mute">{p.tagline}</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">{feats.map((label) => <li key={label} className="hlt"><Check size={14} />{label}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-1.5">{cardStack.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        <div className="mt-7 flex flex-wrap gap-3">
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn">View live <ArrowUpRight size={15} /></a>
          )}
          <button onClick={onOpen} className={p.liveUrl ? 'btn btn2' : 'btn'}>Feature breakdown <ArrowUpRight size={15} /></button>
          <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn btn2"><Github size={15} />GitHub</a>
        </div>
      </div>
    </div>
  );
}

const CertArt = ({ c }) => (
  <div className="flex h-[86%] w-[88%] flex-col items-center justify-center rounded-lg border-[3px] border-double border-[#9B5CFF] bg-white/70 p-4 text-center text-[#2A1058]">
    <Award className="text-[#7A2CF0]" size={30} />
    <p className="script mt-1 text-2xl text-[#7A2CF0]">Certificate of completion</p>
    <p className="mt-1 font-serif text-lg leading-tight">{c.title}</p>
    <p className="mt-2 text-[11px] uppercase tracking-[.18em] opacity-70">{c.issued}</p>
  </div>
);

export default function App() {
  const [dark, setDark] = useState(true);
  const [sel, setSel] = useState(null);
  const [certSel, setCertSel] = useState(null);
  const [copied, setCopied] = useState(false);
  const [cid, setCid] = useState(null);
  const [act, setAct] = useState('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const hero = useRef(), glow = useRef(), bar = useRef();

  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);

  useEffect(() => {
    const mv = (e) => {
      glow.current.style.transform = `translate(${e.clientX - 190}px,${e.clientY - 190}px)`;
      const h = hero.current;
      if (h) {
        const r = h.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) {
          const clamp = (v) => Math.max(-1, Math.min(1, v));
          h.style.setProperty('--mx', clamp(((e.clientX - r.left) / r.width - 0.5) * 2));
          h.style.setProperty('--my', clamp(((e.clientY - r.top) / r.height - 0.5) * 2));
        } else {
          h.style.setProperty('--mx', 0);
          h.style.setProperty('--my', 0);
        }
      }
    };
    const sc = () => {
      const d = document.documentElement;
      bar.current.style.transform = `scaleX(${d.scrollTop / (d.scrollHeight - d.clientHeight || 1)})`;
    };
    window.addEventListener('mousemove', mv);
    window.addEventListener('scroll', sc, { passive: true });
    const rv = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach((el) => rv.observe(el));
    const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAct(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    ['top', ...NAV.map(([id]) => id)].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => { window.removeEventListener('mousemove', mv); window.removeEventListener('scroll', sc); rv.disconnect(); spy.disconnect(); };
  }, []);

  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') {
        setSel(null);
        setCertSel(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const copy = () => { navigator.clipboard?.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const mailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

  return (
    <div>
      <SmoothScroll />
      <GlitterCursor />
      <div ref={bar} className="prog" />
      <div ref={glow} className="glow" />

      {/* NAV: floating pill */}
      <header className="nav glass">
        <a href="#top" aria-label="Jayashree Kannan home" className="inline-flex items-center font-mono text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
          <span className="text-[var(--pri)]">&lt;</span>
          <span className="script px-0.5 text-2xl leading-none sm:text-3xl">Jk</span>
          <span className="text-[var(--pri)]">/&gt;</span>
        </a>
        <nav className="hidden items-center gap-5 lg:flex">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={`lk ${act === id ? 'on' : ''}`}>{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setDark(!dark)} aria-label="Toggle dark mode" className="ico hidden !h-10 !w-10 lg:grid">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href="/Jayashree_Kannan_Resume.pdf" download="Jayashree_Kannan_Resume.pdf" className="btn btn2 hidden !px-4 !py-2.5 lg:inline-flex">
            <Download size={14} />Resume
          </a>
          <a href={mailUrl} target="_blank" rel="noreferrer" className="btn hidden !px-4 !py-2.5 lg:inline-flex">
            Hire me <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="ico !h-10 !w-10 lg:hidden"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </header>

      {/* MOBILE / TABLET NAV DRAWER */}
      {menuOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px] lg:hidden" onClick={() => setMenuOpen(false)} aria-hidden="true" />
          <div className="fixed inset-x-3 top-[4.4rem] z-50 rounded-3xl p-4 shadow-2xl glass sm:left-1/2 sm:right-auto sm:top-[4.8rem] sm:w-[min(95vw,1080px)] sm:-translate-x-1/2 sm:p-5 lg:hidden">
          <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                  act === id ? 'bg-[var(--pri)] text-[var(--bg)]' : 'bg-[var(--bg)]/70 text-[var(--ink)] hover:bg-[var(--soft)]'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2.5 border-t border-[var(--line)] pt-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setDark(!dark)}
              aria-label="Toggle dark mode"
              className="btn btn2 w-full justify-center whitespace-nowrap !px-4 !py-2.5 sm:w-auto"
            >
              {dark ? <Sun size={15} className="shrink-0" /> : <Moon size={15} className="shrink-0" />}
              <span>{dark ? 'Light theme' : 'Dark theme'}</span>
            </button>
            <a
              href="/Jayashree_Kannan_Resume.pdf"
              download="Jayashree_Kannan_Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="btn btn2 w-full justify-center whitespace-nowrap !py-2.5 sm:flex-1"
            >
              <Download size={15} className="shrink-0" />
              <span>Resume</span>
            </a>
            <a
              href={mailUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn w-full justify-center whitespace-nowrap !py-2.5 sm:flex-1"
            >
              <span>Hire me</span>
              <ArrowUpRight size={15} className="shrink-0" />
            </a>
          </div>
          </div>
        </>
      )}

      <main>
        {/* HERO: parallax layers react to the mouse */}
        <section id="top" ref={hero} className="hero relative overflow-hidden pb-14 pt-24 sm:pb-24 sm:pt-32 md:pt-36">
          {/* Decorative 4-point stars */}
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-[38%] top-[24%] hidden h-4 w-4 text-[#D8B4FE] opacity-85 md:block" style={{ animation: 'float 4.2s ease-in-out infinite' }} fill="currentColor" aria-hidden="true">
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5Z" />
          </svg>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-[48%] top-[19%] hidden h-5 w-5 text-[#E9D5FF] opacity-90 md:block" style={{ animation: 'float 5s ease-in-out .6s infinite' }} fill="currentColor" aria-hidden="true">
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5Z" />
          </svg>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-[8%] top-[26%] hidden h-3.5 w-3.5 text-[#C084FC] opacity-80 md:block" style={{ animation: 'float 4.6s ease-in-out 1.1s infinite' }} fill="currentColor" aria-hidden="true">
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5Z" />
          </svg>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute bottom-[16%] right-[7%] hidden h-4 w-4 text-[#F5D0FE] opacity-85 md:block" style={{ animation: 'float 4.8s ease-in-out .4s infinite' }} fill="currentColor" aria-hidden="true">
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5Z" />
          </svg>

          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:gap-14 md:grid-cols-12">
            <div className="md:col-span-6">
              <span className="pill"><i className="dot" />Open to opportunities</span>
              <h1 className="mt-6 text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
                <span className="block">Jayashree</span>
                <span className="grad block">Kannan</span>
              </h1>
              <p className="script mt-3 min-h-[1.15em] text-2xl text-[var(--pri)] sm:text-4xl lg:text-5xl">
                <Typer words={ROLES} />
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed mute sm:text-lg">{profile.heroSubheadline}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a href="#projects" className="btn">Explore my projects <ArrowUpRight size={16} /></a>
                <a href={mailUrl} target="_blank" rel="noreferrer" className="btn btn2">Say hello</a>
              </div>
              <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium mute">
                <MapPin size={14} className="text-[var(--pri)]" />
                {profile.location}
              </p>
            </div>

            <div className="relative flex items-center justify-center md:col-span-6">
              {/* Outer concentric glow ring */}
              <div className="relative flex h-[270px] w-[270px] items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(155,92,255,0.28)_0%,rgba(109,40,217,0.16)_58%,transparent_74%)] sm:h-[340px] sm:w-[340px] md:h-[320px] md:w-[320px] lg:h-[420px] lg:w-[420px] xl:h-[440px] xl:w-[440px]">
                {/* Subtle orbital ring */}
                <div className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[#C9A8FF]/35" style={{ animation: 'spin 40s linear infinite' }} aria-hidden="true" />
                <div className="pointer-events-none absolute inset-0 rounded-full border border-[#C9A8FF]/15" aria-hidden="true" />

                {/* Inner glowing purple circle */}
                <div className="relative flex h-[230px] w-[230px] items-end justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_38%_30%,#E9D5FF_0%,#9B5CFF_48%,#4C1D95_100%)] shadow-[0_0_70px_-10px_rgba(168,85,247,0.65),inset_0_0_0_1px_rgba(255,255,255,0.25)] sm:h-[290px] sm:w-[290px] md:h-[275px] md:w-[275px] lg:h-[360px] lg:w-[360px] xl:h-[375px] xl:w-[375px]">
                  <div className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.26)_0%,transparent_68%)]" aria-hidden="true" />
                  <div className="layer translate-y-2 sm:translate-y-3" style={{ '--k': 1.4, position: 'relative' }}>
                    <AnimatedAvatar
                      animatedSrc="/images/hero-wave.webp" staticSrc="/images/hero.webp" videoSrc="/videos/hero-wave.webm"
                      alt="Jayashree Kannan chibi avatar waving" float wrapperClassName="inline-block"
                      className="h-56 w-56 object-contain drop-shadow-[0_22px_30px_rgba(42,16,88,.45)] [mask-image:linear-gradient(to_bottom,black_84%,transparent_99%)] sm:h-[18.5rem] sm:w-[18.5rem] md:h-[17.5rem] md:w-[17.5rem] lg:h-[23rem] lg:w-[23rem] xl:h-[24.5rem] xl:w-[24.5rem]"
                    />
                  </div>
                </div>

                {/* Aligned floating Hi there! speech badge */}
                <span
                  className="pointer-events-none absolute left-3 top-12 z-20 rounded-2xl rounded-br-sm border border-[#E9D5FF]/60 bg-white px-4 py-2 text-xs font-bold text-[#2A1058] shadow-[0_14px_28px_-8px_rgba(0,0,0,0.45)] sm:left-5 sm:top-16 sm:text-sm"
                  style={{ animation: 'float 3.6s ease-in-out infinite' }}
                >
                  Hi there! 👋
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marq script" aria-hidden="true">
          <div>{Array.from({ length: 16 }).map((_, i) => <span key={i}>{['MERN Stack', 'React & Node.js', 'Clean UI & APIs', 'Full Stack Apps'][i % 4]}<Sparkles size={20} /></span>)}</div>
        </div>

        {/* ABOUT: centered video showcase + bio + highlights */}
        <section id="about" className="overflow-hidden py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="shell rv p-4 sm:p-8 md:p-10 lg:p-12">
              <div className="text-center">
                <p className="eyebrow">About me</p>
                <h2 className="mt-3 text-3xl sm:text-5xl lg:text-6xl">A little about <span className="script text-[var(--pri)]">me</span></h2>
              </div>

              <div className="mt-10 grid items-center gap-10 md:grid-cols-12">
                <div className="relative md:col-span-6">
                  <div className="pointer-events-none absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr from-[#9B5CFF]/30 via-[#C084FC]/20 to-transparent blur-xl" aria-hidden="true" />
                  <div className="relative overflow-hidden rounded-[1.8rem] border-2 border-[var(--line)] bg-[#1B0848] shadow-[0_24px_55px_-20px_var(--glow)]">
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#C9A8FF]/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#C9A8FF]/50" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#C9A8FF]/30" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#E4D3FF]/90">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4ADE80]" />
                        coding.mp4
                      </span>
                    </div>
                    <AnimatedAvatar
                      animatedSrc="/images/about-coding.jpg" staticSrc="/images/about-coding.jpg" videoSrc="/videos/about-me.mp4"
                      alt="Jayashree coding on her laptop" className="block h-[220px] w-full bg-[#1B0848] object-cover sm:h-[320px] md:h-[300px] lg:h-[390px]"
                    />
                  </div>
                  <div className="note">{profile.location}</div>
                </div>

                <div className="space-y-4 md:col-span-6">
                  <h3 className="text-2xl leading-tight sm:text-3xl lg:text-4xl">
                    Turning Ideas Into <span className="script text-[var(--pri)]">Digital Experiences</span>
                  </h3>
                  {profile.aboutParagraphs.map((p, i) => <p key={i} className="leading-relaxed mute">{p}</p>)}
                </div>
              </div>

              <div className="mt-10 grid items-stretch gap-4 md:grid-cols-12">
                <div className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-[#9B5CFF] to-[#4C1D95] p-5 text-white shadow-[0_18px_36px_-18px_var(--glow)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_48px_-16px_var(--glow)] md:col-span-5">
                  <p className="text-sm font-bold opacity-80">Currently building</p>
                  <p className="mt-1.5 text-sm leading-relaxed">Working as a <b>Web Developer (MERN Stack)</b> at <b>Helios Business Solutions, Chennai</b>, crafting responsive interfaces, scalable REST APIs, and end-to-end web products.</p>
                </div>
                <div className="flex flex-col justify-between gap-3 md:col-span-7">
                  {education.map((e) => (
                    <div key={e.institution} className="group flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--pri)] hover:shadow-[0_16px_32px_-18px_var(--glow)]">
                      <GraduationCap className="mt-0.5 shrink-0 text-[var(--pri)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" size={20} />
                      <div>
                        <p className="text-sm font-bold">{e.degree}</p>
                        <p className="mt-0.5 text-xs mute">{e.institution}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <span className="tag">{e.year}</span>
                          {e.grade && <span className="tag">{e.grade}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TOOLKIT: animated showcase */}
        <ToolkitShowcase techStack={techStack} />

        {/* PROJECTS: case studies */}
        <section id="projects" className="band relative overflow-hidden py-16 sm:py-24">
          <div className="aurora" style={{ width: 420, height: 420, right: '-8%', top: '10%', background: '#8B3DFF' }} />
          <div className="relative mx-auto max-w-6xl px-5">
            <div>
              <p className="eyebrow">Featured work</p>
              <h2 className="mt-3 text-3xl sm:text-5xl lg:text-6xl">Projects I&apos;ve <span className="script text-[var(--pri)]">built</span></h2>
              <p className="mt-3 max-w-xl text-sm mute">End-to-end full-stack applications for real business workflows. Open any project to see every feature.</p>
            </div>
            <div className="mt-14 space-y-16 sm:mt-20 sm:space-y-24 lg:space-y-28">
              {projects.map((p, i) => <Case key={p.id} p={p} flip={i % 2 === 1} onOpen={() => setSel(p)} />)}
            </div>
          </div>
        </section>

        {/* EXPERIENCE: cards stack on top of each other as you scroll */}
        <section id="experience" className="overflow-x-clip py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-5">
            <p className="eyebrow rv">Where I&apos;ve worked</p><h2 className="rv mt-3 text-3xl sm:text-5xl lg:text-6xl">Career <span className="script text-[var(--pri)]">journey</span></h2>
            <div className="mt-12 md:mt-20 lg:mt-24">
              {experience.map((j, i) => (
                <div key={j.role + j.company} className="pb-6 md:sticky md:pb-10" style={{ top: 168 + i * 44, zIndex: i + 1 }}>
                  <article className="xcard" style={i % 2 ? { background: 'var(--soft)' } : undefined}>
                    <span className="ribbon">{j.period}</span>
                    {i === 0 && (
                      <div className="pointer-events-none absolute -top-[7.8rem] right-6 hidden sm:block">
                        <AnimatedAvatar
                          animatedSrc="/images/experience-anim.webp" staticSrc="/images/experience.webp" videoSrc="/videos/experience.webm"
                          alt="Jayashree chibi avatar sitting on card edge" className="h-44 w-44 object-contain"
                        />
                      </div>
                    )}
                    <div className="mt-8 flex flex-wrap items-center gap-2">
                      <h3 className="text-2xl sm:text-3xl">{j.role}</h3>
                      <span className="tag">{j.type}</span>
                    </div>
                    <p className="mt-1 font-bold text-[var(--pri)]">
                      {j.companyUrl ? <a href={j.companyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">{j.company}<ArrowUpRight size={14} /></a> : j.company}
                    </p>
                    <p className="mt-0.5 text-xs mute">{j.location}</p>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed mute">{j.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">{j.tech.map((t) => <span key={t} className="tag bg-[var(--bg)]">{t}</span>)}</div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certs" className="dots relative overflow-hidden bg-[var(--bg2)] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center">
              <p className="eyebrow rv">Learning, verified</p>
              <div className="rv mt-3 flex flex-wrap items-center justify-center gap-3 sm:gap-4" style={{ '--d': '.1s' }}>
                <AnimatedAvatar
                  animatedSrc="/images/certification-anim.webp"
                  staticSrc="/images/certification.webp"
                  videoSrc="/videos/certification.webm"
                  alt="Jayashree chibi avatar holding certificate"
                  float
                  className="h-24 w-24 object-contain drop-shadow-[0_14px_24px_rgba(42,16,88,0.45)] sm:h-36 sm:w-36 lg:h-40 lg:w-40"
                />
                <h2 className="text-3xl sm:text-5xl lg:text-6xl">Licenses &amp; <span className="script text-[var(--pri)]">certifications</span></h2>
              </div>
            </div>
            <div className="mt-12 grid gap-7 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((c, i) => (
                <article key={c.id} className="cert rv flex flex-col" style={{ '--rot': ['-2.5deg', '0deg', '2.5deg'][i % 3], '--d': `${i * 0.15}s` }}>
                  <button
                    type="button"
                    onClick={() => setCertSel(c)}
                    aria-label={`View ${c.title} certificate`}
                    className="cimg group w-full cursor-zoom-in"
                  >
                    <Shot base={`/images/certificates/${c.id}`} alt={`${c.title} certificate`}><CertArt c={c} /></Shot>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tag">{c.partner} certification</span>
                      <span className="tag">{c.issued}</span>
                    </div>
                    <h3 className="mt-3 text-2xl leading-snug">{c.title}</h3>
                    <p className="mt-1 text-sm mute">{c.issuer}</p>
                    <p className="mt-3 text-xs mute">Skills: <b className="font-medium text-[var(--ink)]">{c.skill}</b></p>
                    <button onClick={() => { navigator.clipboard?.writeText(c.credentialId); setCid(c.id); setTimeout(() => setCid(null), 1800); }} className="mt-1 inline-flex items-center gap-1.5 break-all text-left text-xs mute hover:text-[var(--pri)]">
                      Credential ID {c.credentialId} {cid === c.id ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                    <div className="mt-auto pt-4">
                      <a href={`https://www.coursera.org/account/accomplishments/records/${c.credentialId}`} target="_blank" rel="noreferrer" className="btn !py-2.5">Show credential <ArrowUpRight size={14} /></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="band relative overflow-hidden pt-20 sm:pt-28">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="absolute left-0 top-0 z-10 h-12 w-full" aria-hidden="true">
            <path style={{ fill: 'var(--bg2)' }} d="M0 0H1440V24C1320 70 1190 4 1040 30S760 70 580 28 220 0 0 34Z" />
          </svg>
          <div className="aurora" style={{ width: 420, height: 420, left: '-8%', top: '20%', background: '#8B3DFF' }} />
          <div className="aurora" style={{ width: 320, height: 320, right: '-4%', bottom: '10%', background: '#C27BFF', animationDelay: '-7s' }} />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 sm:gap-14 sm:pb-24 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow rv">Let&apos;s connect</p>
              <h2 className="rv mt-4 text-3xl leading-[1.08] sm:text-5xl lg:text-6xl xl:text-7xl" style={{ '--d': '.1s' }}>Let&apos;s create something <span className="script text-[var(--pri)]">amazing together.</span></h2>
              <p className="rv mt-5 max-w-lg leading-relaxed mute" style={{ '--d': '.2s' }}>Looking for a Full Stack / MERN Developer or want to collaborate on a web app? Feel free to reach out anytime.</p>
              <div className="rv mt-8 flex flex-wrap items-center gap-3" style={{ '--d': '.3s' }}>
                <a href={mailUrl} target="_blank" rel="noreferrer" className="btn"><Mail size={15} />Say hello</a>
                <button onClick={copy} className="btn btn2">{copied ? <><Check size={14} />Copied</> : <><Copy size={14} />Copy email</>}</button>
              </div>
            </div>
            <div className="rv relative md:col-span-5" style={{ '--d': '.2s' }}>
              <div className="relative">
                <div className="glass rounded-[2rem] px-5 py-2 sm:px-7">
                  <div className="crow"><span className="cico"><Mail size={18} /></span><div><p className="eyebrow">Email</p><a href={`mailto:${profile.email}`} className="break-all text-sm hover:underline">{profile.email}</a></div></div>
                  <div className="crow"><span className="cico"><MapPin size={18} /></span><div><p className="eyebrow">Based in</p><p className="text-sm">{profile.location}</p></div></div>
                  <div className="crow" style={{ borderBottom: 0 }}><span className="cico"><Briefcase size={18} /></span><div><p className="eyebrow">Currently</p><p className="text-sm">{profile.availability}</p></div></div>
                </div>
                <div className="pointer-events-none mt-6 flex justify-center lg:absolute lg:-right-8 lg:bottom-0 lg:z-20 lg:mt-0 xl:-right-16">
                  <AnimatedAvatar
                    animatedSrc="/images/contact-anim.webp"
                    staticSrc="/images/contact.webp"
                    videoSrc="/videos/contact.webm"
                    alt="Jayashree chibi avatar waving with envelope"
                    float
                    className="h-32 w-32 object-contain drop-shadow-[0_14px_24px_rgba(42,16,88,0.45)] sm:h-40 sm:w-40"
                  />
                </div>
                <div className="pointer-events-none absolute -right-4 -top-[5.5rem] z-10 hidden h-28 w-28 place-items-center text-[var(--pri)] lg:grid xl:-right-10 xl:-top-[6.25rem]">
                  <svg viewBox="0 0 200 200" className="spinslow absolute inset-0" aria-hidden="true">
                    <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
                    <text fill="currentColor" fontSize="17" fontWeight="600" letterSpacing="7.5">
                      <textPath href="#circ" textLength="472" lengthAdjust="spacing">LET&apos;S TALK • LET&apos;S BUILD • </textPath>
                    </text>
                  </svg>
                  <ArrowUpRight size={26} />
                </div>
              </div>
            </div>
          </div>
          <footer className="relative flex flex-col items-center justify-between gap-3 bg-[#1B0848] px-5 py-5 text-center text-xs text-[#E4D3FF] sm:flex-row sm:text-left">
            <span>© {new Date().getFullYear()} {profile.fullName}. Crafted with React &amp; Tailwind CSS.</span>
            <span className="flex items-center gap-3">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="ico !h-9 !w-9"><Linkedin size={15} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="ico !h-9 !w-9"><Github size={15} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="ico !h-9 !w-9"><Mail size={15} /></a>
              <a href="#top" aria-label="Back to top" className="ico !h-9 !w-9"><ArrowUp size={15} /></a>
            </span>
          </footer>
        </section>
      </main>

      {/* CERTIFICATE LIGHTBOX MODAL */}
      {certSel && (
        <div data-lenis-prevent className="fixed inset-0 z-[70] flex items-center justify-center bg-[#150A2C]/80 p-3 backdrop-blur-sm sm:p-4" onClick={() => setCertSel(null)}>
          <div role="dialog" aria-modal="true" className="shell modal-in max-h-[90vh] w-full max-w-4xl overflow-y-auto p-4 sm:p-7" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="tag">{certSel.partner} certification · {certSel.issued}</span>
                <h3 className="mt-2 text-xl sm:text-2xl">{certSel.title}</h3>
              </div>
              <button onClick={() => setCertSel(null)} aria-label="Close" className="ico !h-9 !w-9 shrink-0"><X size={16} /></button>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
              <Shot base={`/images/certificates/${certSel.id}`} alt={`${certSel.title} certificate`}><CertArt c={certSel} /></Shot>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT MODAL */}
      {sel && (
        <div data-lenis-prevent className="fixed inset-0 z-[70] flex items-center justify-center bg-[#150A2C]/75 p-3 backdrop-blur-sm sm:p-4" onClick={() => setSel(null)}>
          <div role="dialog" aria-modal="true" className="shell modal-in max-h-[88vh] w-full max-w-2xl overflow-y-auto p-5 sm:p-7" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div><span className="tag">{sel.badge}</span><h3 className="mt-2 text-xl sm:text-2xl">{sel.title}</h3></div>
              <button onClick={() => setSel(null)} aria-label="Close" className="ico !h-9 !w-9 shrink-0"><X size={16} /></button>
            </div>
            <p className="mt-4 text-sm leading-relaxed mute">{sel.description}</p>
            {sel.roles && (
              <div className="mt-5">
                <h4 className="text-sm font-bold text-[var(--pri)]">Role-based dashboards</h4>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {sel.roles.map((r) => <div key={r.name} className="rounded-2xl bg-[var(--soft)] p-3"><p className="font-bold">{r.name}</p><p className="mt-1 text-xs mute">{r.desc}</p></div>)}
                </div>
              </div>
            )}
            {sel.sections.map((s) => (
              <div key={s.heading} className="mt-5">
                <h4 className="text-sm font-bold text-[var(--pri)]">{s.heading}</h4>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  {s.items.map((it) => <div key={it.label} className="rounded-2xl border border-[var(--line)] p-3"><p className="text-sm font-bold">{it.label}</p><p className="mt-1 text-xs mute">{it.detail}</p></div>)}
                </div>
              </div>
            ))}
            <div className="mt-5">
              <h4 className="text-sm font-bold text-[var(--pri)]">Technologies used</h4>
              <div className="mt-2 flex flex-wrap gap-1.5">{sel.stack.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {sel.liveUrl && (
                <a href={sel.liveUrl} target="_blank" rel="noreferrer" className="btn !py-2.5">View live <ArrowUpRight size={15} /></a>
              )}
              <a href={sel.githubUrl} target="_blank" rel="noreferrer" className={sel.liveUrl ? 'btn btn2 !py-2.5' : 'btn !py-2.5'}><Github size={16} />View on GitHub</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
