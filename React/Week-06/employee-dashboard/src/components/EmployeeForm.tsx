import { UserPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { DEPARTMENTS } from '../data/initialEmployees'
import type { Employee } from '../types/employee'

interface EmployeeFormProps {
  onAdd: (employee: Employee) => void
  nextId?: number
  existingEmails?: string[]
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function EmployeeForm({ onAdd, nextId, existingEmails = [] }: EmployeeFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [salary, setSalary] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const salaryValue = Number(salary.trim())

    if (trimmedName.length < 2) {
      setError('Enter a valid employee name (at least 2 characters).')
      return
    }

    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Enter a valid email address.')
      return
    }

    if (existingEmails.includes(trimmedEmail.toLowerCase())) {
      setError('An employee with this email already exists.')
      return
    }

    if (!department) {
      setError('Select a department.')
      return
    }

    if (!salary.trim() || !Number.isFinite(salaryValue) || salaryValue <= 0) {
      setError('Enter a valid positive salary.')
      return
    }

    // Generate ID during form submission rather than during component render.
    const newEmployee: Employee = {
      id: nextId ?? Date.now(),
      name: trimmedName,
      email: trimmedEmail,
      department,
      salary: salaryValue,
    }

    onAdd(newEmployee)
    setName('')
    setEmail('')
    setDepartment('')
    setSalary('')
    setError('')
  }

  return (
    <section className="panel form-panel" aria-label="Add employee">
      <div className="panel-header">
        <div>
          <h2>Add employee</h2>
          <p className="panel-subtitle">Register a new team member into the directory</p>
        </div>
      </div>

      <form className="employee-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="emp-name">Full name</label>
            <input
              id="emp-name"
              type="text"
              placeholder="e.g. Aditya Kale"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="emp-email">Email address</label>
            <input
              id="emp-email"
              type="email"
              required
              placeholder="e.g. aditya@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="emp-dept">Department</label>
            <select
              id="emp-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="emp-salary">Monthly salary (INR)</label>
            <input
              id="emp-salary"
              type="number"
              min="1"
              placeholder="e.g. 60000"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            <UserPlus size={16} />
            <span>Add employee</span>
          </button>
        </div>
      </form>
    </section>
  )
}

export default EmployeeForm
