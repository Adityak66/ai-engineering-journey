import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Counter from './components/Counter'
import EmployeeDetails from './components/EmployeeDetails'
import EmployeeList from './components/EmployeeList'
import EmployeeProfileUpdater from './components/EmployeeProfileUpdater'
import EmployeeSearch from './components/EmployeeSearch'
import Footer from './components/Footer'
import Header from './components/Header'
import InteractiveEmployeeList from './components/InteractiveEmployeeList'
import LoadingStatus from './components/LoadingStatus'
import LoginToggle from './components/LoginToggle'
import PasswordToggle from './components/PasswordToggle'
import Sidebar from './components/Sidebar'
import ThemeToggle from './components/ThemeToggle'
import ToggleDetails from './components/ToggleDetails'
import type { Employee } from './types/Employee'

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 101, name: 'Rahul Sharma', department: 'Engineering', salary: 50000, role: 'Software Engineer' },
  { id: 102, name: 'Priya Patel', department: 'HR', salary: 45000, role: 'HR Lead' },
  { id: 103, name: 'Amit Verma', department: 'Engineering', salary: 60000, role: 'Senior Developer' },
  { id: 104, name: 'Sneha Joshi', department: 'Finance', salary: 55000, role: 'Financial Analyst' },
]

function App() {
  // Single source of truth lifted into App so Search, Summary, and List stay synchronized.
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES)
  const [search, setSearch] = useState<string>('')
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All')

  const departments = [
    'All',
    ...Array.from(new Set(INITIAL_EMPLOYEES.map((emp) => emp.department))),
  ]

  // Filtered employees are derived during render rather than stored in redundant state.
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())
    const matchesDepartment =
      selectedDepartment === 'All' || emp.department === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  const filteredPayroll = filteredEmployees.reduce(
    (sum, emp) => sum + emp.salary,
    0,
  )

  function handleDelete(id: number) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  function handleReset() {
    setEmployees(INITIAL_EMPLOYEES)
    setSearch('')
    setSelectedDepartment('All')
  }

  return (
    <div className="app-shell">
      <Header
        title="Employee Management"
        subtitle="React Lists, Keys, and Component Communication"
      />

      <div className="app-body">
        <Sidebar
          items={['Dashboard', 'Employees', 'Component State', 'Settings']}
          activeItem="Employees"
        />

        <main className="app-main">
          <h2 className="dashboard-heading">Employee Management Dashboard</h2>

          <Card className="summary-card">
            <h2>Parent State Overview</h2>
            <div className="summary-stats">
              <p>
                Total Employees: <strong>{employees.length}</strong>
              </p>
              <p>
                Search Results: <strong>{filteredEmployees.length}</strong>
              </p>
              <p>
                Filtered Payroll: <strong>₹{filteredPayroll.toLocaleString('en-IN')}</strong>
              </p>
            </div>
          </Card>

          <EmployeeSearch
            search={search}
            department={selectedDepartment}
            departments={departments}
            onSearch={setSearch}
            onDepartmentChange={setSelectedDepartment}
            onReset={handleReset}
          />

          <EmployeeList
            employees={filteredEmployees}
            onDelete={handleDelete}
            emptyMessage={
              employees.length === 0
                ? 'All employees have been removed.'
                : 'No employees match your search criteria.'
            }
            onReset={handleReset}
          />

          <h2 className="dashboard-heading section-spacing">
            Event Handling &amp; Conditional Rendering
          </h2>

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
            <InteractiveEmployeeList initialEmployees={INITIAL_EMPLOYEES} />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default App
