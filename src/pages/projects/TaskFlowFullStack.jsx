
import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  Server,
  Code2,
  Layers3,
  Workflow,
  Monitor,
  LayoutDashboard,
  ListTodo,
  Clock3,
  Sparkles,
  CircleCheck,
  CalendarDays,
} from "lucide-react";

import "./TaskFlowFullStack.css";

const technologies = [
  "React.js",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "REST API",
  "JavaScript",
  "CSS",
];

const features = [
  "Create new tasks",
  "Edit existing tasks",
  "Delete tasks",
  "View and manage all tasks",
  "Store tasks in PostgreSQL database",
  "Connect frontend with backend APIs",
];

const projectImages = [
  {
    src: "/fullstack.png",
    alt: "TaskFlow dashboard screen",
    title: "Dashboard",
    number: "01",
  },
  {
    src: "/progress.png",
    alt: "TaskFlow progress screen",
    title: "Task Management",
    number: "02",
  },
  {
    src: "/completed.png",
    alt: "TaskFlow completed tasks screen",
    title: "Completed Tasks",
    number: "03",
  },
  {
    src: "/pendding.png",
    alt: "TaskFlow pending tasks screen",
    title: "Pending Tasks",
    number: "04",
  },
];

const projectUrl =
  "https://taskflow-fullstack-e9x6w9pic-nensi-react.vercel.app/";

const githubUrl =
  "https://github.com/nensi-react/taskflow-fullstack";

export default function TaskFlowFullStack() {
  return (
    <main className="tf-project-page">

      {/* ================= HERO SECTION ================= */}
      <section className="tf-hero">
        <div className="tf-container">

          <div className="tf-hero-content">

            {/* LEFT: DASHBOARD PREVIEW */}
            <div className="tf-hero-visual">

              <div className="tf-visual-glow" />

              <div className="tf-visual-top-label">
                <span className="tf-live-dot" />
                TASKFLOW APPLICATION PREVIEW
              </div>

              <div className="tf-window">

                <div className="tf-window-header">

                  <div className="tf-window-dots">
                    <i />
                    <i />
                    <i />
                  </div>

                  <span className="tf-window-title">
                    TASKFLOW / DASHBOARD
                  </span>

                  <span className="tf-window-status">
                    <span />
                    LIVE PREVIEW
                  </span>

                </div>

                <div className="tf-window-body">

                  <aside className="tf-mini-sidebar">

                    <div className="tf-mini-logo">T.</div>

                    <div className="tf-sidebar-icon active">
                      <LayoutDashboard size={18} />
                    </div>

                    <div className="tf-sidebar-icon">
                      <ListTodo size={18} />
                    </div>

                    <div className="tf-sidebar-icon">
                      <Clock3 size={18} />
                    </div>

                    <div className="tf-sidebar-icon">
                      <CheckCircle2 size={18} />
                    </div>

                  </aside>

                  <div className="tf-mini-content">

                    <div className="tf-mini-top">
                      <div>
                        <small>WORKSPACE</small>
                        <h3>My Tasks</h3>
                      </div>

                      <span className="tf-mini-add">+</span>
                    </div>

                    <div className="tf-mini-welcome">
                      <div>
                        <small>WELCOME BACK</small>
                        <h4>Good day, Nensi ✨</h4>
                        <p>Here's your task overview.</p>
                      </div>

                      <CalendarDays size={23} />
                    </div>

                    <div className="tf-mini-stats">

                      <div className="tf-stat-card">
                        <div className="tf-stat-icon orange">
                          <ListTodo size={15} />
                        </div>
                        <small>Total Tasks</small>
                        <strong>04</strong>
                      </div>

                      <div className="tf-stat-card">
                        <div className="tf-stat-icon green">
                          <CircleCheck size={15} />
                        </div>
                        <small>Completed</small>
                        <strong>01</strong>
                      </div>

                    </div>

                    <div className="tf-mini-task-heading">
                      <strong>Recent Tasks</strong>
                      <span>View all</span>
                    </div>

                    <div className="tf-mini-task">
                      <span className="tf-task-check">✓</span>
                      <div>
                        <strong>Build project dashboard</strong>
                        <small>Completed</small>
                      </div>
                      <span className="tf-task-status completed">
                        Done
                      </span>
                    </div>

                    <div className="tf-mini-task">
                      <span className="tf-task-circle" />
                      <div>
                        <strong>Practice REST API</strong>
                        <small>In Progress</small>
                      </div>
                      <span className="tf-task-status progress">
                        Active
                      </span>
                    </div>

                    <div className="tf-mini-task">
                      <span className="tf-task-circle" />
                      <div>
                        <strong>Plan weekly schedule</strong>
                        <small>Pending</small>
                      </div>
                      <span className="tf-task-status pending">
                        Pending
                      </span>
                    </div>

                    <div className="tf-mini-task">
                      <span className="tf-task-circle" />
                      <div>
                        <strong>Complete portfolio</strong>
                        <small>Pending</small>
                      </div>
                      <span className="tf-task-status pending">
                        Pending
                      </span>
                    </div>

                  </div>
                </div>
              </div>

              <div className="tf-floating-label">
                <Database size={20} />
                <span>
                  <strong>Powered by PostgreSQL</strong>
                  <small>Reliable database storage</small>
                </span>
              </div>

              <div className="tf-visual-decoration tf-decoration-one" />
              <div className="tf-visual-decoration tf-decoration-two" />

            </div>

            {/* RIGHT: PROJECT CONTENT */}
            <div className="tf-hero-info">

              <div className="tf-kicker">
                <span className="tf-dot" />
                FULL-STACK DEVELOPMENT PROJECT
              </div>

              <p className="tf-hero-small-label">
                INTRODUCING TASKFLOW
              </p>

              <h1>
                Task Management,
                <span> Made Simple.</span>
              </h1>

              <p className="tf-hero-description">
                TaskFlow is a full-stack task management application
                designed to make everyday work easier. Create,
                organize, update, and track tasks through a clean
                and responsive dashboard built with modern web
                technologies.
              </p>

              <div className="tf-hero-highlights">

                <div>
                  <CheckCircle2 size={17} />
                  Easy Task Management
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  REST API Integration
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  PostgreSQL Database
                </div>

              </div>

              <div className="tf-hero-buttons">

                <a
                  href={projectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tf-primary-btn"
                >
                  Live Demo
                  <ArrowUpRight size={18} />
                </a>

                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tf-secondary-btn"
                >
                  <Code2 size={18} />
                  View GitHub
                </a>

              </div>

              <div className="tf-hero-note">
                <CheckCircle2 size={17} />
                <span>Designed & Developed by Nensi Mangroliya</span>
              </div>

            </div>
          </div>

          {/* PROJECT INFORMATION */}
          <div className="tf-project-meta">

            <div>
              <span>PROJECT TYPE</span>
              <strong>Full-Stack Web App</strong>
            </div>

            <div>
              <span>YEAR</span>
              <strong>2026</strong>
            </div>

            <div>
              <span>DATABASE</span>
              <strong>PostgreSQL</strong>
            </div>

            <div>
              <span>DEVELOPER</span>
              <strong>Nensi Mangroliya</strong>
            </div>

          </div>

        </div>
      </section>

      {/* ================= PROJECT GALLERY ================= */}
      <section className="tf-gallery-section">
        <div className="tf-container">

          <div className="tf-section-label">
            <span>01</span>
            PROJECT PREVIEW
          </div>

          <div className="tf-gallery-heading">

            <div>
              <h2 className="tf-section-heading">
                Explore the
                <span> application.</span>
              </h2>

              <p>
                A closer look at the TaskFlow application
                and its key screens.
              </p>
            </div>

            <span className="tf-gallery-count">
              01 — 04
            </span>

          </div>

          <div className="tf-gallery-grid">

            {projectImages.map((image) => (
              <div className="tf-gallery-card" key={image.src}>

                <div className="tf-gallery-image">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                  />
                </div>

                <div className="tf-gallery-caption">
                  <span>{image.number}</span>
                  <h3>{image.title}</h3>
                  <ArrowUpRight size={17} />
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= PROJECT OVERVIEW ================= */}
      <section className="tf-section">
        <div className="tf-container">

          <div className="tf-section-label">
            <span>02</span>
            PROJECT OVERVIEW
          </div>

          <div className="tf-overview-grid">

            <h2>
              From ideas to
              <span> organized work.</span>
            </h2>

            <div className="tf-overview-content">
              <p>
                TaskFlow is a full-stack task management application
                built to make everyday task organization easier.
                Users can create, update, delete and manage tasks
                through an interactive React dashboard.
              </p>

              <p>
                The backend handles API requests using Node.js and
                Express.js, while PostgreSQL stores task information
                persistently.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="tf-section tf-features-section">
        <div className="tf-container">

          <div className="tf-section-label">
            <span>03</span>
            KEY FEATURES
          </div>

          <div className="tf-section-title-row">
            <h2 className="tf-section-heading">
              Everything you need to
              <span> manage tasks.</span>
            </h2>

            <p>
              Simple tools to keep daily work
              organized and under control.
            </p>
          </div>

          <div className="tf-features-grid">

            {features.map((feature, index) => (
              <div className="tf-feature-card" key={feature}>

                <div className="tf-feature-top">
                  <CheckCircle2 size={23} />
                  <span>0{index + 1}</span>
                </div>

                <h3>{feature}</h3>

                <div className="tf-feature-line" />

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= TECHNOLOGIES ================= */}
      <section className="tf-section">
        <div className="tf-container">

          <div className="tf-section-label">
            <span>04</span>
            TECHNOLOGY STACK
          </div>

          <div className="tf-section-title-row">
            <h2 className="tf-section-heading">
              Built with modern
              <span> technologies.</span>
            </h2>

            <p>
              A powerful combination of frontend,
              backend and database technologies.
            </p>
          </div>

          <div className="tf-tech-grid">

            <div className="tf-tech-card">
              <div className="tf-tech-icon">
                <Monitor size={26} />
              </div>
              <span>01 / CLIENT SIDE</span>
              <h3>Frontend</h3>
              <p>React.js, JavaScript, CSS</p>
            </div>

            <div className="tf-tech-card">
              <div className="tf-tech-icon">
                <Server size={26} />
              </div>
              <span>02 / SERVER SIDE</span>
              <h3>Backend</h3>
              <p>Node.js, Express.js</p>
            </div>

            <div className="tf-tech-card">
              <div className="tf-tech-icon">
                <Database size={26} />
              </div>
              <span>03 / DATA STORAGE</span>
              <h3>Database</h3>
              <p>PostgreSQL, Neon</p>
            </div>

            <div className="tf-tech-card">
              <div className="tf-tech-icon">
                <Workflow size={26} />
              </div>
              <span>04 / COMMUNICATION</span>
              <h3>API</h3>
              <p>REST API Integration</p>
            </div>

          </div>

          <div className="tf-tech-tags">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

        </div>
      </section>

      {/* ================= ARCHITECTURE ================= */}
      <section className="tf-section tf-architecture-section">
        <div className="tf-container">

          <div className="tf-section-label">
            <span>05</span>
            HOW IT WORKS
          </div>

          <div className="tf-section-title-row">
            <h2 className="tf-section-heading">
              Frontend meets
              <span> backend.</span>
            </h2>

            <p>
              How the application connects the user
              interface, server and database.
            </p>
          </div>

          <div className="tf-architecture">

            <div className="tf-architecture-card">

              <div className="tf-architecture-icon">
                <Code2 size={27} />
              </div>

              <span>01 / CLIENT</span>
              <h3>React Frontend</h3>

              <p>
                User interface and task management dashboard.
              </p>

            </div>

            <div className="tf-architecture-arrow">
              <ArrowUpRight size={24} />
              <span>API REQUESTS</span>
            </div>

            <div className="tf-architecture-card">

              <div className="tf-architecture-icon">
                <Layers3 size={27} />
              </div>

              <span>02 / SERVER</span>
              <h3>Express Backend</h3>

              <p>
                Handles REST API requests and application logic.
              </p>

            </div>

            <div className="tf-architecture-arrow">
              <ArrowUpRight size={24} />
              <span>DATABASE QUERIES</span>
            </div>

            <div className="tf-architecture-card">

              <div className="tf-architecture-icon">
                <Database size={27} />
              </div>

              <span>03 / STORAGE</span>
              <h3>PostgreSQL</h3>

              <p>
                Stores and retrieves task information.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="tf-cta-section">
        <div className="tf-container">

          <div className="tf-cta">

            <div className="tf-cta-decoration">
              <Sparkles size={25} />
            </div>

            <p className="tf-cta-label">
              EXPLORE THE PROJECT
            </p>

            <h2>
              Built to organize.
              <span> Designed to simplify.</span>
            </h2>

            <p className="tf-cta-description">
              Explore the live application or check out
              the source code on GitHub.
            </p>

            <div className="tf-hero-buttons">

              <a
                href={projectUrl}
                target="_blank"
                rel="noreferrer"
                className="tf-primary-btn"
              >
                Visit Live Project
                <ArrowUpRight size={18} />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="tf-secondary-btn"
              >
                <Code2 size={18} />
                View Source Code
              </a>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
