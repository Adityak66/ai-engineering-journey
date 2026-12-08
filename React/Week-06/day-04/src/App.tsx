import './App.css'
import EmployeeDetails from './components/EmployeeDetails'
import Footer from './components/Footer'
import Header from './components/Header'
import LoadingStatus from './components/LoadingStatus'
import LoginToggle from './components/LoginToggle'
import PasswordToggle from './components/PasswordToggle'
import Sidebar from './components/Sidebar'
import ThemeToggle from './components/ThemeToggle'

function App() {
  return (
    <div className="app-shell">
      <Header
        title="Employee Management"
        subtitle="React Event Handling and Conditional Rendering"
      />

      <div className="app-body">
        <Sidebar
          items={['Dashboard', 'Employees', 'Events & Conditions', 'Settings']}
          activeItem="Events & Conditions"
        />

        <main className="app-main">
          <h2 className="dashboard-heading">Event Handling &amp; Conditional Rendering</h2>

          <div className="state-grid">
            <LoginToggle />
            <PasswordToggle />
            <ThemeToggle />
            <EmployeeDetails />
          </div>

          <div className="section-spacing">
            <LoadingStatus />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default App
