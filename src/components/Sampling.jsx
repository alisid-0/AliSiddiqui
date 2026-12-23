import { Steps } from './Lanes'

const RATE = 0.4
const units = Array.from({ length: 50 }, (_, i) => Math.ceil((i + 1) * RATE) > Math.ceil(i * RATE))

// Which units get inspected at a 40% rate. The checks are spread across the order.
export default function Sampling({ label, steps }) {
  return (
    <figure className="sampling">
      <figcaption>{label}</figcaption>
      <div role="img" aria-label="50 units with 20 marked for inspection, spread evenly from start to finish.">
        {units.map((check, i) => <i key={i} className={check ? 'check' : undefined} />)}
      </div>
      <p><i className="check" /> Inspected <i /> Skipped</p>
      <Steps steps={steps} />
    </figure>
  )
}
