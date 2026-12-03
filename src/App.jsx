import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, Code2, Blocks, Database, Cloud, Send, CheckCircle2 } from "lucide-react";
import { profile, skills, projects, experience } from "./data";

const fadeUp = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: .6 } } };
const reveal = { hidden: {}, visible: { transition: { staggerChildren: .12 } } };

function SectionHeading({ eyebrow, title, text }) {
  return <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} className="mb-12 max-w-2xl">
    <p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2>{text && <p className="muted mt-4 leading-7">{text}</p>}
  </motion.div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [githubRepos, setGithubRepos] = useState([]);
  const [githubState, setGithubState] = useState("loading");

  useEffect(() => {
    fetch("https://api.github.com/users/muskan808/repos?sort=updated&per_page=6")
      .then(r => { if (!r.ok) throw new Error("GitHub unavailable"); return r.json(); })
      .then(data => { setGithubRepos(data.filter(repo => !repo.fork).slice(0, 4)); setGithubState("ready"); })
      .catch(() => setGithubState("error"));
  }, []);

  const nav = [["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]];
  const submitContact = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return <div className="min-h-screen bg-ink text-white overflow-hidden">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header">
      <a href="#home" className="brand">MK<span>.</span></a>
      <nav className="hidden md:flex items-center gap-8">{nav.map(([n, href]) => <a key={n} className="nav-link" href={href}>{n}</a>)}</nav>
      <a className="header-cta hidden md:inline-flex" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
      <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
    </header>
    {menuOpen && <div className="mobile-menu">{nav.map(([n, h]) => <a onClick={() => setMenuOpen(false)} href={h} key={n}>{n}</a>)}</div>}

    <main>
      <section id="home" className="hero section-wrap">
        <motion.div initial="hidden" animate="visible" variants={reveal} className="max-w-4xl">
          <motion.div variants={fadeUp} className="availability"><span className="pulse-dot" /> {profile.availability}</motion.div>
          <motion.p variants={fadeUp} className="hero-kicker">HELLO, I'M {profile.name.toUpperCase()}</motion.p>
          <motion.h1 variants={fadeUp} className="hero-title">Building the <span className="gradient-text">backend</span><br />of what's next.</motion.h1>
          <motion.p variants={fadeUp} className="hero-copy">Blockchain & Backend Developer crafting scalable APIs, dependable systems, and practical Web3 integrations.</motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-9">
            <a href="#projects" className="button-primary">Explore my work <ArrowUpRight size={17} /></a>
            <a href={profile.resume} className="button-secondary" download><Download size={16} /> Download resume</a>
          </motion.div>
          <motion.div variants={fadeUp} className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
          </motion.div>
        </motion.div>
        <div className="hero-orbit" aria-hidden="true"><div className="orbit-ring ring-a" /><div className="orbit-ring ring-b" /><div className="orbit-core"><Code2 size={48} /><span>BUILD · INTEGRATE · SHIP</span></div><span className="orbit-chip chip-one">Node.js</span><span className="orbit-chip chip-two">Web3</span><span className="orbit-chip chip-three">APIs</span></div>
        <div className="hero-bottom"><span>BASED IN {profile.location.toUpperCase()}</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
      </section>

      <section id="about" className="section-wrap section-pad">
        <SectionHeading eyebrow="01 / ABOUT ME" title="Engineering useful things, one system at a time." text={profile.summary} />
        <div className="about-grid">
          <div className="about-card"><span className="card-icon"><Code2 /></span><h3>Backend-first mindset</h3><p>API design, service logic, integrations, and data flows built with maintainability in mind.</p></div>
          <div className="about-card"><span className="card-icon"><Blocks /></span><h3>Blockchain experience</h3><p>Hands-on work across Web3 product features, transaction workflows, and smart-contract integrations.</p></div>
          <div className="about-card"><span className="card-icon"><Cloud /></span><h3>Product perspective</h3><p>Comfortable connecting backend services with cloud infrastructure and real product requirements.</p></div>
        </div>
      </section>

      <section id="skills" className="section-wrap section-pad">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I work with." text="A practical toolkit across backend engineering, blockchain, databases, and cloud services." />
        <div className="skills-grid">{skills.map((group, i) => <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="skill-card" key={group.title}>
          <div className="flex items-center justify-between"><h3>{group.title}</h3><span className="skill-index">0{i + 1}</span></div>
          <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
        </motion.div>)}</div>
      </section>

      <section id="experience" className="section-wrap section-pad">
        <SectionHeading eyebrow="03 / EXPERIENCE" title="Where I've contributed." />
        <div className="timeline">{experience.map((job, i) => <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="timeline-item" key={job.company}>
          <div className="timeline-marker">{String(i + 1).padStart(2, "0")}</div><div className="timeline-content"><div className="flex flex-wrap justify-between gap-3"><div><h3>{job.role}</h3><p className="accent-text">{job.company}</p></div><span className="period">{job.period}</span></div><ul>{job.details.map(d => <li key={d}>{d}</li>)}</ul></div>
        </motion.div>)}</div>
      </section>

      <section id="projects" className="section-wrap section-pad">
        <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects & product work." text="A selection of backend and blockchain work. Descriptions are intentionally concise; add public case studies or repositories when available." />
        <div className="projects-grid">{projects.map((project, i) => <motion.article variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="project-card" key={project.name}>
          <div className="project-top"><span>{project.number} / 0{projects.length}</span><ArrowUpRight size={19} /></div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        </motion.article>)}</div>
      </section>

      <section id="github" className="section-wrap section-pad">
        <div className="github-panel">
          <div><p className="eyebrow">05 / OPEN SOURCE</p><h2 className="section-title">Find me on GitHub.</h2><p className="muted mt-3">Recent public repositories from my GitHub profile.</p><a className="text-link mt-6 inline-flex" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={16} /></a></div>
          <div className="repo-list">{githubState === "loading" && <p className="muted">Loading repositories…</p>}{githubState === "error" && <p className="muted">Could not load repositories right now. Visit GitHub to see my work.</p>}{githubRepos.map(repo => <a className="repo-row" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}><div><strong>{repo.name}</strong><p>{repo.description || "No description provided."}</p></div><span>{repo.language || "Code"} <ArrowUpRight size={14} /></span></a>)}</div>
        </div>
      </section>

      <section id="contact" className="section-wrap section-pad contact-section">
        <SectionHeading eyebrow="06 / CONTACT" title="Have a project in mind?" text="I'm interested in backend, blockchain, and Web3 opportunities. Send a message and let's connect." />
          <div className="contact-grid"><div className="contact-note"><h3>Let's build something meaningful.</h3><p className="muted">Currently living in {profile.location} and open to both on-site and remote opportunities. Reach out by email or through the form.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={16} /></a><div className="flex gap-3 mt-7"><a className="social-square" href={profile.github} target="_blank" rel="noreferrer"><Github /></a><a className="social-square" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /></a></div></div>
            <form className="contact-form" onSubmit={submitContact}><label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" /></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" /></label><label>Message<textarea required rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about what you have in mind…" /></label><button className="button-primary w-full justify-center" type="submit"><Send size={16} /> Send message</button>{sent && <p className="form-hint"><CheckCircle2 size={15} /> Your email app should open with the message ready to send.</p>}<p className="form-hint">This form opens your email app; it does not store submissions.</p></form>
          </div>
      </section>
    </main>
    <footer className="site-footer"><a href="#home" className="brand">MK<span>.</span></a><p>Designed & built with care by Muskan Kumari · © {new Date().getFullYear()}</p><a href="#home">Back to top ↑</a></footer>
  </div>;
}