import './App.css'
import Card from './components/Card'
import { type Employee } from './components/EmployeeCard'
import EmployeeList from './components/EmployeeList'
import Footer from './components/Footer'
import Header from './components/Header'
import Sidebar from './components/Sidebar'

function App() {
  const employees: Employee[] = [
    { id: 101, name: 'Rahul', salary: 50000, department: 'IT', role: 'Software Engineer' },
    { id: 102, name: 'Priya', salary: 60000, department: 'HR', role: 'HR Lead' },
    { id: 103, name: 'Amit', salary: 45000, department: 'Finance' },
    { id: 104, name: 'Aditya', salary: 72000, department: 'IT', role: 'Full-Stack Developer' },
    { id: 105, name: 'Sarah', salary: 55000, department: 'Sales', role: 'Account Executive' },
    { id: 106, name: 'Kavita', salary: 48000, department: 'Finance' },
  ]

  const totalPayroll = employees.reduce((sum, emp) => sum + emp.salary, 0)

  return (
    <div className="app-shell">
      <Header />

      <div className="app-body">
        <Sidebar activeItem="Employees" />

        <main className="app-main">
          <h2 className="dashboard-heading">Employee Dashboard</h2>

          {/* Demonstrates passing JSX as children into the reusable Card wrapper */}
          <Card className="summary-card">
            <h2>Team Overview</h2>
            <div className="summary-stats">
              <p>
                Total Employees: <strong>{employees.length}</strong>
              </p>
              <p>
                Monthly Payroll: <strong>₹{totalPayroll.toLocaleString('en-IN')}</strong>
              </p>
            </div>
          </Card>

          <h2 className="dashboard-heading">Employee List</h2>
          <EmployeeList employees={employees} />
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default App
