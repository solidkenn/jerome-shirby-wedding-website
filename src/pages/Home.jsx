import { Link } from 'react-router-dom'
import { couple, weddingDate, events, isRsvpOpen, rsvpDeadline, rsvpOpensLabel } from '../data/wedding.js'
import FilmStrip from '../components/FilmStrip.jsx'
import AddToCalendar from '../components/AddToCalendar.jsx'
import Countdown from '../components/Countdown.jsx'
import { HeroDivider } from '../components/HeroDecor.jsx'
import HeroMeteorShower from '../components/HeroMeteorShower.jsx'
import HeroStarfield from '../components/HeroStarfield.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import './Home.css'

const longDate = weddingDate.toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

const shortDate = weddingDate.toLocaleDateString('en-US', {
  month: '2-digit',
  day: '2-digit',
  year: 'numeric',
})

const deadline = rsvpDeadline.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

export default function Home() {
  const ceremony = events.find((e) => e.id === 'ceremony')
  const reception = events.find((e) => e.id === 'reception')

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__orb hero__orb--sage" />
          <span className="hero__orb hero__orb--merlot" />
          <HeroMeteorShower />
          <img
            className="hero-couple-watch"
            src="/decor/couple-sitting-pointing.png"
            alt=""
            width={1152}
            height={864}
            decoding="async"
            draggable={false}
          />
        </div>

        <div className="container hero__content">
          <div className="hero__crest">
            <HeroStarfield />
            <h1 className="hero__names fade-up">
              <span className="script">{couple.groom}</span>
              <span className="hero__amp">&amp;</span>
              <span className="script">{couple.bride}</span>
            </h1>
          </div>
          <p className="hero__invite fade-up" data-delay="2">
            invite you to celebrate their wedding
          </p>
          <HeroDivider className="fade-up" />
          <p className="hero__date fade-up" data-delay="2">
            {longDate}
          </p>
          <p className="hero__place fade-up" data-delay="3">
            {ceremony.venue} &middot; {ceremony.address.split(',').slice(-2).join(',').trim()}
          </p>
          <div className="hero__actions fade-up" data-delay="3">
            <div className="hero__actions-row">
              <Link to="/details" className="btn btn--light">
                View Details
              </Link>
              <AddToCalendar className="btn btn--light" />
            </div>
            {isRsvpOpen() ? (
              <Link to="/rsvp" className="btn btn--primary hero__actions-rsvp">
                RSVP
              </Link>
            ) : (
              <p className="hero__rsvp-soon">Online RSVP will be enabled on {rsvpOpensLabel}.</p>
            )}
          </div>
        </div>

        <a href="#countdown" className="hero__scroll" aria-label="Scroll to countdown">
          <span />
        </a>
      </section>

      {/* Countdown */}
      <section id="countdown" className="section section--dark countdown-section">
        <div className="container text-center">
          <p className="eyebrow">Save the date</p>
          <h2 className="countdown-section__title script">
            Counting down to {shortDate}
          </h2>
          <Countdown />
        </div>
      </section>

      {/* Mini gallery — looping film strip */}
      <section className="section home-film" aria-label="Photo highlights">
        <div className="container">
          <SectionHeading eyebrow="Moments" title="A glimpse of us" />
          <p className="home-film__lead lead">A few favorite frames from our journey together.</p>
          <div className="text-center home-film__cta">
            <Link to="/gallery" className="btn btn--ghost">
              View gallery
            </Link>
          </div>
        </div>
        <FilmStrip />
      </section>

      {/* Glance */}
      <section className="section section--tint">
        <div className="container">
          <SectionHeading
            eyebrow="The day"
            title="At a glance"
            lead="Ceremony and reception at the same venue."
          />
          <article className="glance glance--merged card">
            <figure className="glance__photo">
              <img src={ceremony.image} alt={ceremony.imageAlt} />
            </figure>
            <div className="glance__body">
              <h3>{ceremony.venue}</h3>
              <p className="glance__addr">{ceremony.address}</p>
              <ul className="glance__schedule">
                <li>
                  <p className="glance__schedule-label">{ceremony.title}</p>
                  <p className="glance__time">{ceremony.time}</p>
                </li>
                <li>
                  <p className="glance__schedule-label">{reception.title}</p>
                  <p className="glance__time">{reception.time}</p>
                </li>
              </ul>
            </div>
          </article>
          <div className="text-center glance__cta">
            <Link to="/details" className="btn btn--ghost">
              Full details
            </Link>
          </div>
        </div>
      </section>

      {/* RSVP CTA */}
      <section className="section rsvp-cta">
        <div className="container rsvp-cta__inner">
          <p className="eyebrow">Will you join us?</p>
          <h2 className="rsvp-cta__title">
            <span className="script">Kindly</span> respond by {deadline}
          </h2>
          <p className="lead" style={{ marginInline: 'auto' }}>
            We are saving you a seat. Let us know if you can make it so we can plan the perfect celebration.
          </p>
          {isRsvpOpen() ? (
            <Link to="/rsvp" className="btn btn--primary">
              RSVP now
            </Link>
          ) : (
            <p className="lead" style={{ marginInline: 'auto' }}>
              Online RSVP will be enabled on {rsvpOpensLabel}.
            </p>
          )}
        </div>
      </section>
    </>
  )
}
