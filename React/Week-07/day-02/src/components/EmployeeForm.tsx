import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { Employee, EmployeeFormData, FormErrors } from '../types/employee'
import { hasFormErrors, validateForm } from '../utils/validation'

interface EmployeeFormProps {
  onSubmit: (employee: Omit<Employee, 'id'>) => void
}

const initialFormData: EmployeeFormData = {
  name: '',
  email: '',
  department: '',
  salary: '',
  isActive: true,
  employmentType: 'Full-time',
}

function EmployeeForm({ onSubmit }: EmployeeFormProps) {
  const [formData, setFormData] = useState<EmployeeFormData>(initialFormData)
  const [errors, setErrors] = useState<FormErrors>({})

  // Single reusable handler updates text, select, radio, and checkbox fields by input name.
  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target
    const fieldValue =
      event.target instanceof HTMLInputElement && event.target.type === 'checkbox'
        ? event.target.checked
        : value

    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
    }))

    // Clear existing field error as soon as the user updates that field.
    const fieldKey = name as keyof EmployeeFormData
    if (errors[fieldKey]) {
      setErrors((prev) => ({
        ...prev,
        [fieldKey]: undefined,
      }))
    }
  }

  function handleReset() {
    setFormData(initialFormData)
    setErrors({})
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateForm(formData)
    setErrors(validationErrors)

    if (hasFormErrors(validationErrors)) {
      return
    }

    onSubmit({
      name: formData.name.trim(),
      email: formData.email.trim(),
      department: formData.department,
      salary: Number(formData.salary.trim()),
      isActive: formData.isActive,
      employmentType: formData.employmentType,
    })

    handleReset()
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Employee Registration</h2>
        <p className="panel-subtitle">
          Add a new employee to your organization.
        </p>
      </div>

      {/* noValidate delegates all validation feedback to custom React checks */}
      <form className="reg-form" onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label htmlFor="name">Employee name *</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Rahul Sharma"
            value={formData.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="error-message">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="email">Email address *</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. rahul@example.com"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="error-message">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="department">Department *</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            aria-invalid={Boolean(errors.department)}
            aria-describedby={errors.department ? 'department-error' : undefined}
          >
            <option value="">Select department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
          </select>
          {errors.department && (
            <p id="department-error" className="error-message">
              {errors.department}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="salary">Monthly salary (INR) *</label>
          <input
            id="salary"
            name="salary"
            type="number"
            min="1"
            placeholder="e.g. 50000"
            value={formData.salary}
            onChange={handleChange}
            aria-invalid={Boolean(errors.salary)}
            aria-describedby={errors.salary ? 'salary-error' : undefined}
          />
          {errors.salary && (
            <p id="salary-error" className="error-message">
              {errors.salary}
            </p>
          )}
        </div>

        <fieldset className="radio-group">
          <legend>Employment type</legend>
          <div className="radio-options">
            <label className="radio-label">
              <input
                type="radio"
                name="employmentType"
                value="Full-time"
                checked={formData.employmentType === 'Full-time'}
                onChange={handleChange}
              />
              <span>Full-time</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="employmentType"
                value="Part-time"
                checked={formData.employmentType === 'Part-time'}
                onChange={handleChange}
              />
              <span>Part-time</span>
            </label>
          </div>
        </fieldset>

        <div className="checkbox-field">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={handleChange}
            />
            <span>Active employee</span>
          </label>
          <p className="field-hint">
            Indicates whether the employee is currently active.
          </p>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={handleReset}
          >
            Reset
          </button>
          <button type="submit" className="btn-primary">
            Register employee
          </button>
        </div>
      </form>
    </section>
  )
}

export default EmployeeForm
