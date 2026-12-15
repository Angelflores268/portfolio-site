import { useState } from 'react'
import './App.css'

const github = 'https://github.com/Angelflores268'
const linkedin = 'https://www.linkedin.com/in/angel-flores-584388241/'
const projects = [
  {
    name: 'Retail Sales Analytics', field: 'Data analytics',
    detail: 'Which products drive revenue, and how does that change by country? I cleaned transaction records in Pandas, loaded them into MySQL and built a dashboard where you can filter sales by country and explore monthly trends.',
    stack: 'Python · Pandas · MySQL · Streamlit · Plotly',
    demo: 'https://angel-retail-sales-analytics.streamlit.app/',
    code: github + '/retail-sales-analytics',
  },
  {
    name: 'RuntimeGuardJS', field: 'Research',
    detail: 'During my Dean’s Summer Fellowship, I built a tool to track what third-party scripts do on a website. It applies allow and deny rules and displays logged activity in a React dashboard.',
    stack: 'React · TypeScript · JavaScript',
    code: github + '/runtimeguardjs-research',
  },
  {
    name: 'BravenX Aviation', field: 'Team project',
    detail: 'Our team researched United Airlines’ pilot pathways and built a site to help students explore aviation careers. I helped build the pages and connect them into a single site.',
    stack: 'HTML · CSS · JavaScript',
    demo: 'https://18floresa.github.io/pilot-outreach-webapp/',
  },
]

function Projects() {
  const [open, setOpen] = useState<number | null>(0)
  return <section id="projects">
    <h2>Selected projects</h2>
    {projects.map((project, i) => (
      <article key={project.name}>
        <h3>
          <button aria-expanded={open === i} aria-controls={'work-' + i}
            onClick={() => setOpen(open === i ? null : i)}>
            <small>0{i + 1}</small>
            <span>{project.name}</span>
            <small>{project.field}</small>
            <span aria-hidden="true">{open === i ? '−' : '+'}</span>
          </button>
        </h3>
        <div id={'work-' + i} hidden={open !== i}>
          <p>{project.detail}</p>
          <p className="stack">{project.stack}</p>
          <div className="links">
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo<b aria-hidden="true" /></a>}
            {project.code && <a href={project.code} target="_blank" rel="noreferrer">View code<b aria-hidden="true" /></a>}
          </div>
        </div>
      </article>
    ))}
  </section>
}

function App() {
  return <>
    <nav aria-label="Main">
      <a className="brand" href="#home" aria-label="Angel Flores home">AF<span>.</span></a>
      <a href="#projects">Projects</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>
    <main>
      <section id="home">
        <div className="intro">
          <small><i /> Open to Summer 2027 internships</small>
          <h1>Angel<br />Flores<span>.</span></h1>
          <p>I study computer science at the University of Dayton. I build data pipelines, interactive dashboards and web apps.</p>
          <div className="links">
            <a className="primary" href="#projects">Explore projects ↓</a>
            <a href={github}>GitHub<b aria-hidden="true" /></a>
            <a href={linkedin}>LinkedIn<b aria-hidden="true" /></a>
          </div>
        </div>
        <div className="portrait">
          <svg viewBox="0 0 600 600" aria-hidden="true">
            {Array.from({length: 32}, (_, i) =>
              <ellipse key={i} cx="300" cy="300" rx={290-i*2} ry={166+i*2}
                transform={'rotate(' + (i*3-70) + ' 300 300)'} />)}
          </svg>
          <img src="/images/profile.jpg" alt="Angel Flores" />
        </div>
      </section>
      <Projects />
      <section id="about" className="split">
        <h2>About me</h2>
        <div>
          <p>I'm a first-generation college student at the University of Dayton. One of my favorite parts of building software is figuring out what someone wants to know and making the answer easy to find.</p>
          <p>On campus, I'm involved in the Society of Hispanic Professional Engineers and work as a desk assistant in Housing and Residence Life. Outside of class, you’ll find me playing basketball, working out or watching Marvel movies with friends.</p>
          <h3 id="skills">Skills</h3>
          <p className="stack">Python · SQL · MySQL · Pandas · Streamlit · React · TypeScript · JavaScript · HTML · CSS · Git · GitHub · Linux · Vite</p>
        </div>
      </section>
      <section id="next" className="split">
        <h2>Up next</h2>
        <div>
          <small>Planned project</small>
          <h3>Marvel Career Tier Scanner</h3>
          <p>Turning a technical assessment experience into inspiration for a new software project.</p>
          <p>After taking a TikTok assessment, I wanted a better way to decide what to practice. I plan to use job requirements and available interview information to estimate difficulty on a scale from Street to Celestial and suggest specific prep topics. Company prestige won’t affect the ranking.</p>
        </div>
      </section>
      <section id="contact" className="split">
        <h2>Get in touch<span>.</span></h2>
        <div>
          <p>I'm looking for Summer 2027 internships in data analytics, data engineering and software development.</p>
          <div className="links"><a href={linkedin}>LinkedIn<b aria-hidden="true" /></a><a href={github}>GitHub<b aria-hidden="true" /></a></div>
        </div>
      </section>
    </main>
  </>
}

export default App
