// Messages pass between two systems. The API rejects invalid ones.
const messages = [
  ['Purchase order', 'in', 0],
  ['Shipping notice', 'in', 2.6],
  ['Invalid message', 'bad', 1.2],
  ['Stock movement', 'out', 3.4],
]

export default function Lanes({ label, steps }) {
  return (
    <figure className="lanes">
      <figcaption>{label}</figcaption>
      <div className="wire" aria-hidden="true">
        <b>Client&apos;s SAP</b>
        <div className="tracks">
          {messages.map(([name, way, delay]) => <p key={name} className={way} style={{ '--d': `${-delay}s` }}><i>{name}</i></p>)}
          <em>API</em>
        </div>
        <b>Warehouse system</b>
      </div>
      <Steps steps={steps} />
    </figure>
  )
}

export function Steps({ steps }) {
  return (
    <ol className="tools">
      {steps.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}
    </ol>
  )
}
