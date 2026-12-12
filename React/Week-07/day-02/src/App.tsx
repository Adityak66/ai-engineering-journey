import { useState } from 'react'
import './App.css'
import EmployeeCard from './components/EmployeeCard'
import EmployeeForm from './components/EmployeeForm'
import type { Employee } from './types/employee'

function App() {
  const [employees, setEmployees] = useState<Employee[]>([])

  function handleRegister(data: Omit<Employee, 'id'>) {
    setEmployees((prev) => [
      ...prev,
      {
        ...data,
        id: prev.reduce((max, emp) => Math.max(max, emp.id), 100) + 1,
      },
    ])
  }

  return (
    <div className="page-wrapper">
      <div className="layout-grid">
        <EmployeeForm onSubmit={handleRegister} />

        <section className="panel" aria-label="Registered employees">
          <div className="panel-header-row">
            <h2>Registered employees</h2>
            <span className="count-pill">
              {employees.length}{' '}
              {employees.length === 1 ? 'employee' : 'employees'}
            </span>
          </div>

          {employees.length === 0 ? (
            <p className="empty-message">No employees registered yet.</p>
          ) : (
            <div className="cards-stack">
              {employees.map((employee) => (
                <EmployeeCard key={employee.id} employee={employee} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default App
