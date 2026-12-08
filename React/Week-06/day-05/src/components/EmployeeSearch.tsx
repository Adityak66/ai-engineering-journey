import type { ChangeEvent } from 'react'

interface EmployeeSearchProps {
  search: string
  department: string
  departments: string[]
  onSearch: (value: string) => void
  onDepartmentChange: (value: string) => void
  onReset: () => void
}

// Controlled inputs forward user updates to parent callbacks without owning filter state.
function EmployeeSearch({
  search,
  department,
  departments,
  onSearch,
  onDepartmentChange,
  onReset,
}: EmployeeSearchProps) {
  function handleSearchInput(event: ChangeEvent<HTMLInputElement>) {
    onSearch(event.target.value)
  }

  function handleDepartmentSelect(event: ChangeEvent<HTMLSelectElement>) {
    onDepartmentChange(event.target.value)
  }

  return (
    <div className="search-toolbar">
      <input
        type="text"
        placeholder="Search employees by name..."
        aria-label="Search employees by name"
        value={search}
        onChange={handleSearchInput}
      />

      <select
        aria-label="Filter by department"
        value={department}
        onChange={handleDepartmentSelect}
      >
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept === 'All' ? 'All Departments' : dept}
          </option>
        ))}
      </select>

      <button type="button" className="btn btn-outline" onClick={onReset}>
        Reset
      </button>
    </div>
  )
}

export default EmployeeSearch
