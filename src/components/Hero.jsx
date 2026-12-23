import { useEffect, useRef, useState } from 'react'
import row from '../media/floors-row.webp'
import stack from '../media/floors-stack.webp'

const FLOORS = [
  ['systems', 'Systems', 'SAP integration and reporting'],
  ['warehouse', 'Warehouse', 'Kitting app and operations tools'],
  ['vehicles', 'Vehicles', 'Inspection app and dealer platform'],
]

const goTo = (id) => document.getElementById(id)?.scrollIntoView()

export default function Hero() {
  const canvas = useRef(null)
  const scene = useRef(null)
  const [ready, setReady] = useState(false)
  const [flat, setFlat] = useState(false)
  const [over, setOver] = useState(null)

  useEffect(() => {
    let gone = false
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    // The headline shows first. The 3D scene loads after it.
    import('../scene/floors')
      .then(({ createFloors }) => {
        if (gone) return
        scene.current = createFloors(canvas.current, { still, onHover: setOver, onPick: (i) => goTo(FLOORS[i][0]) })
        setReady(true)
      })
      .catch(() => { if (!gone) setFlat(true) }) // No WebGL: show a still picture.
    return () => {
      gone = true
      scene.current?.stop()
      scene.current = null
    }
  }, [])

  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Ali Siddiqui</h1>
        <p>Full-stack developer working with .NET, SQL Server, React, and React Native.</p>
      </div>
      {flat
        ? <picture><source media="(max-width: 700px)" srcSet={stack} /><img className="scene still" src={row} alt="" /></picture>
        : <canvas ref={canvas} className={ready ? 'scene ready' : 'scene'} aria-hidden="true" />}
      <nav className="levels" aria-label="Work by area">
        {FLOORS.map(([id, name, what], i) => (
          <a key={id} href={`#${id}`} className={over === i ? 'on' : undefined}
            onClick={(e) => { e.preventDefault(); goTo(id) }}
            onPointerEnter={(e) => e.pointerType === 'mouse' && scene.current?.lift(i)}
            onPointerLeave={() => scene.current?.lift(null)}
            onFocus={() => scene.current?.lift(i)} onBlur={() => scene.current?.lift(null)}>
            <strong>{name}</strong>
            <span>{what}</span>
          </a>
        ))}
      </nav>
    </section>
  )
}
