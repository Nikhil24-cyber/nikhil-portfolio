import "./App.css";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Menu,
  X,
  Code2,
  Terminal,
  Database,
  Globe,
  Layers3,
  Sparkles,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  Download,
  Sun,
  Moon,
  BookOpen,
  ChevronUp,
} from "lucide-react";
import { useEffect, useState } from "react";

const GITHUB = "https://github.com/Nikhil24-cyber";
const LINKEDIN = "https://www.linkedin.com/in/nikhil-bangal/";
const EMAIL = "bangalnikhil125@gmail.com";
const RESUME = "/resume.pdf";

const projects = [
  {
    number: "01",
    name: "NexNB AI",
    category: "AI",
    description:
      "An AI assistant project focused on conversations, information discovery and everyday productivity.",
    stack: ["React", "Tailwind CSS", "Python", "FastAPI"],
    status: "IN DEVELOPMENT",
    link: GITHUB,
    visual: "nexnb",
  },
  {
    number: "02",
    name: "NexFlow",
    category: "FULL STACK",
    description:
      "A workflow automation platform with a visual node-based editor and a Java backend.",
    stack: ["Java", "Spring Boot", "MySQL", "React Flow"],
    status: "IN DEVELOPMENT",
    link: GITHUB,
    visual: "nexflow",
  },
  {
    number: "03",
    name: "Exam-X",
    category: "FULL STACK",
    description:
      "An online examination platform with student registration, authentication and examination features.",
    stack: ["Java", "Spring Boot", "MySQL", "JavaScript"],
    status: "PROJECT",
    link: GITHUB,
    visual: "exam",
  },
  {
    number: "04",
    name: "Movie Recommendation",
    category: "PYTHON",
    description:
      "A movie recommendation application exploring machine learning and personalised recommendations.",
    stack: ["Python", "Machine Learning", "Streamlit"],
    status: "PROJECT",
    link: GITHUB,
    visual: "movie",
  },
];

const skills = [
  {
    title: "Frontend Development",
    icon: Globe,
    items: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Terminal,
    items: ["Java", "Spring Boot", "Python", "REST APIs", "JDBC"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["MySQL", "SQL", "Database Design"],
  },
  {
    title: "Tools & Workflow",
    icon: Layers3,
    items: ["Git", "GitHub", "VS Code", "Eclipse", "Postman"],
  },
];

const experiences = [
  {
    date: "2026 — PRESENT",
    role: "Full Stack Java Trainee",
    company: "Naresh i Technologies",
    description:
      "Currently developing practical skills in Core Java, OOP, JDBC, SQL, Spring Boot, REST APIs and full-stack application development.",
  },
  {
    date: "JUNE 2025 — AUGUST 2025",
    role: "Python / Data Science Intern",
    company: "V2V EDTECH LLP",
    description:
      "Gained practical exposure to Python programming, data science concepts and project-based learning.",
  },
];

const learning = [
  "Core Java",
  "Advanced Java",
  "Spring Boot",
  "React",
  "MySQL",
  "REST API Development",
];

function Header({ dark, setDark }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Projects", "#projects"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
  ];

  return (
    <header className="header">
      <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
        <span className="brand-mark">N.</span>
        <span>Nikhil Bangal</span>
      </a>

      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}

        <a
          href={RESUME}
          target="_blank"
          rel="noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          Resume <ArrowUpRight size={15} />
        </a>

        <a
          className="nav-contact"
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          Let's talk <ArrowUpRight size={15} />
        </a>
      </nav>

      <div className="header-actions">
        <button
          className="theme-toggle"
          onClick={() => setDark(!dark)}
          aria-label="Toggle theme"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-topline">
        <span className="availability">
          <span className="availability-dot" />
          OPEN TO LEARNING & OPPORTUNITIES
        </span>

        <span className="hero-location">
          <MapPin size={14} /> SHRIRAMPUR, INDIA
        </span>
      </div>

      <div className="hero-content">
        <div className="hero-copy reveal">
          <p className="eyebrow">HELLO, I'M NIKHIL BANGAL</p>

          <h1>
            Building digital
            <br />
            experiences with
            <br />
            <span>purpose &amp; code.</span>
          </h1>

          <p className="hero-description">
            Full Stack Java Developer in the making. I enjoy turning ideas
            into useful, thoughtful and well-crafted digital products.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-dark">
              Explore my work <ArrowRight size={17} />
            </a>

            <a
              href={RESUME}
              className="button button-light"
              target="_blank"
              rel="noreferrer"
            >
              <BookOpen size={17} /> View Resume
            </a>

            <a href={RESUME} className="button button-light" download>
              <Download size={17} /> Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={18} />
            </a>

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <span className="linkedin-icon">in</span>
            </a>

            <a href={`mailto:${EMAIL}`} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="hero-art reveal">
          <div className="art-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="code-card">
            <div className="code-card-header">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>developer.js</span>
              <span className="code-language">JS</span>
            </div>

            <div className="code-content">
              <p>
                <span className="code-purple">const</span> developer = {"{"}
              </p>
              <p className="code-indent">
                name: <span className="code-green">"Nikhil"</span>,
              </p>
              <p className="code-indent">
                role: <span className="code-green">"Full Stack Developer"</span>,
              </p>
              <p className="code-indent">
                passion: <span className="code-green">"Building things"</span>,
              </p>
              <p className="code-indent">
                learning: <span className="code-green">true</span>,
              </p>
              <p>{"}"}</p>
              <p className="code-comment">
                // Always building something new.
              </p>
            </div>
          </div>

          <div className="floating-tag tag-top">
            <Code2 size={15} /> Java Developer
          </div>

          <div className="floating-tag tag-bottom">
            <Sparkles size={15} /> Curious by nature
          </div>

          <div className="art-caption">
            <span>CREATIVE DEVELOPMENT</span>
            <span>EST. 2025</span>
          </div>
        </div>
      </div>

      <a className="scroll-indicator" href="#projects">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}

function ProjectVisual({ type }) {
  const visuals = {
    nexnb: (
      <div className="visual-nexnb">
        <div className="visual-ai-icon">
          <Sparkles size={30} />
        </div>
        <div className="visual-ai-lines">
          <span />
          <span />
          <span />
        </div>
        <div className="visual-ai-input">
          <span>Ask something...</span>
          <ArrowUpRight size={16} />
        </div>
      </div>
    ),

    nexflow: (
      <div className="visual-flow">
        <div className="flow-node">
          <Layers3 size={19} />
          <span>Trigger</span>
        </div>
        <div className="flow-line" />
        <div className="flow-node">
          <Code2 size={19} />
          <span>Process</span>
        </div>
        <div className="flow-line" />
        <div className="flow-node">
          <Database size={19} />
          <span>Output</span>
        </div>
      </div>
    ),

    exam: (
      <div className="visual-exam">
        <div className="exam-top">
          <span>EXAM-X</span>
          <span>EXAM PORTAL</span>
        </div>
        <div className="exam-question">
          Your next challenge starts here.
        </div>
        <div className="exam-option">A. Learn and grow</div>
        <div className="exam-option">B. Test your knowledge</div>
        <div className="exam-progress">
          <span />
        </div>
      </div>
    ),

    movie: (
      <div className="visual-movie">
        <div className="movie-poster poster-one">
          <Sparkles size={23} />
        </div>
        <div className="movie-poster poster-two">
          <Globe size={23} />
        </div>
        <div className="movie-poster poster-three">
          <Layers3 size={23} />
        </div>
        <div className="movie-label">PICKED FOR YOU</div>
      </div>
    ),
  };

  return <div className={`project-visual ${type}`}>{visuals[type]}</div>;
}

function Projects() {
  const [filter, setFilter] = useState("ALL");

  const filters = ["ALL", "FULL STACK", "AI", "PYTHON"];

  const filteredProjects =
    filter === "ALL"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section className="section container" id="projects">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SELECTED WORK / 2025 — 2026</p>
          <h2>
            Things I've <span>built.</span>
          </h2>
        </div>

        <a
          href={GITHUB}
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          All repositories <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="project-filters">
        {filters.map((item) => (
          <button
            key={item}
            className={
              filter === item ? "filter-button active" : "filter-button"
            }
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <article className="project-card reveal" key={project.number}>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-card-link"
            >
              <ProjectVisual type={project.visual} />

              <div className="project-info">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span>{project.number} / 04</span>
                </div>

                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <ArrowUpRight size={21} />
                </div>

                <p>{project.description}</p>

                <div className="project-stack">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="project-status">{project.status}</div>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-grid">
        <div className="about-heading reveal">
          <p className="eyebrow">A LITTLE ABOUT ME</p>

          <h2>
            Developer.
            <br />
            Learner.
            <br />
            <span>Problem solver.</span>
          </h2>
        </div>

        <div className="about-content reveal">
          <p className="about-lead">
            I am a computer engineering student who loves building things
            that live on the internet.
          </p>

          <p>
            My journey started with curiosity about how websites and
            applications work. That curiosity turned into a passion for
            software development, problem solving and learning new technologies.
          </p>

          <p>
            I enjoy working across the stack, from creating clean user
            interfaces to developing backend logic and connecting databases.
            I believe good software is built through consistency, curiosity
            and attention to detail.
          </p>

          <div className="about-facts">
            <div>
              <span className="fact-number">2026</span>
              <span className="fact-label">Graduation target</span>
            </div>

            <div>
              <span className="fact-number">7.8</span>
              <span className="fact-label">CGPA</span>
            </div>

            <div>
              <span className="fact-number">04</span>
              <span className="fact-label">Featured projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section container" id="skills">
      <div className="section-heading">
        <div>
          <p className="eyebrow">MY TOOLKIT</p>
          <h2>
            Technologies I <span>work with.</span>
          </h2>
        </div>

        <p className="heading-description">
          Technologies and tools I use to turn ideas into working products.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div className="skill-card reveal" key={skill.title}>
              <div className="skill-icon">
                <Icon size={21} />
              </div>

              <h3>{skill.title}</h3>

              <div className="skill-items">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="container experience-inner">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE JOURNEY SO FAR</p>
            <h2>
              Experience &amp; <span>education.</span>
            </h2>
          </div>
        </div>

        <div className="journey-grid">
          <div className="journey-column">
            <div className="journey-title">
              <BriefcaseBusiness size={19} />
              <h3>Experience</h3>
            </div>

            {experiences.map((item) => (
              <div className="timeline-item" key={item.role}>
                <span className="timeline-date">{item.date}</span>
                <h4>{item.role}</h4>
                <p className="timeline-company">{item.company}</p>
                <p className="timeline-description">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="journey-column">
            <div className="journey-title">
              <GraduationCap size={20} />
              <h3>Education</h3>
            </div>

            <div className="timeline-item">
              <span className="timeline-date">EXPECTED 2026</span>
              <h4>Diploma in Computer Engineering</h4>

              <p className="timeline-company">
                Ashok Institute of Engineering &amp; Technology, Polytechnic
              </p>

              <p className="timeline-description">
                Savitribai Phule Pune University
              </p>

              <span className="education-score">CGPA 7.8</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section className="section container" id="learning">
      <div className="section-heading">
        <div>
          <p className="eyebrow">ALWAYS IMPROVING</p>
          <h2>
            Currently <span>learning.</span>
          </h2>
        </div>

        <p className="heading-description">
          Building stronger foundations and exploring technologies through
          practice.
        </p>
      </div>

      <div className="learning-grid">
        {learning.map((item, index) => (
          <div className="learning-card reveal" key={item}>
            <span className="learning-number">0{index + 1}</span>
            <BookOpen size={19} />
            <span>{item}</span>
            <ArrowUpRight size={16} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section container" id="contact">
      <div className="contact-box">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

        <h2>
          Let's build
          <br />
          something <span>great.</span>
        </h2>

        <p className="contact-description">
          I'm interested in learning, collaborating and exploring
          opportunities. Let's connect.
        </p>

        <a href={`mailto:${EMAIL}`} className="button button-white">
          Say hello <ArrowUpRight size={18} />
        </a>

        <div className="contact-decoration">N.</div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer container">
      <a className="brand" href="#home">
        <span className="brand-mark">N.</span>
        <span>Nikhil Bangal</span>
      </a>

      <p>Designed &amp; built with care. © {new Date().getFullYear()}</p>

      <div className="footer-links">
        <a
          href={GITHUB}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <Code2 size={18} />
        </a>

        <a
          href={LINKEDIN}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <span className="linkedin-icon">in</span>
        </a>

        <a href={`mailto:${EMAIL}`} aria-label="Email">
          <Mail size={18} />
        </a>

        <a
          href={RESUME}
          target="_blank"
          rel="noreferrer"
          aria-label="View resume"
        >
          <BookOpen size={18} />
        </a>

        <a href={RESUME} download aria-label="Download resume">
          <Download size={18} />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("portfolio-theme") === "dark"
  );

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const updateScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;

      setScrollProgress(progress * 100);
      setShowTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <Header dark={dark} setDark={setDark} />

      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Learning />
        <Contact />
      </main>

      <Footer />

      {showTop && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ChevronUp size={20} />
        </button>
      )}
    </div>
  );
}