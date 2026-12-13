import { useState, type FormEvent } from 'react'
import './App.css'
import EmployeeSearch from './components/EmployeeSearch'
import FocusInput from './components/FocusInput'
import Stopwatch from './components/Stopwatch'
import ToggleDemo from './components/ToggleDemo'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { Employee } from './types/employee'

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 1, name: 'Rahul Sharma', department: 'Engineering', salary: 50000 },
  { id: 2, name: 'Priya Patel', department: 'HR', salary: 45000 },
  { id: 3, name: 'Amit Verma', department: 'Finance', salary: 60000 },
]

function validateEmployeeArray(parsed: unknown): Employee[] {
  if (!Array.isArray(parsed)) {
    return INITIAL_EMPLOYEES
  }
  return parsed.filter((item): item is Employee => {
    if (typeof item !== 'object' || item === null) return false
    const record = item as Record<string, unknown>
    return (
      typeof record.id === 'number' &&
      typeof record.name === 'string' &&
      typeof record.department === 'string' &&
      typeof record.salary === 'number'
    )
  })
}

function App() {
  const [employees, setEmployees] = useLocalStorage<Employee[]>(
    'week7_day3_employees',
    INITIAL_EMPLOYEES,
    validateEmployeeArray,
  )
  const [nameInput, setNameInput] = useState<string>('')
  const [departmentInput, setDepartmentInput] = useState<string>('Engineering')
  const [formError, setFormError] = useState<string>('')

  function handleAddEmployee(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = nameInput.trim()
    if (trimmed.length < 2) {
      setFormError('Enter a valid employee name.')
      return
    }

    const nextId = employees.reduce((max, emp) => Math.max(max, emp.id), 0) + 1
    setEmployees((prev) => [
      ...prev,
      { id: nextId, name: trimmed, department: departmentInput, salary: 55000 },
    ])
    setNameInput('')
    setFormError('')
  }

  function handleDelete(id: number) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  return (
    <div className="page-shell">
      <header className="page-header">
        <h1>useRef &amp; Custom Hooks</h1>
        <p>
          DOM refs, mutable interval refs, reusable useToggle, and generic useLocalStorage.
        </p>
      </header>

      <main className="cards-grid">
        <EmployeeSearch employees={employees} />
        <Stopwatch />
        <FocusInput />
        <ToggleDemo />

        <section className="card full-span">
          <h2>Exercise 4: Generic useLocalStorage Hook ({employees.length} stored)</h2>
          <p className="caption">
            Employees added or deleted below persist across browser reloads.
          </p>

          <form className="inline-row" onSubmit={handleAddEmployee}>
            <input
              type="text"
              placeholder="New employee name"
              aria-label="New employee name"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            <select
              aria-label="Department"
              value={departmentInput}
              onChange={(e) => setDepartmentInput(e.target.value)}
            >
              <option value="Engineering">Engineering</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Sales">Sales</option>
            </select>
            <button type="submit" className="btn-primary">
              Add Employee
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setEmployees(INITIAL_EMPLOYEES)}
            >
              Reset
            </button>
          </form>

          {formError && <p className="error-msg">{formError}</p>}

          <ul className="mini-list">
            {employees.map((emp) => (
              <li key={emp.id}>
                <span>
                  <strong>{emp.name}</strong> ({emp.department})
                </span>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

export default App
