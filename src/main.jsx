import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ExternalLink,
  Sparkles,
  Layers3,
  Terminal,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";
import "./style.css";

const skills = [
  {
    group: "Frontend",
    items: [
      "React.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive UI",
      "Redux",
      "Next.js",
    ],
  },
  {
    group: "Backend & APIs",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "SQL"],
  },
  {
    group: "Tools & Workflow",
    items: ["Git & GitHub", "Postman", "Docker", "JIRA", "AWS", "Cursor AI"],
  },
];
const projects = [
  {
    number: "01",
    title: "Product Development Portal",
    type: "Enterprise · Retail",
    description:
      "Contributed to an enterprise retail platform supporting product and vendor workflows, including Active Projects, Launched Products, and Vendor Management.",
    tags: ["React.js", "JavaScript", "REST APIs", "JIRA"],
    note: "Professional project experience",
  },
  {
    number: "02",
    title: "Frontend UI Experiments",
    type: "Personal · In progress",
    description:
      "A space for building reusable interface components, responsive layouts, and interactive experiences while deepening frontend engineering skills.",
    tags: ["React.js", "CSS", "JavaScript"],
    note: "Add your live project link",
  },
  {
    number: "03",
    title: "API & Backend Practice",
    type: "Learning · In progress",
    description:
      "Hands-on practice designing and consuming REST APIs, working with server-side logic, and connecting frontend interfaces to backend services.",
    tags: ["Node.js", "Express.js", "MongoDB"],
    note: "Add repository link",
  },
];
const socials = {
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];
  return (
    <>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          UK<span>.</span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {nav.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>
      <main>
        <section className="hero section" id="home">
          <div className="hero-grid"></div>
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span> AVAILABLE FOR OPPORTUNITIES{" "}
              <span className="eyebrow-line"></span> INDIA
            </div>
            <p className="intro">
              Hey, I'm <span className="accent">Umang Kumawat.</span>
            </p>
            <h1>
              I build digital
              <br />
              <span className="outline-text">experiences</span> that work.
            </h1>
            <p className="hero-copy">
              Frontend Developer focused on creating clean, responsive, and
              user-friendly web applications with React.js and JavaScript. I
              enjoy turning complex problems into simple, thoughtful interfaces.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button secondary" href="#contact">
                Get in touch <ArrowRight size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <Code2 size={15} /> REACT.JS · JAVASCRIPT · UI ENGINEERING
              </span>
              <a href="#about">
                SCROLL TO EXPLORE <ArrowDown size={14} />
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit-core">
              <span>UK</span>
              <i>✳</i>
            </div>
            <div className="float-card card-code">
              <Terminal size={15} />
              <span>const future = build();</span>
            </div>
            <div className="float-card card-react">
              <Layers3 size={16} />
              <span>React Developer</span>
            </div>
            <div className="art-caption">
              CRAFTING WITH CURIOSITY <span>✳</span>
            </div>
          </div>
        </section>
        <div className="ticker">
          <div>
            BUILD <b>✳</b> LEARN <b>✳</b> CREATE <b>✳</b> IMPROVE <b>✳</b>{" "}
            REPEAT <b>✳</b> BUILD <b>✳</b> LEARN <b>✳</b> CREATE <b>✳</b>{" "}
            IMPROVE <b>✳</b> REPEAT <b>✳</b>
          </div>
        </div>
        <section className="section about" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="about-layout">
            <h2>
              Curious by nature.
              <br />
              <span className="muted">Developer by choice.</span>
            </h2>
            <div className="about-copy">
              <p className="lead">
                I’m a frontend developer who cares about the details — from the
                first line of code to the final user experience.
              </p>
              <p>
                With professional experience contributing to enterprise web
                applications, I’ve worked across frontend development, API
                integration, and quality assurance. That mix helps me think
                beyond whether a feature looks right: I care about whether it
                works reliably for the people using it.
              </p>
              <p>
                I’m continuously growing my skills in modern frontend
                engineering and backend technologies, and I’m always up for a
                meaningful challenge.
              </p>
              <a className="text-link" href="#contact">
                More about working together <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="stats">
            <div>
              <strong>
                1.5<span>+</span>
              </strong>
              <small>YEARS EXPERIENCE*</small>
            </div>
            <div>
              <strong>
                React<span>.</span>
              </strong>
              <small>CORE FRONTEND</small>
            </div>
            <div>
              <strong>End-to-end</strong>
              <small>BUILD · TEST · IMPROVE</small>
            </div>
          </div>
          <p className="fine-print">
            *Update this figure to match your exact professional experience
            before publishing.
          </p>
        </section>
        <section className="section skills" id="skills">
          <div className="section-label">02 / TOOLKIT</div>
          <div className="section-heading">
            <h2>
              Tools of the <span className="muted">trade.</span>
            </h2>
            <p>Technologies I use to turn ideas into working products.</p>
          </div>
          <div className="skill-grid">
            {skills.map((s, i) => (
              <article className="skill-card" key={s.group}>
                <div className="skill-top">
                  <span>0{i + 1}</span>
                  <ArrowUpRight size={18} />
                </div>
                <h3>{s.group}</h3>
                <div className="tags">
                  {s.items.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section experience" id="experience">
          <div className="section-label">03 / EXPERIENCE</div>
          <div className="section-heading">
            <h2>
              Where I’ve <span className="muted">grown.</span>
            </h2>
            <p>Learning, shipping, and improving with every project.</p>
          </div>
          <article className="experience-card">
            <div className="exp-icon">
              <BriefcaseBusiness size={22} />
            </div>
            <div className="exp-main">
              <div className="exp-head">
                <div>
                  <h3>G10X Technologies</h3>
                  <p>Frontend Development · QA Engineering</p>
                </div>
                <span className="exp-date">PROFESSIONAL EXPERIENCE</span>
              </div>
              <p>
                Contributed to the Product Development Portal (PDP), an
                enterprise retail platform. Worked on product and vendor
                management workflows, UI enhancements, API validation,
                functional and regression testing, and defect tracking.
              </p>
              <div className="tags">
                <span>React.js</span>
                <span>JavaScript</span>
                <span>REST APIs</span>
                <span>JIRA</span>
                <span>Functional Testing</span>
              </div>
            </div>
          </article>
        </section>
        <section className="section projects" id="projects">
          <div className="section-label">04 / SELECTED WORK</div>
          <div className="section-heading">
            <h2>
              Things I’ve <span className="muted">worked on.</span>
            </h2>
            <p>A selection of professional experience and ongoing practice.</p>
          </div>
          <div className="project-list">
            {projects.map((p) => (
              <article className="project-card" key={p.number}>
                <div className="project-number">{p.number}</div>
                <div className="project-info">
                  <div className="project-type">{p.type}</div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="project-link">
                  <span>{p.note}</span>
                  <ArrowUpRight size={20} />
                </div>
              </article>
            ))}
          </div>
          <p className="fine-print">
            Replace the practice-project entries with your own deployed projects
            and GitHub repository links when ready.
          </p>
        </section>
        <section className="section education">
          <div className="section-label">05 / LEARNING</div>
          <div className="education-card">
            <div className="exp-icon">
              <GraduationCap size={22} />
            </div>
            <div>
              <h3>Continuous learning</h3>
              <p>
                React – The Complete Guide (incl. Next.js, Redux) · Oracle
                Certified Foundations Associate
              </p>
              <p className="education-sub">
                Add your degree, institution, graduation year, and any
                additional verified certifications here.
              </p>
            </div>
          </div>
        </section>
        <section className="contact section" id="contact">
          <div className="section-label">06 / CONTACT</div>
          <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
          <h2>
            Let’s make
            <br />
            <span className="outline-text">something great.</span>
          </h2>
          <p className="contact-copy">
            I’m open to connecting with teams, developers, and people building
            useful things. Have an opportunity in mind? Let’s talk.
          </p>
          <a
            className="button primary contact-button"
            href="mailto:YOUR_EMAIL@example.com"
          >
            Say hello <ArrowUpRight size={17} />
          </a>
          <div className="socials">
            <a href={socials.github} target="_blank" rel="noreferrer">
              <Github size={17} /> GitHub <ArrowUpRight size={14} />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href="mailto:YOUR_EMAIL@example.com">
              <Mail size={17} /> Email <ArrowUpRight size={14} />
            </a>
          </div>
        </section>
      </main>
      <footer>
        <a className="brand" href="#home">
          UK<span>.</span>
        </a>
        <span>DESIGNED & BUILT WITH CURIOSITY.</span>
        <a href="#home">BACK TO TOP ↑</a>
        <small>© {new Date().getFullYear()} UMANG KUMAWAT</small>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
