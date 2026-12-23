import { Link, useLocation } from 'react-router-dom'
import { links } from '../links'
import { bySlug } from '../projects'

export default function Header() {
  const { pathname } = useLocation()
  const floor = bySlug[pathname.split('/')[2]]?.floor
  const tone = floor === 'systems' || floor === 'vehicles' ? 'light' : ''
  return (
    <header className={`top ${tone}`}>
      <Link className="mark" to="/" aria-label="Ali Siddiqui, home">AS</Link>
      <nav aria-label="Main">
        <Link to="/#work">Work</Link>
        <Link to="/#about">About</Link>
        {links.resume && <a href={links.resume}>Resume</a>}
        <Link to="/#contact">Contact</Link>
      </nav>
    </header>
  )
}
