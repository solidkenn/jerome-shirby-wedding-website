import './HeroMeteorShower.css'

/**
 * Gold meteor shower for the hero backdrop.
 * --cycle is the full wait+fly loop; the streak itself is only the first ~12% of that cycle.
 */
const METEORS = [
  { top: '3%', left: '78%', len: 140, angle: -38, delay: 0.4, cycle: 9.2, travel: 72, size: 'lg' },
  { top: '10%', left: '92%', len: 96, angle: -42, delay: 2.1, cycle: 8.4, travel: 64, size: 'md' },
  { top: '6%', left: '54%', len: 72, angle: -46, delay: 4.8, cycle: 11.0, travel: 58, size: 'sm' },
  { top: '18%', left: '86%', len: 118, angle: -34, delay: 1.6, cycle: 10.2, travel: 68, size: 'lg' },
  { top: '24%', left: '68%', len: 64, angle: -50, delay: 6.2, cycle: 7.8, travel: 48, size: 'sm' },
  { top: '8%', left: '38%', len: 88, angle: -40, delay: 3.4, cycle: 9.6, travel: 56, size: 'md' },
  { top: '32%', left: '94%', len: 78, angle: -36, delay: 0.9, cycle: 8.8, travel: 52, size: 'md' },
  { top: '14%', left: '22%', len: 54, angle: -48, delay: 7.1, cycle: 12.4, travel: 46, size: 'sm' },
  { top: '28%', left: '48%', len: 102, angle: -44, delay: 5.5, cycle: 9.8, travel: 62, size: 'md' },
  { top: '2%', left: '64%', len: 58, angle: -32, delay: 8.6, cycle: 11.6, travel: 42, size: 'sm' },
  { top: '38%', left: '76%', len: 70, angle: -52, delay: 3.9, cycle: 8.2, travel: 50, size: 'sm' },
  { top: '20%', left: '12%', len: 84, angle: -36, delay: 9.4, cycle: 13.0, travel: 54, size: 'md' },
  { top: '42%', left: '88%', len: 52, angle: -40, delay: 2.8, cycle: 10.6, travel: 40, size: 'sm' },
  { top: '12%', left: '96%', len: 124, angle: -30, delay: 7.8, cycle: 9.0, travel: 70, size: 'lg' },
]

export default function HeroMeteorShower() {
  return (
    <div className="hero-meteors" aria-hidden="true">
      {METEORS.map((m, i) => (
        <span
          key={i}
          className={`hero-meteors__meteor hero-meteors__meteor--${m.size}`}
          style={{
            top: m.top,
            left: m.left,
            '--len': `${m.len}px`,
            '--angle': `${m.angle}deg`,
            '--delay': `${m.delay}s`,
            '--cycle': `${m.cycle}s`,
            '--travel': `${m.travel}vmin`,
          }}
        >
          <span className="hero-meteors__head" />
          <span className="hero-meteors__tail" />
        </span>
      ))}
    </div>
  )
}