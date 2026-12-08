import './App.css'
import avatarImg from './assets/avatar.svg'
import Profile from './Profile'
import ProfileCard from './ProfileCard'

function App() {
  const isAvailable = true

  const profile = {
    name: 'Aditya Kale',
    age: 23,
    occupation: '.NET & TypeScript Developer',
    location: 'Nashik, India',
    startYear: 2024,
    skills: [
      'C#',
      '.NET',
      'ASP.NET Core',
      'SQL Server',
      'JavaScript',
      'TypeScript',
      'React',
      'HTML5',
      'CSS3',
      'Git',
    ],
  }

  return (
    <main className="app-container">
      <h1 className="app-title">Developer Profile</h1>
      <Profile
        name={profile.name}
        age={profile.age}
        occupation={profile.occupation}
        location={profile.location}
        startYear={profile.startYear}
        isAvailable={isAvailable}
        skills={profile.skills}
        avatarUrl={avatarImg}
      />

      <section className="cards-section">
        <h2>Team Profile Cards</h2>
        <ProfileCard
          name="Aditya Kale"
          occupation=".NET & TypeScript Developer"
          location="Nashik, India"
        />
        <ProfileCard
          name="Rahul Sharma"
          occupation="Frontend React Engineer"
          location="Pune, India"
        />
      </section>
    </main>
  )
}

export default App
