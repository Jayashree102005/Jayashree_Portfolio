import React from 'react';
import {
  ArrowRight, Cloud, Code2, Cpu, Database, Layout, Monitor, Rocket,
  Server, Settings, ShieldCheck, Sparkles, Terminal, Wrench,
} from 'lucide-react';
import AnimatedAvatar from './AnimatedAvatar';
import { TechIcon } from './TechIcons';

const CATEGORY_META = {
  Frontend: { icon: Monitor, grad: 'from-[#7A2CF0] to-[#A855F7]' },
  Backend: { icon: Server, grad: 'from-[#6D28D9] to-[#8B5CF6]' },
  Database: { icon: Database, grad: 'from-[#7C3AED] to-[#C084FC]' },
  'Services & Auth': { icon: ShieldCheck, grad: 'from-[#6D28D9] to-[#A855F7]' },
  Deployment: { icon: Cloud, grad: 'from-[#7A2CF0] to-[#9333EA]' },
  CMS: { icon: Layout, grad: 'from-[#8B3DFF] to-[#C084FC]' },
  Tools: { icon: Wrench, grad: 'from-[#6D28D9] to-[#9B5CFF]' },
};

function TechCard({ group, className = '', delay = '0s' }) {
  const meta = CATEGORY_META[group.category] || { icon: Cpu, grad: 'from-[#7A2CF0] to-[#9B5CFF]' };
  const Icon = meta.icon;

  return (
    <div
      className={`rv group relative rounded-[1.6rem] border border-[var(--line)] bg-[var(--card)]/85 px-5 pb-5 pt-7 text-left shadow-[0_20px_50px_-24px_var(--glow)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_60px_-20px_var(--glow)] ${className}`}
      style={{ '--d': delay }}
    >
      <span className={`absolute -top-4 left-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${meta.grad} px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-[0_8px_20px_-6px_var(--glow)]`}>
        <Icon size={14} />
        {group.category}
      </span>
      <div className="flex flex-wrap gap-3">
        {group.items.map((item) => (
          <div
            key={item}
            className="flex min-w-[70px] flex-1 basis-[70px] flex-col items-center gap-1.5 rounded-2xl border border-transparent bg-[var(--bg)]/60 p-2.5 text-center transition-all duration-200 hover:scale-105 hover:border-[var(--line)] hover:bg-[var(--card)]"
          >
            <div className="flex h-10 w-10 items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <TechIcon name={item} className="h-9 w-9 drop-shadow-sm" />
            </div>
            <span className="text-[11px] font-semibold leading-tight text-[var(--ink)]">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CenterLaptop() {
  return (
    <div className="rv relative mx-auto flex h-[270px] w-full max-w-[440px] items-center justify-center sm:h-[380px] lg:h-[430px]" style={{ '--d': '.15s', perspective: '1000px' }}>
      {/* Soft radial aura */}
      <div className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(155,92,255,0.42)_0%,transparent_70%)] blur-xl" aria-hidden="true" />

      {/* Subtle animated orbital light ring */}
      <div className="pointer-events-none absolute h-52 w-64 -rotate-12 rounded-[100%] border border-[#C9A8FF]/55 shadow-[0_0_24px_rgba(155,92,255,0.35)] sm:h-72 sm:w-80 lg:h-64 lg:w-72 xl:h-72 xl:w-96" style={{ animation: 'spin 18s linear infinite' }} aria-hidden="true">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-br from-white via-[#C084FC] to-[#6D28D9] shadow-[0_0_14px_#A855F7] sm:h-3.5 sm:w-3.5" />
      </div>

      {/* 3D MacBook centerpiece (light & dark variants) */}
      <img
        src="/images/toolkit-laptop.jpg"
        alt="3D coding laptop on purple pedestal"
        loading="lazy"
        className="relative z-10 h-[240px] w-[240px] select-none object-contain [mask-image:radial-gradient(closest-side,black_58%,transparent_96%)] dark:hidden sm:h-[340px] sm:w-[340px] lg:h-[310px] lg:w-[310px] xl:h-[420px] xl:w-[420px]"
        style={{ animation: 'laptopSway 6s ease-in-out infinite' }}
      />
      <img
        src="/images/toolkit-laptop-dark.jpg"
        alt="3D coding laptop on purple pedestal"
        loading="lazy"
        className="relative z-10 hidden h-[240px] w-[240px] select-none object-contain [mask-image:radial-gradient(closest-side,black_58%,transparent_96%)] dark:block sm:h-[340px] sm:w-[340px] lg:h-[310px] lg:w-[310px] xl:h-[420px] xl:w-[420px]"
        style={{ animation: 'laptopSway 6s ease-in-out infinite' }}
      />
    </div>
  );
}

export default function ToolkitShowcase({ techStack }) {
  const byName = Object.fromEntries(techStack.map((g) => [g.category, g]));
  const leftCards = [byName.Frontend, byName.Database].filter(Boolean);
  const rightCards = [byName.Backend, byName.Tools].filter(Boolean);
  const extraCards = techStack.filter(
    (g) => !['Frontend', 'Database', 'Backend', 'Tools'].includes(g.category),
  );

  return (
    <section id="stack" className="relative overflow-hidden bg-[var(--bg2)] py-16 sm:py-24">
      <div className="aurora" style={{ width: 400, height: 400, left: '-8%', top: '4%', background: '#C9A8FF' }} />
      <div className="aurora" style={{ width: 340, height: 340, right: '-6%', bottom: '4%', background: '#9B5CFF', animationDelay: '-6s' }} />

      {/* Floating 3D decorative icons matching reference */}
      <div
        className="pointer-events-none absolute left-6 top-16 hidden h-12 w-12 -rotate-12 place-items-center rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#5B21B6] text-white shadow-[0_16px_28px_-10px_rgba(91,33,182,0.75)] lg:grid"
        style={{ animation: 'float 5s ease-in-out infinite' }}
        aria-hidden="true"
      >
        <Code2 size={22} />
      </div>
      <div
        className="pointer-events-none absolute right-10 top-24 hidden text-[#7A2CF0]/75 lg:block"
        style={{ animation: 'spin 18s linear infinite' }}
        aria-hidden="true"
      >
        <Settings size={44} strokeWidth={1.6} />
      </div>
      <div
        className="pointer-events-none absolute bottom-16 left-10 hidden h-12 w-12 rotate-12 place-items-center rounded-2xl bg-gradient-to-br from-[#7A2CF0] to-[#4C1D95] text-white shadow-[0_16px_28px_-10px_rgba(76,29,149,0.75)] lg:grid"
        style={{ animation: 'float 6s ease-in-out 1s infinite' }}
        aria-hidden="true"
      >
        <Terminal size={20} />
      </div>
      <Sparkles className="pointer-events-none absolute right-16 bottom-24 hidden text-[var(--pri)]/60 lg:block" size={20} style={{ animation: 'float 4s ease-in-out infinite' }} aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 text-center">
        {/* Top pill badge */}
        <div className="rv inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)]/80 px-4 py-1.5 text-xs font-bold tracking-wide text-[var(--ink)] shadow-sm backdrop-blur-sm">
          <Code2 size={14} className="text-[var(--pri)]" />
          <span>What I work with</span>
        </div>

        {/* Animated skills avatar + My toolkit heading */}
        <div className="rv mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4" style={{ '--d': '.1s' }}>
          <AnimatedAvatar
            animatedSrc="/images/skills-anim.webp"
            staticSrc="/images/skills.webp"
            videoSrc="/videos/skills.webm"
            alt="Jayashree chibi avatar in toolkit section"
            float
            className="h-24 w-24 object-contain drop-shadow-[0_14px_24px_rgba(42,16,88,0.45)] sm:h-32 sm:w-32 lg:h-36 lg:w-36"
          />
          <h2 className="text-4xl sm:text-5xl lg:text-6xl">
            My <span className="script text-[var(--pri)]">toolkit</span>
          </h2>
        </div>
        <p className="rv mx-auto mt-3 max-w-xl text-sm mute sm:text-base" style={{ '--d': '.15s' }}>
          A blend of modern tools and frameworks I use to build scalable, clean, and user-friendly full-stack applications.
        </p>

        {/* Main 3-column stage: Left cards | Center animated laptop | Right cards */}
        <div className="mt-14 grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="space-y-8 lg:col-span-4">
            {leftCards.map((g, idx) => (
              <TechCard key={g.category} group={g} delay={`${0.1 + idx * 0.1}s`} />
            ))}
          </div>

          <div className="order-first lg:order-none lg:col-span-4">
            <CenterLaptop />
          </div>

          <div className="space-y-8 lg:col-span-4">
            {rightCards.map((g, idx) => (
              <TechCard key={g.category} group={g} delay={`${0.15 + idx * 0.1}s`} />
            ))}
          </div>
        </div>

        {/* Remaining categories (Services & Auth, Deployment, CMS) */}
        {extraCards.length > 0 && (
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {extraCards.map((g, idx) => (
              <TechCard key={g.category} group={g} delay={`${0.25 + idx * 0.08}s`} />
            ))}
          </div>
        )}

        {/* Bottom CTA bar */}
        <div className="rv mt-12 flex items-center justify-center gap-4" style={{ '--d': '.3s' }}>
          <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[var(--pri)]/45 sm:block" aria-hidden="true" />
          <a
            href="#projects"
            className="btn inline-flex items-center gap-2.5 !px-6 !py-3 text-sm shadow-[0_14px_30px_-10px_var(--glow)]"
          >
            <Rocket size={16} />
            <span>Turning Ideas into Reality</span>
            <ArrowRight size={15} />
          </a>
          <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[var(--pri)]/45 sm:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
