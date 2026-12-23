// A conveyor that explains a process. The cartons ride past each step.
export default function Belt({ label, steps }) {
  return (
    <figure className="belt" style={{ '--n': steps.length }}>
      <figcaption>{label}</figcaption>
      <ol>
        {steps.map(([name, text]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <div className="track" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <i key={i} style={{ '--i': i }} />)}
      </div>
    </figure>
  )
}
