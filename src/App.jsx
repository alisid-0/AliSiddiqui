import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Project from './pages/Project'

// Links to the old site still work.
const OLD = {
  'upstream-inspections': 'inspections',
  'upstream-mobility': 'mobility',
  'atlas-ai': 'atlas',
  sipofsilk: 'sip-of-silk',
  windswept: 'windswept',
}

function OldLink() {
  const { id } = useParams()
  return <Navigate replace to={OLD[id] ? `/work/${OLD[id]}` : '/'} />
}

function ScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollOnNavigate />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="/project/:id" element={<OldLink />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
