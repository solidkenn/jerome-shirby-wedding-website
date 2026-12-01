import './HeroStarfield.css'

/** Small gold starlets behind the hero names — positions sit in a loose halo around the title. */
const STARS = [
  { l: 8, t: 42, s: 2, d: 0, dur: 2.6 },
  { l: 14, t: 22, s: 3, d: 0.5, dur: 3.1 },
  { l: 22, t: 58, s: 2, d: 1.1, dur: 2.4 },
  { l: 28, t: 38, s: 2, d: 0.2, dur: 3.4 },
  { l: 6, t: 68, s: 3, d: 1.8, dur: 2.9 },
  { l: 34, t: 14, s: 2, d: 0.9, dur: 2.2 },
  { l: 38, t: 72, s: 2, d: 2.2, dur: 3.2 },
  { l: 92, t: 40, s: 2, d: 0.3, dur: 2.7 },
  { l: 86, t: 20, s: 3, d: 1.4, dur: 3.0 },
  { l: 78, t: 55, s: 2, d: 0.7, dur: 2.5 },
  { l: 72, t: 32, s: 2, d: 1.6, dur: 3.3 },
  { l: 94, t: 66, s: 3, d: 2.0, dur: 2.8 },
  { l: 66, t: 12, s: 2, d: 0.1, dur: 2.3 },
  { l: 62, t: 78, s: 2, d: 1.2, dur: 3.5 },
  { l: 48, t: 8, s: 3, d: 0.6, dur: 2.6 },
  { l: 52, t: 88, s: 2, d: 1.9, dur: 2.4 },
  { l: 44, t: 28, s: 2, d: 2.5, dur: 3.1 },
  { l: 56, t: 48, s: 2, d: 1.0, dur: 2.9 },
  { l: 40, t: 62, s: 3, d: 0.4, dur: 3.2 },
  { l: 60, t: 68, s: 2, d: 1.7, dur: 2.2 },
  { l: 30, t: 82, s: 2, d: 2.8, dur: 3.4 },
  { l: 70, t: 84, s: 2, d: 0.8, dur: 2.5 },
]

export default function HeroStarfield() {
  return (
    <div className="hero-stars" aria-hidden="true">
      {STARS.map((star, i) => (
        <span
          key={i}
          className="hero-stars__dot"
          style={{
            left: `${star.l}%`,
            top: `${star.t}%`,
            width: `${star.s}px`,
            height: `${star.s}px`,
            animationDuration: `${star.dur}s`,
            animationDelay: `${star.d}s`,
          }}
        />
      ))}
    </div>
  )
}