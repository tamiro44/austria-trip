function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7.5h3l1.4-2h7.2l1.4 2h3a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5a2 2 0 0 1 2-2Z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </svg>
  )
}

export default function Timeline({ days, onSelectDay }) {
  return (
    <>
      <header className="hero-header">
        <div className="eyebrow">Our family adventure</div>
        <h1>Austria <em>2026</em></h1>
        <p className="intro">A little collection of big memories, from city streets to mountain peaks.</p>
        <div className="trip-meta"><span>4—12 AUGUST</span><i /> <span>9 DAYS</span></div>
      </header>

      <section className="timeline" aria-label="Trip days">
        <div className="timeline-heading">
          <span className="script">The journey</span>
          <p>Day by day</p>
        </div>
        {days.map((day, index) => (
          <article className="day" key={day.id}>
            <div className="day-marker">
              <span>{String(index + 1).padStart(2, '0')}</span>
            </div>
            <button className="day-card" onClick={() => onSelectDay(day)} aria-label={`Open photos from ${day.location}`}>
              <img src={day.cover} alt="" />
              <span className="photo-count"><CameraIcon /> {day.photos.length} photos</span>
              <span className="card-shade" />
              <span className="day-copy">
                <small>{day.date}</small>
                <strong>{day.location}</strong>
                <span>{day.note}</span>
              </span>
              <span className="open-arrow" aria-hidden="true">↗</span>
            </button>
          </article>
        ))}
        <div className="journey-end"><span>♥</span><p>More memories coming soon</p></div>
      </section>
      <footer>Made with love · Austria 2026</footer>
    </>
  )
}
