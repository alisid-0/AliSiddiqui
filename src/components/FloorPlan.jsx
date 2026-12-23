import { Steps } from './Lanes'

const racks = [0, 1, 2, 3, 4]
const slots = Array.from({ length: 11 }, (_, i) => i)

// The building from above. A forklift drives the route a pallet takes.
export default function FloorPlan({ label, steps }) {
  return (
    <figure className="plan">
      <figcaption>{label}</figcaption>
      <svg viewBox="0 0 1200 470" aria-hidden="true">
        <rect className="slab" x="5" y="5" width="1190" height="460" />
        {/* office */}
        <path className="wall" d="M5 190h200M270 190v-60M270 70V5" />
        <path className="solid" d="M40 110h120v36H40z" /><path className="solid cabinet" d="M182 40h36v70h-36z" />
        <path className="paper" d="M60 118h34v20H60zM106 118h34v20h-34z" />
        {/* dock doors and trucks */}
        {[232, 312, 392].map((y) => <g key={y}><path className="hatch" d={`M5 ${y}h34v56H5z`} /><rect className="paper" x="50" y={y + 4} width="46" height="48" /></g>)}
        {/* racks */}
        {racks.map((r) => (
          <g key={r}>
            <rect className="solid" x="340" y={70 + r * 76} width="400" height="34" />
            {slots.map((s) => (r * 7 + s * 5) % 6 !== 0 && <rect key={s} className={(r + s * 3) % 7 ? 'box' : 'paper'} x={346 + s * 36} y={75 + r * 76} width="28" height="24" />)}
          </g>
        ))}
        {/* inspection benches */}
        <path className="wall" d="M830 5v90M830 160v70M830 230h210M1110 230h85" />
        <path className="solid" d="M880 100h120v40H880zM1040 100h120v40h-120z" />
        <path className="paper" d="M894 108h40v24h-40zM946 108h40v24h-40zM1054 108h40v24h-40z" />
        <path className="bad" d="M1106 108h40v24h-40z" />
        {/* packing */}
        <path className="solid" d="M880 330h200v44H880z" />
        <path className="box" d="M892 337h30v30h-30zM934 337h30v30h-30zM976 337h30v30h-30zM1018 337h30v30h-30z" />
        <path className="hatch" d="M1161 316h34v72h-34z" />
        <path className="route" d="M130 340H300V280H775V128H855V180H1075V285H1130V352H1195" />
        <g className="truck">
          <path className="bad" d="M-24 -15h36v30h-36z" /><path className="solid" d="M-34 -13h12v26h-12zM12 -10h26v5H12zM12 5h26v5H12z" /><path className="box" d="M16 -14h28v28H16z" />
        </g>
        <text x="28" y="56">{steps[0][0]}</text>
        <text x="120" y="440">{steps[1][0]}</text>
        <text x="340" y="50">{steps[2][0]}</text>
        <text x="880" y="70">{steps[3][0]}</text>
        <text x="880" y="430">{steps[4][0]}</text>
      </svg>
      <Steps steps={steps} />
    </figure>
  )
}
