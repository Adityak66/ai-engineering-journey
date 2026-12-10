export type EmploymentType = 'Full-time' | 'Part-time'

export interface Employee {
  id: number
  name: string
  email: string
  department: string
  salary: number
  isActive: boolean
  employmentType: EmploymentType
}

// Form state keeps numeric fields as strings so controlled inputs can remain empty while typing.
export interface EmployeeFormData {
  name: string
  email: string
  department: string
  salary: string
  isActive: boolean
  employmentType: EmploymentType
}

export type FormErrors = Partial<Record<keyof EmployeeFormData, string>>
