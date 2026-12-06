import { Building2, IndianRupee, Users } from 'lucide-react'
import type { Employee } from '../types/employee'

interface DashboardStatsProps {
  employees: Employee[]
}

function DashboardStats({ employees }: DashboardStatsProps) {
  // Derive all summary metrics directly from the employees array to avoid redundant state.
  const totalEmployees = employees.length
  const uniqueDepartments = new Set(employees.map((emp) => emp.department)).size
  const averageSalary =
    totalEmployees > 0
      ? employees.reduce((sum, emp) => sum + emp.salary, 0) / totalEmployees
      : 0

  const formattedAverage = averageSalary.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

  return (
    <section className="stats-grid" aria-label="Dashboard statistics">
      <article className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Total employees</span>
          <span className="stat-icon" aria-hidden="true">
            <Users size={18} />
          </span>
        </div>
        <p className="stat-value">{totalEmployees}</p>
      </article>

      <article className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Departments</span>
          <span className="stat-icon" aria-hidden="true">
            <Building2 size={18} />
          </span>
        </div>
        <p className="stat-value">{uniqueDepartments}</p>
      </article>

      <article className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Average salary</span>
          <span className="stat-icon" aria-hidden="true">
            <IndianRupee size={18} />
          </span>
        </div>
        <p className="stat-value">{formattedAverage}</p>
      </article>
    </section>
  )
}

export default DashboardStats
