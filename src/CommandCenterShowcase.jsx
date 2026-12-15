import { useState } from 'react';
import { BrainCircuit, Cpu, FileText, GitBranch, ShieldCheck } from 'lucide-react';
import Github from './GithubIcon.jsx';
import Lightbox, { ZoomableShot } from './Lightbox.jsx';

const REPO = 'https://github.com/weeef/ai-command-center';

const SHOTS = [
  {
    src: '/images/command-center/brain.jpg',
    label: 'Memory',
    alt: 'The memory tab drawn as a brain, with each saved memory shown as a glowing neuron in its topic region',
    caption: 'Every memory is a neuron in its topic\'s region. Bigger ones are recalled more often. Sample data.',
  },
  {
    src: '/images/command-center/network.jpg',
    label: 'Network',
    alt: 'The same memories drawn as a network of topic clusters around a central recall node',
    caption: 'The same memories as a network, linked by related meaning. Sample data.',
  },
  {
    src: '/images/command-center/team.jpg',
    label: 'Agent team',
    alt: 'The team tab: one goal split into two tasks, each with its own agent and its own files',
    caption: 'One goal split between two coding agents. Each one owns its own files. Sample project.',
  },
];

const TAGS = ['Python', 'JavaScript', 'SQLite', 'llama.cpp', 'Embeddings', 'Git worktrees', 'Local LLMs'];

const POINTS = [
  {
    icon: <BrainCircuit className="w-4 h-4 text-violet-600" />,
    color: 'bg-violet-50',
    title: 'One memory for every model.',
    text: 'It picks up lasting facts from chats and brings back only the relevant ones. I tuned recall against a fixed test set instead of by feel.',
  },
  {
    icon: <Cpu className="w-4 h-4 text-sky-600" />,
    color: 'bg-sky-50',
    title: 'Tuned by measuring.',
    text: 'Code rewrites went from 74 to 292 tokens per second in my benchmark, on the same graphics card.',
  },
  {
    icon: <GitBranch className="w-4 h-4 text-amber-600" />,
    color: 'bg-amber-50',
    title: 'A team of coding agents.',
    text: 'A planner splits one goal, each agent works on its own branch, and a person reviews and merges.',
  },
  {
    icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />,
    color: 'bg-emerald-50',
    title: 'Private by default.',
    text: 'Models, chats and memories stay on your own machine. Phone access and cloud tools are optional.',
  },
];

export default function CommandCenterShowcase() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const shot = SHOTS[active];

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-shadow group overflow-hidden min-w-0">
      <figure className="min-w-0">
        <div className="rounded-xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-800">
            <span className="w-3 h-3 rounded-full bg-slate-600" />
            <span className="w-3 h-3 rounded-full bg-slate-600" />
            <span className="w-3 h-3 rounded-full bg-slate-600" />
            <span className="ml-3 text-xs font-medium text-slate-400">AI Command Center · {shot.label}</span>
          </div>
          <ZoomableShot src={shot.src} alt={shot.alt} loading="lazy" onOpen={() => setOpen(true)} className="w-full aspect-video object-cover bg-black" />
        </div>
        <figcaption className="mt-3 text-sm text-slate-500 min-h-[3.75rem]">{shot.caption}</figcaption>
        <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2" role="group" aria-label="AI Command Center screenshots">
          {SHOTS.map((s, i) => (
            <button
              key={s.src}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`rounded-lg overflow-hidden border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${i === active ? 'border-violet-500 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
            >
              <img src={s.src} alt="" loading="lazy" className="w-full aspect-video object-cover" />
              <span className="block text-[10px] whitespace-nowrap font-semibold text-slate-600 bg-slate-50 py-1">{s.label}</span>
            </button>
          ))}
        </div>
      </figure>
      {open && <Lightbox images={SHOTS} start={active} onClose={() => setOpen(false)} />}

      <div className="space-y-8 mt-8">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold uppercase tracking-wider">
            <BrainCircuit className="w-4 h-4" /> Case Study
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 group-hover:text-violet-600 transition-colors">AI Command Center</h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            A control panel for running AI models on your own Windows PC. Chat, long-term memory, coding agents and phone access, all in one place.
          </p>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <span key={tag} className="text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{tag}</span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/ai-command-center/" className="flex items-center text-sm font-medium text-violet-700 bg-violet-50 px-4 py-2 rounded-lg hover:bg-violet-100 transition-colors">
              <FileText className="w-4 h-4 mr-2" /> Read the case study
            </a>
            <a href={REPO} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-slate-700 bg-slate-100 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors">
              <Github className="w-4 h-4 mr-2" /> Source
            </a>
          </div>
        </div>
        <div className="space-y-5">
          {POINTS.map((p) => (
            <div key={p.title} className="flex items-start gap-3">
              <div className={`mt-1 ${p.color} p-1 rounded-md`}>{p.icon}</div>
              <p className="text-slate-600 text-base"><span className="font-semibold text-slate-900">{p.title}</span> {p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
