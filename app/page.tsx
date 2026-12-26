
"use client";

import { useMemo, useState } from "react";

const projects = [
  {
    number: "01",
    title: "Personal Finance Dashboard",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A personal finance management application to track income, expenses and transactions with interactive charts and financial insights.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Recharts"],
    color: "purple",
    status: "In Progress",
    filters: ["Full-stack"],
  },
  {
    number: "02",
    title: "AI Travel Planner",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "An intelligent travel planning application that generates personalized travel itineraries based on destination and budget.",
    tech: ["Next.js", "OpenAI API", "Google Maps API"],
    color: "blue",
    status: "In Progress",
    filters: ["AI", "Full-stack"],
  },
  {
    number: "03",
    title: "UPI Fraud Detection Engine",
    category: "MACHINE LEARNING",
    description:
      "A machine learning project focused on identifying suspicious UPI transactions and detecting potential financial fraud.",
    tech: ["Python", "Machine Learning", "Google Colab"],
    color: "pink",
    status: "In Progress",
    filters: ["AI", "ML"],
  },
  {
    number: "04",
    title: "Stock Price Prediction",
    category: "DEEP LEARNING",
    description:
      "An experimental stock market analysis project comparing ANN, RNN, LSTM, GRU and Transformer models.",
    tech: ["Python", "TensorFlow", "Pandas", "Matplotlib"],
    color: "green",
    status: "Learning",
    filters: ["ML"],
  },
  {
    number: "05",
    title: "Smart URL Shortener & Analytics",
    category: "BACKEND DEVELOPMENT",
    description:
      "A planned URL shortening platform with link management, redirect handling and analytics to explore backend development and REST APIs.",
    tech: ["Next.js", "Node.js", "Express", "PostgreSQL", "REST API"],
    color: "orange",
    status: "Planned",
    filters: ["Backend", "Full-stack"],
  },
];

const filters = ["All", "AI", "Full-stack", "Backend", "ML"];

const skills = [
  {
    title: "Programming",
    items: ["Java", "Python", "C"],
    icon: "⌘",
  },
  {
    title: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "React.js", "Node.js"],
    icon: "◈",
  },
  {
    title: "Database",
    items: ["MySQL", "PostgreSQL"],
    icon: "▤",
  },
  {
    title: "Core Interests",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Data Structures & Algorithms",
      "Full-Stack Development",
    ],
    icon: "✳",
  },
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.75-1.31-3.75-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.59 1.2 3.22.92.1-.72.39-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.15-2.97-.12-.28-.5-1.41.11-2.93 0 0 .94-.3 3.05 1.13a10.6 10.6 0 0 1 5.55 0c2.12-1.43 3.05-1.13 3.05-1.13.61 1.52.23 2.65.11 2.93.72.77 1.15 1.76 1.15 2.97 0 4.27-2.6 5.22-5.08 5.5.4.35.75 1.02.75 2.06V22c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53c0-.85-.69-1.53-1.55-1.53ZM7.93 18.46H4.97V9h2.96v9.46ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.01 10.75H15.5v-4.6c0-1.1-.02-2.5-1.52-2.5-1.52 0-1.75 1.19-1.75 2.42v4.68H9.27V9h2.84v1.29h.04c.4-.75 1.36-1.53 2.8-1.53 3 0 3.55 1.97 3.55 4.53v5.17Z" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  const closeMenu = () => setMenuOpen(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;

    return projects.filter((project) =>
      project.filters.includes(activeFilter)
    );
  }, [activeFilter]);

  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <main>
      <div className="site-shell">
        <header className="navbar">
          <a href="#home" className="brand" onClick={closeMenu}>
            LY<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {navItems.map(([label, href]) => (
              <a href={href} key={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a
              href="https://www.linkedin.com/in/lakshmi-yokshitha-73140132b/"
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
              onClick={closeMenu}
            >
              Let's Talk <ArrowIcon />
            </a>
          </nav>
        </header>

        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES
            </div>

            <p className="hero-greeting">Hello, I'm</p>

            <h1>
              Gorrepati
              <br />
              <span>Lakshmi Yokshitha.</span>
            </h1>

            <h2>
              I build <span>digital experiences</span> and explore
              intelligent technologies.
            </h2>

            <p className="hero-description">
              Computer Science Engineering student passionate about
              Software Development, Artificial Intelligence, Machine
              Learning and Full-Stack Development. I love turning
              ideas into practical digital solutions.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowIcon />
              </a>
              <a href="#contact" className="secondary-button">
                Get In Touch
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Yugvibo"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GithubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/lakshmi-yokshitha-73140132b/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>
              <span className="social-divider" />
              <span className="social-caption">Kurnool, India</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="code-card">
              <div className="code-top">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>developer.tsx</span>
                <span className="code-menu">•••</span>
              </div>

              <div className="code-content">
                <div>
                  <span className="code-purple">const</span>{" "}
                  <span className="code-blue">developer</span> = {"{"}
                </div>
                <div className="code-indent">
                  <span className="code-pink">name</span>:{" "}
                  <span className="code-green">"Yokshitha"</span>,
                </div>
                <div className="code-indent">
                  <span className="code-pink">role</span>:{" "}
                  <span className="code-green">"CSE Student"</span>,
                </div>
                <div className="code-indent">
                  <span className="code-pink">passion</span>: [
                </div>
                <div className="code-indent code-indent-two">
                  <span className="code-green">"Development"</span>,
                </div>
                <div className="code-indent code-indent-two">
                  <span className="code-green">"AI & ML"</span>,
                </div>
                <div className="code-indent">],</div>
                <div className="code-indent">
                  <span className="code-pink">learning</span>:{" "}
                  <span className="code-orange">true</span>,
                </div>
                <div>{"}"}</div>
                <div className="code-cursor">▌</div>
              </div>
              <div className="code-footer">
                <span>● Ready to build</span>
                <span>UTF-8</span>
              </div>
            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Curious Mind</strong>
                <small>Always learning</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span className="floating-icon">⌘</span>
              <div>
                <strong>Problem Solver</strong>
                <small>Build. Learn. Improve.</small>
              </div>
            </div>
          </div>

          <a href="#about" className="scroll-indicator">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="stats-strip">
          <div>
            <strong>2028</strong>
            <span>Graduation Year</span>
          </div>
          <div>
            <strong>8.02</strong>
            <span>Current CGPA</span>
          </div>
          <div>
            <strong>05</strong>
            <span>Selected Projects</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>Curiosity to Learn</span>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="about-grid">
            <div>
              <h2 className="section-heading">
                A little about <span>my journey.</span>
              </h2>
            </div>
            <div className="about-copy">
              <p>
                I'm <strong>Gorrepati Lakshmi Yokshitha</strong>, a
                Computer Science and Engineering student at Ravindra
                College of Engineering for Women, Kurnool.
              </p>
              <p>
                I'm interested in building useful software,
                exploring Artificial Intelligence and understanding
                how technology can solve real-world problems.
              </p>
              <p>
                My journey is about learning by building. From
                full-stack applications to machine learning
                experiments, I enjoy exploring new technologies and
                improving my problem-solving skills.
              </p>
              <p>
                I also serve as a <strong>CampusCrew Ambassador</strong>,
                helping students discover opportunities, programs
                and learning resources.
              </p>
              <a href="#contact" className="text-link">
                Let's connect <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-label">02 / WHAT I WORK WITH</div>
          <div className="section-title-row">
            <h2 className="section-heading">
              Skills & <span>technologies.</span>
            </h2>
            <p>
              Tools and technologies I'm learning and using to
              create practical solutions.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.title}>
                <div className="skill-card-top">
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-number">0{index + 1}</span>
                </div>
                <h3>{skill.title}</h3>
                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-label">03 / SELECTED WORK</div>
          <div className="section-title-row">
            <h2 className="section-heading">
              Things I've <span>been building.</span>
            </h2>
            <p>
              Learning through real projects, experiments and
              hands-on development.
            </p>
          </div>

          <div className="project-filters" aria-label="Filter projects">
            {filters.map((filter) => {
              const count =
                filter === "All"
                  ? projects.length
                  : projects.filter((project) =>
                      project.filters.includes(filter)
                    ).length;

              return (
                <button
                  key={filter}
                  type="button"
                  className={
                    activeFilter === filter
                      ? "filter-button active"
                      : "filter-button"
                  }
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                >
                  {filter}
                  <span>{String(count).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article
                className={`project-card ${project.color}`}
                key={project.number}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span
                    className={`project-status status-${project.status
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    <i /> {project.status}
                  </span>
                </div>

                <div className="project-art">
                  <div className="art-window">
                    <div className="art-window-header">
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="art-lines">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="art-shape" />
                  </div>
                </div>

                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">
                  {project.description}
                </p>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="no-projects">
              No projects found in this category.
            </p>
          )}
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-label">04 / EXPERIENCE & EDUCATION</div>
          <h2 className="section-heading">
            My learning <span>journey.</span>
          </h2>

          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">DEC 2026 — PRESENT</div>
              <div className="timeline-content">
                <span className="timeline-type">CAMPUS LEADERSHIP</span>
                <h3>CampusCrew Ambassador</h3>
                <h4>CampusCrew Ambassador Program</h4>
                <p>
                  Representing CampusCrew at Ravindra College of
                  Engineering for Women, Kurnool. Sharing student
                  opportunities, programs and learning resources from
                  brands such as AWS, Google and Tata, while encouraging
                  student awareness and participation.
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">DEC 2026 — PRESENT</div>
              <div className="timeline-content">
                <span className="timeline-type">INTERNSHIP</span>
                <h3>Web Development Training and Internship Program</h3>
                <h4>Learnflu Edu-Tech</h4>
                <p>
                  Developing web development knowledge and
                  strengthening practical skills through training
                  and hands-on learning.
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">2024 — 2028</div>
              <div className="timeline-content">
                <span className="timeline-type">EDUCATION</span>
                <h3>B.Tech — Computer Science and Engineering</h3>
                <h4>Ravindra College of Engineering for Women</h4>
                <p>
                  Kurnool, Andhra Pradesh
                  <br />
                  Currently pursuing 3rd Year — 2nd Semester.
                  <br />
                  CGPA: 8.02 (up to 2nd Year).
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">NOV 2026</div>
              <div className="timeline-content">
                <span className="timeline-type">CERTIFICATION</span>
                <h3>National Online Quiz — Quality and Reliability</h3>
                <h4>
                  IEEE Reliability Society Chapter, Hyderabad Section
                </h4>
                <p>
                  Participation certificate dated November 29, 2026.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-label">05 / LET'S CONNECT</div>
          <p className="contact-eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
          <h2>
            Let's create
            <br />
            something <span>meaningful.</span>
          </h2>
          <p className="contact-description">
            I'm open to learning opportunities, collaborations and
            software development internships. Let's connect!
          </p>
          <a
            href="https://www.linkedin.com/in/lakshmi-yokshitha-73140132b/"
            target="_blank"
            rel="noreferrer"
            className="primary-button contact-button"
          >
            Connect on LinkedIn <ArrowIcon />
          </a>
          <div className="contact-socials">
            <a
              href="https://github.com/Yugvibo"
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/lakshmi-yokshitha-73140132b/"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedinIcon /> LinkedIn
            </a>
          </div>
        </section>

        <footer className="footer">
          <a href="#home" className="brand">
            LY<span>.</span>
          </a>
          <p>Designed & built with curiosity by Yokshitha.</p>
          <a href="#home" className="back-top">
            BACK TO TOP ↑
          </a>
        </footer>
      </div>
    </main>
  );
}
