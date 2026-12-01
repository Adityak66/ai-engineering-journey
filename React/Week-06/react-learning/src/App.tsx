import './App.css'
import Card from './components/Card'
import Counter from './components/Counter'
import { type Employee } from './components/EmployeeCard'
import EmployeeDetails from './components/EmployeeDetails'
import EmployeeList from './components/EmployeeList'
import EmployeeProfileUpdater from './components/EmployeeProfileUpdater'
import Footer from './components/Footer'
import Header from './components/Header'
import InteractiveEmployeeList from './components/InteractiveEmployeeList'
import LoadingStatus from './components/LoadingStatus'
import LoginToggle from './components/LoginToggle'
import PasswordToggle from './components/PasswordToggle'
import Sidebar from './components/Sidebar'
import ThemeToggle from './components/ThemeToggle'
import ToggleDetails from './components/ToggleDetails'

function App() {
  const initialEmployees: Employee[] = [
    { id: 101, name: 'Rahul', salary: 50000, department: 'IT', role: 'Software Engineer' },
    { id: 102, name: 'Priya', salary: 60000, department: 'HR', role: 'HR Lead' },
    { id: 103, name: 'Amit', salary: 45000, department: 'Finance' },
  ]

  const totalPayroll = initialEmployees.reduce((sum, emp) => sum + emp.salary, 0)

  return (
    <div className="app-shell">
      <Header
        title="Employee Management"
        subtitle="React Event Handling, State, and Conditional Rendering"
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

          <h2 className="dashboard-heading section-spacing">useState Exercises</h2>

          <div className="state-grid">
            <Counter />
            <ToggleDetails />
          </div>

          <div className="section-spacing">
            <EmployeeProfileUpdater />
          </div>

          <div className="section-spacing">
            <InteractiveEmployeeList initialEmployees={initialEmployees} />
          </div>

          <h2 className="dashboard-heading section-spacing">Team Overview</h2>
          <Card className="summary-card">
            <h2>Snapshot Summary</h2>
            <div className="summary-stats">
              <p>
                Initial Employees: <strong>{initialEmployees.length}</strong>
              </p>
              <p>
                Base Payroll: <strong>₹{totalPayroll.toLocaleString('en-IN')}</strong>
              </p>
            </div>
          </Card>

          <h2 className="dashboard-heading">Static Employee Cards</h2>
          <EmployeeList employees={initialEmployees} />
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default App
