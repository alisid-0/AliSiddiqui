import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Clip from '../components/Clip'
import Diagram from '../components/Diagram'
import { bySlug, projects } from '../projects'

export default function Project() {
  const { slug } = useParams()
  const x = bySlug[slug]

  useEffect(() => {
    if (!x) return
    const before = document.title
    document.title = `${x.name}, Ali Siddiqui`
    return () => { document.title = before }
  }, [x])

  if (!x) return <Navigate replace to="/" />
  const next = projects[(projects.indexOf(x) + 1) % projects.length]

  return (
    <article className={`project ${x.floor || 'plain'}`} key={slug}>
      <header>
        <div className="wrap">
          <p className="where">{x.where}</p>
          <h1>{x.title}</h1>
          <p className="intro">{x.intro}</p>
          {x.links && <p className="actions">{x.links.map(([t, href], i) => <a key={href} className={i ? 'button plain' : 'button'} href={href}>{t}</a>)}</p>}
        </div>
      </header>

      {x.video && <Clip src={x.video[0]} poster={x.video[1]} label={`${x.name} footage`} />}

      <div className="wrap">
        {x.phones && (
          <figure className="phones">
            {x.phones.map(([src, alt]) => <img key={src} className="phone" src={src} alt={alt} width="640" height="1387" />)}
            {x.note && <figcaption>{x.note}</figcaption>}
          </figure>
        )}
        <Diagram project={x} />
        {x.screens && !x.video && (
          <div className="shots">{x.screens.map(([src, alt]) => <img key={src} src={src} alt={alt} />)}</div>
        )}

        <div className="body">
          <dl className="card">
            <div><dt>Role</dt><dd>{x.role}</dd></div>
            <div><dt>When</dt><dd>{x.years}</dd></div>
            <div><dt>Built with</dt><dd>{x.stack.join(', ')}</dd></div>
          </dl>
          <div className="prose">
            {x.sections.map(([title, paras]) => (
              <section key={title}>
                <h2>{title}</h2>
                {paras.map((t) => <p key={t}>{t}</p>)}
              </section>
            ))}
          </div>
        </div>

        {x.screens && x.video && (
          <div className="shots">{x.screens.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" />)}</div>
        )}
      </div>

      <Link className="next" to={`/work/${next.slug}`}>
        <span className="wrap"><span>Next</span><strong>{next.name}</strong></span>
      </Link>
    </article>
  )
}
