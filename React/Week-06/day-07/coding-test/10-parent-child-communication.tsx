import { useState } from 'react'

interface Employee {
  id: number
  name: string
  department: string
}

interface SearchBarProps {
  query: string
  onQueryChange: (value: string) => void
}

function SearchBar({ query, onQueryChange }: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Filter by name..."
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
    />
  )
}

interface StaffDirectoryProps {
  employees: Employee[]
  onRemove: (id: number) => void
}

function StaffDirectory({ employees, onRemove }: StaffDirectoryProps) {
  if (employees.length === 0) {
    return <p>No employees to display.</p>
  }

  return (
    <ul>
      {employees.map((emp) => (
        <li key={emp.id}>
          {emp.name} ({emp.department}){' '}
          <button type="button" onClick={() => onRemove(emp.id)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  )
}

// Parent owns shared state so SearchBar and StaffDirectory stay synchronized.
function TeamWorkspace() {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: 101, name: 'Rahul', department: 'Engineering' },
    { id: 102, name: 'Priya', department: 'HR' },
    { id: 103, name: 'Amit', department: 'Finance' },
  ])
  const [query, setQuery] = useState<string>('')

  const visibleEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  function handleRemove(id: number) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  return (
    <section>
      <h2>Team Workspace ({employees.length})</h2>
      <SearchBar query={query} onQueryChange={setQuery} />
      <StaffDirectory employees={visibleEmployees} onRemove={handleRemove} />
    </section>
  )
}

export default TeamWorkspace
