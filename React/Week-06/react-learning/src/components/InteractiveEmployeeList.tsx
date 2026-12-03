import { useState, type FormEvent } from 'react'
import type { Employee } from '../types/Employee'
import Card from './Card'

interface InteractiveEmployeeListProps {
  initialEmployees: Employee[]
}

function InteractiveEmployeeList({ initialEmployees }: InteractiveEmployeeListProps) {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees)
  const [nameInput, setNameInput] = useState('')
  const [departmentInput, setDepartmentInput] = useState('IT')
  const [salaryInput, setSalaryInput] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  // Compute next numeric ID from current state without mutating existing items.
  function getNextId(list: Employee[]): number {
    if (list.length === 0) {
      return 101
    }
    return Math.max(...list.map((emp) => emp.id)) + 1
  }

  function handleAddEmployee(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedName = nameInput.trim()
    const parsedSalary = Number(salaryInput.trim())

    if (!trimmedName) {
      setErrorMessage('Employee name is required.')
      return
    }
    if (!salaryInput.trim() || !Number.isFinite(parsedSalary) || parsedSalary < 0) {
      setErrorMessage('Enter a valid non-negative salary.')
      return
    }

    const newEmployee: Employee = {
      id: getNextId(employees),
      name: trimmedName,
      department: departmentInput,
      salary: parsedSalary,
    }

    // Create a new array with spread syntax instead of calling Array.prototype.push.
    setEmployees((prev) => [...prev, newEmployee])
    setNameInput('')
    setSalaryInput('')
    setErrorMessage('')
  }

  function handleDeleteEmployee(id: number) {
    // Filter creates a shallow copy excluding the removed employee.
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  function handleGiveRaise(id: number) {
    // Map returns a new array with a copied object for the matched employee.
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, salary: emp.salary + 5000 } : emp,
      ),
    )
  }

  return (
    <Card className="exercise-card">
      <h2>Exercise 4: Interactive Employee List ({employees.length})</h2>

      <form className="employee-form" onSubmit={handleAddEmployee}>
        <input
          type="text"
          placeholder="Employee name"
          aria-label="Employee name"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
        />
        <select
          aria-label="Department"
          value={departmentInput}
          onChange={(e) => setDepartmentInput(e.target.value)}
        >
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
        </select>
        <input
          type="number"
          placeholder="Salary"
          aria-label="Salary"
          value={salaryInput}
          onChange={(e) => setSalaryInput(e.target.value)}
        />
        <button type="submit" className="btn">
          Add Employee
        </button>
      </form>

      {errorMessage && <p className="error-text">{errorMessage}</p>}

      {employees.length === 0 ? (
        <p className="empty-message">No employees in the list.</p>
      ) : (
        <ul className="interactive-list">
          {employees.map((employee) => (
            <li key={employee.id} className="interactive-row">
              <div>
                <strong>{employee.name}</strong> ({employee.department}) &mdash; ₹
                {employee.salary.toLocaleString('en-IN')}
              </div>
              <div className="btn-group">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => handleGiveRaise(employee.id)}
                >
                  +₹5,000
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDeleteEmployee(employee.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default InteractiveEmployeeList
