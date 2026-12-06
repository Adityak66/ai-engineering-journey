import { useState } from 'react'

interface Employee {
  id: number
  name: string
  department: string
}

function AddEmployeeList() {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: 1, name: 'Rahul', department: 'Engineering' },
    { id: 2, name: 'Priya', department: 'HR' },
  ])
  const [name, setName] = useState<string>('')
  const [nextId, setNextId] = useState<number>(3)

  function handleAdd() {
    const trimmed = name.trim()
    if (!trimmed) {
      return
    }

    const newEmployee: Employee = {
      id: nextId,
      name: trimmed,
      department: 'Engineering',
    }

    // Immutable spread update creates a new array reference.
    setEmployees((prev) => [...prev, newEmployee])
    setNextId((prev) => prev + 1)
    setName('')
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Employee name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="button" onClick={handleAdd}>
        Add
      </button>

      <ul>
        {employees.map((emp) => (
          <li key={emp.id}>
            {emp.name} ({emp.department})
          </li>
        ))}
      </ul>
      <p>Total employees: {employees.length}</p>
    </div>
  )
}

export default AddEmployeeList
