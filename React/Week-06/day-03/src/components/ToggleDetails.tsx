import { useState } from 'react'
import Card from './Card'

interface ToggleDetailsProps {
  employeeName?: string
  department?: string
  email?: string
  joiningDate?: string
}

function ToggleDetails({
  employeeName = 'Priya Patel',
  department = 'HR',
  email = 'priya.patel@company.com',
  joiningDate = '2024-06-15',
}: ToggleDetailsProps) {
  const [showDetails, setShowDetails] = useState<boolean>(false)

  return (
    <Card className="exercise-card">
      <h2>Exercise 3: Show / Hide Details</h2>
      <p>Employee: {employeeName}</p>

      <div className="btn-group">
        <button
          type="button"
          className="btn"
          onClick={() => setShowDetails((prev) => !prev)}
        >
          {showDetails ? 'Hide Details' : 'Show Details'}
        </button>
      </div>

      {showDetails && (
        <div className="details-box">
          <p>Department: {department}</p>
          <p>Email: {email}</p>
          <p>Joining Date: {joiningDate}</p>
        </div>
      )}
    </Card>
  )
}

export default ToggleDetails
