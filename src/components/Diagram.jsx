import Belt from './Belt'
import FloorPlan from './FloorPlan'
import Lanes from './Lanes'
import Signal from './Signal'
import QueryPlan from './QueryPlan'

// Each project gets the picture that explains it.
const pictures = {
  kitting: Belt,
  'partner-apis': Lanes,
  'warehouse-tools': FloorPlan,
  inspections: Signal,
  reports: QueryPlan,
}

export default function Diagram({ project }) {
  const Picture = pictures[project.slug]
  return Picture ? <Picture {...project.diagram} /> : null
}
