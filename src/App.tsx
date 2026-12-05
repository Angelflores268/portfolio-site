
import './App.css'

function App() {
  return (
    <>
      <nav>
        <h2>Angel Flores</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#next">Currently Building</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home">
          <div className="hero-content">
            <div className="hero-text">
              <p className="hero-label">Computer Science Student</p>

              <h1>Hi, I'm Angel Flores</h1>

              <p className="hero-description">
                I'm interested in software engineering, data, cloud, and DevOps.
                I enjoy building practical applications and learning new
                technologies through hands on projects.
              </p>

              <div className="hero-links">
                <a href="#projects">View My Projects</a>

                <a
                  href="https://github.com/Angelflores268"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/angel-flores-584388241/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="hero-image">
              <img
                src="/images/profile.jpg"
                alt="Angel Flores"
                className="profile-photo"
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about">
          <h2>About Me</h2>

          <p>
            I'm a Computer Science student at the University of Dayton with
            experience working on software engineering, data analytics, and
            web security projects. I enjoy learning how different technologies
            work together and using them to solve real problems.
          </p>
        </section>

        {/* Projects Section */}
        <section id="projects">
          <h2>Projects</h2>

          <p className="section-intro">
            A few projects I've worked on across software engineering,
            web security, and data analytics.
          </p>

          <div className="project-grid">
            {/* RuntimeGuardJS */}
            <article>
              <div className="project-header">
                <h3>RuntimeGuardJS</h3>
                <span className="project-type">Research</span>
              </div>

              <p>
                A runtime monitoring system for observing and controlling
                potentially risky third party JavaScript behavior while
                preserving normal website functionality.
              </p>

              <p className="tech-stack">
                React • TypeScript • JavaScript • Web Security
              </p>

              <div className="project-links">
                <a
                  href="https://github.com/Angelflores268/runtimeguardjs-research"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </article>

            {/* Retail Analytics */}
            <article>
              <div className="project-header">
                <h3>Retail Sales Analytics</h3>
                <span className="project-type">Data</span>
              </div>

              <p>
                An end to end analytics project that cleans retail sales data
                with Python, loads it into MySQL, analyzes it using SQL, and
                presents business insights through an interactive Streamlit
                dashboard.
              </p>

              <p className="tech-stack">
                Python • Pandas • MySQL • SQL • Streamlit
              </p>

              <div className="project-links">
                <a
                  href="https://github.com/Angelflores268/retail-sales-analytics"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                <a
                  href="https://angel-retail-sales-analytics.streamlit.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              </div>
            </article>

            {/* BravenX */}
            <article>
              <div className="project-header">
                <h3>BravenX Aviation Career Platform</h3>
                <span className="project-type">Team Project</span>
              </div>

              <p>
                A team built web application presenting aviation career
                pathways based on research into United Airlines' United
                Pathways program. I contributed to the technical build and
                integration of the site.
              </p>

              <p className="tech-stack">
                HTML • CSS • JavaScript
              </p>

              <div className="project-links">
                <a
                  href="https://18floresa.github.io/pilot-outreach-webapp/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* Currently Building Section */}
        <section id="next">
          <h2>Currently Building</h2>

          <p className="section-intro">
            A project inspired by my own experience navigating technical recruiting,
            online assessments, and a little bit of Marvel.
          </p>

          <div className="next-grid">
            <div className="next-card">
              <span className="next-status">Planned</span>

              <h3>Marvel Recruiting Power Rankings</h3>

              <p>
                The idea started after I went through a difficult TikTok software
                engineering online assessment. It got me thinking about how I
                could combine technology, real-world data, and Marvel-inspired
                power rankings to better represent the difficulty of different
                recruiting experiences.
              </p>

              <img
                src="/images/tiktok-oa.png"
                alt="TikTok recruiting experience that inspired this project"
                style={{
                  width: "100%",
                  maxWidth: "650px",
                  borderRadius: "12px",
                  margin: "20px auto",
                  display: "block"
                }}
              />

              <p>
                I am planning to develop an interactive application that allows
                users to upload screenshots of their recruiting experiences and
                receive a personalized recruiting power ranking. The application
                will leverage image recognition, external company data, and a
                custom ranking algorithm to evaluate different career
                opportunities.
              </p>

              <p>
                My goal is to combine data analytics, image processing, API
                integration, and full-stack development to create a unique and
                engaging way for individuals to visualize and better understand
                their recruiting journey.
              </p>

              <p className="next-stack">
                React • TypeScript • Python • FastAPI • PostgreSQL • REST APIs
              </p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <h2>Skills</h2>

          <div className="skills-grid">
            <div className="skill-group">
              <h3>Languages</h3>
              <p>Python • JavaScript • TypeScript • SQL • HTML • CSS</p>
            </div>

            <div className="skill-group">
              <h3>Frameworks & Libraries</h3>
              <p>React • Pandas • Streamlit</p>
            </div>

            <div className="skill-group">
              <h3>Tools & Platforms</h3>
              <p>Git • GitHub • MySQL • Linux • Vite</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact">
          <h2>Contact</h2>

          <p>
            Feel free to connect with me through GitHub or LinkedIn.
          </p>

          <div className="contact-links">
            <a
              href="https://github.com/Angelflores268"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <span>|</span>

            <a
              href="https://www.linkedin.com/in/angel-flores-584388241/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>
    </>
  )
}

export default App


