import type { EmployeeFormData, FormErrors } from '../types/employee'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateForm(data: EmployeeFormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = 'Employee name is required.'
  } else if (data.name.trim().length < 2) {
    errors.name = 'Employee name must be at least 2 characters.'
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!data.department) {
    errors.department = 'Select a department.'
  }

  const salaryValue = Number(data.salary.trim())
  if (!data.salary.trim() || !Number.isFinite(salaryValue) || salaryValue <= 0) {
    errors.salary = 'Enter a positive salary.'
  }

  return errors
}

export function hasFormErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0
}
