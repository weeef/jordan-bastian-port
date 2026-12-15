import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Github from './GithubIcon.jsx';
import Lightbox, { ZoomableShot } from './Lightbox.jsx';

const REPO = 'https://github.com/weeef/ai-command-center';

const Section = ({ title, children }) => (
  <section className="mt-14">
    <h2 className="text-2xl font-bold text-slate-900 mb-4">{title}</h2>
    <div className="space-y-4 text-slate-600 leading-relaxed">{children}</div>
  </section>
);

const Shot = ({ src, alt, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <figure className="mt-10">
      <div className="rounded-xl overflow-hidden border border-slate-800 shadow-xl">
        <ZoomableShot src={src} alt={alt} loading="lazy" onOpen={() => setOpen(true)} className="w-full aspect-video bg-black" />
      </div>
      <figcaption className="mt-3 text-sm text-slate-500">{children}</figcaption>
      {open && <Lightbox images={[{ src, alt, caption: children }]} onClose={() => setOpen(false)} />}
    </figure>
  );
};

const Table = ({ head, rows }) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
    <table className="w-full text-sm text-left">
      <thead className="bg-slate-100 text-slate-700">
        <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]} className="border-t border-slate-100">
            {r.map((c, i) => <td key={head[i]} className={`px-4 py-3 ${i === 0 ? 'text-slate-900' : 'tabular-nums whitespace-nowrap'}`}>{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const RESULTS = [
  ['3.9x', 'faster code rewrites, from 74 to 292 tokens per second'],
  ['12 of 12', 'reworded duplicate memories caught, up from 3 of 12'],
  ['+42%', 'combined writing speed with two agents on one model'],
];

export default function CommandCenterCaseStudy() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-violet-500 selection:text-white">
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between text-sm font-medium">
          <a href="/#projects" className="flex items-center text-slate-600 hover:text-violet-700 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" /> Jordan Bastian</a>
          <a href={REPO} target="_blank" rel="noreferrer" className="flex items-center text-slate-600 hover:text-violet-700 transition-colors"><Github className="w-4 h-4 mr-2" /> Source</a>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">AI Command Center</h1>
        <p className="mt-5 text-xl text-slate-600 leading-relaxed">
          A control panel for running AI models on your own PC, with a memory every model shares and a team of coding agents you stay in charge of.
        </p>
        <p className="mt-4 text-sm text-slate-500">November 2026 · Python, JavaScript, SQLite, llama.cpp · Built with Claude as a coding partner</p>

        <dl className="mt-10 grid sm:grid-cols-3 gap-4">
          {RESULTS.map(([n, label]) => (
            <div key={n} className="flex flex-col-reverse justify-end bg-white border border-slate-200 rounded-xl p-5">
              <dt className="mt-1 text-sm text-slate-600">{label}</dt>
              <dd className="text-3xl font-bold text-violet-700">{n}</dd>
            </div>
          ))}
        </dl>

        <Section title="The problem">
          <p>Open AI models are now good enough to run at home, and running them yourself keeps your conversations private. The experience around them is rough, though. You manage command-line settings that depend on your exact graphics card, each chat starts from nothing, and your coding tools don't know what your chat window knows.</p>
          <p>This project was my attempt at something similar to <a href="https://hermes-agent.nousresearch.com/" target="_blank" rel="noreferrer" className="font-medium text-violet-700 underline underline-offset-2 hover:text-violet-900">Hermes Agent</a>, the open-source assistant from Nous Research, built my own way. My version centers on models running on my own PC, a memory I can see and edit, and coding agents that wait for me to merge their work.</p>
        </Section>

        <Shot src="/images/command-center/brain.jpg" alt="The memory tab drawn as a brain, with memories as neurons grouped by topic">
          The memory tab, running on sample data. Click a neuron to read, edit, pin or forget that memory.
        </Shot>

        <Section title="Decision 1: a memory that knows when to stay quiet">
          <p>Remembering more is easy. The harder part is not dragging your dog's name into a question about percentages. So I built a fixed set of invented memories and questions, and tuned the recall threshold against it.</p>
          <Table
            head={['Measure', 'Before', 'After']}
            rows={[
              ['Unrelated memories per question', '1.03', '0.29'],
              ['Impersonal questions where memory stays quiet', '50%', '79%'],
              ['Useful memories recalled without being asked for', '62%', '54%'],
              ['Reworded duplicates caught', '3 of 12', '12 of 12'],
            ]}
          />
          <p>The third row got worse, and I accepted that. It still found every memory a question directly asked about, and an assistant that interrupts with irrelevant facts is one people turn off.</p>
        </Section>

        <Section title="Decision 2: measure speed, don't guess">
          <p>Advice about making local models faster is everywhere, so I wrote a benchmark and tested it. Most of the popular tweaks did nothing on my PC: thread count, pinning to certain CPU cores, process priority.</p>
          <p>One change mattered. When a model rewrites code, most of the output repeats the input, so it can draft long stretches ahead and check them. Allowing longer drafts took rewrites from 191 to 292 tokens per second, compared with 74 with drafting off. Normal writing speed stayed about the same.</p>
          <p>That was one file and one task on one PC. Since other computers will differ, the app now learns the fastest settings for each model while you use it.</p>
        </Section>

        <Section title="Decision 3: agents do the work, a person merges it">
          <p>The team tab takes one goal and splits it between coding agents. Three rules keep that manageable:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-slate-900">No shared files.</strong> A plan is refused if two agents own the same path.</li>
            <li><strong className="text-slate-900">Separate copies.</strong> Each agent works on its own branch in its own folder.</li>
            <li><strong className="text-slate-900">No automatic merges.</strong> You see the changes and test results, then merge, send back or discard.</li>
          </ul>
          <p>Claude can also act as lead: it plans the work and checks each part, while the local models write the code. In one live run on a small test project, two local agents finished their parts in about 3 and 8 minutes. Claude's planning and review took 17 seconds and would have cost about $0.06 at API prices.</p>
        </Section>

        <Shot src="/images/command-center/team.jpg" alt="The team tab with a goal split into two tasks, each with an agent and a list of owned files">
          A split ready to start, on a sample project. Each task lists the files its agent owns.
        </Shot>

        <Section title="What went wrong">
          <p><strong className="text-slate-900">A security hole.</strong> A review pass turned up a serious one. The app only listens on your own PC, but any web page open in your browser could have hidden a command inside a refused request, and the server would have run it. It could have deleted chats or changed settings. The fix closes the connection whenever a request wasn't read in full, and a test now covers it.</p>
          <p><strong className="text-slate-900">Plans that looked fine on paper.</strong> The first live plan gave both tasks to one agent. Validation caught it, and the planner now gets one retry with the broken rule explained. In a later run an agent failed because its instructions didn't fit in the model's context, so the app now refuses that setup and says why.</p>
        </Section>

        <Section title="What isn't proven yet">
          <ul className="list-disc pl-5 space-y-2">
            <li>All the numbers come from one PC, with an RTX 5080. Setup hasn't been tested on other graphics cards.</li>
            <li>The VS Code agents passed tests against a simulated model, but haven't had a full live run as a team.</li>
            <li>Each agent's tests run on its own branch, so problems between two parts only show up after merging.</li>
          </ul>
          <p>Next, I'd run the agent team on a larger real project, then watch someone else set the app up from scratch on their own PC.</p>
        </Section>

        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-wrap gap-3">
          <a href={REPO} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-white bg-slate-900 px-5 py-3 rounded-lg hover:bg-slate-700 transition-colors"><Github className="w-4 h-4 mr-2" /> View the source</a>
          <a href="/#projects" className="flex items-center text-sm font-medium text-slate-700 bg-white border border-slate-200 px-5 py-3 rounded-lg hover:bg-slate-100 transition-colors">More projects</a>
        </div>
      </main>
    </div>
  );
}
