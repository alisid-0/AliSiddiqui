const ROW = 42
const mid = (i) => 20 + i * ROW

function Box({ x, y, w, label, className }) {
  return (
    <g className={className}>
      <rect x={x} y={y - 16} width={w} height="32" />
      <text x={x + w / 2} y={y}>{label}</text>
    </g>
  )
}

const wire = (x1, y1, x2, y2) => `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`

// How a slow report was restructured: wide views replaced by the tables it needs.
export default function QueryPlan({ label }) {
  const before = ['Orders', 'Items', 'Devices', 'BOM', 'Components', 'Shipments', 'Containers', 'Pack types']
  const unused = ['BOM', 'Components', 'Containers', 'Pack types']
  const after = before.filter((t) => !unused.includes(t))
  return (
    <figure className="queries">
      <figcaption>{label}</figcaption>
      <div>
        <div>
          <p>Before: wide views (dashed tables were not needed)</p>
          <svg viewBox="0 0 560 334" role="img" aria-label="Eight tables feed two views, which feed the report. Four of the tables are not used by the report.">
            {before.map((t, i) => <path key={t} d={wire(150, mid(i), 230, i < 5 ? mid(2) : mid(6))} />)}
            <path d={wire(340, mid(2), 420, mid(4))} /><path d={wire(340, mid(6), 420, mid(4))} />
            {before.map((t, i) => <Box key={t} x={2} y={mid(i)} w={148} label={t} className={unused.includes(t) ? 'unused' : undefined} />)}
            <Box x={230} y={mid(2)} w={110} label="View" /><Box x={230} y={mid(6)} w={110} label="View" />
            <Box x={420} y={mid(4)} w={138} label="Report" />
          </svg>
        </div>
        <div>
          <p>After: base tables and an indexed temp table</p>
          <svg viewBox="0 0 560 334" role="img" aria-label="Four tables feed one indexed temp table, which feeds the report.">
            {after.map((t, i) => <path key={t} d={wire(150, mid(i + 2), 212, mid(3.5))} />)}
            <path d={wire(382, mid(3.5), 440, mid(3.5))} />
            {after.map((t, i) => <Box key={t} x={2} y={mid(i + 2)} w={148} label={t} />)}
            <Box x={212} y={mid(3.5)} w={170} label="Indexed temp" className="fast" />
            <Box x={440} y={mid(3.5)} w={118} label="Report" />
          </svg>
        </div>
      </div>
    </figure>
  )
}
