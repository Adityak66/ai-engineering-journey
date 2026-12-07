import { useState } from 'react'
import './App.css'
import DashboardStats from './components/DashboardStats'
import EmployeeForm from './components/EmployeeForm'
import EmployeeList from './components/EmployeeList'
import EmployeeSearch from './components/EmployeeSearch'
import EmptyState from './components/EmptyState'
import Header from './components/Header'
import { DEPARTMENTS, initialEmployees } from './data/initialEmployees'
import type { Employee } from './types/employee'

function App() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees)
  const [search, setSearch] = useState<string>('')
  const [departmentFilter, setDepartmentFilter] = useState<string>('All')
  const [nextEmployeeId, setNextEmployeeId] = useState<number>(106)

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

        <EmployeeForm
          onAdd={handleAdd}
          nextId={nextEmployeeId}
          existingEmails={existingEmails}
        />

        <section className="panel" aria-label="Employee directory">
          <div className="panel-header">
            <div>
              <h2>All employees</h2>
              <p className="panel-subtitle">Manage your team members</p>
            </div>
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
