import { useEffect, useRef, useState } from 'react'
import type { Employee } from '../types/employee'

interface EmployeeSearchProps {
  employees: Employee[]
}

function EmployeeSearch({ employees }: EmployeeSearchProps) {
  const [search, setSearch] = useState<string>('')
  const searchRef = useRef<HTMLInputElement>(null)

  // Automatically focus the search field when the component mounts.
  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  function handleClear() {
    setSearch('')
    searchRef.current?.focus()
  }

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <section className="card">
      <h2>Exercise 1: Auto-Focused Search</h2>
      <p className="caption">
        Receives focus on mount and re-focuses when Clear is clicked.
      </p>

      <div className="inline-row">
        <input
          ref={searchRef}
          type="text"
          value={search}
          placeholder="Search employees..."
          aria-label="Search employees"
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="button" className="btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {filteredEmployees.length === 0 ? (
        <p className="muted-note">No matching employees found.</p>
      ) : (
        <ul className="mini-list">
          {filteredEmployees.map((emp) => (
            <li key={emp.id}>
              <span>{emp.name}</span>
              <span className="dept-tag">{emp.department}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default EmployeeSearch
