import { useState, type ChangeEvent } from 'react'

interface Employee {
  id: number
  name: string
  department: string
}

const EMPLOYEES: Employee[] = [
  { id: 101, name: 'Rahul Sharma', department: 'Engineering' },
  { id: 102, name: 'Priya Patel', department: 'HR' },
  { id: 103, name: 'Amit Verma', department: 'Finance' },
]

function EmployeeSearch() {
  const [query, setQuery] = useState<string>('')

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.target.value)
  }

  // Derive filtered employees without maintaining duplicate state.
  const filteredEmployees = EMPLOYEES.filter((emp) =>
    emp.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div>
      <input
        type="text"
        placeholder="Search employee..."
        value={query}
        onChange={handleSearchChange}
      />

      {filteredEmployees.length === 0 ? (
        <p>No matching employees found.</p>
      ) : (
        <ul>
          {filteredEmployees.map((emp) => (
            <li key={emp.id}>
              {emp.name} - {emp.department}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default EmployeeSearch
