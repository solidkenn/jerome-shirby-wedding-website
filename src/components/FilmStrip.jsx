import { useEffect, useMemo, useState } from 'react'
import { buildFilmStripGallery } from '../data/wedding.js'
import './FilmStrip.css'

const MOBILE_STRIP_MQ = '(max-width: 480px)'
/** Only the leftmost tiles are visible at load; avoid ~100MB of concurrent full-size JPEGs. */
const EAGER_TILE_COUNT = 8

function useIsMobileStrip() {
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_STRIP_MQ).matches,
  )

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_STRIP_MQ)
    const sync = () => setMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return mobile
}

function useDoorIntroDone() {
  const [done, setDone] = useState(
    () =>
      typeof document === 'undefined' ||
      !document.documentElement.classList.contains('door-intro-lock'),
  )

  useEffect(() => {
    const sync = () =>
      setDone(!document.documentElement.classList.contains('door-intro-lock'))
    sync()
    const obs = new MutationObserver(sync)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])

  return done
}

function TileGrid({ images, decorative = false, mediaReady }) {
  return (
    <ul className="film-tileset" aria-hidden={decorative || undefined}>
      {images.map((img, i) => (
        <li
          key={`${decorative ? 'd-' : ''}${i}-${img.src}`}
          className={img.stripTall ? 'film-tileset__cell film-tileset__cell--tall' : 'film-tileset__cell'}
          style={img.placement}
        >
          <figure className="film-tileset__frame">
            <img
              src={mediaReady ? img.src : undefined}
              alt={decorative ? '' : img.alt}
              loading={!decorative && i < EAGER_TILE_COUNT ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={!decorative && i < EAGER_TILE_COUNT ? 'high' : 'low'}
              draggable={false}
            />
          </figure>
        </li>
      ))}
    </ul>
  )
}

export default function FilmStrip() {
  const isMobile = useIsMobileStrip()
  const mediaReady = useDoorIntroDone()
  const images = useMemo(
    () => buildFilmStripGallery(isMobile ? 'portrait' : 'desktop'),
    [isMobile],
  )

  return (
    <div className="film-strip">
      <div className="film-strip__perfs film-strip__perfs--top" aria-hidden="true" />
      <div className="film-strip__viewport">
        <div className="film-strip__track">
          <TileGrid images={images} mediaReady={mediaReady} />
          <TileGrid images={images} decorative mediaReady={mediaReady} />
        </div>
      </div>
      <div className="film-strip__perfs film-strip__perfs--bottom" aria-hidden="true" />
    </div>
  )
}