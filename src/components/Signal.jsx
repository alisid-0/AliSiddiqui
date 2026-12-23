// Signal drops, work piles up on the phone, then it all goes at once.
const bars = [2, 1, 0, 0, 4]
const saved = [1, 5, 12, 16, 16]

export default function Signal({ label, steps }) {
  return (
    <figure className="signal">
      <figcaption>{label}</figcaption>
      <ol>
        {steps.map(([name, text], i) => (
          <li key={name} className={bars[i] === 4 ? 'sent' : undefined}>
            <div className="bars" aria-hidden="true">{[1, 2, 3, 4].map((n) => <i key={n} className={n <= bars[i] ? 'lit' : undefined} />)}</div>
            <small>{bars[i] === 0 ? 'No signal' : bars[i] === 4 ? 'Back online' : 'Weak signal'}</small>
            <div className="shots" aria-hidden="true">{Array.from({ length: 16 }, (_, n) => <i key={n} className={n < saved[i] ? 'lit' : undefined} style={{ '--n': n }} />)}</div>
            <strong>{name}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
