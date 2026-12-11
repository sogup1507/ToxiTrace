const GLYPHS = ['अ', 'क', 'ह', 'ल', '文', 'あ', 'A', 'न', 'म', 'श', '¥', 'ॐ', 'ड', 'ॠ', 'ज'];

function scatterGlyphs(count, seed) {
  const items = [];
  for (let i = 0; i < count; i++) {
    const g = GLYPHS[(i * 7 + seed) % GLYPHS.length];
    const top = (i * 53 + seed * 17) % 100;
    const left = (i * 31 + seed * 11) % 100;
    const size = 18 + ((i * 13) % 30);
    const rot = ((i * 23) % 40) - 20;
    items.push({ g, top, left, size, rot, key: `${seed}-${i}` });
  }
  return items;
}

export default function HeroBackground() {
  const glyphs = scatterGlyphs(26, 3);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-fade opacity-60" />
      <div
        className="absolute -top-1/3 left-1/2 h-[70rem] w-[70rem] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(57,104,240,0.22) 0%, rgba(57,104,240,0.06) 45%, transparent 70%)',
        }}
      />
      <div className="absolute inset-0 opacity-[0.14] blur-[1px]">
        {glyphs.map(({ g, top, left, size, rot, key }) => (
          <span
            key={key}
            className="absolute font-display text-primary"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              fontSize: `${size}px`,
              transform: `rotate(${rot}deg)`,
            }}
          >
            {g}
          </span>
        ))}
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, transparent 55%, var(--bg) 100%)',
        }}
      />
    </div>
  );
}
