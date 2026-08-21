import { useEffect, useRef } from 'react'

export default function Lightbox({ photos, activeIndex, onChange, onClose }) {
  const touchStart = useRef(null)
  const previous = () => onChange((activeIndex - 1 + photos.length) % photos.length)
  const next = () => onChange((activeIndex + 1) % photos.length)

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') previous()
      if (event.key === 'ArrowRight') next()
    }
    document.body.classList.add('no-scroll')
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.classList.remove('no-scroll')
      window.removeEventListener('keydown', handleKey)
    }
  })

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return
    const distance = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(distance) > 50) {
      if (distance > 0) previous()
      else next()
    }
    touchStart.current = null
  }

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onTouchStart={(e) => { touchStart.current = e.touches[0].clientX }} onTouchEnd={handleTouchEnd}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close photo viewer">×</button>
      <div className="lightbox-count">{activeIndex + 1} / {photos.length}</div>
      <button className="lightbox-nav previous" onClick={previous} aria-label="Previous photo">‹</button>
      <img src={photos[activeIndex].src} alt={photos[activeIndex].alt} />
      <button className="lightbox-nav next" onClick={next} aria-label="Next photo">›</button>
      <p>{photos[activeIndex].alt}</p>
    </div>
  )
}
