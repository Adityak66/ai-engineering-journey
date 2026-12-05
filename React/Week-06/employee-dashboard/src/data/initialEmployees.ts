import type { Employee } from '../types/employee'

export const DEPARTMENTS: readonly string[] = [
  'Engineering',
  'Human Resources',
  'Finance',
  'Marketing',
  'Sales',
]

export const initialEmployees: Employee[] = [
  {
    id: 101,
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    department: 'Engineering',
    salary: 65000,
  },
  {
    id: 102,
    name: 'Priya Patel',
    email: 'priya@example.com',
    department: 'Human Resources',
    salary: 45000,
  },
  {
    id: 103,
    name: 'Amit Verma',
    email: 'amit@example.com',
    department: 'Engineering',
    salary: 75000,
  },
  {
    id: 104,
    name: 'Sneha Joshi',
    email: 'sneha@example.com',
    department: 'Finance',
    salary: 55000,
  },
  {
    id: 105,
    name: 'Rohan Mehta',
    email: 'rohan@example.com',
    department: 'Marketing',
    salary: 50000,
  },
]
