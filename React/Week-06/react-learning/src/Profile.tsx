import { useState } from 'react'

// Captured at module load so the component render function stays pure.
const CURRENT_YEAR = new Date().getFullYear()

// Define typed props so TypeScript verifies all data passed into Profile.
export interface ProfileProps {
  name: string
  age: number
  occupation: string
  location: string
  startYear: number
  isAvailable: boolean
  skills: string[]
  avatarUrl: string
}

function Profile({
  name,
  age,
  occupation,
  location,
  startYear,
  isAvailable,
  skills,
  avatarUrl,
}: ProfileProps) {
  const [visitorName, setVisitorName] = useState('')
  const [greeting, setGreeting] = useState('')

  // Event handler bound via camelCase onClick attribute in JSX.
  function handleGreet() {
    const trimmed = visitorName.trim()
    setGreeting(trimmed ? `Hello ${trimmed}, nice to meet you!` : `Hello from ${name}!`)
  }

  return (
    <section className="profile">
      <div className="profile-header">
        <img
          src={avatarUrl}
          alt={`${name} profile avatar`}
          className="profile-avatar"
        />
        <div>
          <h1>{name}</h1>
          <p>{occupation}</p>
          <span
            className={`status-badge ${
              isAvailable ? 'status-available' : 'status-unavailable'
            }`}
          >
            {isAvailable ? 'Available for work' : 'Currently busy'}
          </span>
        </div>
      </div>

      <p>Age: {age}</p>
      <p>Location: {location}</p>
      {/* Experience calculated inline using a JSX curly-brace expression */}
      <p>Experience: {Math.max(1, CURRENT_YEAR - startYear)} years</p>
      <p>Availability status: {String(isAvailable)}</p>

      <h2>Technical Skills ({skills.length})</h2>
      <ul className="skills-list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <div className="interaction-box">
        {/* htmlFor connects the label to the input id in JSX */}
        <label htmlFor="visitorName">Your Name:</label>
        <input
          id="visitorName"
          type="text"
          value={visitorName}
          placeholder="Enter your name"
          onChange={(e) => setVisitorName(e.target.value)}
        />
        <button type="button" className="btn" onClick={handleGreet}>
          Say Hello
        </button>
      </div>

      {greeting && <p className="greeting-text">{greeting}</p>}
    </section>
  )
}

export default Profile
