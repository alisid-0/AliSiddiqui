import { Steps } from './Lanes'

// 20 of 50 units, picked at random once and kept.
const PICKED = [2, 3, 6, 9, 10, 13, 17, 18, 21, 22, 26, 29, 31, 32, 36, 39, 41, 44, 45, 48]
const units = Array.from({ length: 50 }, (_, i) => (PICKED.includes(i) ? 'check' : ''))

// c: closed, r: recount, o: not counted yet
const locations = [...'ccccrcccccccrccccccccrcccocccoccrcoccoocooocoooooo'].map((x) => ({ c: 'check', r: 'recount', o: '' })[x])

function Tiles({ label, steps, tiles, alt, legend }) {
  return (
    <figure className="sampling">
      <figcaption>{label}</figcaption>
      <div role="img" aria-label={alt}>{tiles.map((t, i) => <i key={i} className={t} />)}</div>
      <p>{legend.map(([name, type]) => <span key={name}><i className={type} /> {name}</span>)}</p>
      <Steps steps={steps} />
    </figure>
  )
}

export function Sampling(props) {
  return <Tiles {...props} tiles={units} alt="50 units with 20 selected at random for inspection." legend={[['Inspected', 'check'], ['Scanned only', '']]} />
}

export function Locations(props) {
  return <Tiles {...props} tiles={locations} alt="50 locations. Most are closed, a few need a recount, and the rest are not counted yet." legend={[['Closed', 'check'], ['Recount', 'recount'], ['Not counted', '']]} />
}
