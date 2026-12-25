import { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  Copy,
  Check,
  Download,
  ExternalLink,
  FileText,
  Gamepad2,
  Mail,
  MapPin,
  Smartphone,
} from 'lucide-react';
import Github from './GithubIcon.jsx';
import Lightbox, { ZoomableShot } from './Lightbox.jsx';
import AlphaPokerDocs from './AlphaPokerDocs.jsx';
import {
  EMAIL, RESUME, GITHUB, LINKEDIN, STATS,
  HABIT, COMMAND_CENTER, GARAGE, OPTIPEP,
  EXPERIENCE, STORY, HOBBIES, CERTS, RELOCATION,
} from './content.js';
import './portfolio.css';

const NAV = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['about', 'About'],
  ['certifications', 'Certifications'],
  ['contact', 'Contact'],
];
const SHORT = { certifications: 'Certs' }; // keeps the phone section bar on one line

const Linkedin = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
  </svg>
);

const LINK_ICONS = {
  doc: FileText,
  github: Github,
  external: ExternalLink,
  phone: Smartphone,
};

// Shows a page at a fixed desktop size (width x height), scaled down to fit the available width.
const ScaledFrame = ({ src, title, width, height }) => {
  const [scale, setScale] = useState(1);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / width)));
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={ref} className="relative w-full overflow-hidden bg-[#0e0e0c]" style={{ height: height * scale }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        className="absolute top-0 left-0 border-0 origin-top-left"
        style={{ width, height, transform: `scale(${scale})` }}
      />
    </div>
  );
};

// Autoplaying video that only starts downloading once it scrolls near the screen.
const LazyVideo = ({ src, poster, className }) => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: '300px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} className={className} src={near ? src : undefined} poster={poster} autoPlay muted loop playsInline preload="none" />;
};

const Tags = ({ items }) => (
  <ul className="flex flex-wrap gap-1.5" aria-label="Tools">
    {items.map((t) => (
      <li key={t} className="font-mono text-[11px] text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded">{t}</li>
    ))}
  </ul>
);

const Points = ({ items }) => (
  <ul className="space-y-3">
    {items.map(([title, text]) => (
      <li key={title} className="relative pl-5 text-sm text-dim leading-relaxed">
        <span className="absolute left-0 top-[0.55em] w-2 h-px bg-accent" aria-hidden="true" />
        <span className="font-medium text-fg">{title}</span> {text}
      </li>
    ))}
  </ul>
);

const Links = ({ items }) => (
  <div className="flex flex-wrap gap-2">
    {items.map(([label, href, icon]) => {
      const Icon = LINK_ICONS[icon];
      const external = href.startsWith('http') || href.endsWith('.html');
      return (
        <a key={label} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="inline-flex items-center gap-2 text-sm font-medium text-fg bg-raise border border-edge px-3.5 py-2 rounded-lg hover:border-accent/60 hover:text-accent transition-colors">
          <Icon className="w-4 h-4" /> {label}
        </a>
      );
    })}
  </div>
);

const Badge = ({ children }) => (
  <p className="font-mono text-xs text-accent mb-2">{children}</p>
);

// Fake window title bar around screenshots and the live demo.
const WindowBar = ({ title }) => (
  <div className="flex items-center gap-2 px-4 py-2.5 bg-raise border-b border-edge">
    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/80" />
    <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/80" />
    <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/80" />
    <span className="ml-3 font-mono text-[11px] text-dim truncate">{title}</span>
  </div>
);

const Card = ({ children, className = '' }) => (
  <article className={`rounded-2xl border border-edge bg-panel/80 backdrop-blur-sm p-5 md:p-7 transition-colors hover:border-accent/30 ${className}`}>
    {children}
  </article>
);

const SectionHeading = ({ index, children }) => (
  <h2 className="flex items-center gap-4 mb-10 font-display text-2xl md:text-3xl font-bold tracking-tight">
    <span className="font-mono text-sm font-normal text-accent">{index}</span>
    {children}
    <span className="flex-1 h-px bg-edge" aria-hidden="true" />
  </h2>
);

// A project with a screenshot switcher, write-up, tools and links.
function Showcase({ project }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const shot = project.shots[active];

  return (
    <Card>
      <figure>
        <div className="rounded-xl overflow-hidden border border-edge bg-black">
          <WindowBar title={`${project.name} · ${shot.label}`} />
          <ZoomableShot src={shot.src} alt={shot.alt} loading="lazy" onOpen={() => setOpen(true)} className="w-full aspect-video object-cover" />
        </div>
        <figcaption className="mt-3 text-sm text-dim min-h-[2.5rem]">{shot.caption}</figcaption>
        <div className={`mt-3 grid gap-2 ${project.shots.length > 3 ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-3'}`} role="group" aria-label={`${project.name} screenshots`}>
          {project.shots.map((s, i) => (
            <button
              key={s.src}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`rounded-md overflow-hidden border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${i === active ? 'border-accent' : 'border-edge opacity-60 hover:opacity-100'}`}
            >
              <img src={s.src} alt="" loading="lazy" className="w-full aspect-video object-cover" />
              <span className="block font-mono text-[10px] text-dim bg-raise py-1 truncate px-1">{s.label}</span>
            </button>
          ))}
        </div>
      </figure>
      {open && <Lightbox images={project.shots} start={active} onClose={() => setOpen(false)} />}

      <div className="mt-8 space-y-5">
        <div>
          <Badge>{project.badge}</Badge>
          <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
            {project.name} <span className="text-dim font-medium text-lg md:text-xl">{project.tagline}</span>
          </h3>
        </div>
        <p className="text-dim leading-relaxed">{project.desc}</p>
        <Points items={project.points} />
        <Tags items={project.tags} />
        {project.links.length > 0 && <Links items={project.links} />}
      </div>
    </Card>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState('work');
  const [selectedImage, setSelectedImage] = useState(null);
  const [docsOpen, setDocsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const spotlight = useRef(null);

  // The sections don't exist until React renders, so links like /#work need a scroll of their own.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const id = { projects: 'work' }[hash] || hash; // older links used #projects
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  // Light up the nav entry for the section that's in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    NAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // A soft glow that follows the mouse on desktop.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const move = (e) => {
      if (spotlight.current) {
        spotlight.current.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(94, 242, 177, 0.07), transparent 80%)`;
      }
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', `#${id}`);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen font-sans text-fg">
      <div ref={spotlight} className="pointer-events-none fixed inset-0 z-0 hidden lg:block" aria-hidden="true" />

      {/* Phones and tablets: name and resume on top, every section one tap away below */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-canvas/90 backdrop-blur-md border-b border-edge">
        <div className="flex items-center justify-between h-14 px-6">
          <a href="#top" onClick={go('top')} className="flex items-center gap-2.5 font-display font-semibold">
            <img src="/images/headshot.jpg" alt="" className="w-7 h-7 rounded-full object-cover" />
            Jordan Bastian
          </a>
          <a href={RESUME} download="Jordan_Bastian_Resume.pdf" className="-mr-1 flex items-center gap-1.5 bg-accent text-accent-ink text-sm font-semibold px-3.5 py-2 rounded-lg">
            <Download className="w-4 h-4" /> Resume
          </a>
        </div>
        <nav aria-label="Sections" className="flex justify-between gap-4 h-11 px-6 overflow-x-auto [scrollbar-width:none]">
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={go(id)}
              aria-current={active === id ? 'true' : undefined}
              className={`relative flex items-center whitespace-nowrap text-[13px] font-medium transition-colors ${active === id ? 'text-accent' : 'text-dim hover:text-fg'}`}
            >
              {SHORT[id] || label}
              <span className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-accent transition-opacity ${active === id ? 'opacity-100' : 'opacity-0'}`} />
            </a>
          ))}
        </nav>
      </div>

      <div id="top" className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-16 lg:flex lg:gap-16">
        {/* Profile: pinned on the left on desktop */}
        <header className="pt-32 pb-16 lg:sticky lg:top-0 lg:h-screen lg:w-[42%] lg:py-16 lg:flex lg:flex-col lg:justify-between lg:overflow-y-auto">
          <div>
            {/* The ring is drawn inside the photo's box, so the sidebar's scroll area can't clip it
                and the photo lines up with the name below. */}
            <div className="flex items-center gap-4 mb-6">
              <div className="shrink-0 rounded-full p-1 border-2 border-accent/50">
                <img src="/images/headshot.jpg" alt="Jordan Bastian" className="block w-16 h-16 rounded-full object-cover" />
              </div>
              <ul className="grid grid-cols-[0.75rem_1fr] items-center gap-x-2 gap-y-1 font-mono text-xs text-dim">
                <li className="contents">
                  <span className="justify-self-center w-2 h-2 rounded-full bg-accent animate-pulse motion-reduce:animate-none" aria-hidden="true" />
                  <span>Open to new roles</span>
                </li>
                <li className="contents">
                  <MapPin className="w-3 h-3" aria-hidden="true" />
                  <span>Seattle, WA · remote OK</span>
                </li>
              </ul>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">Jordan Bastian</h1>
            <p className="mt-3 text-lg text-fg font-medium">
              Associate, Program Operations <span className="text-accent">@ Element Fleet Management</span>
            </p>
            <p className="mt-4 max-w-md text-dim leading-relaxed">
              I studied computer science and psychology. What I like most is listening to the people who use a product, figuring out what they actually need, and building the thing that gets them there.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              {STATS.map(([value, label]) => (
                <div key={value} className="border-l border-edge pl-3">
                  <dt className="font-display text-2xl font-bold text-accent">{value}</dt>
                  <dd className="text-xs text-dim leading-snug mt-1">{label}</dd>
                </div>
              ))}
            </dl>

            <nav className="hidden lg:block mt-12" aria-label="Sections">
              <ul className="space-y-1">
                {NAV.map(([id, label], i) => {
                  const on = active === id;
                  return (
                    <li key={id}>
                      <a href={`#${id}`} onClick={go(id)} className="group flex items-center gap-4 py-2" aria-current={on ? 'true' : undefined}>
                        <span className={`font-mono text-xs ${on ? 'text-accent' : 'text-dim'}`}>0{i + 1}</span>
                        {/* A fixed-width track, so every label starts at the same place */}
                        <span className="w-16 flex">
                          <span className={`h-px transition-all duration-300 ${on ? 'w-16 bg-accent' : 'w-8 bg-edge group-hover:w-16 group-hover:bg-fg'}`} />
                        </span>
                        <span className={`text-xs font-semibold uppercase tracking-widest transition-colors ${on ? 'text-fg' : 'text-dim group-hover:text-fg'}`}>{label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={RESUME} download="Jordan_Bastian_Resume.pdf" className="inline-flex items-center gap-2 bg-accent text-accent-ink font-semibold px-5 py-3 rounded-lg hover:bg-accent/90 transition-colors shadow-[0_0_30px_-8px_rgba(94,242,177,0.6)]">
              <Download className="w-5 h-5" /> Resume
            </a>
            {[[GITHUB, 'GitHub', Github], [LINKEDIN, 'LinkedIn', Linkedin], [`mailto:${EMAIL}`, 'Email', Mail]].map(([href, label, Icon]) => (
              <a key={label} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} aria-label={label} title={label} className="w-12 h-12 flex items-center justify-center rounded-lg border border-edge text-dim hover:text-accent hover:border-accent/60 transition-colors">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </header>

        <main className="lg:w-[58%] lg:py-16 pb-16">
          {/* Work */}
          <section id="work" className="scroll-mt-28 lg:scroll-mt-16 mb-28">
            <SectionHeading index="01">Work</SectionHeading>
            <div className="space-y-8">
              <Showcase project={HABIT} />
              <Showcase project={COMMAND_CENTER} />

              <Card>
                <Badge>{GARAGE.badge}</Badge>
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">{GARAGE.name}</h3>
                <p className="mt-4 text-dim leading-relaxed">{GARAGE.desc}</p>
                <div className="mt-5 space-y-5">
                  <Tags items={GARAGE.tags} />
                  <Links items={GARAGE.links} />
                </div>
                <div className="mt-6 rounded-xl overflow-hidden border border-edge">
                  <WindowBar title="Garage Log" />
                  <ScaledFrame src="/garage-demo/index.html" title="Garage Log live demo" width={1180} height={760} />
                </div>
                <div className="mt-6"><Points items={GARAGE.points} /></div>
              </Card>

              <Card>
                <div className="grid sm:grid-cols-[minmax(0,1fr)_190px] gap-8 items-center">
                  <div className="space-y-5">
                    <div>
                      <Badge>{OPTIPEP.badge}</Badge>
                      <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">{OPTIPEP.name}</h3>
                    </div>
                    <p className="text-dim leading-relaxed">{OPTIPEP.desc}</p>
                    <Points items={OPTIPEP.points} />
                    <Tags items={OPTIPEP.tags} />
                  </div>
                  <div className="mx-auto w-[190px] rounded-[2rem] overflow-hidden border-[6px] border-raise bg-black aspect-[9/19.5] shadow-2xl">
                    <LazyVideo src="/images/optipep-demo.mp4" poster="/images/optipep-poster.jpg" className="w-full h-full object-cover" />
                  </div>
                </div>
              </Card>
            </div>

            <h3 className="mt-14 mb-4 font-mono text-sm text-dim">More projects and research</h3>
            <ul className="divide-y divide-edge border-y border-edge">
              <MoreRow
                icon={<BrainCircuit className="w-6 h-6 text-accent" />}
                title="AlphaPoker"
                text="A machine learning model that identifies poker hands, built in Python on Google Colab with a research partner. I set the evaluation goals and ran testing across decision trees and neural networks, and our best model hit 99.8% accuracy."
                tags={['Python', 'scikit-learn', 'Colab']}
                actions={<>
                  <button onClick={() => setDocsOpen(true)} className="text-accent hover:underline">Read ML docs</button>
                  <a href="https://github.com/weeef/AlphaPoker" target="_blank" rel="noreferrer" className="hover:text-accent">GitHub <ArrowUpRight className="inline w-3.5 h-3.5" /></a>
                </>}
              />
              <MoreRow
                image="/images/melda.jpg"
                contain
                title="Project Melda"
                text="A C++ game with custom art, documentation, and game logic, plus a Python script that deploys and runs it on the university servers. I've been making games since high school and still love it."
                tags={['C++', 'Python', 'Game dev']}
                onImage={() => setSelectedImage('/images/melda.jpg')}
                actions={<a href="https://github.com/weeef/proj-melda" target="_blank" rel="noreferrer" className="text-accent hover:underline">GitHub <ArrowUpRight className="inline w-3.5 h-3.5" /></a>}
              />
              <MoreRow
                image="/images/tail.jpg"
                title="Canidae Tail Variation"
                text="We cleaned and analyzed data on tail length across 31 species in the dog family (Canidae), grouped them by length, and looked at the evolutionary traits behind it. Fun fact: the longest dog tail is 30.2 inches (Irish Wolfhound)."
                tags={['Data Cleaning', 'Research', 'R Studio']}
                onImage={() => setSelectedImage('/images/tail.jpg')}
                actions={<button onClick={() => setSelectedImage('/images/tail.jpg')} className="text-accent hover:underline">View poster</button>}
              />
              <MoreRow
                image="/images/trust.jpg"
                title="Trust in Autonomous Vehicles"
                text="(Fall 2023) A research project on why people do or don't trust self-driving cars. I read a lot of research on ethical frameworks for building this kind of software, and looked at the ethical, technical, and social factors that decide whether drivers and pedestrians accept them."
                tags={['Ethics in Tech', 'System Analysis']}
                onImage={() => setSelectedImage('/images/trust.jpg')}
                actions={<button onClick={() => setSelectedImage('/images/trust.jpg')} className="text-accent hover:underline">View poster</button>}
              />
            </ul>
          </section>

          {/* Experience */}
          <section id="experience" className="scroll-mt-28 lg:scroll-mt-16 mb-28">
            <SectionHeading index="02">Experience</SectionHeading>
            <ol className="space-y-4">
              {EXPERIENCE.map((job) => (
                <li key={job.title} className="group grid sm:grid-cols-[140px_minmax(0,1fr)] gap-2 sm:gap-6 rounded-xl p-4 -mx-4 border border-transparent hover:border-edge hover:bg-panel/60 transition-colors">
                  <p className="font-mono text-xs text-dim pt-1">{job.when}</p>
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug">
                      {job.title} <span className="text-accent">· {job.org}</span>
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {job.points.map((p) => (
                        <li key={p} className="relative pl-5 text-sm text-dim leading-relaxed">
                          <span className="absolute left-0 top-[0.55em] w-2 h-px bg-accent" aria-hidden="true" />{p}
                        </li>
                      ))}
                    </ul>
                    {job.tags && <div className="mt-4"><Tags items={job.tags} /></div>}
                  </div>
                </li>
              ))}
            </ol>
            <a href={RESUME} download="Jordan_Bastian_Resume.pdf" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-fg hover:text-accent transition-colors">
              View the full resume <ArrowUpRight className="w-4 h-4" />
            </a>
          </section>

          {/* About */}
          <section id="about" className="scroll-mt-28 lg:scroll-mt-16 mb-28">
            <SectionHeading index="03">About</SectionHeading>
            <div className="space-y-4 text-dim leading-relaxed">
              <p>
                I grew up in Kennewick, WA with a foot in two cultures: my dad is from Mexico and my mom is from the States. I'm fluent in Spanish, I've been hooked on computers since I got a Nintendo DS Lite for my 3rd birthday, and I'm the first in my family to finish college.
              </p>
              <p>
                At St. Olaf I studied how software works and why people use it the way they do. A tour of the Meta, Microsoft and Amazon offices in Seattle made it clear the part I love is where design and engineering meet: hearing what users need, prototyping it fast, and building it with the team until it feels right.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ['/images/cookie.jpg', 'Cookie the Chihuahua', 'Cookie'],
                ['/images/waffles.jpg', 'Waffles the Blue Heeler mix', 'Waffles'],
                ['/images/car.jpg', 'Ford Focus ST', 'Focus ST'],
              ].map(([src, alt, label]) => (
                <button key={src} onClick={() => setSelectedImage(src)} aria-label={`Enlarge photo: ${alt}`} className="group relative rounded-xl overflow-hidden border border-edge aspect-square focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-2 left-2 font-mono text-[11px] bg-canvas/80 text-fg px-2 py-0.5 rounded">{label}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 grid sm:grid-cols-2 gap-4 text-sm text-dim leading-relaxed">
              <p>Back home in Washington, I have two dogs: <span className="text-fg">Cookie</span>, a Chihuahua, and <span className="text-fg">Waffles</span>, a Blue Heeler mix.</p>
              <p>I think a daily driver should be fun to drive. My <span className="text-fg">Ford Focus ST</span> is practical enough for every day and still has a turbo, though shifting through stop-and-go traffic gets old fast.</p>
            </div>

            <h3 id="hobbies" className="mt-12 mb-4 font-mono text-sm text-dim">Beyond the screen</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {HOBBIES.map(([title, desc]) => (
                <li key={title} className="rounded-xl border border-edge bg-panel/60 p-4 hover:border-accent/30 transition-colors">
                  <p className="font-display font-semibold text-fg">{title}</p>
                  <p className="mt-1 text-sm text-dim leading-relaxed">{desc}</p>
                </li>
              ))}
            </ul>

            <details className="group mt-12 rounded-2xl border border-edge bg-panel/60">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 font-display font-semibold hover:text-accent transition-colors [&::-webkit-details-marker]:hidden">
                <span><Gamepad2 className="inline w-5 h-5 mr-2 text-accent -mt-1" />The long version: from a Nintendo DS to Seattle</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <ol className="relative px-5 pb-6 ml-2 border-l border-edge space-y-8">
                {STORY.map((ch) => (
                  <li key={ch.title} className="relative pl-6">
                    <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-panel" aria-hidden="true" />
                    <p className="font-mono text-xs text-accent">{ch.when}</p>
                    <h4 className="mt-1 font-display font-semibold text-fg">{ch.title}</h4>
                    <p className="mt-2 text-sm text-dim leading-relaxed whitespace-pre-line">{ch.text}</p>
                    {ch.images && (
                      <div className="mt-3 flex flex-wrap gap-3">
                        {ch.images.map((img) => {
                          const src = typeof img === 'string' ? img : img.src;
                          const position = typeof img === 'string' ? 'center' : img.position;
                          return (
                            <button key={src} onClick={() => setSelectedImage(src)} aria-label={`Enlarge photo: ${ch.title}`} className="rounded-lg overflow-hidden border border-edge w-56 max-w-full aspect-video focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                              <img src={src} alt={ch.title} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" style={{ objectPosition: position }} />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </details>
          </section>

          {/* Certifications */}
          <section id="certifications" className="scroll-mt-28 lg:scroll-mt-16 mb-28">
            <SectionHeading index="04">Certifications</SectionHeading>
            <ul className="space-y-4">
              {CERTS.map((c) => (
                <li key={c.title}>
                  <a href={c.url} target="_blank" rel="noreferrer" className="group block rounded-xl border border-edge bg-panel/60 p-5 hover:border-accent/40 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display font-semibold text-fg group-hover:text-accent transition-colors">{c.title}</h3>
                        <p className="font-mono text-xs text-dim mt-1">{c.issuer}</p>
                      </div>
                      <span className="flex-none inline-flex items-center gap-1 text-xs font-semibold text-dim group-hover:text-accent transition-colors">
                        View certificate <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1">
                      {c.points.map((p) => (
                        <li key={p} className="relative pl-5 text-sm text-dim">
                          <span className="absolute left-0 top-[0.6em] w-2 h-px bg-accent" aria-hidden="true" />{p}
                        </li>
                      ))}
                    </ul>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Contact */}
          <section id="contact" className="scroll-mt-28 lg:scroll-mt-16">
            <SectionHeading index="05">Contact</SectionHeading>
            <Card className="bg-gradient-to-br from-panel to-raise">
              <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Let's talk.</h3>
              <p className="mt-4 text-dim leading-relaxed max-w-xl">
                I'm looking for work where I can listen to users, turn what they need into features, and help the team that builds them. That could be product, program management, or something in between. If that sounds like a fit, reach out.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-edge bg-canvas/60 p-4">
                <a href={`mailto:${EMAIL}`} className="font-mono text-sm sm:text-base text-fg break-all hover:text-accent transition-colors flex-1 min-w-[12rem]">{EMAIL}</a>
                <button onClick={copyEmail} className="inline-flex items-center gap-1.5 text-sm font-medium bg-raise border border-edge hover:border-accent/60 px-3 py-2 rounded-lg transition-colors">
                  {copied ? <><Check className="w-4 h-4 text-accent" /> Copied</> : <><Copy className="w-4 h-4" /> Copy</>}
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a href={RESUME} download="Jordan_Bastian_Resume.pdf" className="inline-flex items-center gap-2 bg-accent text-accent-ink font-semibold px-5 py-3 rounded-lg hover:bg-accent/90 transition-colors">
                  <Download className="w-5 h-5" /> Download My Resume
                </a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-edge px-5 py-3 rounded-lg font-medium hover:border-accent/60 hover:text-accent transition-colors">
                  <Linkedin className="w-5 h-5" /> LinkedIn
                </a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-edge px-5 py-3 rounded-lg font-medium hover:border-accent/60 hover:text-accent transition-colors">
                  <Github className="w-5 h-5" /> GitHub
                </a>
              </div>

              <p className="mt-8 font-mono text-xs text-dim">Open to relocation & remote roles</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {RELOCATION.map((loc) => (
                  <li key={loc} className="px-3 py-1 border border-edge rounded-full text-xs text-dim">{loc}</li>
                ))}
              </ul>
            </Card>

            <footer className="mt-16 pt-6 border-t border-edge flex flex-col sm:flex-row justify-between gap-2 font-mono text-xs text-dim">
              <p>© 2026 Jordan Bastian</p>
              <p>Built with React and Tailwind</p>
            </footer>
          </section>
        </main>
      </div>

      {docsOpen && <AlphaPokerDocs onClose={() => setDocsOpen(false)} />}
      {selectedImage && <Lightbox images={[{ src: selectedImage }]} onClose={() => setSelectedImage(null)} />}
    </div>
  );
}

// A compact row for smaller projects and research.
function MoreRow({ icon, image, contain, title, text, tags, onImage, actions }) {
  return (
    <li className="grid grid-cols-[72px_minmax(0,1fr)] sm:grid-cols-[120px_minmax(0,1fr)] gap-4 sm:gap-6 py-6">
      {image ? (
        <button onClick={onImage} aria-label={`Enlarge image: ${title}`} className="rounded-lg overflow-hidden border border-edge bg-raise aspect-[4/3] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <img src={image} alt={title} loading="lazy" className={`w-full h-full ${contain ? 'object-contain p-2' : 'object-cover object-top'} hover:scale-105 transition-transform`} />
        </button>
      ) : (
        <div className="rounded-lg border border-edge bg-raise aspect-[4/3] flex items-center justify-center">{icon}</div>
      )}
      <div className="min-w-0">
        <h4 className="font-display font-semibold text-fg">{title}</h4>
        <p className="mt-1 text-sm text-dim leading-relaxed">{text}</p>
        <div className="mt-3"><Tags items={tags} /></div>
        <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-fg">{actions}</div>
      </div>
    </li>
  );
}
