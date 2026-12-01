import { useState } from 'react'
import Card from './Card'

interface EmployeeDetailsProps {
  name?: string
  role?: string
  department?: string
  email?: string
  location?: string
}

function EmployeeDetails({
  name = 'Rahul Sharma',
  role = 'Software Developer',
  department = 'Engineering',
  email = 'rahul.sharma@company.com',
  location = 'Nashik',
}: EmployeeDetailsProps) {
  const [showDetails, setShowDetails] = useState<boolean>(false)

  function handleToggleDetails() {
    setShowDetails((prev) => !prev)
  }

  return (
    <Card className="exercise-card">
      <h2>Exercise 6: Employee Details</h2>
      <p>
        <strong>{name}</strong>
      </p>
      <p>{role}</p>

      <div className="btn-group">
        <button type="button" className="btn" onClick={handleToggleDetails}>
          {showDetails ? 'Hide Details' : 'Details'}
        </button>
      </div>

      {/* Explicit boolean check ensures conditional panel only mounts when expanded */}
      {showDetails && (
        <div className="details-box">
          <p>Department: {department}</p>
          <p>Email: {email}</p>
          <p>Location: {location}</p>
        </div>
      )}
    </Card>
  )
}

export default EmployeeDetails
