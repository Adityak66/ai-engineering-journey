import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import './App.css'
import DashboardStats from './components/DashboardStats'
import EmployeeForm from './components/EmployeeForm'
import EmployeeList from './components/EmployeeList'
import EmployeeSearch from './components/EmployeeSearch'
import EmptyState from './components/EmptyState'
import Header from './components/Header'
import { DEPARTMENTS, initialEmployees } from './data/initialEmployees'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useToggle } from './hooks/useToggle'
import type { Employee } from './types/employee'

const STORAGE_KEY = 'employee_dashboard_employees'

function isValidEmployee(value: unknown): value is Employee {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'number' &&
    Number.isFinite(item.id) &&
    typeof item.name === 'string' &&
    typeof item.email === 'string' &&
    typeof item.department === 'string' &&
    typeof item.salary === 'number' &&
    Number.isFinite(item.salary)
  )
}

function validateEmployeesPayload(parsed: unknown): Employee[] {
  if (!Array.isArray(parsed)) {
    return initialEmployees
  }
  return parsed.filter(isValidEmployee)
}

function App() {
  const [employees, setEmployees] = useLocalStorage<Employee[]>(
    STORAGE_KEY,
    initialEmployees,
    validateEmployeesPayload,
  )
  const {
    value: showForm,
    toggle: toggleForm,
    disable: closeForm,
  } = useToggle(false)
  const [search, setSearch] = useState<string>('')
  const [departmentFilter, setDepartmentFilter] = useState<string>('All')
  const [nextEmployeeId, setNextEmployeeId] = useState<number>(
    () => Math.max(105, ...employees.map((emp) => emp.id)) + 1,
  )

  // Keep department filter options aligned with existing seed departments and new additions.
  const availableDepartments = Array.from(
    new Set([...DEPARTMENTS, ...employees.map((emp) => emp.department)]),
  )

  // Derive filtered employees from current state instead of duplicating state.
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())
    const matchesDepartment =
      departmentFilter === 'All' || emp.department === departmentFilter
    return matchesSearch && matchesDepartment
  })

  const hasActiveFilters =
    search.trim().length > 0 || departmentFilter !== 'All'

  function handleAdd(newEmployee: Employee) {
    setEmployees((prev) => [...prev, newEmployee])
    setNextEmployeeId((prev) => prev + 1)
    closeForm()
  }

  function handleDelete(id: number) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  function handleClearFilters() {
    setSearch('')
    setDepartmentFilter('All')
  }

  function handleRestoreDefault() {
    setEmployees(initialEmployees)
    setSearch('')
    setDepartmentFilter('All')
    setNextEmployeeId(106)
  }

  const existingEmails = employees.map((emp) => emp.email.toLowerCase())

  return (
    <div className="dashboard-page">
      <Header
        title="Employee Dashboard"
        subtitle="People management workspace"
      />

      <main className="dashboard-content">
        <DashboardStats employees={employees} />

        {showForm && (
          <EmployeeForm
            onAdd={handleAdd}
            nextId={nextEmployeeId}
            existingEmails={existingEmails}
          />
        )}

        <section className="panel" aria-label="Employee directory">
          <div className="panel-header">
            <div>
              <h2>All employees</h2>
              <p className="panel-subtitle">Manage your team members</p>
            </div>
            <button
              type="button"
              className={showForm ? 'btn-secondary' : 'btn-primary'}
              onClick={toggleForm}
            >
              {showForm ? <X size={16} /> : <Plus size={16} />}
              <span>{showForm ? 'Close form' : 'Add employee'}</span>
            </button>
          </div>

          <EmployeeSearch
            search={search}
            departmentFilter={departmentFilter}
            departments={availableDepartments}
            totalCount={employees.length}
            filteredCount={filteredEmployees.length}
            onSearchChange={setSearch}
            onDepartmentChange={setDepartmentFilter}
          />

          {filteredEmployees.length === 0 ? (
            <EmptyState
              hasFilters={hasActiveFilters && employees.length > 0}
              onClearFilters={handleClearFilters}
              onRestoreDefault={handleRestoreDefault}
            />
          ) : (
            <EmployeeList
              employees={filteredEmployees}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>

      <footer className="dashboard-footer">
        Employee Management &middot; React + TypeScript Dashboard
      </footer>
    </div>
  )
}

export default App
