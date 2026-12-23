// Large radial spider-web drawn with SVG lines and sagging arcs.
export default function SpiderWeb({ className = '', opacity = 0.55 }) {
  const spokes = Array.from({ length: 12 }, (_, i) => (i * 30 * Math.PI) / 180);
  const rings = [70, 130, 195, 265, 340, 420];
  const pt = (r, a) => [500 + r * Math.cos(a), 500 + r * Math.sin(a)];
  const arc = (r, a1, a2) => {
    const [x1, y1] = pt(r, a1);
    const [x2, y2] = pt(r, a2);
    const [cx, cy] = pt(r * 0.86, (a1 + a2) / 2);
    return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
  };
  return (
    <svg viewBox="0 0 1000 1000" className={className} style={{ opacity }} aria-hidden="true" fill="none">
      {spokes.map((a, i) => {
        const [x, y] = pt(480, a);
        return <line key={`s${i}`} x1="500" y1="500" x2={x} y2={y} stroke="rgba(226,232,240,0.75)" strokeWidth="2" />;
      })}
      {rings.map((r) =>
        spokes.map((a, i) => (
          <path key={`${r}-${i}`} d={arc(r, a, spokes[(i + 1) % spokes.length] + (i === spokes.length - 1 ? Math.PI * 2 : 0))} stroke="rgba(226,232,240,0.65)" strokeWidth="2" />
        )),
      )}
      <circle cx="500" cy="500" r="10" fill="rgba(225,29,46,0.9)" />
    </svg>
  );
}
