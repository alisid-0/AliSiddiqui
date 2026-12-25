import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Diagram from '../components/Diagram'
import sys from '../media/floor-sys.webp'
import wh from '../media/floor-wh.webp'
import veh from '../media/floor-veh.webp'
import { bySlug as p } from '../projects'
import { links } from '../links'

const skills = [
  ['Back end', 'C#, ASP.NET Core, .NET services, EF Core, Dapper, Node.js, REST, OAuth, mTLS, NuGet, Active Directory'],
  ['Data', 'SQL Server, T-SQL, stored procedures, query tuning, SSRS, Power BI, SQLite, Firestore, MongoDB'],
  ['Front end', 'React, TypeScript, Blazor, Tailwind CSS'],
  ['Mobile and desktop', 'React Native, Expo, .NET MAUI, Electron'],
  ['Cloud and automation', 'Azure Functions, Blob Storage, Azure DevOps, Firebase, Vercel, IIS, GitHub Actions, PowerShell, VisualCron, Power Automate, CI/CD, Claude skills'],
  ['Warehouse', 'Mantis WMS, SAP integration, ZPL labels, RF guns'],
]

const jobs = [
  ['Premier LogiTech', 'Software Developer', 'Nov 2025 to Dec 2026'],
  ['Upstream Inspections', 'Full-Stack Developer and Analyst', 'Oct 2023 to Oct 2025'],
  ['Sip of Silk', 'Contract Developer', 'Jan to Sep 2025'],
  ['The Butter Chicken Spot', 'Contract Developer', 'Nov 2024 to Feb 2025'],
]

const schools = [
  ['Southern New Hampshire University', 'B.S. Computer Science, in progress', '2023 to present'],
  ['Saint Louis University', 'Computer Science coursework', '2020 to 2023'],
  ['General Assembly', 'Software Engineering Immersive', '2023'],
]

const to = (project) => `/work/${project.slug}`

function Opening({ image, title, text }) {
  return (
    <header className="opening">
      <img src={image} alt="" width="1800" height="1013" />
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </header>
  )
}

function Lead({ x }) {
  return (
    <article className="lead">
      <h3><Link to={to(x)}>{x.title}</Link></h3>
      <div>
        <p>{x.intro}</p>
        <Link className="more" to={to(x)}>Read more<span className="sr"> about {x.name}</span></Link>
      </div>
    </article>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <div id="work" />

      <section id="systems" className="level systems">
        <Opening image={sys} title="Systems" text="API integrations, production reporting, and deployment for a third-party logistics company." />
        <div className="wrap">
          <Lead x={p['partner-apis']} />
          <Diagram project={p['partner-apis']} />
          <Lead x={p.reports} />
          <Diagram project={p.reports} />
          <Lead x={p['deployment-pipeline']} />
          <Lead x={p['data-pipelines']} />
        </div>
      </section>

      <section id="warehouse" className="level warehouse">
        <Opening image={wh} title="Warehouse" text="Web apps and tools for kitting, inventory, quality, and shipping." />
        <div className="wrap">
          <Lead x={p.kitting} />
          <Diagram project={p.kitting} />
          <Lead x={p['production-tracking']} />
          <Lead x={p['inventory-count']} />
          <Diagram project={p['inventory-count']} />
          <Lead x={p['quality-inspection']} />
          <Lead x={p['warehouse-tools']} />
          <Diagram project={p['warehouse-tools']} />
        </div>
      </section>

      <section id="vehicles" className="level vehicles">
        <Opening image={veh} title="Vehicles" text="A mobile inspection app and a dealer platform for Upstream Inspections." />
        <div className="wrap bays">
          <article>
            <h3><Link to={to(p.inspections)}>{p.inspections.title}</Link></h3>
            <p>{p.inspections.intro}</p>
            <Link className="more" to={to(p.inspections)}>Read more<span className="sr"> about the inspection app</span></Link>
            <div className="phones">
              {p.inspections.phones.map(([src, alt]) => <img key={src} className="phone" src={src} alt={alt} width="640" height="1387" />)}
            </div>
          </article>
          <article>
            <h3><Link to={to(p.mobility)}>{p.mobility.title}</Link></h3>
            <p>{p.mobility.intro}</p>
            <Link className="more" to={to(p.mobility)}>Read more<span className="sr"> about the dealer platform</span></Link>
            <div className="stack">
              {p.mobility.screens.map(([src, alt]) => <img key={src} src={src} alt={alt} />)}
            </div>
          </article>
        </div>
      </section>

      <section className="wrap others">
        <h2>Other projects</h2>
        <ul>
          {[p.okonani, p['sip-of-silk'], p.atlas, p.windswept].map((x) => (
            <li key={x.slug}>
              <h3><Link to={to(x)}>{x.name}</Link></h3>
              <p>{x.short}</p>
              <span>{x.where}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="about">
        <div className="wrap">
          <div className="story">
            <h2>About</h2>
            <div>
              <p>I'm a full-stack developer with more than three years of experience building web, mobile, and back-end systems in C#/.NET, SQL Server, and React.</p>
              <p>Most of my work has been in warehouse management, SAP integration, and vehicle inspection. I was the sole developer on many of these projects, from requirements through deployment and support.</p>
              <p>I'm completing a B.S. in Computer Science at Southern New Hampshire University.</p>
              {links.resume && <a className="more" href={links.resume}>View resume</a>}
            </div>
          </div>
          <div className="facts">
            <div>
              <h3>Experience</h3>
              <ul className="jobs">
                {jobs.map(([place, title, when]) => <li key={place}><strong>{place}</strong><span>{title}</span><span>{when}</span></li>)}
              </ul>
              <h3 className="second">Education</h3>
              <ul className="jobs">
                {schools.map(([place, title, when]) => <li key={place}><strong>{place}</strong><span>{title}</span><span>{when}</span></li>)}
              </ul>
            </div>
            <div>
              <h3>Skills</h3>
              <dl>
                {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
