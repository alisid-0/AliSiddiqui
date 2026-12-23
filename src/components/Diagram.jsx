import Belt from './Belt'
import FloorPlan from './FloorPlan'
import Lanes, { Steps } from './Lanes'
import { Locations, Sampling } from './Sampling'
import Signal from './Signal'
import QueryPlan from './QueryPlan'

function StepList({ label, steps }) {
  return <figure className="steps"><figcaption>{label}</figcaption><Steps steps={steps} /></figure>
}

// Each project gets the picture that explains it.
const pictures = {
  kitting: Belt,
  'partner-apis': Lanes,
  'warehouse-tools': FloorPlan,
  inspections: Signal,
  reports: QueryPlan,
  'quality-inspection': Sampling,
  'inventory-count': Locations,
  'data-pipelines': StepList,
  'production-tracking': StepList,
}

export default function Diagram({ project }) {
  const Picture = pictures[project.slug]
  return Picture ? <Picture {...project.diagram} /> : null
}
