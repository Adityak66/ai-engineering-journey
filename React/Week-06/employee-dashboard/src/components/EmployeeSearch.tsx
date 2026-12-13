import { Search, X } from 'lucide-react'
import { useEffect, useRef } from 'react'

interface EmployeeSearchProps {
  search: string
  departmentFilter: string
  departments: string[]
  totalCount: number
  filteredCount: number
  onSearchChange: (value: string) => void
  onDepartmentChange: (value: string) => void
}

function EmployeeSearch({
  search,
  departmentFilter,
  departments,
  totalCount,
  filteredCount,
  onSearchChange,
  onDepartmentChange,
}: EmployeeSearchProps) {
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Auto-focus the search bar when the directory mounts.
  useEffect(() => {
    searchInputRef.current?.focus()
  }, [])

  function handleClearSearch() {
    onSearchChange('')
    searchInputRef.current?.focus()
  }

  return (
    <div className="search-controls">
      <div className="search-inputs">
        <div className="search-input-wrap">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search by employee name..."
            aria-label="Search employees by name"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {search.length > 0 && (
            <button
              type="button"
              className="search-clear-btn"
              aria-label="Clear search"
              onClick={handleClearSearch}
            >
              <X size={15} />
            </button>
          )}
        </div>

        <select
          aria-label="Filter by department"
          value={departmentFilter}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="All">All departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <p className="results-summary">
        Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong> employees
      </p>
    </div>
  )
}

export default EmployeeSearch
