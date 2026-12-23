export default function SectionHeading({ kicker, title }) {
  return (
    <div className="reveal mb-10">
      <p className="font-mono text-sm uppercase tracking-widest text-hero">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl uppercase leading-tight sm:text-5xl">{title}</h2>
      <div className="mt-4 h-1 w-24 -skew-x-12 bg-hero" aria-hidden="true" />
    </div>
  );
}
