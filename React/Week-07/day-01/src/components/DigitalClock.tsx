import { useEffect, useState } from 'react'

function DigitalClock() {
  const [time, setTime] = useState<Date>(() => new Date())

  useEffect(() => {
    console.log('Interval started')
    const intervalId = setInterval(() => {
      setTime(new Date())
    }, 1000)

    // Cleanup stops the timer before re-running or when the component unmounts.
    return () => {
      console.log('Interval cleaned up')
      clearInterval(intervalId)
    }
  }, [])

  const formattedDate = time.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="clock-box">
      <span className="clock-label">DIGITAL CLOCK</span>
      <p className="clock-time">{time.toLocaleTimeString()}</p>
      <p className="clock-date">{formattedDate}</p>
      <span className="status-pill">Timer active</span>
    </div>
  )
}

export default DigitalClock
