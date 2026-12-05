import { Users } from 'lucide-react'

interface HeaderProps {
  title?: string
  subtitle?: string
}

function Header({
  title = 'Employee Dashboard',
  subtitle = 'People management workspace',
}: HeaderProps) {
  return (
    <header className="dashboard-header">
      <div className="header-brand">
        <span className="header-icon" aria-hidden="true">
          <Users size={20} />
        </span>
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
    </header>
  )
}

export default Header
