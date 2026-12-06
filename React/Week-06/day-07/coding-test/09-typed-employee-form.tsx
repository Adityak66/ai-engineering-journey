import { useState, type ChangeEvent, type FormEvent } from 'react'

export interface NewEmployeePayload {
  name: string
  email: string
  department: string
  salary: number
}

interface TypedEmployeeFormProps {
  onSubmitEmployee: (employee: NewEmployeePayload) => void
}

function TypedEmployeeForm({ onSubmitEmployee }: TypedEmployeeFormProps) {
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [department, setDepartment] = useState<string>('')
  const [salary, setSalary] = useState<string>('')
  const [error, setError] = useState<string>('')

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const parsedSalary = Number(salary.trim())
    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters.')
      return
    }
    if (!email.trim().includes('@')) {
      setError('Enter a valid email address.')
      return
    }
    if (!department) {
      setError('Select a department.')
      return
    }
    if (!salary.trim() || !Number.isFinite(parsedSalary) || parsedSalary <= 0) {
      setError('Salary must be a positive number.')
      return
    }

    onSubmitEmployee({
      name: name.trim(),
      email: email.trim(),
      department,
      salary: parsedSalary,
    })

    setName('')
    setEmail('')
    setDepartment('')
    setSalary('')
    setError('')
  }

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value)
  }

  return (
    <form onSubmit={handleFormSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={handleNameChange}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <select value={department} onChange={(e) => setDepartment(e.target.value)}>
        <option value="">Select department</option>
        <option value="Engineering">Engineering</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
      </select>
      <input
        type="number"
        placeholder="Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />
      {error && <p>{error}</p>}
      <button type="submit">Save Employee</button>
    </form>
  )
}

export default TypedEmployeeForm
