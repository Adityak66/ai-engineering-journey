import EmployeeCard from './03-employee-card'

interface Employee {
  id: number
  name: string
  department: string
  salary: number
}

const SAMPLE_EMPLOYEES: Employee[] = [
  { id: 101, name: 'Rahul', department: 'Engineering', salary: 65000 },
  { id: 102, name: 'Priya', department: 'Human Resources', salary: 45000 },
  { id: 103, name: 'Amit', department: 'Engineering', salary: 75000 },
]

function EmployeeList() {
  return (
    <div>
      {SAMPLE_EMPLOYEES.map((emp) => (
        <EmployeeCard
          key={emp.id}
          id={emp.id}
          name={emp.name}
          department={emp.department}
          salary={emp.salary}
        />
      ))}
    </div>
  )
}

export default EmployeeList
