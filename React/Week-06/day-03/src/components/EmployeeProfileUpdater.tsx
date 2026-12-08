import { useState } from 'react'
import Card from './Card'

interface EmployeeProfileState {
  name: string
  department: string
  role: string
  salary: number
}

const INITIAL_PROFILE: EmployeeProfileState = {
  name: 'Rahul Sharma',
  department: 'IT',
  role: 'Developer',
  salary: 50000,
}

function EmployeeProfileUpdater() {
  const [employee, setEmployee] = useState<EmployeeProfileState>(INITIAL_PROFILE)

  // Spread previous object properties so updating salary does not overwrite other fields.
  function handleIncreaseSalary(amount: number) {
    setEmployee((prev) => ({
      ...prev,
      salary: prev.salary + amount,
    }))
  }

  function handlePromote() {
    setEmployee((prev) => ({
      ...prev,
      role: prev.role === 'Developer' ? 'Senior Developer' : 'Tech Lead',
      salary: prev.salary + 10000,
    }))
  }

  return (
    <Card className="exercise-card">
      <h2>Exercise 2: Object State Updater</h2>
      <p>
        Name: <strong>{employee.name}</strong>
      </p>
      <p>Department: {employee.department}</p>
      <p>Role: {employee.role}</p>
      <p className="employee-salary">
        Salary: ₹{employee.salary.toLocaleString('en-IN')}
      </p>

      <div className="btn-group">
        <button
          type="button"
          className="btn"
          onClick={() => handleIncreaseSalary(5000)}
        >
          Increase Salary (+₹5,000)
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handlePromote}
        >
          Promote
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => setEmployee(INITIAL_PROFILE)}
        >
          Reset
        </button>
      </div>
    </Card>
  )
}

export default EmployeeProfileUpdater
