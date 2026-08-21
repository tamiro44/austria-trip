import { useEffect, useState } from 'react'
import { tripDays } from './data/tripDays'
import DayGallery from './components/DayGallery'
import Timeline from './components/Timeline'
import './App.css'

function App() {
  const [selectedDay, setSelectedDay] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [selectedDay])

  return (
    <main>
      {selectedDay ? (
        <DayGallery day={selectedDay} onBack={() => setSelectedDay(null)} />
      ) : (
        <Timeline days={tripDays} onSelectDay={setSelectedDay} />
      )}
    </main>
  )
}

export default App
