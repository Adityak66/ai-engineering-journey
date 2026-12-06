export interface EmployeeCardProps {
  id: number
  name: string
  department: string
  salary: number
}

function EmployeeCard({ id, name, department, salary }: EmployeeCardProps) {
  return (
    <article>
      <h3>{name}</h3>
      <p>ID: EMP{id}</p>
      <p>Department: {department}</p>
      <p>Salary: ₹{salary.toLocaleString('en-IN')}</p>
    </article>
  )
}

export default EmployeeCard
