import Contact from './Contact'
import { links } from '../links'

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap contact">
        <div>
          <h2>Contact</h2>
          <p>I'm open to full-time software roles, including full-stack, back-end, front-end, and mobile.</p>
          <ul className="links">
            <li><a href={`mailto:${links.email}`}>{links.email}</a></li>
            <li><a href={links.github}>GitHub</a></li>
            <li><a href={links.linkedin}>LinkedIn</a></li>
            {links.resume && <li><a href={links.resume}>Resume</a></li>}
          </ul>
        </div>
        <Contact />
      </div>
      <p className="wrap fine">Ali Siddiqui, Dallas, TX.</p>
    </footer>
  )
}
