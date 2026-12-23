import { useEffect, useRef, useState } from 'react'

// Silent looping footage. Plays only while on screen, and can always be paused.
export default function Clip({ src, poster, label }) {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  const paused = useRef(false)

  useEffect(() => {
    const v = video.current
    paused.current = matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !paused.current) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.25 })
    seen.observe(v)
    return () => seen.disconnect()
  }, [])

  function toggle() {
    paused.current = playing
    if (playing) video.current.pause()
    else video.current.play()
  }

  return (
    <div className="clip">
      <video ref={video} src={src} poster={poster} muted loop playsInline preload="auto" aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onClick={toggle}>{playing ? 'Pause' : 'Play'}</button>
    </div>
  )
}
