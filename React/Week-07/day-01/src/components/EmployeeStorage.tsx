import { useEffect, useState, type FormEvent } from 'react'
import type { Employee } from '../types/employee'

const STORAGE_KEY = 'week7_day1_employees'

const DEFAULT_EMPLOYEES: Employee[] = [
  { id: 101, name: 'Rahul Sharma', department: 'Engineering', salary: 65000 },
  { id: 102, name: 'Priya Patel', department: 'HR', salary: 45000 },
]

function isEmployeeRecord(value: unknown): value is Employee {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'number' &&
    Number.isFinite(item.id) &&
    typeof item.name === 'string' &&
    typeof item.department === 'string' &&
    typeof item.salary === 'number' &&
    Number.isFinite(item.salary)
  )
}

function loadEmployeesFromStorage(): Employee[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) {
      return DEFAULT_EMPLOYEES
    }
    const parsed: unknown = JSON.parse(saved)
    if (!Array.isArray(parsed)) {
      return DEFAULT_EMPLOYEES
    }
    return parsed.filter(isEmployeeRecord)
  } catch {
    return DEFAULT_EMPLOYEES
  }
}

function EmployeeStorage() {
  // Lazy initializer reads localStorage only on the initial mount.
  const [employees, setEmployees] = useState<Employee[]>(loadEmployeesFromStorage)
  const [nextId, setNextId] = useState<number>(() => {
    const initial = loadEmployeesFromStorage()
    return Math.max(102, ...initial.map((emp) => emp.id)) + 1
  })
  const [name, setName] = useState<string>('')
  const [department, setDepartment] = useState<string>('Engineering')
  const [salary, setSalary] = useState<string>('')
  const [error, setError] = useState<string>('')

  // Synchronize browser localStorage whenever the employees list changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
  }, [employees])

  function handleAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedName = name.trim()
    const parsedSalary = Number(salary.trim())

    if (trimmedName.length < 2) {
      setError('Enter a valid employee name.')
      return
    }
    if (!salary.trim() || !Number.isFinite(parsedSalary) || parsedSalary <= 0) {
      setError('Enter a valid positive salary.')
      return
    }

    const newEmployee: Employee = {
      id: nextId,
      name: trimmedName,
      department,
      salary: parsedSalary,
    }

    setEmployees((prev) => [...prev, newEmployee])
    setNextId((prev) => prev + 1)
    setName('')
    setSalary('')
    setError('')
  }

  function handleDelete(id: number) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  function handleResetSample() {
    setEmployees(DEFAULT_EMPLOYEES)
    setNextId(103)
    setError('')
  }

  return (
    <section className="card">
      <div className="card-header-row">
        <div>
          <h2>Exercise 4: Persist Employees in localStorage</h2>
          <p className="caption">
            Changes remain saved under key <code>{STORAGE_KEY}</code> across page refreshes.
          </p>
        </div>
        <button type="button" className="btn-secondary" onClick={handleResetSample}>
          Reset Sample Data
        </button>
      </div>

      <form className="storage-form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Employee name"
          aria-label="Employee name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          aria-label="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="Engineering">Engineering</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
        </select>
        <input
          type="number"
          placeholder="Salary"
          aria-label="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
        <button type="submit" className="btn-primary">
          Save Employee
        </button>
      </form>

      {error && <p className="error-msg">{error}</p>}

      {employees.length === 0 ? (
        <p className="unmounted-note">No stored employees.</p>
      ) : (
        <ul className="stored-list">
          {employees.map((emp) => (
            <li key={emp.id} className="stored-row">
              <div>
                <strong>{emp.name}</strong> ({emp.department}) &mdash; ₹
                {emp.salary.toLocaleString('en-IN')}
              </div>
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
      )}
    </section>
  )
}

export default EmployeeStorage
