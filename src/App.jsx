import React, { useEffect, useMemo, useState } from 'react';
import profileImg from '../pict/profile.jpeg';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' }
];

const projects = [
  {
    title: 'Library Management System',
    date: 'Jan 2025 – Jun 2025',
    description: 'Led a team of 6 to build a full-stack Library Management System with role-based authentication, borrowing workflow, and fine calculation logic.',
    highlights: [
      'Coordinated task distribution across frontend, backend, and database divisions.',
      'Developed REST API endpoints for authentication and borrowing with JWT middleware and CORS handling.',
      'Implemented fine calculation logic and complete borrowing management flow.'
    ],
    tags: ['ReactJS', 'Python Pyramid', 'REST API', 'JWT'],
    repo: 'https://github.com/Aryasatyaa45/uas-paw-kelompok-9'
  },
  {
    title: 'Python Game Architecture',
    date: 'Sep 2024 – Dec 2024',
    description: 'Designed and implemented a modular Python game using OOP principles, UML diagrams, and the Pygame framework.',
    highlights: [
      'Designed UML class diagrams with entities like Player, Enemy, Obstacle, and PowerUp.',
      'Implemented character movement using modular functions for jump mechanics and collisions.',
      'Mapped UML structures into functional Python class implementations inside Pygame.'
    ],
    tags: ['Python', 'Pygame', 'OOP', 'UML'],
    repo: 'https://github.com/Aryasatyaa45/Project-game-PBO'
  },
  {
    title: 'Full-Stack Web Project (UTS)',
    date: 'Oct 2024 – Nov 2024',
    description: 'Developed a full-stack web application for coursework, integrating frontend and backend for a complete application workflow.',
    highlights: [
      'Implemented frontend and backend integration for seamless workflow.',
      'Applied web engineering fundamentals in a structured full-stack architecture.',
      'Focused on practical deployment and clean code organisation.'
    ],
    tags: ['HTML/CSS', 'JavaScript', 'Node.js', 'Full-Stack'],
    repo: 'https://github.com/muhammad-nurikhsan/uts-pemweb-123140057'
  }
];

const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'JavaScript', 'SQL', 'C++', 'HTML/CSS']
  },
  {
    title: 'Frameworks',
    items: ['React', 'Node.js', 'FastAPI', 'Pyramid']
  },
  {
    title: 'Developer Tools',
    items: ['Git & GitHub', 'Figma', 'Postman', 'VS Code']
  },
  {
    title: 'Libraries',
    items: ['Pandas', 'NumPy', 'SQLAlchemy', 'Matplotlib']
  }
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/muhammad-nurikhsan' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-nurikhsan/' },
  { label: 'Email', href: 'mailto:muhammadnurikhsan45@gmail.com' }
];

const focusAreas = [
  'Applied AI Systems',
  'Data Pipeline Fundamentals',
  'Team Leadership & Coordination',
  'Product-Oriented Development'
];

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    // observe every animated element
    document.querySelectorAll('.on-scroll').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  useReveal();

  // Track which section is in view → update active nav link
  useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'experience', 'skills', 'certificates', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35, rootMargin: '-70px 0px -35% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handlePointerMove = (event) => {
      document.documentElement.style.setProperty('--mx', `${event.clientX}px`);
      document.documentElement.style.setProperty('--my', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <>
      <div className="cursor-glow" aria-hidden="true" />
      <div className="ambient ambient-1" aria-hidden="true" />
      <div className="ambient ambient-2" aria-hidden="true" />
      <div className="ambient ambient-3" aria-hidden="true" />

      <header className="header">
        <div className="container nav">
          <a href="#home" className="brand" aria-label="Home">
            MN
          </a>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.href.slice(1) ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button className="menu-btn" onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle menu">
            ☰
          </button>
        </div>
      </header>

      <main id="home">
        <section className="hero-section reveal reveal-hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy on-scroll" style={{ '--i': 0 }}>
              <p className="kicker">Informatics Engineering Student · ITERA</p>
              <h1>
                Muhammad Nurikhsan
                <span className="accent-dot">.</span>
              </h1>
              <p className="subtitle">Passionate in AI and Data Engineering</p>
              <p className="hero-desc">
                I build practical digital products with a strong interest in applied AI, data pipelines, and
                high-impact collaboration.
              </p>
              <p className="quote">“Not all readers are leaders, but all leaders are readers.”</p>

              <div className="social-row">
                {socialLinks.map((item) => (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="social-pill">
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  View Projects
                </a>
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
              </div>
              <div className="quick-facts">
                <span>AI Enthusiast</span>
                <span>Data Engineering Focus</span>
                <span>Student Leader</span>
              </div>

              <div className="floating-tags" aria-hidden="true">
                <span>Python</span>
                <span>React</span>
                <span>Data</span>
              </div>
            </div>

            <div className="hero-visual card-glow on-scroll" style={{ '--i': 1 }}>
              <div className="visual-panel">
                <img src={profileImg} alt="Muhammad Nurikhsan" className="profile-photo" />
                <div className="code-mini">
                  <p className="code-title">Current Focus</p>
                  <pre>{`AI + Data Engineering\nLeadership & Collaboration\nWeb Systems & Product Thinking`}</pre>
                </div>
              </div>
            </div>
          </div>

          <div className="scroll-hint" aria-hidden="true">
            ↓ Scroll
          </div>
        </section>

        <section id="about" className="section reveal reveal-up section-alt">
          <div className="container">
            <div className="section-head on-scroll" style={{ '--i': 0 }}>
              <h2>About Me</h2>
              <div className="section-line" />
            </div>

            <div className="card card-glow about-story on-scroll" style={{ '--i': 1 }}>
              <p>
                I&apos;m a 6th-semester Informatics Engineering student at Institut Teknologi Sumatera (ITERA), with a
                strong passion for Artificial Intelligence and Data Engineering. I have hands-on experience in both
                web development and game development through major university projects.
              </p>
              <p>
                I&apos;m adaptable, disciplined, and thrive in environments where communication and time management are
                key. I currently serve as Coordinating Minister of Education, Research &amp; Innovation in the
                KM-ITERA Cabinet, coordinating ministries, external partnerships, and student innovation programs.
              </p>
              <p>
                Beyond academics, I continuously combine technical capability and leadership experience to contribute
                to meaningful projects in AI and Data Engineering.
              </p>
            </div>

            <div className="about-bottom on-scroll" style={{ '--i': 2 }}>
              <div className="card card-glow about-focus-card">
                <h3>Core Focus</h3>
                <ul className="focus-list">
                  {focusAreas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="card card-glow about-meta-card">
                <div className="about-meta">
                  <div>
                    <span className="meta-label">Education</span>
                    <p>Bachelor of Informatics Engineering · ITERA</p>
                  </div>
                  <div>
                    <span className="meta-label">Current Role</span>
                    <p>Coordinating Minister, KM-ITERA Cabinet</p>
                  </div>
                  <div>
                    <span className="meta-label">Interest</span>
                    <p>AI · Data Engineering · Web Systems</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section reveal reveal-up section-alt-2">
          <div className="container">
            <div className="section-head on-scroll" style={{ '--i': 0 }}>
              <h2>Featured Projects</h2>
              <div className="section-line" />
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className="card project-card card-glow on-scroll"
                  style={{ '--i': index + 1 }}
                >
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <a href={project.repo} target="_blank" rel="noreferrer" className="repo-icon-btn" aria-label="View Repository">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.683-.217.683-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                      </svg>
                    </a>
                  </div>
                  <p className="project-date">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '0.4rem', verticalAlign: 'middle' }}>
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {project.date}
                  </p>
                  <p className="project-desc">{project.description}</p>
                  <p className="highlights-label">Key Highlights:</p>
                  <ul className="project-highlights">
                    {project.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section reveal reveal-up section-alt">
          <div className="container">
            <div className="section-head on-scroll" style={{ '--i': 0 }}>
              <h2>Education &amp; Experience</h2>
              <div className="section-line" />
            </div>
            <div className="timeline timeline-rail">
              <article className="card timeline-item card-glow on-scroll" style={{ '--i': 1 }}>
                <h3>Institut Teknologi Sumatera (ITERA)</h3>
                <p className="muted">Bachelor of Informatics Engineering — 2023 – Present</p>
              </article>

              <article className="card timeline-item card-glow on-scroll" style={{ '--i': 2 }}>
                <h3>Head of Organizing Committee | Informatics Festival 2025</h3>
                <p className="muted">2025</p>
                <ul>
                  <li>Led the overall planning and execution of Informatics Festival 2025.</li>
                  <li>Coordinated cross-division teams to ensure smooth event operations.</li>
                  <li>Managed timeline, resources, and stakeholder communication throughout the event.</li>
                </ul>
              </article>

              <article className="card timeline-item card-glow on-scroll" style={{ '--i': 3 }}>
                <h3>Coordinating Minister of Education, Research &amp; Innovation | KM-ITERA Cabinet</h3>
                <p className="muted">2026 – Present</p>
                <ul>
                  <li>Coordinating 3 ministries under the Education, Research &amp; Innovation sector.</li>
                  <li>Building external partnerships with industry, government, and academic institutions.</li>
                  <li>Driving student research and innovation programs through scientific events and publications.</li>
                </ul>
              </article>

              <article className="card timeline-item card-glow on-scroll" style={{ '--i': 4 }}>
                <h3>Web Developer | Freelance</h3>
                <p className="muted">2026 – Present</p>
                <ul>
                  <li>Currently in negotiation phase for a client website development project.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className="section reveal reveal-up section-alt-2">
          <div className="container">
            <div className="section-head on-scroll" style={{ '--i': 0 }}>
              <h2>Skills</h2>
              <div className="section-line" />
            </div>
            <div className="skill-board">
              {skillGroups.map((group, index) => (
                <article key={group.title} className="card card-glow skill-card on-scroll" style={{ '--i': index + 1 }}>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="certificates" className="section reveal reveal-up section-alt">
          <div className="container">
            <div className="section-head on-scroll" style={{ '--i': 0 }}>
              <h2>Certificates</h2>
              <div className="section-line" />
            </div>
            <div className="card card-glow cert-template on-scroll" style={{ '--i': 1 }}>
              <p className="muted">Selected certificates and recognitions.</p>
              <ul>
                <li>Sertifikat Asisten Praktikum Pengenalan Komputer dan Software — ITERA, 2024</li>
                <li>Sertifikat Apresiasi Ketua Pelaksana Informatics Festival 2025 — HMIF ITERA, 2025</li>
                <li>Sertifikat Apresiasi Staff Divisi Intrakampus — HMIF ITERA, 2026</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="section reveal reveal-up section-alt">
          <div className="container">
            <div className="section-head contact-head on-scroll" style={{ '--i': 0 }}>
              <h2>Get In Touch</h2>
              <div className="section-line" />
              <p className="contact-subtitle">
                I&apos;m always open to discussing new opportunities, interesting projects,<br />
                or just having a chat about technology!
              </p>
            </div>

            <div className="contact-layout">
              {/* Left column */}
              <div className="contact-left on-scroll" style={{ '--i': 1 }}>
                <h3 className="contact-col-title">Contact Information</h3>

                <a href="mailto:muhammadnurikhsan45@gmail.com" className="contact-info-card">
                  <span className="contact-info-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </span>
                  <div>
                    <p className="contact-info-label">Email</p>
                    <p className="contact-info-value">muhammadnurikhsan45@gmail.com</p>
                  </div>
                </a>

                <a href="https://wa.me/6289614811183" target="_blank" rel="noreferrer" className="contact-info-card">
                  <span className="contact-info-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3-8.59A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </span>
                  <div>
                    <p className="contact-info-label">WhatsApp</p>
                    <p className="contact-info-value">+62 896-1481-1183</p>
                  </div>
                </a>

                <a href="https://github.com/muhammad-nurikhsan" target="_blank" rel="noreferrer" className="contact-info-card">
                  <span className="contact-info-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.683-.217.683-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                  </span>
                  <div>
                    <p className="contact-info-label">GitHub</p>
                    <p className="contact-info-value">muhammad-nurikhsan</p>
                  </div>
                </a>

                <div className="contact-socials">
                  <a href="https://github.com/muhammad-nurikhsan" target="_blank" rel="noreferrer" className="contact-social-btn" aria-label="GitHub">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.683-.217.683-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                  </a>
                  <a href="https://www.linkedin.com/in/muhammad-nurikhsan/" target="_blank" rel="noreferrer" className="contact-social-btn" aria-label="LinkedIn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Right column - form */}
              <form
                className="card contact-form card-glow on-scroll"
                  style={{ '--i': 2 }}
                  action="https://formsubmit.co/muhammadnurikhsan45@gmail.com"
                method="POST"
              >
                <h3 className="contact-form-title">Send a Message</h3>
                <input type="hidden" name="_subject" value="New Portfolio Contact Message" />
                <input type="hidden" name="_captcha" value="false" />

                <div className="form-field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" placeholder="Your Name" required />
                </div>

                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" placeholder="your.email@example.com" required />
                </div>

                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" placeholder="Your message..." required />
                </div>

                <button type="submit" className="btn btn-contact">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-wrap">
          <p>© {year} Muhammad Nurikhsan. Built with React + Vite.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
