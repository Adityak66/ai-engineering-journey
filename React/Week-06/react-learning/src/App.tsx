import './App.css'
import avatarImg from './assets/avatar.svg'
import Profile from './Profile'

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
    </main>
  )
}

export default App
