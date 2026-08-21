import { useEffect, useState } from 'react'
import Lightbox from './Lightbox'

export default function DayGallery({ day, onBack }) {
  const [activePhoto, setActivePhoto] = useState(null)

  useEffect(() => {
    const handleKey = (event) => event.key === 'Escape' && onBack()
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onBack])

  return (
    <>
      <header className="gallery-header">
        <button className="back-button" onClick={onBack}>← <span>All days</span></button>
        <p>{day.date}</p>
        <h1>{day.location}</h1>
        <span>{day.photos.length} memories</span>
      </header>
      <section className="photo-grid" aria-label={`${day.location} photos`}>
        {day.photos.map((photo, index) => (
          <button key={photo.src} onClick={() => setActivePhoto(index)} aria-label={`View photo ${index + 1} fullscreen`}>
            <img src={photo.src} alt={photo.alt} />
            <span>{String(index + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </section>
      {activePhoto !== null && (
        <Lightbox photos={day.photos} activeIndex={activePhoto} onChange={setActivePhoto} onClose={() => setActivePhoto(null)} />
      )}
    </>
  )
}
