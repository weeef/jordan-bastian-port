import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Github from './GithubIcon.jsx';
import Lightbox, { ZoomableShot } from './Lightbox.jsx';

const REPO = 'https://github.com/weeef/Habit';

const Section = ({ title, children }) => (
  <section className="mt-14">
    <h2 className="font-display text-2xl font-bold text-fg mb-4">{title}</h2>
    <div className="space-y-4 text-dim leading-relaxed">{children}</div>
  </section>
);

const Shot = ({ src, alt, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <figure className="mt-10">
      <div className="rounded-xl overflow-hidden border border-edge shadow-xl">
        <ZoomableShot src={src} alt={alt} loading="lazy" onOpen={() => setOpen(true)} className="w-full aspect-video bg-black" />
      </div>
      <figcaption className="mt-3 text-sm text-dim">{children}</figcaption>
      {open && <Lightbox images={[{ src, alt, caption: children }]} onClose={() => setOpen(false)} />}
    </figure>
  );
};

const Table = ({ head, rows }) => (
  <div className="overflow-x-auto rounded-xl border border-edge bg-panel">
    <table className="w-full text-sm text-left">
      <thead className="bg-raise text-fg">
        <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]} className="border-t border-edge align-top">
            {r.map((c, i) => <td key={head[i]} className={`px-4 py-3 ${i === 0 ? 'text-fg' : ''}`}>{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Strong = ({ children }) => <strong className="text-fg">{children}</strong>;

const FACTS = [
  ['Anon', 'by default, like an imageboard, with names opt-in'],
  ['Anyone', 'with an account can start a room for their community'],
  ['< 60 s', 'the goal: from a shared link to your first message'],
];

const BLEND = [
  ['4chan', 'Anonymous by default, talk about anything legal, posting with almost no barrier, board culture and in-jokes', 'No moderation, no accountability, raids and harassment'],
  ['Discord', 'Live chat, communities with their own people and rules, seeing who is here right now', 'Servers you have to join before you can see inside, and that are hard to discover'],
  ['Habbo-style rooms', 'Places you walk into, avatars, rooms built and decorated around a community', 'Pay-to-win items and loot boxes'],
];

const PAIN = [
  ['You have to join before you know what it is like.', 'Look around as a guest. No account until you want to talk.'],
  ['You land in a wall of channels and a list of strangers.', 'Rooms are places on a street. Hover a door to see who is inside and the last few messages.'],
  ['Your arrival is announced.', 'Nobody is notified when you walk in, and nobody sees you leave.'],
  ['Your first message is like speaking up in a silent room.', 'Wave, sit down or use an emote first. Say something when you are ready.'],
  ['One giant feed for everyone.', 'Small rooms with their own look, so conversations stay small.'],
];

const JOURNEY = [
  ['Open a link', 'You are standing in the Plaza as a guest in about 3 seconds. No sign-up wall.'],
  ['Look around', 'Doors show a live head-count. Hover one to peek at the last few messages.'],
  ['Walk in', 'Walk through a door. Nobody gets a notification.'],
  ['Try to talk', 'Sign-up appears only now, without leaving the room: a username, a password and a birth year. No email or phone.'],
  ['Say hi', 'Quick-start prompts and a first-visit badge make the first message easy, and regulars get a nudge to say hi back.'],
  ['Keep your account', 'A recovery code shows up after your first message, not before, so it never stands between you and saying hi.'],
];

const TARGETS = [
  ['Open the link → standing in the world', '85% or more, median under 5 s'],
  ['Guest → creates an account', '25% or more'],
  ['New account → first message within 5 minutes', '70% or more'],
  ['Median time to first message', 'Under 60 s'],
  ['Comes back a week later (D7)', '25% or more'],
  ['"This was easier than joining a Discord server"', '70% or more agree'],
];

export default function HabitCaseStudy() {
  return (
    <div className="min-h-screen bg-canvas text-fg font-sans selection:bg-accent selection:text-accent-ink">
      <nav className="border-b border-edge bg-panel">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between text-sm font-medium">
          <a href="/#work" className="flex items-center text-dim hover:text-accent transition-colors"><ArrowLeft className="w-4 h-4 mr-2" /> Jordan Bastian</a>
          <a href={REPO} target="_blank" rel="noreferrer" className="flex items-center text-dim hover:text-accent transition-colors"><Github className="w-4 h-4 mr-2" /> Source</a>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Case study · Founder</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">Habit: walk in, say hi</h1>
        <p className="mt-5 text-xl text-dim leading-relaxed">
          Anonymous boards like 4chan and live community chat like Discord, in a cosy virtual world where any community or hobby can build a room of its own.
        </p>
        <p className="mt-4 text-sm text-dim">October to November 2026 · Go, WebSockets, PostgreSQL, Canvas 2D · Product, design and code by me</p>

        <dl className="mt-10 grid sm:grid-cols-3 gap-4">
          {FACTS.map(([n, label]) => (
            <div key={n} className="flex flex-col-reverse justify-end bg-panel border border-edge rounded-xl p-5">
              <dt className="mt-1 text-sm text-dim">{label}</dt>
              <dd className="font-display text-3xl font-bold text-accent">{n}</dd>
            </div>
          ))}
        </dl>

        <Shot src="/images/habit/plaza.jpg" alt="Habit: avatars chatting by the fountain in the Plaza, with chat on the right">
          The Plaza, where everyone arrives. The storefronts along the skyline are doors into communities.
        </Shot>

        <Section title="The whole point">
          <p>I wanted a place that mixes the best parts of 4chan and Discord. From 4chan: you&apos;re anonymous, you can talk about almost anything, and posting takes no effort. From Discord: real communities with live chat and people you get to know. Then one more piece neither has: <Strong>people can build their own rooms around their community or hobby</Strong>, so every community is a place you walk into, not another server in a sidebar.</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {BLEND.map(([from, kept, left]) => (
              <div key={from} className="bg-panel border border-edge rounded-xl p-5 text-sm">
                <p className="font-display text-lg font-bold text-fg">{from}</p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-accent">Kept</p>
                <p className="mt-1">{kept}</p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-dim/70">Left behind</p>
                <p className="mt-1">{left}</p>
              </div>
            ))}
          </div>
          <p>All of that only works if new people actually start talking. So I wrote one sentence at the top of the plan before any code existed, and checked every decision against it:</p>
          <blockquote className="border-l-2 border-accent pl-5 py-1 font-display text-xl text-fg leading-snug">
            Habit wins or loses on one thing: how easy it is to start chatting.
          </blockquote>
          <p>The first version had to prove that <Strong>a first-time visitor can go from a shared link to sending their first message in under 60 seconds, and it feels less intimidating than joining a Discord server.</Strong> The test I hold every feature to: <Strong>does it make walking in feel less like a commitment and more like a visit?</Strong></p>
        </Section>

        <Section title="Any community can build its own place">
          <p>Communities in Habit are called <Strong>blocks</Strong>: one for each interest, like a subreddit, except it&apos;s a place you walk into. Each block has its own room, its own board where threads stay, its own colour and look, and a short link like <span className="font-mono text-fg">h/gaming</span> that drops you straight inside.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><Strong>Anyone with an account can start one,</Strong> up to three a day. Pick a name, a colour and a starting room: Lounge, Park, Arcade or Gym.</li>
            <li><Strong>The subway map is the directory.</Strong> Every block is a stop, busiest first, with search and a &ldquo;Start a block&rdquo; button.</li>
            <li><Strong>Blocks can claim a storefront in town.</Strong> The avenues off the Plaza have shop lots marked &ldquo;For lease&rdquo;. An owner picks one, and it turns into a neon storefront with a door straight into their block.</li>
            <li><Strong>Empty rooms cost nothing.</Strong> A block&apos;s room loads on the first visit and unloads two minutes after the last person leaves, so thousands of blocks can exist without slowing anything down.</li>
          </ul>
          <p>Gaming and Gym are the first two official blocks, each with its own look.</p>
        </Section>

        <Section title="Why joining a server feels like a job interview">
          <p>To get people talking, I broke down what actually happens when you join a new Discord server. Each step adds a little pressure, and each design choice in Habit answers one of them.</p>
          <Table head={['What makes joining hard', 'What Habit does instead']} rows={PAIN} />
          <p>The picture I kept coming back to: <Strong>a chat app is a building full of locked doors. Habit is a street where you can see into every window.</Strong></p>
        </Section>

        <Section title="Who it's for">
          <ul className="list-disc pl-5 space-y-2">
            <li><Strong>Hobby groups and small communities.</Strong> Retro gamers, pixel artists, a streamer&apos;s regulars: groups that want a hangout with its own look, not one more server in a sidebar.</li>
            <li><Strong>People who like anonymous boards,</Strong> but want a friendlier place with real moderation.</li>
            <li><Strong>People put off by Discord.</Strong> They want community, but joining a server full of strangers feels like crashing a party. The first version is designed around them.</li>
            <li><Strong>The nostalgic.</Strong> People who miss Habbo, Club Penguin, Neopets and old forums, where being online felt like being somewhere.</li>
          </ul>
        </Section>

        <Section title="The first 60 seconds">
          <p>I designed the first visit step by step, and moved anything that asks for effort to after you&apos;ve already had a reason to stay.</p>
          <ol className="space-y-3">
            {JOURNEY.map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="shrink-0 w-7 h-7 rounded-full border border-accent/50 text-accent font-mono text-xs flex items-center justify-center">{i + 1}</span>
                <span><Strong>{title}.</Strong> {text}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Shot src="/images/habit/signup.jpg" alt="Habit: the sign-up dialog with username, password, birth year and a character creator">
          Sign-up only appears when you try to talk, and you never leave the room to do it.
        </Shot>

        <Section title="Nobody leaves without someone saying hi">
          <p>The hardest moment isn&apos;t sending the first message. It&apos;s sending it and hearing nothing back. So the world helps the people already there notice a newcomer:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>New visitors arrive next to the biggest group, not in an empty corner.</li>
            <li>Up to two regulars nearby get a small card: &ldquo;Someone new just walked in. Say hi?&rdquo; The newcomer glows softly until someone does.</li>
            <li>A greeting within a few steps and five minutes counts as a welcome. Both people get hearts, and the server records the share of newcomers who were welcomed.</li>
            <li>If a room is quiet, it says so before you walk in, and offers to take you where people are.</li>
          </ul>
          <p>That welcome rate is the number I&apos;d push on hardest, because the stickiest thing in any chatroom is other people.</p>
        </Section>

        <Section title="A reason to come back, without the dark patterns">
          <p>A shared daily question, a fountain goal everyone works toward together (a hundred wishes means fireworks), an evening meetup bell, and a &ldquo;what you missed&rdquo; summary when you return.</p>
          <p>Habit lets teenagers in, and addictive design for minors is now regulated in the UK, the EU, New York and California. So the limits are part of the design, not an afterthought: <Strong>no streaks that reset, no infinite feeds, nothing paid and random, and no notifications at night for under-18s.</Strong></p>
        </Section>

        <Shot src="/images/habit/plaza-night.jpg" alt="Habit: the Plaza at night with the skyline lit up">
          The world runs on a shared day, and the skyline lights up at dusk.
        </Shot>

        <Section title="What I left out on purpose">
          <p>Mixing an imageboard, a chat app and a virtual world is really several products in one. Scope creep was one of the top risks in the plan, so the first version focuses on walking in and chatting:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>The full imageboard layer (image threads, threads that expire and get archived) moved to a later phase. Each room got a simple board instead.</li>
            <li>No image uploads in the first version. It cuts the safety and legal risk a lot for a small team.</li>
            <li>No voice, economy or mini-games until the core question has an answer.</li>
            <li>A list view and quick travel stay available, in case walking ever feels slow. If something adds a step before saying hi, it gets cut.</li>
          </ul>
        </Section>

        <Section title="Privacy and safety">
          <ul className="list-disc pl-5 space-y-2">
            <li><Strong>No email or phone.</Strong> A username and password only, with a recovery code in place of email resets.</li>
            <li><Strong>Anonymous by default, like an imageboard.</Strong> You show up as &ldquo;Anonymous&rdquo; with a short tag that stays the same within a room for a day, so conversations are easy to follow, but can&apos;t be linked across rooms. Showing your username is opt-in.</li>
            <li><Strong>Anonymous, but not lawless.</Strong> Moderators see the same anonymous tag as everyone else. Their ban button finds the account on the server, so rules can be enforced without anyone learning who you are.</li>
            <li><Strong>Safe for 13+ by default.</Strong> Teen accounts get a filter that catches personal information like phone numbers and addresses.</li>
            <li><Strong>Moderate behaviour, not opinions.</Strong> Moderators can clear chat, mute, kick and ban, and every action is logged.</li>
          </ul>
        </Section>

        <Shot src="/images/habit/board.jpg" alt="Habit: the Plaza board with threads, votes and sort filters">
          Every room has a board, so conversations last after people log off.
        </Shot>

        <Section title="How it's built">
          <p>A Go server runs the world: it moves every avatar on its own tick, plans walking paths around furniture, and talks to browsers over WebSockets. Accounts and board threads are kept in PostgreSQL, and passwords are hashed with Argon2id.</p>
          <p>The world itself is an isometric voxel renderer I wrote on the plain browser canvas, with no game engine or framework. Each character is drawn once per look, direction and pose and then reused, which lets a crowd of about 255 people draw in roughly 7 ms. I&apos;ve tested it with about 255 browser connections at once.</p>
          <p>Rooms each have their own feel: the Gaming room is a neon arcade with cabinets you can play, and the Gym has punching bags, weights and leg-day talk.</p>
        </Section>

        <div className="mt-10 grid sm:grid-cols-2 gap-4">
          <Shot src="/images/habit/arcade.jpg" alt="Habit: the Gaming room, a neon arcade with cabinets and a couch">The Gaming room.</Shot>
          <Shot src="/images/habit/gym.jpg" alt="Habit: the Gym room with treadmills, weights and a punching bag">The Gym.</Shot>
        </div>

        <Section title="How I'll know if it works">
          <p>These are the targets I set before building, not results. Habit hasn&apos;t had outside users yet, and I&apos;d rather show the bar I&apos;m aiming for than make up numbers.</p>
          <Table head={['Step', 'Target']} rows={TARGETS} />
        </Section>

        <Section title="Where it stands and what's next">
          <p>The prototype works end to end: the Plaza, blocks anyone can start, storefronts on the avenues, guest browsing, peeking through doors, sign-up in place, welcomes, the daily rhythm, boards and site moderator tools. What isn&apos;t done yet:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Block owners can&apos;t appoint their own mods yet, and decorate mode (moving furniture, changing floors and banners in place) is the next big piece of room building.</li>
            <li>The funnel above isn&apos;t measured yet. The next step is a small closed alpha with two or three real communities, timing how long it takes people to say their first hello.</li>
            <li>The Plaza is meant to hold 500 people, which needs each player to only receive updates about people near them.</li>
            <li>Recovery codes are shown, but using one to get back into an account isn&apos;t built yet.</li>
          </ul>
        </Section>

        <div className="mt-16 pt-8 border-t border-edge flex flex-wrap gap-3">
          <a href={REPO} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-accent-ink bg-accent font-semibold px-5 py-3 rounded-lg hover:bg-accent/90 transition-colors"><Github className="w-4 h-4 mr-2" /> View the source</a>
          <a href="/#work" className="flex items-center text-sm font-medium text-fg bg-panel border border-edge px-5 py-3 rounded-lg hover:bg-raise transition-colors">More projects</a>
        </div>
      </main>
    </div>
  );
}
