/* Gradientes compartilhados pelas ilustrações dos produtos */
const lin = (id, stops) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
  </linearGradient>
);

export default function SvgDefs() {
  return (
    <svg className="defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {lin('g-rose', [['0', '#F0C2BF'], ['.5', '#CB807D'], ['1', '#9C5552']])}
        {lin('g-amar', [['0', '#A8295A'], ['.5', '#720026'], ['1', '#3E0014']])}
        {lin('g-alab', [['0', '#FFFFFF'], ['.55', '#E6E6E9'], ['1', '#B4B4BE']])}
        {lin('g-noir', [['0', '#5E1A31'], ['.5', '#2A000E'], ['1', '#140007']])}
        <radialGradient id="g-glow"><stop offset="0" stopColor="#F0C2BF" stopOpacity=".75" /><stop offset="1" stopColor="#F0C2BF" stopOpacity="0" /></radialGradient>
        <radialGradient id="g-floor"><stop offset="0" stopColor="#2A000E" stopOpacity=".38" /><stop offset="1" stopColor="#2A000E" stopOpacity="0" /></radialGradient>
      </defs>
    </svg>
  );
}
